# sangyu-chen.com rebuild spec

Rebuild Sangyu Chen's portfolio on a current stack, using the approved design in `reference/`.
Audience: people hiring for design engineer, growth and PM roles. They should understand who she is and reach a relevant project within about 30 seconds.

Read this whole file before writing code. Work through section 11 one phase at a time and stop after each phase so Sangyu can review.

## 0. What is in this folder

| Path | What it is |
|---|---|
| `SPEC.md` | This file. It wins if anything here conflicts with the reference files. |
| `reference/home.png`, `work.png`, `play.png` | What each page looks like at 1360 px wide. The form values in About show a fallback serif in these pictures: the real font is Gaegu. |
| `reference/*.reference.html` | Exact markup, inline styles, copy and behaviour. They use a prototype runtime (`x-dc`, `sc-for`, `{{ }}`, `support.js`) and will not run on their own. **Read values and logic from them. Do not copy the runtime or its syntax.** |
| `components/WindChime.tsx` | Finished component for the hero, type-checked and tested in React 19. Use it as is. |
| `assets/chime/` | Glass bell and its shadow, with real transparency. Copy to `public/chime/`. |
| `assets/projects/` | Project pictures cropped from screenshots. **Placeholders only**: replace with the originals from the old repo (section 7). |

## 1. Current site

- Create React App, React 18.3.1, client-rendered only. The HTML contains no content, so search engines and link previews see an empty page.
- One JavaScript bundle of about 1.25 MB before compression.
- Hosted on GitHub Pages with the custom domain `sangyu-chen.com`. Deep links rely on the `404.html` redirect script for single-page apps.
- Adobe Fonts kit `mml4sme` (futura-pt).
- Every page has the same title, `SANGYU CHEN`.
- Routes: `/`, `/about`, `/project`, and 11 project pages at the root, such as `/rice`.

Before changing anything, inspect the old repo and confirm: how it deploys (branch or Action), where `CNAME` lives, and where media files are kept. Tell Sangyu if any of this differs from the list above.

## 2. Stack

| Area | Decision | Why |
|---|---|---|
| Framework | Next.js 16 (App Router), React 19, TypeScript strict | Pre-rendered pages, and the same tools she already used at zant. |
| Output | `output: "export"`, `trailingSlash: true`, `images.unoptimized: true` | Fully static, so it stays on GitHub Pages with no domain change. |
| Styling | Tailwind CSS 4, tokens in `@theme` | One source for colours and type. |
| Content | Typed data in `content/*.ts`, long text in MDX | Adding a job or project means adding a file, not editing components. |
| Fonts | `next/font/google`: Jost 400/500/600, Gaegu 700 | Self-hosted at build time. Remove the Adobe kit. |
| Animation | CSS and `requestAnimationFrame` | No animation library is needed. |
| Package manager | pnpm | |
| Deploy | GitHub Actions to GitHub Pages | |

Install the latest patch of each at build time; do not pin versions from memory. No server features (API routes, server actions, middleware, `redirects()` in the config): they do not work with a static export. Do not add a UI kit, CMS, state library or analytics without asking.

## 3. Rules from Sangyu

These were decided during design. Do not "improve" them.

1. **No eyes, faces or mascots** anywhere in the interface.
2. **Pink is an accent only**, never a page or section background.
3. **Work cards**: warm paper colour, with tint only near the bottom edge. Never a pure white card, never a full-colour card, never a strong gradient.
4. **Greens must not lean yellow.** Baby yellow appears only in small details.
5. The bell is transparent glass. **What hangs below it is paper**, not glass.
6. Footer beads are white.
7. The role line is Sangyu speaking: "I'd love to be your". Never "hiring".
8. Quiet page, small lively moments. If unsure, leave it out.
9. No emoji in the interface.

## 4. Design tokens

### Colour

```css
@theme {
  --color-cream: #FFF6EB;      /* page background */
  --color-ink: #2A1712;        /* text, lines, selected buttons */
  --color-paper: #FFFBF4;      /* cards, photo frames */
  --color-glass: #BFDDEA;      /* main colour: footer, checks */
  --color-glass-soft: #E1EFF4; /* unselected buttons, empty photo */
  --color-mint: #C6E5CD;       /* first check strip, pegs */
  --color-pink: #FFADD0;       /* pegs, cursor flower */
  --color-pink-deep: #FF97C3;  /* About flower, current-page dots */
  --color-butter: #FFF0AE;     /* flower centres, highlights, pegs */
  --color-thread: #8D6A58;     /* strings only */
  --color-link-hover: #A3295C;
}
```

Card tint, bottom edge only, `background-size: 100% 112%`:

| Card | Gradient | Dotted line |
|---|---|---|
| Pacagen | `#FFFBF4 62%, #F1F6F5 78%, #D6EAF1 100%` | `#8FC3D8` |
| MEandMine | `#FFFBF4 62%, #FFF1F2 78%, #FFDCE8 100%` | `#F39DBF` |
| zant | `#FFFBF4 62%, #F2F7EF 78%, #D8EEDC 100%` | `#92CAA0` |

The next jobs reuse these three in order.

### Type

Jost for everything. Gaegu 700 only for the values in the About form.

| Use | Size | Weight | Line height | Tracking |
|---|---|---|---|---|
| Home headline | `clamp(44px, 6.3vw, 86px)` | 500 | 1 | -0.03em |
| Work and Play page title | `clamp(56px, 7vw, 96px)` | 500 | 1 | -0.03em |
| Section title | 52px | 500 | 1 | -0.02em |
| Job name (Work page / card) | 46px / 38px | 500 | 1.05 / 1.1 | -0.02em |
| Lead text | 23 to 25px | 400 | 1.4 | 0 |
| Body | 19px | 400 | 1.45 | 0 |
| Small | 16 to 17px | 400 | 1.35 to 1.6 | 0 |

Section titles are lowercase. Labels sit in parentheses, `(websites) (tools)`, as plain text rather than pills.

### Space and shape

- Content width 1240px, side padding `clamp(20px, 4.4vw, 60px)`.
- Section spacing about 112 to 128px. Grid gap 28px.
- Radius: cards and pictures 24px, buttons 22px, hung photos 0.
- Card shadow `0 14px 34px rgba(84,110,124,.13)`. Photo shadow `0 12px 28px rgba(96,84,70,.15)`.
- Check strip: two rows of 40px squares, 80px tall.

## 5. Routes

| Route | Page |
|---|---|
| `/` | Home: hero, work, play, about, footer |
| `/work/` | All jobs |
| `/play/` | All 11 projects. This is also "see all" on Home. |
| `/play/[slug]/` | Project detail |
| `/work/[slug]/` | Job case study. Build the template, generate only entries with `published: true`. |
| `404` | "Nothing hanging here." with links to Home and Play |

**Old links must keep working.** They are on her resume, LinkedIn and itch.io. For each old route below, emit a small static page with a canonical link, `<meta http-equiv="refresh">` and a visible link to the new address:

`/project` to `/play/`, `/about` to `/#about`, and `/solo-pong`, `/sketch-booth`, `/readme`, `/unlock`, `/olivias-room`, `/dream`, `/rice`, `/seeing-sound`, `/clouck`, `/flow`, `/pancake` each to `/play/<same slug>/`.

**Navigation** is the same on every page: name on the left (goes Home), `(work) (play) (about)` on the right, where about goes to `/#about`. Sticky, cream background. The current page gets a dotted `pink-deep` underline and `aria-current="page"`. The prototype shows `(home)` instead of `(about)` on two pages; ignore that.

## 6. Components and behaviour

**WindChime**: provided. Put it in the hero, max width 400px. Idle breeze, stronger when the pointer passes, rings and flips to the next strip on click: (websites), (games), (odd clocks). Sound only ever plays from a click. It pauses off screen and holds still with reduced motion.

**RoleLens**: the line "I'd love to be your" followed by `(design engineer) (growth person) (PM)`. Default is design engineer.
- Changes the sentence for each job on Home and Work. On Work it also highlights the matching list items in `butter`.
- Stored in the URL as `?role=design-engineer|growth|pm`, updated with `history.replaceState`, so Sangyu can send a link that opens on the right role. Unknown values fall back to the default.
- The static HTML renders the default role. Read the URL after mount so hydration does not mismatch.
- Links between Home and Work keep the current role.

**WorkCard** (Home): ticket shape with a notch at the top centre and one at each end of the dotted line, dotted line drawing on top. The drawings are inline SVG in `home.reference.html`: browser, game controller, phone. On hover the tint rises slightly over 0.7s.

**Clothesline** (Play): project photos hung on a string.
- Grid of `minmax(270px, 1fr)` with no column gap. Each cell draws its own sagging piece of string, so the pieces join across a row.
- Peg colours repeat: glass, pink, mint, butter. Each photo tilts between -1.5 and 1.5 degrees, using the fixed values in the reference.
- On hover or keyboard focus the photo sways once, over 1.8s, from the string.

**Play controls**: filters `(all 11) (web 6) (games 2) (physical 4)`, and a view switch between "on the line" and "as a list". Compute the counts from the data. RICE!! counts as both a game and a physical project. Store both choices in the URL as `?kind=` and `?view=`.

