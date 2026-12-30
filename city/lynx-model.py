# The robot lynx, modelled as solid machined parts. Half a body is stored; the page mirrors it.
import numpy as np,json,base64,sys
from skimage.measure import marching_cubes
from scipy.ndimage import gaussian_filter,map_coordinates
import fast_simplification as fs
A=lambda *a:np.array(a,np.float32)
def su(a,b,k): t=np.clip(.5+.5*(b-a)/k,0,1);return b+(a-b)*t-k*t*(1-t)
def ss(a,b,k): return -su(-a,b,k)          # a without b
def cap(P,a,b,r0,r1,sc=None):
    a,b=A(*a),A(*b)
    if sc is not None: s=A(*sc);P=P*s;a=a*s;b=b*s
    d=b-a;t=np.clip(((P-a)@d)/(d@d),0,1);return np.linalg.norm(P-a-t[...,None]*d,axis=-1)-(r0+(r1-r0)*t)
def ell(P,c,r): k=P-A(*c);r=A(*r);k0=np.linalg.norm(k/r,axis=-1);return k0*(k0-1)/(np.linalg.norm(k/r**2,axis=-1)+1e-6)
def rbox(P,c,h,r,rx=0,ry=0,rz=0):
    p=P-A(*c);
    for ax,an in((0,rx),(1,ry),(2,rz)):
        if an: i,j=[(1,2),(2,0),(0,1)][ax];co,si=np.cos(an),np.sin(an);q=p.copy();q[...,i]=co*p[...,i]+si*p[...,j];q[...,j]=-si*p[...,i]+co*p[...,j];p=q
    q=np.abs(p)-A(*h)+r;return np.linalg.norm(np.maximum(q,0),axis=-1)+np.minimum(q.max(-1),0)-r
def disc(P,c,r,h,b=.004):                 # a turned part, axis across the body
    p=P-A(*c);q=np.stack([np.hypot(p[...,1],p[...,2])-r+b,np.abs(p[...,0])-h+b],-1);return np.linalg.norm(np.maximum(q,0),axis=-1)+np.minimum(q.max(-1),0)-b
def ring(P,c,r,t): p=P-A(*c);return np.hypot(np.hypot(p[...,1],p[...,2])-r,p[...,0])-t
def groove(d,pl,w=.0026,dp=.006): return np.maximum(d,-np.maximum(np.abs(pl)-w,-(d+dp)))
def pl(P,c,n): n=A(*n);n=n/np.linalg.norm(n);return (P-A(*c))@n
LOW=len(sys.argv)>1;parts=[];occ=[]
def part(name,bone,lo,hi,f,tone,glow=0,h=.0030,red=.86,rough=0,wt=None,sm=.55):
    lo,hi=list(lo),hi
    if lo[0]<=0: lo[0]=-2*h
    ax=[np.arange(lo[k],hi[k]+h,h,dtype=np.float32) for k in range(3)];P=np.stack(np.meshgrid(*ax,indexing='ij'),-1);d=f(P).astype(np.float32);d=gaussian_filter(d,sm)
    c0=2 if lo[0]<0 else 0
    v,fa,_,_=marching_cubes(d[c0:] if c0 else d,0);v[:,0]+=c0
    if LOW: h2=0;red=1-(1-red)*.36
    if red: v2,f2=fs.simplify(v.astype(np.float32),fa.astype(np.int32),red,agg=6 if LOW else 4);v,fa=v2,f2
    G=np.gradient(d,h);N=np.stack([map_coordinates(g,v.T,order=1) for g in G],1);N/=np.linalg.norm(N,axis=1)[:,None]+1e-9
    s=gaussian_filter(d,2.2);cv=map_coordinates(s-d,v.T,order=1)/h       # + on outer edges, - in grooves
    if lo[0]<0: on=v[:,0]<2+1e-3;N[on,0]=0;N/=np.linalg.norm(N,axis=1)[:,None]+1e-9
    p=np.stack([lo[k]+v[:,k]*h for k in range(3)],1);p[:,0]=np.maximum(p[:,0],0)
    # keep triangles facing outwards
    t=p[fa];n=np.cross(t[:,1]-t[:,0],t[:,2]-t[:,0]);fa=fa.copy();fa=fa[:,::-1] if (n*N[fa[:,0]]).sum()<0 else fa
    T=tone(p) if callable(tone) else np.full(len(p),tone,np.float32);Gl=glow(p) if callable(glow) else np.full(len(p),glow,np.float32)
    parts.append(dict(name=name,p=p,n=N,f=fa,tone=T,glow=Gl,cv=cv,bone=bone,rough=rough,wt=wt));print(name,len(p),len(fa),flush=True)
