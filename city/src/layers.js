/* The city is drawn in two layers.
   1. Buildings, streets and the lynx, at a size that suits the device, then enlarged with sharpened edges.
   2. Every screen, picture and sign (layer 1), straight onto the page at the full sharpness of the display.
   The first layer hands over its depth, so a screen behind a tree is still behind the tree. */
import { WebGLRenderTarget, DepthTexture, Scene, OrthographicCamera, Mesh, PlaneGeometry, ShaderMaterial, SRGBColorSpace, LinearFilter, NearestFilter, UnsignedIntType, AlwaysDepth, NoBlending, Vector2 } from 'three';
export const twoLayers = (R, aa, plain) => {
  let rt = null; const U = { c: { value: null }, d: { value: null }, px: { value: new Vector2() }, k: { value: 0 } }, one = new Scene(), eye = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
  // plain = no edge sharpening, for computers without a graphics chip
  const m = new ShaderMaterial({ uniforms: U, depthFunc: AlwaysDepth, depthTest: true, depthWrite: true, blending: NoBlending, toneMapped: false, vertexShader: 'varying vec2 u; void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: `uniform sampler2D c; uniform highp sampler2D d; uniform vec2 px; uniform float k; varying vec2 u;
    void main(){ vec3 o=texture2D(c,u).rgb; ${plain ? 'if(false){' : 'if(k>0.){'} vec3 n=texture2D(c,u+vec2(0.,px.y)).rgb,s=texture2D(c,u-vec2(0.,px.y)).rgb,e=texture2D(c,u+vec2(px.x,0.)).rgb,w=texture2D(c,u-vec2(px.x,0.)).rgb; vec3 a=min(o,min(min(n,s),min(e,w))),b=max(o,max(max(n,s),max(e,w))); o=clamp(o+(o*4.-n-s-e-w)*k,a,b); } gl_FragColor=vec4(o,1.); gl_FragDepth=texture2D(d,u).r; }` });
  const quad = new Mesh(new PlaneGeometry(2, 2), m); quad.frustumCulled = false; one.add(quad);
  return {
    fit(w, h, W, H) {
      w = Math.max(2, Math.round(w)); h = Math.max(2, Math.round(h)); if (rt && rt.width === w && rt.height === h) return;
      if (rt) { rt.depthTexture.dispose(); rt.dispose(); }
      const d = new DepthTexture(w, h, UnsignedIntType); d.minFilter = d.magFilter = NearestFilter;
      rt = new WebGLRenderTarget(w, h, { samples: aa ? 4 : 0, depthTexture: d, minFilter: LinearFilter, magFilter: LinearFilter, generateMipmaps: false }); rt.texture.colorSpace = SRGBColorSpace; rt.texture.internalFormat = 'RGBA8'; rt.isXRRenderTarget = true; // finished colours, exactly as on the page
      U.c.value = rt.texture; U.d.value = d; U.px.value.set(1 / w, 1 / h); U.k.value = W > w * 1.02 ? Math.min(0.24, 0.1 + (W / w - 1) * 0.16) : W < w ? 0 : 0.06;
    },
    render(scene, cam, only = 0) {
      if (only < 2) { R.setRenderTarget(rt); cam.layers.set(0); R.render(scene, cam); } R.setRenderTarget(null); if (only === 1) return;
      R.autoClear = false; if (only < 3) R.render(one, eye); if (only !== 2) { cam.layers.set(1); R.render(scene, cam); cam.layers.set(0); } R.autoClear = true;
    },
    get size() { return [rt.width, rt.height]; },
  };
};
