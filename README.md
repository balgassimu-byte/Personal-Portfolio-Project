# Algassimu Bangura | Personal Portfolio

This portfolio shows my work in web development and introduces my goals as a cybersecurity student.

[Visit the portfolio on GitHub Pages](https://balgassimu-byte.github.io/Personal-Portfolio-Project/)

## Pages and source files

| Page | File | Content |
| --- | --- | --- |
| Home | `index.html` | Introduction, learning interests, and a live GitHub profile summary |
| Projects | `projects.html` | Featured work, project filters, and an interactive Study Planner demo |
| About & Contact | `about.html` | Background, career goals, contact details, and an email draft form |

The three pages share `assets/css/styles.css`. The scripts in `assets/js/` handle project filtering, contact form validation, and GitHub profile data. The Study Planner lives in `homework7/`. The original milestone drafts and wireframes remain in the repository as course history.

## Responsive design and Gestalt principles

- **Proximity.** Each project card keeps its title, description, and skill tags close together. Larger gaps separate the individual cards and sections.
- **Similarity.** Learning and project cards share the same border, heading treatment, and spacing, so readers can recognize related content across pages.
- **Common region.** The contact form places related fields in bordered groups with descriptive legends.

All pages use Poppins for headings and Open Sans for body text. At 768px the navigation shifts into a row and the project cards expand to two columns. At 1024px the About section and contact panel use wider, side-by-side layouts.

## JavaScript interactions

- **Project filters.** Use Tab to reach the filter buttons, then press Enter or Space to select a category. The script uses `querySelector` and a click listener to update the visible cards, selected button, and announced result count. All cards are available before JavaScript loads.
- **Contact form.** Select **Review message** with empty fields to see four field-specific errors and a linked error summary. Correcting a field clears its error. When all fields are valid, the form prepares a draft that you can open and send through your email app. Editing a field clears the old draft.
- **GitHub profile.** The Home page fetches public profile totals and shows an available profile link even if the API request fails.

## Accessibility fixes

- Replaced the original teal Home button background with mint to improve the contrast of the navy label. The logo dot also uses mint on navy.
- Used dark teal focus outlines on light surfaces and mint focus outlines in the navy hero.
- Added a skip link on each page and made its main-content target focusable.
- Associated every contact field with a label, organized the fields with fieldset legends, and linked help and error text to the relevant inputs.
- Added an error summary with links to invalid fields and moved focus to it after a failed submission. Successful validation moves focus to the email draft preview.
- Used native filter buttons with pressed states and a live result count to support keyboard and screen reader use.
- Used text-only rendering in the email preview and invalidated old drafts when any field changed.

## Accessibility verification

Chromium viewport checks passed on all three portfolio pages at 320px, 768px, and 1200px. Each page fit the viewport without horizontal scrolling, and the layout changed at both breakpoints. Keyboard checks covered the skip links, category buttons, Study Planner link, empty submissions, error-summary links, invalid email, error clearing, and draft preview.

Axe reported zero violations on all three initial pages at 320px and 1200px and on the empty, invalid-email, and valid-draft form states. Key contrast ratios include white on navy (12.46:1), navy on mint (7.81:1), slate on the contact background (5.40:1), dark teal on the contact background (5.70:1), and error red on white (8.14:1).

| Page | WAVE report |
| --- | --- |
| Home | [Open Home report](https://wave.webaim.org/report#/https://balgassimu-byte.github.io/Personal-Portfolio-Project/) |
| Projects | [Open Projects report](https://wave.webaim.org/report#/https://balgassimu-byte.github.io/Personal-Portfolio-Project/projects.html) |
| About & Contact | [Open About & Contact report](https://wave.webaim.org/report#/https://balgassimu-byte.github.io/Personal-Portfolio-Project/about.html) |