def dish(name,bone,o,y,z,r):   # o = outer face
    part(name+'k',bone,(o-.014,y-r-.004,z-r-.004),(o,y+r+.004,z+r+.004),lambda P:disc(P,(o-.0075,y,z),r,.0030,.001),.03,h=.0020,red=.75)
    for q,(f,t,g) in enumerate(((.80,.0027,1),(.50,.0021,.62))): rr=r*f;part(f'{name}g{q}',bone,(o-.010,y-rr-.007,z-rr-.007),(o+.003,y+rr+.007,z+rr+.007),lambda P:ring(P,(o-.0040,y,z),rr,t),.5,g,h=.0014,red=.74)
    part(name+'c',bone,(o-.012,y-r*.4,z-r*.4),(o+.003,y+r*.4,z+r*.4),lambda P:disc(P,(o-.0045,y,z),r*.34,.0040,.002),.52,h=.0018,red=.75)
def joint(name,bone,c,r,h,rr,tone=.42):
    x,y,z=c;o=x+h;r=r*1.08;q=r-.0075
    part(name,bone,(x-h-.006,y-r-.006,z-r-.006),(o+.008,y+r+.006,z+r+.006),lambda P:ss(disc(P,c,r,h),disc(P,(o,y,z),q,.0060,.001),.0012),tone,h=.0022,red=.78);dish(name,bone,o,y,z,q-.0012)
def slit(name,bone,c,h,rx): x,y,z=c;part(name,bone,(x-.01,y-.06,z-.06),(x+.01,y+.06,z+.06),lambda P:rbox(P,c,h,min(h)*.9,rx=rx),.5,1,h=.0018,red=.7)
# ---------- chest, spine, waist, hips ----------
def chest(P):
    d=su(ell(P,(0,.518,-.240),(.112,.162,.178)),cap(P,(0,.575,-.18),(0,.590,-.02),.088,.070),.05);d=su(d,cap(P,(0,.445,-.30),(0,.425,-.12),.054,.042),.04)
    d=groove(d,pl(P,(0,.50,-.18),(0,1,.35)));d=groove(d,pl(P,(0,.5,-.125),(0,-.25,1)));d=groove(d,pl(P,(.030,.5,-.3),(1,-.35,.1)));return d
part('chest',1,(0,.33,-.45),(.135,.71,.07),chest,lambda p:np.where(p[:,1]<.47,.20,.36).astype(np.float32),h=.0034,red=.88)
def collar(P):
    d=ell(P,(0,.525,-.246),(.121,.171,.187));v=P[...,1]-(.470+1.05*P[...,0]);b=np.maximum(np.abs(v)-.020,P[...,2]+.300);return np.maximum(np.maximum(np.maximum(d,-(d+.016)),b),P[...,0]-.070)