**PetalCursor**: a small pink flower that trails the pointer and grows over links and buttons. Decoration only: keep the normal cursor, `pointer-events: none`, `aria-hidden`. Do not mount it for touch or reduced motion. Stop its loop when it settles.

**CheckStrip** (mint or glass), **BeadString** (white, footer), **SiteFooter**: "(say hi)" opens an email to `sangyuc2001@gmail.com`; LinkedIn `https://www.linkedin.com/in/sangyu-chen/`; GitHub `https://github.com/sysy2001`.

**About**: photo in a frame with a pink peg, short text, and the form card with a flower sticker.

## 7. Content

### Missing content must never show

The prototype contains placeholders such as `[YOUR NUMBER]` and "Your photo". In the build:

- `result`, `photo` and `screenshot` are optional fields.
- No `result`: hide the whole line.
- No `screenshot`: show that job's dotted line drawing in the frame.
- No `photo`: hide the frame and let the text take the space.
- Add `pnpm check:content`, run in CI. It fails if the built HTML contains `[YOUR`, `[WHAT`, `Your photo` or `lorem`.

Never invent metrics, quotes, dates or responsibilities. Leave the field empty and list it for Sangyu.

### Types

```ts
type Role = "design-engineer" | "growth" | "pm";

interface Job {
  slug: string; company: string; title: string; years: string;
  tags: string[];
  summary: Record<Role, string>;
  did: { text: string; roles: Role[] }[];
  result?: string;
  screenshot?: { src: string; alt: string };
  art: "browser" | "controller" | "phone";
  tint: "glass" | "pink" | "mint";
  published: boolean;           // has a case study page
}

interface Project {
  slug: string; title: string; date: string; year: number;
  kinds: ("web" | "games" | "physical")[];
  tags: string[]; line: string;
  role?: string; collaborators?: string[]; honours?: string[];
  link?: { label: string; href: string };
  cover: { src: string; alt: string; position?: string };
}
```

Take all job copy, including the three role versions and which list items match each role, from `work.reference.html` (`renderVals`). Take the short project lines from `play.reference.html`.

### Projects to migrate

Order on the Play page is the order below. Body text comes from the old components. Media names are from the live site without their hashes.

| Slug | Date | With | Her role | Media | Link |
|---|---|---|---|---|---|
| readme | Feb 2025, ongoing | solo | | draggable-demo.mp4, star.png, unfolding.png, star-demo.mp4, dots.mp4, rain.mp4 | |
| flow | May 2025 | solo | | flow.mp4 | https://www.notion.so/sangyu-chen/Final-Project-Documentation-Sangyu-1e98a61f6bb7805b8514ca5b9762fea0 |
| clouck | Oct to Dec 2024 | solo | | clouck-video-new.mp4, clouck-pic1.jpg, clouck-pic2.jpg, clouck.mp4 | |
| rice | Mar to May 2024 | Isabel Wu, Steve Sun, Max Sun | Game/Unity development, C# programming | rice-vid.mp4, rice-pic1.jpg, rice-pic2.jpg, controller.jpg | https://sangyu-chen.itch.io/rice |
| sketch-booth | Mar to May 2024 | Shun Huang, Iris Wu | Web development, backend development | sketchbooth.mp4, sketch2.jpg | https://github.com/sysy2001/sketch-booth |
| dream | Apr to May 2024 | solo | | journal.mp4 | https://sangyu-chen.itch.io/dreamjournal |
| unlock | Feb to Mar 2024 | solo | | unlock.mp4, unlock-search.png, unlock-end.png | https://sangyu-chen.itch.io/unlock |
| pancake | Feb 2024 | solo | | pancake.mp4 | https://mixand-match-sangyuc2001.replit.app/ |
| solo-pong | Oct to Dec 2023 | Pien Shyu | Circuit design, interaction design, Arduino programming | solopong-vid.mp4, pong-prototype.mp4, prototype.mp4 | |
| olivias-room | Nov to Dec 2023 | Sonny Yan | 3D graphics developer, interaction programmer | olivia-room.mp4 | |
| seeing-sound | Oct to Nov 2023 | solo | | sound1.mp4, sound2.mp4 | https://sysy2001.github.io/AudioVisual/ |

Honours: RICE!! "Accepted for MAGFest 2025 and alt.ctrl.GDC 2025"; Clouck "Exhibited at HSNY, Dec 2024 to Jan 2025".

Always credit collaborators on the detail page. Check that every external link still opens, and report dead ones instead of removing them.

