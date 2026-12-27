# Asian American Business Association at GW

A one-page static Astro site for the Asian American Business Association at the George Washington University.

## Preview locally

Use Node.js 22.23.4 or later and npm 9.6.5 or later.

```sh
npm ci
npm run build
npm run preview -- --host 127.0.0.1
```

Open the local URL printed by Astro. Use `npm run dev` while editing. The production build is in `dist/`.

## Edit site content

Edit `src/data/site.json` for the headline, programs, board roster, contact copy, brand colors, and links. The homepage is the only content page. The four older routes redirect to its corresponding sections. Keep the IDs stable for bookmarks.

- Update the `board.officers` and `board.positions` arrays when a position is filled.
- Portraits are cropped to 4:5 from the top, and closer to square on small laptops. Set `focus` to move the crop left or right and `zoom` to match the size of the heads. Neither changes the image file.
- Keep the fields in this order: finance, consulting, technology, marketing, business law, and entrepreneurship.
- The Google Form records interest, separate from membership registration. All three interest links use `form`. The alumni contact uses `email` for both the displayed address and the mail link.
- Keep the existing `noindex` setting until search indexing is approved. The canonical URL also requires an HTTPS origin in `url`.

See [_design/DESIGN.md](_design/DESIGN.md) for the brand and layout.

## Textures and mark

`cloth.webp`, `paper.webp`, and `aaba-mark.webp` in `public/images/` are generated from code and from `aaba-logo.png`. To change them, edit [_design/materials.mjs](_design/materials.mjs) and run it from the repository root after `npm ci`:

```sh
node _design/materials.mjs
```

The script uses `sharp`, which Astro installs. The original logo file remains the favicon.

## Photography

The decorative [office tower photograph](https://unsplash.com/photos/low-angle-photo-of-city-high-rise-buildings-during-daytime-PhYq704ffdA) by Sean Pollock shows Toronto. The site serves a 1280 × 853 WebP copy locally under the [Unsplash License](https://unsplash.com/license). The burgundy treatment is applied in CSS, so the file itself is unaltered.

## Template attribution

Adapted from [Origin by StaticLaunch™](https://staticlaunch.com/templates/designs/origin/) using the supplied `origin-astro.zip`. The [publisher’s MIT notice](https://staticlaunch.com/license/) covers the starter source. The copyright and permission notice is preserved in [public/origin-license.txt](public/origin-license.txt), which Astro also copies into `dist/`. AABA’s logo is an organizational asset separate from the starter license.

The typeface is [Newsreader](https://github.com/productiontype/Newsreader), served from `public/fonts/` as a Latin subset under the SIL Open Font License. Its license is preserved in [public/fonts/newsreader-license.txt](public/fonts/newsreader-license.txt).