part('collar',1,(0,.40,-.46),(.12,.68,-.27),collar,.62,red=.75)
for k,(y,z) in enumerate([(.675,-.265),(.664,-.155),(.650,-.045)]): part(f'sp{k}',1,(0,y-.05,z-.08),(.075,y+.04,z+.08),lambda P,y=y,z=z:groove(rbox(P*A(1,1,1)+0*P,(0,y-.30*0,z),(.050-.006*k,.017,.062),.006,rx=.13)+0,np.abs(P[...,0])-.026,.0022,.005),[.50,.42,.46][k],red=.80)
for k,(y,z) in enumerate([(.647,.065),(.658,.170),(.664,.285)]): part(f'sq{k}',2,(0,y-.05,z-.08),(.075,y+.04,z+.08),lambda P,y=y,z=z:groove(rbox(P,(0,y,z),(.042+.006*k,.017,.062),.006,rx=-.10 if k<2 else .08),np.abs(P[...,0])-.024,.0022,.005),[.46,.42,.50][k],red=.80)
bw=lambda p:np.clip((p[:,2]+.03)/.20,0,1)
part('waist',1,(0,.44,-.10),(.10,.66,.27),lambda P:cap(P,(0,.560,-.06),(0,.565,.23),.070,.068,(1,.88,1))+.0036*np.cos(P[...,2]*2*np.pi/.024),.10,wt=bw,h=.0034,red=.72)
part('keel',1,(0,.42,-.10),(.05,.53,.26),lambda P:rbox(P,(0,.492,.08),(.026,.016,.140),.010,rx=-.12),.34,wt=bw)
def torso(P):
    d=su(ell(P,(0,.560,-.110),(.106,.122,.205)),cap(P,(0,.590,.0),(0,.592,.27),.082,.084),.05)
    d=ss(d,rbox(P,(.092,.606,.118),(.034,.020,.062),.007,rx=.22),.002)
    d=groove(d,np.where(P[...,1]<.612,pl(P,(0,.55,.030),(0,.62,1)),9));d=groove(d,np.where(P[...,2]>.0,pl(P,(0,.553,.12),(0,1,-.28)),9));d=groove(d,pl(P,(0,.482,-.05),(0,1,-.55)));return groove(d,np.where(P[...,1]>.56,pl(P,(0,.60,-.085),(0,-.5,1)),9))
bt=lambda p:np.clip((p[:,2]+.02)/.20,0,1)
part('torso',1,(0,.40,-.34),(.13,.71,.38),torso,lambda p:np.where(p[:,1]<.50,.24,.40).astype(np.float32),wt=bt,h=.0030,red=.86)
for k in range(6): z=.072+.019*k;y=.594+.0035*k;part(f'rib{k}',2,(.05,y-.03,z-.015),(.09,y+.03,z+.015),lambda P,y=y,z=z:rbox(P,(.0705,y,z),(.0050,.0145,.0034),.0025,rx=.30),.92,0 if k%2 else .55,h=.0018,red=.72)
def wing(name,bone,c,h,rx,cutz,tone): part(name,bone,(0,c[1]-.07,c[2]-h[2]-.03),(.15,c[1]+.06,c[2]+h[2]+.03),lambda P:groove(np.maximum(rbox(P,c,h,.004,rx=0,rz=-.56),np.maximum((P[...,0]-c[0])*.9+np.abs(P[...,2]-c[2]-cutz)*1.0-h[2]*1.02,-9)),P[...,0]-c[0]-.004+.2*(P[...,2]-c[2]),.0016,.0035),tone,h=.0024,red=.84)
wing('wa',1,(.066,.676,-.262),(.054,.0075,.098),.1,.012,.37);wing('wb',1,(.058,.664,-.125),(.044,.0070,.074),.0,.010,.30)
wing('wc',2,(.060,.676,.292),(.054,.0075,.104),.0,-.012,.37);wing('wd',2,(.054,.662,.150),(.042,.0070,.076),.0,-.010,.30)
slit('fl1',1,(.1015,.505,.000),(.0022,.0030,.034),.32);slit('fl2',2,(.0815,.560,.215),(.0022,.0028,.026),-.10)
def hips(P):
    d=su(ell(P,(0,.562,.305),(.090,.118,.132)),cap(P,(0,.585,.20),(0,.590,.37),.068,.058),.04);d=groove(d,pl(P,(0,.55,.26),(0,.4,1)));return groove(d,pl(P,(0,.53,.3),(0,1,-.2)))
