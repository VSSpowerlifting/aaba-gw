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

Edit `src/data/site.json` for page copy, navigation labels, brand colors, imagery and links. The public routes are `/`, `/about/`, `/events/`, `/leadership/`, and `/join/`. Keep `pages[].slug` aligned with the files in `src/pages/`.

- Add approved content in a page’s `sections` array. Each section has a `title`, an optional `intro` and `items` with `title`, `text` and an optional `href`. Use `editorial` for a list, or `gallery` for the template’s three-column layout. The page’s `empty` message disappears when a section has entries.
- To add a photo, place the cleared image in `public/images/` and add a `photo` with `src`, `alt`, `width` and `height` to the page or section item. A page photo takes the place of the logo when both are configured.
- To activate the Join button, add the approved membership URL or email in `action.href`, supply `action.label`, and update the page’s membership copy. There is no form backend.

The review build is marked `noindex`. After content and launch approval, set `url` to the approved HTTPS site origin and enable `readyToIndex`.

## Founder review

| Page | Content to confirm or supply |
| --- | --- |
| About | Approved mission, founding context, and any affiliations the association wants to state publicly. |
| Events | Confirmed event titles, dates and times, venues, and RSVP links. |
| Leadership | Current roster and officer titles, with any approved bios and headshots. |
| Join | Eligibility, how to join, current deadlines if any, and an official registration link or public contact. |
| Sitewide | Approved hero or event photographs with permission to publish, captions and credits. The supplied crimson logo fills the Home and About image slots in this review. |

## Template attribution

Adapted from [Origin by StaticLaunch™](https://staticlaunch.com/templates/designs/origin/) using the supplied `origin-astro.zip`. The [publisher’s MIT notice](https://staticlaunch.com/license/) covers the starter source. The copyright and permission notice is preserved in [public/origin-license.txt](public/origin-license.txt), which Astro also copies into `dist/`. AABA’s logo is an organizational asset separate from the starter license.
