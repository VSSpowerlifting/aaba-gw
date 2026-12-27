# AABA design notes

Open with the association’s purpose and the Spring 2027 invitation. Use a single scrolling page with short program descriptions, the officers and open roles, and distinct contact options for students and professionals.

## Identity

The site is made like a bound book. Burgundy cloth covers the opening and the close, and the pages between them are cream paper. The weave and the paper grain are quiet tiles that change the tone of a color without adding a new one. Keep the four existing colors.

The AABA mark is set in cream directly on the cloth. The version on its own burgundy field remains the favicon.

A photograph of office towers is printed into the cover in a single ink, behind the headline. The towers rise to the right, and the left side stays clear for text. On phones they stand at the foot of the cover. Keep the photograph decorative. It has no implied connection to GW or an AABA event. See the README for the source and license.

## Typography and layout

Use Newsreader throughout. Size and position establish the hierarchy, without small labels above headings. Underlines indicate links, and solid blocks are reserved for the interest form.

Programs and open positions share one pair of columns, five parts to seven, with hairlines between entries.

The founders’ portraits are the same size and meet at the center of the page. Each biography sits on the outer side of its portrait, with the two names on the same line. Below 1280 px, where that column would be too narrow to read comfortably, the text moves beneath the portraits. They remain side by side and grow no taller than 576 px, so they fit a laptop screen. On phones each founder is stacked, portrait first. Keep the two profiles equal in size and treatment. The open positions follow in the same section, with the interest form beside the list. They have their own anchor, `#open-positions`, so the opening can link past the profiles.

Native details elements make the responsibilities available by touch or keyboard without client-side scripts.

## Motion

The opening is the one staged moment: the towers print upward into the cloth while the text settles. Farther down, program rules draw across and the portraits open from the center as they scroll into view. Roles unfold when selected.

All of it is CSS. Text below the opening is never hidden by an animation, and visitors who ask for reduced motion see the finished page. Browsers without scroll-driven animation also show the finished page. Avoid loops, parallax, and entrances on every section.

## Copy

Prioritize the association’s Asian American focus and its professional programs. Describe spring plans without inventing dates or partners. Distinguish interest from enrollment. Keep instructions short and avoid repeating the list of positions.