part('hips',2,(0,.43,.14),(.10,.69,.45),hips,.32,h=.0034)
part('rump',2,(0,.56,.36),(.06,.68,.46),lambda P:groove(ell(P,(0,.620,.405),(.045,.044,.046)),pl(P,(0,.62,.41),(0,-.3,1))),.52)
# ---------- front leg ----------
def shoulder(P):
    d=su(ell(P,(.098,.548,-.268),(.041,.120,.092)),cap(P,(.094,.50,-.266),(.090,.418,-.250),.053,.043),.03);d=np.maximum(d,P[...,0]-.128);c=(.128,.548,-.272)
    d=ss(d,disc(P,c,.054,.0085,.001),.0015);d=groove(d,np.where(P[...,1]<.49,pl(P,(0,.462,-.26),(0,1,-.25)),9));return groove(d,np.where(P[...,1]<.462,pl(P,(0,.44,-.243),(0,.1,1)),9))
part('shoulder',13,(.04,.36,-.38),(.14,.69,-.16),shoulder,lambda p:np.where(p[:,1]<.462,.30,.44).astype(np.float32),h=.0028);dish('sh',13,.128,.548,-.272,.0525)
joint('elbow',14,(.082,.385,-.247),.038,.052,.0205)
def fore(P):
    d=cap(P,(.081,.345,-.252),(.076,.140,-.286),.050,.031);d=su(d,cap(P,(.080,.33,-.280),(.077,.20,-.306),.024,.016),.02);d=np.maximum(d,np.abs(P[...,0]-.0785)-.0330-(P[...,1]-.14)*.03);d=np.maximum(d,(np.abs(P[...,0]-.0785)+np.abs(P[...,2]+.262-(P[...,1]-.25)*.17))*.78-.052);d=np.maximum(d,P[...,1]-.352)
    d=groove(d,pl(P,(0,.300,-.26),(0,1,.5)));return groove(d,pl(P,(0,.185,-.28),(0,1,-.35)))
part('fore',14,(.02,.09,-.36),(.14,.37,-.17),fore,lambda p:np.where(p[:,1]>.31,.36,.50).astype(np.float32),h=.0028);slit('fslit',14,(.1132,.244,-.270),(.0026,.036,.0036),.17)
part('piston',14,(.06,.13,-.28),(.10,.36,-.19),lambda P:np.minimum(cap(P,(.078,.335,-.206),(.076,.235,-.226),.0095,.0095),cap(P,(.077,.25,-.223),(.076,.135,-.250),.0055,.0055)),.80,h=.0022,red=.7)
joint('wrist',15,(.075,.110,-.291),.0275,.0400,.0135)
def paw(P,z0,bone):
    d=su(ell(P,(.074,.038,z0-.030),(.044,.031,.050)),cap(P,(.075,.095,z0),(.074,.050,z0-.014),.025,.031),.02)
    for i in range(4): x=.042+i*.0215;zz=z0-.082+(abs(i-1.5)-.5)*.016;d=su(d,cap(P,(x,.036,zz+.030),(x,.0185,zz),.0150,.0145),.004)
    d=np.maximum(d,-P[...,1]+.002);return groove(d,pl(P,(0,.05,z0-.050),(0,.8,1)))
big=lambda f,z0,k=1.17:(lambda P:f((P-A(.075,0,z0))/k+A(.075,0,z0))*k)
def claws(P,z0):
    d=1e3
    for i in range(4): x=.042+i*.0215;zz=z0-.082+(abs(i-1.5)-.5)*.016;d=np.minimum(d,cap(P,(x,.021,zz-.010),(x,.006,zz-.031),.0062,.0018))
    return d