Fix these errors while migrating: the Unlock page is titled "Sketch Booth"; "converenge" should be "convergence" (Solo Pong); "isomatric" should be "isometric" (Olivia's Room).

### Project detail page

There is no mockup for this page. Compose it from existing pieces:

1. Title, one-line summary, then date, role, collaborators and link in a dotted-line list.
2. Main video or picture at full content width, radius 24px.
3. Body text in one column, at most 640px wide, with media between paragraphs and captions kept.
4. Links to the previous and next project, shown as two hung photos.

### Job case study page

Same layout, with these headings: the problem, what I did, a decision I made, what changed. Leave all three jobs `published: false` until Sangyu supplies the text and confirms the company allows it. Unpublished jobs have no link.

## 8. Responsive

The desktop layout was reviewed. **Phone was not**, so treat this as the requirement and show Sangyu screenshots.

- Check at 360, 390, 768, 1024, 1360 and 1920px. No sideways scrolling at any width.
- Below about 900px the hero stacks: text first, chime under it, at most 280px wide.
- Work cards go to one column. Clothesline goes to two columns if each photo is at least 150px wide, otherwise one.
- Work page rows stack with the picture first, every time.
- RoleLens wraps onto a second line. Touch targets are at least 44px.
- Hover effects also need a focus version. Nothing may be reachable by hover only.

## 9. Quality

**Accessibility**: WCAG 2.2 AA. One `h1` per page. Visible focus ring. Buttons use `aria-pressed`. Everything decorative is `aria-hidden`. Real alt text on pictures. With `prefers-reduced-motion`, nothing moves by itself and videos do not autoplay.

**Media**
- Convert pictures at build time with a `sharp` script to AVIF and WebP at 640, 1280 and 1920px, served through `srcset`. Set width and height to avoid layout shift. Lazy-load below the fold.
- Re-encode video to H.264 MP4, at most 1280px wide, no sound track unless it matters, with a poster frame. `preload="none"`; play muted only while visible. Seeing Sound keeps its sound and visible controls.

**Targets on the production build, mobile Lighthouse**: Performance 90+, Accessibility 100, Best Practices 95+, SEO 100. LCP under 2.5s, CLS under 0.05. First-load JavaScript on Home under 150 KB compressed.

**SEO and sharing**: own title and description per page, canonical URLs, `sitemap.xml`, `robots.txt`, favicon from the pink flower, and a 1200x630 share image per page. All text must be in the HTML with JavaScript off.

## 10. Structure and deploy

```
app/            layout, pages, not-found, legacy redirect pages
components/     WindChime, RoleLens, WorkCard, Clothesline, PetalCursor, ...
content/        jobs.ts, projects.ts, play/*.mdx, work/*.mdx
lib/            role and filter helpers
scripts/        images.mjs, check-content.mjs
public/         chime/, media/, CNAME
```

- Build on a new branch. Do not touch the live deployment until Sangyu approves phase 5.
- CI on every push: typecheck, lint, build, `check:content`, and a link check on `out/`.
- Deploy with the official GitHub Pages actions. `out/` must include `CNAME` (`sangyu-chen.com`) and `.nojekyll`.
- Tag the last Create React App commit `legacy-cra` so going back is one step.

## 11. Phases

Stop at the end of each phase, report what was done and what is unclear, and wait.

**Phase 1. Foundation.** Inspect the old repo and report. Set up the project, tokens, fonts, layout, navigation, footer and CI.
Done when: `pnpm build` exports, and an empty Home shows the correct header and footer at 390 and 1360px.

**Phase 2. Home.** Hero with WindChime, work cards with RoleLens, play grid, about.
Done when: Home at 1360px matches `reference/home.png`, `?role=growth` opens on growth, and no placeholder text appears.

**Phase 3. Work and Play.** Both pages, filters, list view, URL state.
Done when: they match the reference pictures, the filters work by keyboard, and the list view has been shown to Sangyu, since it was never reviewed visually.

**Phase 4. Project pages.** Migrate all 11 with original media, then the old-link pages.
Done when: every old URL reaches the right page, all collaborators are credited, and the three errors above are fixed.

**Phase 5. Polish and launch.** Phone pass, media, SEO, Lighthouse, then launch after approval.
Done when: section 9 targets are met on the exported build and Sangyu has approved a preview.

## 12. Waiting on Sangyu

None of this blocks phases 1 to 4.

- [ ] One result each for Pacagen, MEandMine and zant
- [ ] One screenshot per job, with confirmation that it may be public
- [ ] Portrait photo, 4:5
- [ ] Read through the English copy, especially the role versions
- [ ] Dark mode: the old site has a switch, the new design does not. This spec leaves it out.

Out of scope: dark mode, blog, CMS, contact form, analytics, Chinese version.
