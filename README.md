# Asian American Business Association at GW

This static Astro site is the founder-review build for the Asian American Business Association at the George Washington University.

## Preview locally

Use Node.js 22.23.4 or later and npm 9.6.5 or later.

```sh
npm ci
npm run build
npm run preview -- --host 127.0.0.1
```

Open the local URL printed by Astro. Use `npm run dev` while editing. The production build is in `dist/`.

## Edit site content

Edit `src/data/site.json` for page copy, navigation labels, brand colors, and links. The public routes are `/`, `/about/`, `/events/`, `/leadership/`, and `/join/`. Keep `pages[].slug` aligned with the files in `src/pages/`.

Each page has a `title`, which becomes its only `h1`, a `description` for search results and link previews, a `lead`, and a list of `sections`. Every section has a `title` and a `kind`:

| Kind | Use |
| --- | --- |
| `prose` | Paragraphs listed in `body`. |
| `questions` | Large questions from `items[].title`, each with an optional `meta` label and `text`. |
| `pair` | Two entries of equal weight, such as the officers. An entry may carry `meta`, `text`, an `action`, and a `photo`. |
| `list` | Rows with a `title` and one sentence of `text`. Add `"ordered": true` when the sequence matters. |

A section may also carry an `intro`, a `note`, a `button`, an `action` link, an `id` for direct links, and `"tone": "surface"` for the darker ground.

- When a board role is filled, update the Leadership headline and list, the Home section on open roles, and the count on Join.
- Wherever the six fields appear, keep this order: finance, consulting, technology, marketing, business law, and entrepreneurship.
- To add an officer’s headshot, place the cleared image in `public/images/` and add a `photo` with `src`, `alt`, `width`, and `height` to that officer’s entry.
- The interest form is a Google Form, separate from membership registration. To change the destination, update every matching `href` in `src/data/site.json`. The site itself has no form backend.

Design decisions are recorded in [_design/DESIGN.md](_design/DESIGN.md).

The review build is marked `noindex`. After content and launch approval, set `url` to the approved HTTPS site origin and enable `readyToIndex`.

## Founder review

| Page | Content to confirm or supply |
| --- | --- |
| Sitewide | Whether alumni and employers should have a contact besides Instagram. |
| About | Approval of the founding narrative. |
| Events | Confirmed Spring 2027 dates, venues, and RSVP links, including the election timing. |
| Leadership | Approval of the six role descriptions, and optional headshots. |
| Join | The membership registration link, the attendance requirement, and the $5 dues, which the page describes as proposed. |

## Template attribution

Adapted from [Origin by StaticLaunch™](https://staticlaunch.com/templates/designs/origin/) using the supplied `origin-astro.zip`. The [publisher’s MIT notice](https://staticlaunch.com/license/) covers the starter source. The copyright and permission notice is preserved in [public/origin-license.txt](public/origin-license.txt), which Astro also copies into `dist/`. AABA’s logo is an organizational asset separate from the starter license.

The typeface is [Newsreader](https://github.com/productiontype/Newsreader), served from `public/fonts/` as a Latin subset under the SIL Open Font License. Its license is preserved in [public/fonts/newsreader-license.txt](public/fonts/newsreader-license.txt).