part('paw',15,(.01,0,-.43),(.14,.15,-.235),big(lambda P:paw(P,-.292,15),-.292),.40,h=.0026);part('claws',15,(.01,-.002,-.46),(.14,.05,-.36),big(lambda P:claws(P,-.292),-.292),.86,h=.0018,red=.7)
# ---------- back leg ----------
def thigh(P):
    d=su(ell(P,(.095,.550,.294),(.043,.126,.106)),cap(P,(.092,.475,.250),(.090,.400,.212),.060,.044),.03);d=np.maximum(d,P[...,0]-.130);d=ss(d,disc(P,(.130,.566,.302),.056,.0085,.001),.0015);d=groove(d,np.where(P[...,1]<.505,pl(P,(0,.478,.26),(0,1,.3)),9));return groove(d,np.where((P[...,1]<.478),pl(P,(0,.44,.225),(0,-.3,1)),9))
part('thigh',19,(.035,.34,.15),(.14,.69,.42),thigh,lambda p:np.where(p[:,1]<.478,.32,.44).astype(np.float32),h=.0030);dish('hi',19,.130,.566,.302,.0545)
joint('knee',20,(.090,.378,.198),.037,.0440,.0195)
def shin(P):
    d=cap(P,(.089,.362,.212),(.079,.240,.380),.045,.028);d=np.maximum(d,np.abs(P[...,0]-.084)-.0310);d=groove(d,pl(P,(0,.305,.29),(0,-.6,1)));return groove(d,pl(P,(0,.265,.345),(0,-.5,1)))
