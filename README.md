# Helynx website

A static site. No server and no build step needed to publish it.

## Publish on GitHub Pages

1. On GitHub, create a new **public** repository, for example `helynx`.
2. Choose **uploading an existing file**, then drag in everything inside this folder (`index.html` must sit at the top level, not inside another folder). Commit.
3. Open **Settings > Pages**. Under "Build and deployment", set Source to **Deploy from a branch**, Branch to **main** and folder to **/ (root)**. Save.
4. After a minute or two the site is live at `https://YOUR-USERNAME.github.io/helynx/`.

Or from a terminal, inside this folder:

```
git init -b main
git add .
git commit -m "Helynx website"
git remote add origin https://github.com/YOUR-USERNAME/helynx.git
git push -u origin main
```

## Pages

- `index.html`: the company website. Services, the city, work, how you work, games, founders, questions and the message form.
- `city.html`: "Explore our city". The 3D city as a guided tour, and as a game where the visitor runs as the robot lynx and finds 12 cores. `city.html#play` starts the game at once.
- `projects.html`, `games.html`, `about.html`, `404.html`. `contact.html` sends visitors to the form.

## Add your projects, games, photos and contact details

1. Open `editor.html` in your browser (double-click it, or visit `/editor.html` on your live site).
2. Add projects and games, drop in pictures, fill in your contact details and founders. Pictures are resized for you.
3. Press **Download content.js**.
4. In your GitHub repository choose **Add file > Upload files**, drop that `content.js` in and commit. It replaces the old one.

The editor only makes a file on your own computer, so nobody can change your site with it. Tick "Show on a big screen in the 3D city" for your best projects (10 now, up to 14); the others show on the Projects page and in the row on the home page.

Other text is in the `.html` files. Colours and layout are in `style.css` (menu, windows), `film.css` (home page) and `pages.css` (the other pages).

## How it is built

- Home page: `home.js`, `home.css`. Films: `lynx-night.mp4` (used in both looks), `city-day.mp4`, `city-night.mp4`, and a smaller one of each for phones (`-m`).
- City: `city.js`, `city.css`, `city-d.js` and `city-m.js` (building fronts), `robot-d.js` and `robot-m.js` (the lynx). `-d` is for strong computers, `-m` for the rest. Each device is tested while the city loads, and the sharpness follows the frame rate.
- `day.css` holds the day and night look. The button in the menu changes it, and the choice is kept.

## Project pictures

The `work-*.webp` files. The websites are photos of the real sites. `work-network`, `work-data`, `work-fingerprint`, `work-cctv` and `work-automation` are example screens drawn for this site; replace them with your own photos in `editor.html` when you have them.

## Logo files

`assets/helynx-logo.svg` (full), `assets/helynx-mark.svg` (lynx only), `assets/helynx-wordmark.svg` and `helynx-wordmark-dark.svg` (name only).

## If you move to your own domain

Replace `https://ranganakavindya-crypto.github.io/helynx/` in the `.html` files, `sitemap.xml` and `robots.txt`.

## Credits

The film was supplied by Helynx and enlarged. The daytime sky in it comes from a photo of Colombo by Zoshua Colah on Unsplash (free licence). The city, its lynx and three of the game pictures were modelled for Helynx. The camera pictures in `work-cctv.webp` are free Unsplash photos by Zoshua Colah, Dmitriy Sarychev, Albert Stoynov, Simon Kadula and Compagnons. Font: Saira, SIL Open Font License, see `fonts/`.
