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

- Add approved content in a page’s `sections` array. Each section has a `title`, an optional `eyebrow` and `intro`, and a `kind`: `prose` sets the paragraphs listed in `body`; `editorial` lists `items` with a `title`, optional `meta` label, `text`, and `href`; `ledger` sets short entries in two columns; `notes` sets compact question-and-answer entries; and `gallery` keeps the template’s three-column layout. A section may also carry a `note` and an `action` link, and a page may end with a `callout`.
- The `status` line in the footer states the association’s registration standing. Revise it when GW recognition is confirmed.
- To add a photo, place the cleared image in `public/images/` and add a `photo` with `src`, `alt`, `width` and `height` to the page or section item. A page photo takes the place of the logo when both are configured.
- The “Express Interest” buttons link to the AABA Interest Form, a Google Form that is separate from membership registration. To change the destination, update every matching `action.href` in `src/data/site.json`. The site itself has no form backend.

The review build is marked `noindex`. After content and launch approval, set `url` to the approved HTTPS site origin and enable `readyToIndex`.

## Founder review

| Page | Content to confirm or supply |
| --- | --- |
| Sitewide | Registration status with GW Student Involvement, a public contact, and the Instagram and RevConnect links. |
| About | Approval of the founding narrative, and a point of contact for alumni, employers, and sponsors. |
| Events | Confirmed Spring 2027 dates, venues, and RSVP links, including the election timing. |
| Leadership | Biographies, majors, graduation years, LinkedIn links, and headshots; Benjamin Yang’s final title; whether Mentorship and Alumni Relations are one committee or two. |
| Join | The formal registration link once GW recognition is confirmed, the attendance requirement, and confirmation of dues once the constitution is approved. |

## Template attribution

Adapted from [Origin by StaticLaunch™](https://staticlaunch.com/templates/designs/origin/) using the supplied `origin-astro.zip`. The [publisher’s MIT notice](https://staticlaunch.com/license/) covers the starter source. The copyright and permission notice is preserved in [public/origin-license.txt](public/origin-license.txt), which Astro also copies into `dist/`. AABA’s logo is an organizational asset separate from the starter license.