part('shin',20,(.02,.19,.15),(.14,.42,.43),shin,lambda p:np.where(p[:,2]>.30,.52,.40).astype(np.float32));slit('sslit',20,(.1146,.318,.268),(.0024,.022,.0032),.93)
part('piston2',20,(.06,.22,.20),(.11,.40,.42),lambda P:np.minimum(cap(P,(.086,.372,.246),(.083,.315,.325),.0090,.0090),cap(P,(.084,.325,.311),(.080,.250,.404),.0052,.0052)),.80,h=.0022,red=.7)
joint('hock',21,(.078,.215,.405),.028,.0285,.0150)
def meta(P): d=cap(P,(.078,.192,.402),(.076,.085,.372),.0315,.0265);d=np.maximum(d,np.abs(P[...,0]-.077)-.0265);return groove(d,pl(P,(0,.150,.39),(0,1,.3)))
part('meta',21,(.03,.05,.33),(.12,.225,.44),meta,.50);slit('mslit',21,(.1030,.128,.384),(.0022,.019,.0030),-.27)
joint('ankle',22,(.076,.068,.368),.021,.0245,.0105)
part('hpaw',22,(.01,0,.22),(.14,.13,.42),big(lambda P:paw(P,.366,22),.366),.40,h=.0026);part('hclaws',22,(.01,-.002,.20),(.14,.05,.30),big(lambda P:claws(P,.366),.366),.86,h=.0018,red=.7)
# ---------- neck and tail ----------
L=np.array([0,.150,-.165]);L=L/np.linalg.norm(L)
part('neck',3,(0,.47,-.54),(.12,.80,-.22),lambda P:cap(P,(0,.575,-.300),(0,.690,-.450),.086,.066)+.0034*np.cos(((P-A(0,.58,-.31))@L.astype(np.float32))*2*np.pi/.026),.09,h=.0034,red=.72)
for k,(c,r) in enumerate([((.0,.694,-.345),(.060,.024,.066)),((0,.735,-.410),(.052,.022,.050))]): part(f'nape{k}',3,(0,c[1]-.05,c[2]-.08),(.07,c[1]+.05,c[2]+.08),lambda P,c=c,r=r:groove(ell((P-A(*c))@np.array([[1,0,0],[0,.80,.60],[0,-.60,.80]],np.float32).T,(0,0,0),r),np.abs(P[...,0])-.022,.002,.005),[.48,.42][k])
for k,(a,b,r) in enumerate([((.070,.690,-.375),(.060,.570,-.385),.030),((.058,.735,-.430),(.056,.610,-.440),.026)]): part(f'mane{k}',3,(0,.50,-.50),(.12,.78,-.30),lambda P,a=a,b=b,r=r:groove(cap(P,a,b,r,r*.45,(1.5,1,1)),pl(P,(0,.655,-.4),(0,1,.4))),[.38,.50][k])
part('throat',3,(0,.50,-.50),(.05,.70,-.36),lambda P:cap(P,(0,.655,-.480),(0,.555,-.405),.036,.044)+.003*np.cos((P[...,1]+P[...,2]*.7)*2*np.pi/.024),.14)
part('tail1',5,(0,.57,.40),(.05,.70,.56),lambda P:cap(P,(0,.622,.430),(0,.640,.525),.036,.027)+.0034*np.cos(P[...,2]*2*np.pi/.030),lambda p:np.where(np.cos(p[:,2]*2*np.pi/.030)<-.1,.52,.16).astype(np.float32),h=.0026)
part('tail2',6,(0,.59,.50),(.05,.74,.64),lambda P:cap(P,(0,.642,.535),(0,.690,.600),.027,.022),.48);part('tailg',6,(0,.62,.55),(.05,.74,.66),lambda P:cap(P,(0,.692,.602),(0,.698,.610),.0225,.0225),.5,1,h=.0026)
rs=np.random.RandomState(4)
part('tip',6,(0,.66,.58),(.06,.86,.73),lambda P:cap(P,(0,.714,.622),(0,.768,.655),.036,.030)+.0012*np.sin(P[...,0]*260+P[...,1]*90)*np.sin(P[...,2]*210+P[...,1]*150),.02,rough=1)
# ---------- head: a lynx face in plates ----------
def rot(P,c,m): return (P-A(*c))@np.array(m,np.float32).T
def skull(P):
    x=P[...,0]
    d=su(ell(P,(0,.800,-.540),(.086,.073,.100)),ell(P,(.050,.760,-.560),(.044,.044,.060)),.030)
    d=su(d,cap(P,(0,.768,-.590),(0,.752,-.675),.054,.040,(1,1.1,1)),.026);d=su(d,cap(P,(0,.828,-.590),(0,.783,-.690),.027,.0155),.016)
    d=su(d,ell(P,(.0215,.7440,-.690),(.0265,.0225,.0290)),.009);d=su(d,ell(P,(.047,.8215,-.602),(.034,.0060,.028)),.012)     # muzzle, brow
    d=ss(d,ell(P,(.053,.7985,-.640),(.0255,.0170,.027)),.006)                                          # eye socket
    d=np.maximum(d,-(P[...,1]-.7255+.25*(P[...,2]+.60)*(P[...,2]>-.60)))                                  # mouth line
    up=np.maximum(-(P[...,2]+.640),0)*0+0
    for q in (np.abs(x-.0125-.10*(P[...,1]-.80)),np.abs(x-.030-.35*(P[...,1]-.80))): d=np.maximum(d,-np.maximum(np.maximum(q-.0034,-(d+.0062)),.822-P[...,1]))
    d=groove(d,np.where(P[...,1]<.835,pl(P,(.055,.775,-.560),(-.25,1,.62)),9),.0028,.0060);d=groove(d,np.where(P[...,2]>-.655,pl(P,(.05,.748,-.60),(-.1,1,.40)),9),.0028,.0060)
    d=groove(d,np.where(P[...,1]>.80,pl(P,(0,.86,-.545),(0,.25,1)),9),.0026,.0055);d=groove(d,np.where((P[...,1]<.785)&(x>.012),pl(P,(.03,.76,-.648),(.35,.25,1)),9),.0026,.0055)
    return np.maximum(d,-np.maximum(np.maximum(x-.0012,-(d+.007)),P[...,1]-.752))
def st(p):
    x,y,z=p.T;t=np.full(len(p),.40);t=np.where((y>.822)&(x>.0125+.10*(y-.8))&(x<.030+.35*(y-.8)),.20,t);t=np.where((y>.822)&(x<.0125),.52,t);t=np.where((z<-.652)&(y<.768),.66,t);t=np.where((y<.775)&(z>-.60),.50,t)
    return t.astype(np.float32)
part('skull',4,(0,.70,-.74),(.11,.89,-.42),skull,st,h=.0020,red=.84)
part('jaw',10,(0,.65,-.72),(.075,.7275,-.50),lambda P:groove(np.maximum(su(cap(P,(0,.712,-.575),(0,.7075,-.668),.040,.0265),cap(P,(.044,.720,-.540),(.018,.706,-.650),.024,.016),.016),P[...,1]-.7225+.25*(P[...,2]+.60)*(P[...,2]>-.60)),pl(P,(0,.7,-.625),(0,.2,1)),.0018,.004),.46,h=.0022)
part('nose',4,(0,.74,-.75),(.03,.80,-.68),lambda P:np.minimum(su(ell(P,(0,.7690,-.7085),(.0165,.0095,.0125)),ell(P,(0,.7600,-.7100),(.0085,.0100,.0100)),.005),9),.02,rough=1,h=.0014,red=.7)
E0=(.0515,.7990,-.6265);en=np.array([.56,.10,-.82]);en/=np.linalg.norm(en);ea=np.cross([-.10,1,-.02],en);ea/=np.linalg.norm(ea);eb=np.cross(en,ea);EM=[ea,eb,en];print('eye axes',ea.round(2),eb.round(2))
def eye(P,g): q=rot(P,E0,EM);y=q[...,1]+.16*np.abs(q[...,0])*0;return np.maximum(ell(q,(0,0,0),(.0215+g,.0150+g,.0135)),(y-.0108-g*.6))
part('eyerim',4,(.02,.775,-.66),(.09,.825,-.59),lambda P:eye(P-0,.0042)+.0012,.01,rough=1,h=.0014,red=.7)
part('eye',4,(.02,.775,-.66),(.09,.825,-.59),lambda P:eye(P-(en*.0022).astype(np.float32),0),.5,1,h=.0012,red=.7)
def ear(P):
    d=cap(P,(.060,.848,-.522),(.097,.968,-.488),.045,.0055,(1,1,1.5));return ss(d,cap(P,(.064,.856,-.560),(.098,.953,-.508),.0350,.0025,(1,1,1.0)),.003)
part('ear',11,(.01,.81,-.60),(.13,1.01,-.44),ear,lambda p:np.where(p[:,2]<-.5265+.27*(p[:,1]-.85),.12,.36).astype(np.float32),h=.0022,red=.82)
part('earin',11,(.04,.85,-.56),(.12,.96,-.46),lambda P:cap(P,(.070,.876,-.523),(.086,.925,-.506),.0060,.0022,(1,1,1.4)),.5,.75,h=.0020)
part('tuft',11,(.07,.94,-.51),(.15,1.05,-.43),lambda P:cap(P,(.0955,.958,-.4895),(.113,1.036,-.470),.0080,.0009),.01,rough=1,h=.0018,red=.6)
for k,(a,b,r,t) in enumerate([((.074,.812,-.492),(.110,.705,-.452),.034,.36),((.074,.785,-.518),(.108,.665,-.478),.033,.48),((.068,.758,-.540),(.096,.632,-.502),.032,.34),((.056,.735,-.556),(.076,.606,-.524),.030,.46),((.040,.722,-.566),(.052,.594,-.540),.027,.32),((.018,.716,-.568),(.022,.598,-.548),.024,.42)]): part(f'ruff{k}',4,(.0,.57,-.63),(.16,.87,-.40),lambda P,a=a,b=b,r=r:groove(cap(P,a,b,r,.0035,(1.9,1,1)),pl(P,(a[0],(a[1]+b[1])/2+.012,a[2]),(0,1,.5)),.0018,.004),t,h=.0024)
part('nape2',4,(0,.80,-.52),(.07,.90,-.40),lambda P:groove(ell(P,(0,.836,-.465),(.056,.034,.042)),np.abs(P[...,0])-.020,.002,.005),.46,h=.0026)
# ---------- whiskers ----------
wp,wf,wn=[],[],[]
for i,(y,z,up,ou,l) in enumerate([(.757,-.692,.10,1,.11),(.750,-.692,.0,1,.125),(.743,-.690,-.12,1,.12),(.737,-.686,-.24,1,.10)]):
    a=np.array([.041+.004*(i%2),y,z]);d=np.array([ou,up,.42]);d/=np.linalg.norm(d);n0=len(wp)
    for s in range(7):
        t=s/6;c=a+d*l*t+np.array([0,-.030*t*t,.020*t*t]);r=.0011*(1-t*.8)
        for q in ((0,1,0),(0,-.5,.87),(0,-.5,-.87)): wp.append(c+np.array(q)*r);wn.append(q)
        if s:
            b=n0+s*3
            for j in range(3): k=(j+1)%3;wf+=[[b-3+j,b-3+k,b+j],[b-3+k,b+k,b+j]]
C0=np.array([0,.73,-.49]);C1=np.array([0,.694,-.486]);HK=.90
for q in parts:
    if q['bone'] in(4,10,11): q['p']=(q['p']-C0)*HK+C1
wp=[(np.array(v)-C0)*HK+C1 for v in wp]
# ---------- together ----------
lo=np.array([-.02,-.03,-.80]);hs=.012;n3=(np.array([.22,1.12,.80])-lo)/hs;O=np.zeros(np.ceil(n3).astype(int)+1,np.float32)
for q in parts:
    if q['name'][:3] in('cla','hcl'): continue
    g=np.floor((q['p']-q['n']*.010-lo)/hs).astype(int);O[g[:,0],g[:,1],g[:,2]]=1
O=np.concatenate([O[1:3][::-1],O],0);B=gaussian_filter(O,2.0,mode='constant')
def ao(p,n): c=(p+n*.026-lo)/hs;c[:,0]+=2;a=map_coordinates(B,c.T,order=1);return np.clip(1.12-a*2.6,.12,1)
P_,N_,M_,I_,S_,W_=[],[],[],[],[],[];n=0
def add(p,nn,m,f,si,sw):
    global n
    P_.append(p);N_.append(nn);M_.append(m);I_.append(f+n);S_.append(si);W_.append(sw);n+=len(p)
for q in parts:
    k=len(q['p']);a=ao(q['p'].copy(),q['n']);si=np.zeros((k,4),int);sw=np.zeros((k,4));si[:,0]=q['bone'];sw[:,0]=1
    if q['wt'] is not None: w=q['wt'](q['p']);si[:,1]=2;sw[:,0]=1-w;sw[:,1]=w
    edge=np.clip(.5+q['cv']*1.5,0,1);m=np.stack([q['tone'],np.where(q['rough'],.02,0)+q['glow']*.97,a,edge],1);add(q['p'],q['n'],m,q['f'],si,sw)
wp=np.array(wp);k=len(wp);add(wp,np.array(wn,float),np.tile([.95,0,1,.5],(k,1)),np.array(wf),np.tile([4,0,0,0],(k,1)),np.tile([1.,0,0,0],(k,1)))
P_,N_,M_,I_,S_,W_=[np.concatenate(x) for x in(P_,N_,M_,I_,S_,W_)];print('total',len(P_),len(I_))
from collections import OrderedDict
b64=lambda a:base64.b64encode(np.ascontiguousarray(a).tobytes()).decode();LO,HI=P_.min(0),P_.max(0)
out=dict(n=len(P_),lo=LO.tolist(),hi=HI.tolist(),p=b64(np.round((P_-LO)/(HI-LO)*65535).astype(np.uint16)),nl=b64(np.c_[np.round(np.clip(N_,-1,1)*127),np.zeros(len(P_))].astype(np.int8)),m=b64(np.round(np.clip(M_,0,1)*255).astype(np.uint8)),i=b64(I_.astype(np.uint32)),s=b64(S_.astype(np.uint8)),w=b64(np.round(W_*255).astype(np.uint8)))
fn='robot-m.js' if LOW else 'robot-d.js';open('city/textures/'+fn,'w').write('HX_LYNX='+json.dumps(out,separators=(',',':'))+';');import os;print(fn,os.path.getsize('city/textures/'+fn)/1e6,'MB')
