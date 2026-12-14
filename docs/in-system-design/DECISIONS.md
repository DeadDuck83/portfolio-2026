# Decisions

How the In-System Design build got to where it is. One entry per decision, newest
at the bottom of each section. Read this before changing anything the guide or a
prompt says, so a later session doesn't undo a choice that was made on purpose.

Each entry: **Decision**, **Why**, **Status** (Done, Agreed, Proposed or Open), and
where it came from. "Derek" means Derek said or approved it. "Claude Code" means his
local Claude Code chose it and Derek didn't object.

Drafted 2026-11-19 from build-log-notes.md, gaps.md, prompts-revised.md and the
chat about the guide. Where the files kept by Claude Code say something different,
they win: tell Derek and fix this file. Checked against those three files and GUIDE.md by
Claude Code on 2026-11-19. Everything that names Step 3 or Prompts J to P matches
GUIDE.md. Two "Scope and governance" entries (WCAG 2.2 AA at the component level,
and heavy token use in Figma) come only from the chat and couldn't be checked.

---

## How the work is run

### Code is the source of truth, not the guide's counts
- **Decision:** check every prompt against the live code before running it. Prompts
  A, B and C were rewritten from the code (see prompts-revised.md).
- **Why:** the guide was written from a word count. Nothing imports solidCta or the
  eyebrow pattern, and chip is only used by two files nothing renders. Derek:
  "Running it as written could build components we no longer use."
- **Status:** Done (Moves 5 to 7).

### Exact pixel diffs, plus style and layout checks
- **Decision:** every visual check is an exact pixel diff (no tolerance), backed by a
  computed-style compare and a layout compare where pixels can't tell a move from a
  change.
- **Why:** a 0.1 tolerance called the header hover bug "identical" (the exact diff
  found 331 pixels). The film grain makes a moved button look changed, and text
  redrawn after a shift never lines up again.
- **Status:** Done. Use it for every move that touches the site.

### Switch one place at a time, Derek approves each change
- **Decision:** after each place switches, show every page that changed with before
  and after shots, and Derek approves each difference.
- **Why:** Derek's addition to Prompt B, so an intended change gets his sign-off
  instead of being waved through as "matches the hero".
- **Status:** Agreed. Applies to Prompts B, C and Step 3 (Prompts K and L).

### Stage commits by name
- **Decision:** commit by naming files, never `git add -A`.
- **Why:** keeps the untracked Rive file (`public/background/squares_v1.riv`) out of
  the repo. It's hidden with `.git/info/exclude`, not committed.
- **Status:** Done since Move 5.

### Dependency warnings wait for their own branch
- **Decision:** leave `npm audit` advisories alone during this work (13 as of Move 8,
  9 before it).
- **Why:** changing dependencies mid-refactor means "nothing moved" can't be proven.
- **Status:** Open. Fix on a separate branch after this one merges.

### Pushing the branch doesn't deploy derekjmoore.com
- **Decision:** keep pushing `feature/design-system-foundation` as a backup. Cloudflare
  builds every branch push, but branch builds run `npx wrangler versions upload`,
  which uploads a version without deploying it. Only `main` runs `npx wrangler deploy`.
- **Why:** each pushed tip from `87c0522` on got a "Workers Builds: portfolio-2026"
  check on GitHub with a Version ID and no Preview URL, and after all of them the live
  site still served main's build (`index-74ec8GQs.js`, the file a local build of
  `a987ef8` makes; the branch builds `index-DWaJDR4d.js`). Derek checked the Cloudflare
  dashboard on 2026-11-19: "The dashboard's non-main command is the Version command:
  npx wrangler versions upload (Deploy command for main is npx wrangler deploy)."
- **Status:** Done. Earlier notes ("builds main only", "no check runs") were wrong:
  branches are built, just not deployed.

### No Version URLs for now
- **Decision:** `preview_urls` stays `false` in `wrangler.jsonc`, so an uploaded branch
  version has no workers.dev link of its own.
- **Why:** the project deploys straight to production, and Cloudflare's docs say
  disabling Version URLs "disables routing to Version URLs and aliased Version URLs".
  Derek: false "for now". Turning it on would give each branch version a link to check
  before merging.
- **Status:** Agreed for now.

---

## Tokens (Move 5)

- **Decision:** two layers in tokens.ts, primitive and semantic, with a generated
  tokens.css imported once in src/main.tsx and a test that fails when it's stale.
  **Why:** without the import the site never reads its own variables, and Figma's
  code syntax would point at nothing. **Status:** Done (`5296baa`).
- **Decision:** palette names umber, sand, olive, forest and stone; alpha names like
  `sand100A08` / `--sand-100-a08`. **Why:** Claude Code's naming. **Status:** Done, no
  objection from Derek.
- **Decision:** `paper` stays JS-only and out of tokens.css. **Why:** only the
  unrendered About journey reads it. **Status:** Done.
- **Decision:** `layout` isn't aliased. **Why:** a `clamp()` isn't a raw value, and
  Figma variables can't hold it either. **Status:** Done. In Move 15, `maxWidth` went
  into Figma as an unaliased value and `sidePad` was left out (see "Figma variables").
- **Decision:** the generator strips types with the TypeScript compiler already in
  the project. **Why:** Node 20 can't run TypeScript directly. **Status:** Done.

## Button (Move 6)

- **Decision:** one `src/ui/Button.tsx` with `variant` (solid, outline) and `size`
  (default, compact), CSS states instead of the JS hover, and a class-name helper
  for EmailLink and Link. **Why:** the site drew the same button three ways, and the
  JS hover can't do `:focus-visible`, ignored Pause motion and had a colour bug.
  **Status:** Done (`18cc772`).
- **Decision:** EmailLink gets a `plain` prop (on by default). **Why:** its inline
  reset beats any class, and the hero's "Copy email" link depends on that reset.
  **Status:** Done.
- **Decision:** Derek approved all six resolved differences (email button border,
  compact size from the case-study header, one focus ring, eased hover on Contact and
  headers, About rail respects Pause motion, header hover bug fixed). **Status:** Done.
- **Decision:** focus-ring contrast check before committing. **Why:** Derek asked.
  **Result:** 19 of 19 pass, worst 6.90:1 against 3:1. **Status:** Done.
- **Decision:** two new tokens for the buttons: `border.control` (`sand100A15`, the
  outline border) and `colors.accentWash` (`olive500A14`, the outline hover fill).
  **Why:** Prompt B allowed no new hex or rgba values outside tokens. **Status:** Done.
- **Decision:** the easing curve stays a literal in Button.css. **Why:** there are no
  motion tokens yet, and Prompt B only asked for colours to come from tokens. Figma
  can't store easing, so a motion token would be code-only. **Status:** Open as a
  motion-token gap.

## Chip and Eyebrow (Move 7)

- **Decision:** Eyebrow at .68rem, not .70rem. **Why:** it's the chapter labels' size
  (5 uses per case study); .70 pushed the subtitle of PLMC's "Two users" heading onto
  its own line on phone. Derek approved the cost: the case-study hero line shrinks,
  so every case study moves up 1 to 3px below it (17px on Bexa's phone layout, where
  "Case study 02" now wraps onto two lines instead of three). **Status:** Done
  (`56bca7b`).
- **Decision:** Eyebrow comes from the chapter labels and the "Case study 04" line,
  not the guide's "/ Section" label, which no longer exists. **Status:** Done.
- **Decision:** Chip takes `as="li"` so the About rail keeps its list markup.
  **Status:** Done.
- **Decision:** leave `patterns.ts`, `WorkList.tsx` and `AboutJourney.tsx` in place.
  **Why:** AboutJourney belongs to the Rive About journey, which may come back.
  Deleting is a separate decision. **Status:** Kept as Unused for now (see
  "COMPONENTS.md (Move 20)").
- **Decision:** log the three missed buttons (ContextPanel toggle, collage open and
  Close, phone Menu) to fix after Storybook. **Why:** Derek: "Log the three missed
  buttons (Tidy it up toggle, collage open and Close, phone Menu) as a gap to fix
  after Storybook." **Status:** Agreed; logged in gaps.md (now in GAPS.md, since
  2026-11-20), and in Prompts K and L.

## Storybook (Move 8)

- **Decision:** install docs and a11y only, no test feature, telemetry off, with
  explicit installer flags. **Why:** the default would have rewritten the test setup
  that has been the gate for every move, and the installer answers its own prompts
  when it detects Claude Code. **Status:** Done (Storybook 10.6.7, commit "Install
  Storybook", approved by Derek).
- **Decision:** delete two unused React imports in Storybook's sample files.
  **Why:** they broke `npm run build`, which would have broken the Cloudflare deploy
  on push. **Status:** Done (before anything was pushed).

## Storybook stories (Move 9)

- **Decision:** the preview loads tokens.css and global.css in the site's order, copies
  index.html's font preconnects into preview-head.html, and takes its default
  background from `colors.bg` in tokens.ts. **Why:** the fonts come from global.css's
  `@import`, and a token avoids a second copy of `#1a1712`. **Status:** Done.
- **Decision:** each component's "when to use" text lives in its own JSDoc, with an
  `@import` tag. **Why:** the MCP server reads the component's JSDoc, not the story
  file, and without the tag the manifest invents `import { Button } from 'portfolio'`.
  **Status:** Done, but the tag had no effect until the engine change under "Docs import
  snippets" below.
- **Decision:** Storybook uses `react-docgen-typescript`, and Button's allowed values are
  written out as unions. **Why:** the default docgen dropped Button's props, which are
  imported from buttonClass.ts, and an alias showed as `ButtonVariant` instead of its
  values. Costs a slower manifest (about 1.2s instead of 19ms). **Status:** Done.
- **Decision:** the click and keyboard test lives in its own Keyboard Focus story.
  **Why:** a play function that clicks leaves the Solid story opening with its focus
  ring showing. **Status:** Done.
- **Result:** every story's computed styles match the same element on the live site in
  every state; the Accessibility panel reports 0 violations on all 8 stories; the
  site is unchanged (0 px after recapturing one text-antialiasing flake).

## Storybook MCP (Move 10)

- **Decision:** the Storybook MCP is added at project scope, so `.mcp.json` is
  committed and every session in the repo gets `portfolio-sb`. **Why:** the guide's
  command, so the connection doesn't depend on one machine's settings. **Status:** Done
  (commit "Connect Storybook MCP").
- **Decision:** Move 10 now says both lines go at the terminal prompt, and the second
  is `claude --continue` instead of `claude`. **Why:** in the run, `claude --resume`
  and `claude` were typed inside Claude Code, where they go to the agent as a message
  and do nothing. Derek approved the fix. **Status:** Done.
- **Result:** `docs-list` returns Button (4 stories), Chip (2) and Eyebrow (2), each
  with its JSDoc description.

## Agent rules (Move 11)

- **Decision:** the four agent rules go into the existing CLAUDE.md as a Building UI
  section, and the Build docs rule stays as it was. **Why:** Prompt E said to create
  CLAUDE.md, which would have overwritten the rule that keeps GUIDE.md and this file
  up to date. Derek: "adding the agent rules to the existing CLAUDE.md and keeping the
  build-docs rule." **Status:** Done.
- **Decision:** the GAPS.md rule says the file goes at the repo root and is created
  when missing. **Why:** no move has created it yet (Moves 19 and 25 commit it), and
  the old gaps.md lived outside the repo. **Status:** Done.
- **Result:** in a new session, `Which component should I use for a section label?`
  got Eyebrow, found with `docs-list` and `docs-show`. The answer also showed that the
  docs' import snippets read `import { Eyebrow } from 'portfolio'`, which doesn't exist.

## Docs import snippets (after Move 11)

- **Decision:** the manifest is built with `features.experimentalReactComponentMeta`,
  and Controls keep `react-docgen-typescript`. **Why:** in Storybook 10.6.7 the
  react-docgen-typescript manifest looks for `@import` in the component description,
  and react-docgen-typescript 2.4.0 keeps tags out of it, so the tag was ignored and
  every snippet fell back to the package name. The new engine reads the tag and lists
  the same props and descriptions (Button's unions intact), plus Button's `href`.
  Derek asked for the snippets to show the real default import; Claude Code chose the
  engine over patching Storybook or rewriting the manifest in main.ts. **Status:**
  Done. The flag is experimental: if an upgrade breaks the manifest, check this first.
- **Decision:** the `@import` tags read `'../ui/Button'`, `'../ui/Chip'` and
  `'../ui/Eyebrow'`. **Why:** `'src/ui/…'` doesn't resolve (no `src/` alias).
  `'../ui/…'` is how `src/pages` imports them, and matches the `'../data/…'` lines in
  the same snippets. **Status:** Done.
- **Result:** the manifest gives `import Eyebrow from '../ui/Eyebrow';` (and the same
  for Button and Chip), checked on a second Storybook with this config. A Storybook
  that was already running needs a restart to pick up the change.

## Check that nothing moved (Move 12)

- **Decision:** Move 12 passes when the branch differs from `main` only where Derek
  approved in Moves 6 and 7, not when it "matches the baseline screenshots". **Why:**
  the branch changes the Contact email button, the header Contact and the case-study
  eyebrow on purpose, so an exact match can't happen. **Status:** Done; Derek approved
  the revised "Done when" line.
- **Result:** build, 106 tests and lint pass. Against Move 9's captures: 0 px on all
  five. Against `main` on the four baseline pages: home desktop 2,752 px (Move 6's
  2,746 in the Contact buttons, plus 6 single pixels on one rounded box, the control
  floor); home phone 2px taller, with the same 4,928 + 37 px Move 6 recorded; PLMC 1px
  (desktop) and 3px (phone) shorter. The layout compare matches Moves 6 and 7 element
  for element. Derek's look at main (:5174) and the branch (:5173): "Site looks right
  on both."

## Component inventory (after Move 12)

Part of Prompt J (Move 20), run early. Derek reviewed a list of every repeated element
that isn't in `src/ui/` yet, then a contact sheet of the small caps:
`portfolio-2026-case-study/step-13/compare.html`, 22 shots from the dev server with the
computed font size, letter spacing and colour of each (made by `tools/labelsheet.mjs`).
COMPONENTS.md isn't written yet. "Derek:" below quotes his review.

- **Decision:** the 11 small uppercase labels become one component with two colours,
  green (`colors.accentBright`, `#9da767`, used by 7 of the 11) and grey
  (`colors.textFaint`, `#6f6858`, used by 3; later `colors.textMuted`, for contrast:
  see "Five promotions"), at one size and letter spacing chosen the
  same way: 0.62rem and 0.18em (8 of the 11). **Why:** Derek: "The small uppercase label
  becomes its own component with two colours, green and grey. Use the green and grey
  most of the 11 labels use, and one size and letter spacing the same way." **Status:**
  Agreed, not built. Its name and props are decided when it's built.
  **What changes when it switches** (4 of the 11; the other 7 already match):
  - `DecisionLog.tsx:102`, the column labels ("The call", "What it cost", PLMC's "The
    payoff"): 0.6rem to 0.62rem. Stays grey.
  - `ImageCollage.tsx:84`, "Image collage": letter spacing 0.2em to 0.18em. Stays green.
  - `ImageCollage.tsx:289`, the collage caption tags: 0.6rem to 0.62rem and 0.16em to
    0.18em. Stays green.
  - `FlowStrip.tsx:279` (style at `flowStrip.module.css:27`), "Flow 01 / 05": colour
    `#8f8674` (`textMuted`, hard-coded in the CSS) to grey. Size and spacing stay.
  **Settled:** the collage caption tags show the same `caption.tag` data as
  PlaceholderFigure's figure tags (FIG. A, 01), which the counters decision below leaves
  alone, but also words (APP, PHOTO, BRAND). They stay one of the 11 labels. Derek:
  "I would say their labels."
- **Decision:** Eyebrow stays as it is (0.68rem, 0.24em, `colors.textMuted`). **Why:**
  Derek: "Eyebrow stays as is; all its uses are valid." The sheet shows all 7 uses (2 in
  the case-study hero, 5 through ChapterHeading) with the same computed style on every
  case study. flowStrip's `.eyebrow` isn't an Eyebrow: it's one of the 11 labels above,
  which answers Prompt J's question about it. **Status:** Done (no change).
- **Decision:** the dashed callout becomes one component with an option for with or
  without a link. The two are the TL;DR box (`CaseStudy.tsx:220`) and the Feature this
  box (`CaseStudy.tsx:491`); the link is "Show me the images →" (`CaseStudy.tsx:246`),
  which opens the image collage and is only in the TL;DR box. **Why:** Derek: "Dashed
  callout is one component with an option for with or without a link." The sheet shows
  the same border, padding, label and body text in both. **Status:** Agreed, not built.
  **Open:** the border, `rgba(132,137,69,0.45)`, has no token. It sits between
  `border.accentSoft` (0.4) and `border.accentMed` (0.5), so it needs a token decision
  when the component is built.
- **Decision:** the accent-rule aside is its own component, not a style of the callout.
  It's the ruled block in `CaseStudy.tsx:593` (one per lesson, on Sage, Bexa and Parker
  & Ace) and `CaseStudy.tsx:626` ("If I did it again", on PLMC). **Why:** Derek: "The
  accent-rule aside is not a callout; it becomes its own component." This replaces the
  inventory's suggestion that it could be a second style of the callout. Both have a
  1px `border.accentMed` rule on the left and 1.4rem of left padding; what's inside
  differs (a bold title and body, or a small label and body). **Status:** Agreed, not
  built.
- **Decision:** counters stay as they are and don't become labels: the flow strip's
  step numbers (`flowStrip.module.css:517`), the figure tags (`PlaceholderFigure.tsx:129`)
  and the decision log's row numerals (`DecisionLog.tsx:46`). **Why:** Derek: "Counters
  (step numbers, figure tags, row numerals) are not labels; leave them." **Status:** Done
  (no change).
- **Decision:** `GAPS.md` is created at the repo root now, holding the inventory's Wait
  rows (five patterns and four components). The older entries stay in the case-study
  folder's gaps.md, where the collage row was corrected: it called
  `ImageCollage.tsx:119` and `:385` "open / Close", but both are Close buttons (the
  collage's and the full-size view's), and the open control is `CaseStudy.tsx:246`.
  **Why:** Derek asked for the Wait rows in GAPS.md and the fix in gaps.md. **Status:**
  Done.
- **Decision:** gaps.md's open entries move into GAPS.md, under "Older gaps", updated
  with the decisions since. The flow viewer's counter becomes the small label, and
  "Show me the images →" becomes the dashed callout's link. Three line numbers now
  point at the element instead of its style (`ContextPanel.tsx:92` and `:61`,
  `SiteHeader.tsx:126`). gaps.md keeps a note at the top saying where they went, with
  its old text kept below for the case study. **Why:** CLAUDE.md sends every session
  to the repo's GAPS.md, so gaps outside the repo were invisible to them. Derek: "I
  think that's fine to update the the gaps MD." **Status:** Done (commit "Five
  promotions").

## TextLink (after the component inventory)

- **Decision:** one `src/ui/TextLink.tsx` for the small uppercase text link: the home
  footer's About, Work and Contact, the case footer's All work, Contact and Pause
  motion, and "← Gallery" above a gallery piece. It renders an `<a>`;
  `textLinkClass()` (`src/ui/textLinkClass.ts`) gives the same class to React
  Router's Link, EmailLink (with `plain={false}`) and MotionToggle. CSS `:hover` and
  `:focus-visible` replace `accentLinkHover`. It has no props of its own, because
  all seven places are one style. **Why:** Derek: "promote TextLink only, same
  pattern as Button." **Status:** Done (commit "TextLink").
- **Decision:** no `<button>` form. **Why:** the two buttons that use the style
  (EmailLink, MotionToggle) render their own element, so the branch would have no
  user. **Status:** Done.
- **Decision:** hover stays instant, with no transition. **Why:** it matches the JS
  hover it replaced, so nothing moves. **Status:** Done.
- **Decision:** the MotionToggle reset in `global.css` is wrapped in `:where()`.
  **Why:** on the site, component CSS loads before global.css (`main.tsx` imports
  App first), so the reset's `inherit` values tied with TextLink's class and won.
  In Storybook the order is reversed. `:where()` lets any class win in both.
  **Status:** Done.
- **Decision:** keyboard focus on all seven links gets Button's ring (accent bright,
  2px solid, 3px out) instead of the browser's blue ring (auto, 1px). Contrast is
  6.94:1 on `colors.bg` and 7.20:1 on `colors.bgAlt`, against 3:1 needed. **Why:**
  Derek: "Approve the focus ring." **Status:** Done.
- **Decision:** "← Gallery" on `/gallery/lifespan-vs-healthspan` takes TextLink's
  letter spacing, 0.16em instead of 0.14em, so it's 1.9px wider; nothing else on the
  page moves. **Why:** Derek: "Approve ... the Gallery letter spacing." **Status:**
  Done.
- **Decision:** buttons styled as TextLink lose the browser's button padding
  (`padding: 0` in TextLink.css). Until now the case footer's Contact (EmailLink)
  had 1px top and bottom and 6px each side. **Why:** Derek: "Drop the browser
  padding on the case footer's Contact." **Result:** Contact now sits the row's
  1.6rem gap (25.6px) from its neighbours instead of 31.6px. The three links' text
  is now level (All work used to sit 1px higher). On desktop the group is 12px
  narrower and stays centred (All work moves 6px right, Pause motion 6px left). On
  phone the footer is 2px shorter. Its focus ring now sits 3px from the text.
  Derek asked to see the row before and after on desktop and phone, and to commit if
  it looked right. Claude Code checked it (`step-13/textlink/footer-row.html`) and
  committed; Derek then reviewed the footer before and after himself and approved
  it. **Status:** Done, approved by Derek.
- **Result:** each place was switched on its own, then checked with:
  - exact pixel diffs of home, Sage, Gallery and the gallery piece, desktop and
    phone, with reduced motion;
  - the three footers shot on their own without reduced motion, so Pause motion
    shows;
  - each link at rest, on hover, after hover and on keyboard focus, plus its
    computed styles.

  Everything was 0 px except the focus ring and the Gallery link. Dropping the
  padding then changed only the case footer (on case studies and Gallery). Home
  desktop showed about 500 px three times in the decorative grid at CSS y
  1393–1743, the box behind Move 12's 6-pixel floor; retakes were 0 px. Build, 111
  tests and lint pass. The three stories have 0 axe violations, the Keyboard Focus
  play test passes, and the story styles match the live footer link.
  `accentLinkHover` stays in `src/lib/hover.ts`, because SiteHeader and Gallery
  still use it.
- **Found:** Chrome won't capture more than 16,384 device pixels in one screenshot.
  A full-page capture taller than that is blank below it, on both sides of a diff,
  so that part of the page is never compared. That covers every case study on phone
  (21,225 to 25,164 px at 3×) and Bexa on desktop (16,612 px at 2×). Every capture
  of those since Move 3 has missed the bottom of the page: on Sage's phone page, the
  last 1,809 CSS px, footer included. For TextLink, the footers were also shot on
  their own, so the switch is covered.
- **Decision:** full-page captures taller than the limit are shot in parts and
  stitched. `tools/shoot.mjs` (in the case-study folder, not the repo) clips the
  same full-page render into parts of at most 16,000 device px and joins them into
  one PNG; shorter pages are still one shot. **Why:** Derek: "fix the capture so
  long pages are shot in parts and compared in full." On Sage's phone page:
  - the top 16,384 rows match the old single shot exactly;
  - two captures match;
  - splitting at 9,000 instead of 16,000 gives the same image, so the joins don't
    show.

  **Status:** Done (commit "Full-page captures"). The tools live in the case-study
  folder, which isn't under git, so the commit holds these notes, not the code.
- **Result:** the full-page check against `main` (`a987ef8`) was re-run on
  `b78de0d`: home and the four case studies, desktop and phone, every page captured
  in full.
  - Home: desktop 2,746 px and phone 4,928 / 37 px, the same as Move 12.
  - Case studies: changed height, so each was compared row by row to the first
    difference, then shifted by the height change from where the two line up again
    (`tools/aligndiff.mjs`, which counts every pixel). Three kinds of difference:
    - the hero eyebrow band (Move 7);
    - the footer's links row (TextLink's padding);
    - small mid-page bands, 536 to 2,365 px a page: the context panel's rotated
      tags, single pixel rows inside photos and hairlines, drawn differently after
      the page moved up.
  - Layout compare, all eight case-study pages: only the eyebrow line, its wrappers
    and the footer's links row changed size, and every other element moved by
    exactly the eyebrow's amount.
  - In the part that had been hidden: the footer's links row on all five tall
    pages, 7 px on Sage's wordmark full stop, and one pixel row inside the photos
    on Bexa's phone page (137 px).
  - Nothing unapproved. The pictures are in `step-13/fullpage/hidden.html`.
  - Derek looked at Bexa's phone hero, 17px shorter since Move 7: "Bexa phone hero
    looks right."
- **Found:** `tools/pixdiff.mjs`, which every check since Move 5 has used, leaves out
  pixels that pixelmatch classes as anti-aliasing, so its "exact" isn't every pixel.
  `aligndiff.mjs` counts every pixel. **Status:** Left as is for now; a possible
  later improvement. Derek: "Honestly, I just want to get this working. We can always
  enhance it later." Moves, resizes and colour changes reach far past edge pixels,
  and the layout and computed-style checks don't use pixels at all.

## EmailLink (after TextLink)

- **Decision:** EmailLink moves from `src/components/` to `src/ui/EmailLink.tsx`
  (a git rename), with a JSDoc saying when to use it and how `plain` works with
  `buttonClass()` and `textLinkClass()`, an `@import` tag, 4 stories (Plain, As
  Button, As Text Link, Copied) and 4 tests. Its four uses (hero, Contact section,
  case-study header, case footer) and the two tests that render it import it from
  `src/ui/`. **Why:** Derek: "promote EmailLink the same way." **Status:** Done;
  Derek: "looks good to me." Committed as `49589c2` "EmailLink".
- **Decision:** its code stays as it was, including the inline plain-text reset;
  only the props type got a name (`EmailLinkProps`). **Why:** the hero's "Copy
  email" depends on that reset winning over classes. Its font size comes from the
  parent, because the inline `font: inherit` beats `.hx__link`'s 0.95rem. Its colour
  is set on `.hx__links` for the same reason, and its hover needs `!important`.
  Moving the reset into a CSS class would change the hero. Button and TextLink
  already style EmailLink through `plain={false}`. **Status:** Done.
- **Decision:** the stories import `buttonClass` and `textLinkClass` as
  `'../ui/…'`. **Why:** the docs manifest copies a story file's imports into every
  snippet, and `'./buttonClass'` only works inside `src/ui/`; `'../ui/…'` matches
  the `@import` tags. **Status:** Done.
- **Result:**
  - Switched one place at a time against `7368b1b` (:5174), with
    `tools/switch-check.sh`. Each round compared every page (home, Sage, Gallery,
    the gallery piece, desktop and phone, now captured in full), the footers on
    their own, and each EmailLink at rest, on hover, after hover and on focus,
    plus its computed styles.
  - Every place was 0 px, with no computed-style differences. The hero's "Copy
    email" has no phone states: it isn't shown at phone width.
  - The final round, with the old path gone, was 0 px on every page. Home desktop's
    decorative grid drew one of its two ways in some rounds (501 px).
  - Build, 115 tests and lint pass.
  - The stories render without errors and the Copied play test passes. On the
    site, the header Contact stays 99.06px wide when it changes to "Email copied".
  - axe flags `label-content-name-mismatch` (WCAG 2.5.3) on every EmailLink story:
    the name is always "Copy" plus the address, whatever the button says. It was
    already on the site. **Status:** Left as is. Derek: "thats fine, it might be
    overkill anyway." It stays in GAPS.md as a known exception to the WCAG 2.2 AA
    bar under "Scope and governance".

## Wordmark (after EmailLink)

- **Decision:** Wordmark moves from `src/components/` to `src/ui/Wordmark.tsx`, with
  its styles in `Wordmark.css` using tokens.css variables (`--font-display`,
  `--font-weight-display`, `--color-accent-bright`). It also gets a JSDoc saying
  when to use it, an `@import` tag, 3 stories (Home Header, Footer, Sizes In Use)
  and 2 tests. Its `size` prop is unchanged. Its four uses (home header, case-study
  header, Gallery header, footer) import it from `src/ui/`. **Why:** Derek: "Promote
  Wordmark the same way as TextLink and EmailLink." **Status:** Done (commit
  "Wordmark"), after Derek's review.
- **Decision:** the font size stays on the element (`size × 1.1rem`); everything
  else moves to the class. **Why:** global.css shrinks the case-study header's
  wordmark on narrow phones with `.cs-head__brand > span { font-size: … !important }`,
  which needs the size to stay where it was. Measured: 23.2px at 375 wide and
  20.8px at 330, the same as before. **Status:** Done.
- **Decision:** the new file was built beside the old one, and each use switched to
  it on its own; the old file was deleted at the end. **Why:** moving the styles
  into CSS changes how every use is drawn, so converting the shared file would
  have switched all four at once. **Status:** Done.
- **Result:**
  - Checked against `49589c2` (:5174) with `tools/switch-check.sh`, which now uses
    `ui-round.sh` (the TextLink round plus the home page's scrolled header, desktop
    and phone).
  - Footer, home header, case-study header and Gallery header: each 0 px on every
    page and in every state of the link around it, with no computed-style
    differences.
  - The wordmark and its dot have the same computed styles in all four places at
    1440, 390, 375 and 330 wide (16 checks).
  - The final round was 0 px everywhere except home desktop's decorative grid
    (501 px). Two fresh baseline shots of home desktop each matched the final at
    0 px, so it was the grid's other state in the first baseline shot.
  - Build, 117 tests and lint pass.
  - The stories render without errors, with 0 axe violations, and the Footer
    story's styles match the live footer, dot included.
- **Decision:** the four wordmark sizes stay (1.6, 1.5, 1.35, 1.3), although Prompt L
  expected two. **Why:** Derek: "4 for word mark is fine." **Status:** Done (no
  change).

## Five promotions (after Wordmark)

Derek: "Let's promote the 5 that are ready to go now." These are the inventory's
"promote now" items: the small label, the dashed callout, the accent-rule aside, the
grid with 1px lines, and the hand-built buttons. The review page is
`step-13/batch/review.html`.

- **Decision:** the small uppercase label is `src/ui/Label`, with `tone` (`accent`,
  the green `colors.accentBright`, by default; `muted`, the grey `colors.textMuted`)
  and `as` (`div` or `span`). Spacing around it stays with the caller. All 11
  places use it. Seven were 0 px; three change size or spacing as decided under
  "Component inventory": the decision log's labels, "Image collage" and the
  caption tags. The flow viewer's counter keeps a `counter` class, so the
  short-screen rule in flowStrip.module.css can still hide it; its hard-coded
  colour rule is gone. **Why:** Derek's inventory decision; the names are new.
  "Label" says what it is, and the JSDoc says it isn't a form `<label>` or an
  Eyebrow. Eyebrow's JSDoc now points field labels to Label. **Status:** Done (commit
  "Five promotions").
- **Decision:** Label's grey is `colors.textMuted` (`#8f8674`, 4.96 to 5.28:1), not
  the fainter grey most of the labels used (`textFaint`, `#6f6858`). The tone is
  named `muted` to match (it was briefly `faint`). **Why:** `textFaint` is 3.2 to
  3.4:1 on the site's backgrounds, under WCAG AA's 4.5:1 for small text, and axe
  flagged it. The labels that used it were already under AA, and it would have
  taken the flow counter from 5.28:1 to 3.44:1. Derek: "I'm fine with the gray label
  updates that you suggest. I have a feeling I'll update the design in the future,
  but this is just for getting the components completed." **Result:**
  - Role/Org/Timeline/Scope, the panel label and the decision log's labels are a
    little lighter.
  - The flow counter is its original colour again: 0 px against the live site on
    desktop. On phone the page behind the viewer's 97% background shows through;
    the counter's own styles are identical.
  - axe reports 0 violations.

  **Status:** Done (commit "Five promotions").
- **Decision:** the dashed callout is `src/ui/Callout`, with `label`, `children`
  (the text) and an optional `link` (`{ label, onClick }`, drawn as an italic accent
  link but a button, because it opens something on the page). Its border is a new
  token, `border.callout` (`olive500A45`, the exact colour it had), added the way
  Move 6 added Button's. The TL;DR box and "Feature this" box use it, both 0 px.
  "Show me the images →" lost its JavaScript hover for CSS, and on keyboard focus it
  gets Button's ring, as TextLink's links did. **Why:** Derek: "Dashed callout is
  one component with an option for with or without a link." **Status:** Done, approved by
  Derek (below); commit
  "Five promotions".
- **Decision:** the accent-rule aside is `src/ui/Aside`, only the frame (the 1px
  `border.accentMed` rule and 1.4rem padding), rendered as a `div` so a case study
  doesn't gain a landmark per lesson. The lessons and PLMC's "If I did it again" use
  it, 0 px. **Why:** Derek: "The accent-rule aside is not a callout; it becomes its
  own component." **Status:** Done (commit "Five promotions").
- **Decision:** the grid with 1px lines is `src/ui/CellGrid`, with `min` (the
  narrowest column before it wraps), `line` (`default` or `faint`) and `as` (`div`
  or `dl`). Its styles sit in `:where()`, so the About rail's class can set its own
  two columns and line colour. The meta row, personas, principles, StatBand and the
  About rail's stats use it, all 0 px. **Why:** the inventory marked it "promote
  now". **Status:** Done (commit "Five promotions").
- **Decision:** four hand-built buttons move onto Button's outline compact style, the
  header Contact's look:
  - the Tidy it up toggle, which also gains `aria-pressed`;
  - the image collage's Close;
  - the full-size view's Close;
  - the phone Menu.

  Each changes visibly (olive outline, 0.7rem, rounded, eased hover, Button's
  focus ring). The toggle is 2.2px shorter, so everything below the context panel
  moves up 2.19px. The full-size image sits 2.4px higher. The phone header is
  0.59px shorter. **Why:** gaps.md's three missed buttons and the inventory's
  Close buttons; Prompts K and L planned the same switches. **Status:** Done, approved by
  Derek (below); commit
  "Five promotions".
- **Decision:** the flow viewer's Close isn't promoted. **Why:** it's styled as one
  set with the ← → arrows beside it (plain-case, 0.95rem, 2.4rem tall), and the
  arrows wait on an icon-only Button. Moving the Close alone would put two button
  styles in one bar. **Status:** Waiting, with the arrows, in GAPS.md.
- **Decision:** a story that renders another documented component declares it in
  `subcomponents` (CellGrid and Aside declare Label). **Why:** in Storybook 10.6.7
  the manifest reads only the story's own component's `@import` tag. Other
  components in a snippet came out as `import { Label } from 'portfolio'`.
  Declaring them gives their real import and adds their docs to the page.
  **Status:** Done.
- **Result:**
  - Checked against `8f5fc85` (:5174), one place at a time, with
    `tools/batch-round.sh` and `batch-cmp.sh`: every page in full, the scrolled home
    header, and `overlay-shots.mjs` (collage, full-size view, flow viewer, tidied
    panel, open phone menu) on Sage and Bexa.
  - The control round was 0 px everywhere.
  - Flakes, each re-shot to 0 px: the About rail's squares on home phone, which
    settle one of two ways per load; anti-aliasing on home desktop and two desktop
    overlay shots; Bexa desktop's top.
  - Layout check by content (`tools/landmarks.mjs`): only the toggle and the phone
    Menu changed size on any page; everything else stayed or moved up 2.19px below
    the context panel.
  - Build, 125 tests and lint pass.
  - 8 new stories render without errors, and the Callout link test passes. axe
    shows 0 violations once the grey is `textMuted` (above).
- **Approval:** Derek saw every before and after on the review page (the Label size
  and spacing changes, the lighter grey, the callout link's focus ring, the four
  buttons on Button, and the shifts they cause). Derek: "I like the updates on all
  of before and after options you provided." **Status:** Approved.

## COMPONENTS.md (Move 20)

- **Decision:** the "Next case study" label stays inside NextCaseFooter, and the
  scattered tags stay inside ContextPanel, as one-offs rather than components (not
  Eyebrow, Label or Chip). COMPONENTS.md lists both under "One-offs". **Why:**
  Derek: "They're one offs. This doesn't have to be a perfect 100% complete. It's
  just for demo purposes." **Status:** Done. They leave GAPS.md.
- **Decision:** `COMPONENTS.md` at the repo root lists every component in `src/ui/`,
  `src/components/` and `src/pages/`, with its files, where it's used, its kind and
  its Storybook folder. It also lists the one-offs, the repeated patterns that
  aren't components yet, and what was done from GAPS.md. Kinds and folders follow
  the guide's Prompts K to N (Experiences: Hero, AboutRail, the avatar pieces,
  SkillsView, HealthspanSimulator, ChassisReveal, Grain; Behaviors: ScrollManager,
  PageTransition, Reveal). Helper `.ts` files are listed with the component they
  serve. ContactSection is a Block in the Site folder, because Prompt L puts it
  there but it isn't chrome. **Status:** Done.
- **Decision:** four things are Unused, checked by searching every import in
  `src/`: WorkList, AboutJourney (with AboutJourneyBackground, its `.ts` helpers and
  `about-journey.css`), PixelCameo, and `src/theme/patterns.ts` (used only by the
  first two). They stay in the repo, marked Unused, for now. **Why:** Derek: "demo
  scope, and PixelCameo may come back." **Status:** Kept. Deleting any of them later
  is its own decision, on its own branch.
- **Result:** 13 Primitives (10 in `src/ui/`), 10 Blocks, 3 Chrome, 8 Experiences,
  3 Behaviors, 4 Pages, 3 Unused components plus `patterns.ts`, and 2 one-offs. A
  fresh scan of `CaseStudy.tsx` and `Hero.tsx` found no new candidates: the repeats
  left are the section frame (waiting in GAPS.md), text styles (`h2Style`,
  `bodyP`), an accent `<span>` and spacing values. `Hero.tsx` has no inline styles.
  The contact sheet, `portfolio-2026-case-study/step-20/contact-sheet.html`, has 47
  cards, 48 shots from the dev server, desktop and phone where the layout changes.
  Derek: "Contact sheet looks right."
- **Status:** committed as "Components list" (the guide's "Component inventory" was
  already taken by the Nov 19 decisions commit).
- **Decision:** FlowStrip has two variants, and Prompt K gives each its own story.
  **Screens** shows bare phone screens rising from a line (Sage). **Devices** shows
  the whole device picture floating on the band, with a soft glow (Bexa and PLMC:
  laptop, monitor, tablet, phone, iPad, TV). The data already picks the variant: a
  flow with a `frame` gets Devices. So no new prop; COMPONENTS.md and the contact
  sheet now show both. **Why:** Derek: "I think the flow strip component should have
  2 variables. One, like the one you have in the example, and the other one where
  it's the full image floating. But aside from that, the review looks great."
  **Status:** Done in the docs (commit "FlowStrip variants").

## Case study stories (Move 21)

- **Decision:** the nine case-study blocks have stories in a "Case study" folder,
  next to each component (`*.stories.tsx`), 20 stories in all:
  - ChapterHeading: Process (alternate background), Solution (page background).
  - StatBand: after its count-up.
  - PersonaCard: the two users in their CellGrid.
  - DecisionLog: first row open, second row open, all closed.
  - ContextPanel: scattered, tidied.
  - PlaceholderFigure: an image with a tag, the grey placeholder, a lead caption, an
    inline lead caption.
  - ImageCollage: the collage, the full-size view.
  - NextCaseFooter: linked, "Brewing.".
  - FlowStrip: Screens (Sage), Devices (PLMC), the flow viewer open.

  All the data is PLMC's (Sage's for Screens), never invented. **Why:** Prompt K.
- **Decision:** two states the prompt asks for aren't in today's data, so each uses
  real copy from elsewhere:
  - "Brewing." is PLMC's footer as it first shipped: Parker & Ace, "— the vet one.
    Brewing.", no link (commit `2b9c515`).
  - The grey placeholder is PLMC's hero figure without its `src` and `alt`.

  **Why:** "never invented copy". **Status:** Done.
- **Decision:** each story is as wide as its block on a case study page, on the same
  background. `.storybook/caseStudyFrames.tsx` has two frames:
  - `inColumn`: `CaseStudy.tsx`'s section column, `layout.maxWidth` and
    `layout.sidePad`.
  - `inHalfColumn(gap)`: one of two columns in a page grid, for ContextPanel and a
    figure card.

  Context, Process and Outcome sit on the alternate background; Users and Solution
  on the page's. FlowStrip, NextCaseFooter and ImageCollage are full width.
  **Why:** so each story wraps like the page and can be checked against it.
  **Status:** Done.
- **Decision:** each component's description is its doc comment: what it is, when to
  use it, what data it needs, and an `@import` line written from `src/pages/` (as
  `src/ui/` does). Only comments changed in the nine components; `git diff` shows no
  code line changed. **Status:** Done.
- **Decision:** the switches the prompt lists were all done before this move (the
  Tidy it up toggle, both Close buttons, the open button, flowStrip's label, in "Five
  promotions") or settled as one-offs (the "Next case study" label, the scattered
  tags, in "COMPONENTS.md"). So this move changed nothing on the site, and no page
  needed approving. **Status:** Done.
- **Decision:** where a story's test clicks something, it ends at rest, as a mouse
  click would leave it:
  - DecisionLog's rows: the pointer moves off (their hover is JavaScript), and focus
    leaves.
  - The Tidy it up toggle: focus leaves.

  The collage and flow viewer stories keep Button's focus ring on Close, because
  focus starts there: it's what a keyboard user sees. **Why:** a test click leaves a
  hover colour and a focus ring that a mouse click doesn't.
- **Result:**
  - All 20 stories render, and every play test passes.
  - Each story was checked against the same block on `/work/plmc` (`/work/sage` for
    Screens), in the same state, at 1440px. The check compared every element's
    computed style and its box within the block. They match in all 18 stories that
    are on a page, apart from the focus ring where focus starts (collage, flow
    viewer).
  - Pixel differences are left only where the block sits at a half pixel on the page
    and a whole one in Storybook (text and photos redraw), and the 0 px ones are 0:
    ChapterHeading, StatBand and NextCaseFooter.
  - FlowStrip's glows drift, so it was compared with reduced motion on both sides.
  - The "Brewing." footer and the grey placeholder aren't on any page today.
  - Build, 125 tests and lint pass.
  - Review page: `portfolio-2026-case-study/step-21/review.html`.
- **Found** (logged in GAPS.md, not changed, waiting for Derek):
  - axe flags `textFaint` italic text at 3.2 to 3.3:1 (ChapterHeading, PersonaCard,
    ContextPanel).
  - axe flags the flow cards' names not matching their visible words (WCAG 2.5.3).
  - The ImageCollage test found a focus bug on the live site: opening the full-size
    view leaves focus on the collage's Close behind it, so Enter closes everything.
    It only shows in a production build; StrictMode hides it in dev.
  - Writing the stories also showed that DecisionLog's rows have no `aria-expanded`
    and use the browser's focus ring.
- **Status:** Derek, after the review page: "Reviewed, looks right." Committed as
  "Case study stories".

## Case study fixes (after Move 21)

Derek, on the four findings: "fix items 1, 2 and 4 … Leave item 3 as a known
exception alongside EmailLink in GAPS.md". His reason for all four: "fix real
failures, stay consistent on 2.5.3."

- **Decision:** ChapterHeading's subtitle, PersonaCard's subtitle and ContextPanel's
  caption change from `colors.textFaint` (3.23 to 3.34:1) to `colors.textMuted`
  (4.96 to 5.28:1), the grey Label already uses. **Why:** they failed WCAG 1.4.3
  (AA). **Status:** Done. NextCaseFooter's italic note is still `textFaint`; it
  fails only on a phone and wasn't in this decision, so it stays in GAPS.md.
- **Decision:** focus stays inside the image collage's full-size view.
  - The collage focuses its Close once, when it opens, in its own effect. Before,
    that effect also handled Escape and depended on the full-size view, so it ran
    again when the view opened and took focus back to the collage's Close.
  - Two invisible focus stops, before and after the view's controls, send Tab and
    Shift+Tab round to the other end. That keeps a video's own controls in the loop.
  - Closing the view, with Escape or Close, returns focus to the image that opened
    it.

  **Why:** it failed WCAG 2.4.3 (Focus Order, Level A). Enter on the hidden Close
  closed the whole collage. **Status:** Done.
- **Decision:** DecisionLog's rows get `aria-expanded` and `aria-controls`, and the
  site's focus ring. The ring is Button's and TextLink's, set in a small
  `decisionLog.module.css`, because inline styles can't target `:focus-visible`. A
  closed row's text gets `aria-hidden`, so it isn't read out while `aria-expanded`
  says the row is closed. **Why:** screen readers didn't hear whether a row was
  open, and the browser's blue ring didn't match the site. **Status:** Done.
- **Decision:** the flow cards' accessible names stay as they are: "{title}: open
  all {n} screens", which doesn't contain all their visible words (WCAG 2.5.3,
  Level A). It's a known exception alongside EmailLink's, in GAPS.md. **Why:** "stay
  consistent on 2.5.3". **Status:** Kept.
- **Result:** checked against `4b63ad7`. The before/after page is
  `portfolio-2026-case-study/step-21/fixes/review.html`.
  - Pages, all five, desktop and phone: home and the headers are 0 px. On each case
    study, every changed pixel is inside a recoloured line (8 on PLMC, 5 on the
    others), and no page changed height.
  - Overlays: 0 px, apart from the tidied panel's caption, and Bexa's phone flow
    viewer, where Bexa's Context subtitle shows through the blurred 97% backdrop.
  - DecisionLog's row: 0 px at rest, on hover and after hover. On keyboard focus,
    the browser's blue ring is now the site's olive one.
  - Keyboard, on production builds: focus lands on the full-size view's Close and
    stays inside the view (with a video, through its six controls and back).
    Escape or Close returns it to the image.
  - Stories: 21 render and pass, with a new DecisionLog Keyboard Focus. Each
    still matches its block on the page. axe is 0 except the flow cards (the
    exception).
  - Build, 130 tests (5 new) and lint pass.
- **Found** (in GAPS.md, not changed): closing the collage doesn't return focus to
  "Show me the images →". NextCaseFooter's `textFaint` note still fails on a phone.
- **Status:** committed as "Case study fixes".

## Figma variables (Move 15)

Prompt F, run on 2026-11-30 in "Portfolio Design System (demo)" with the official
Figma connection and the figma-generate-library skill. The file was empty before.

- **Decision:** two collections, Primitives (34) and Semantic (37), each with one mode
  called "Value". **Why:** the site has one theme. `paper` isn't in tokens.css, so
  there's no light mode to mirror. **Status:** Done.
- **Decision:** Figma names come from the CSS names, with the first dash turned into a
  slash: `--olive-500-a40` is `olive/500-a40`, and `--color-text-body` is
  `color/text-body`. Semantic groups are the groups in tokens.ts (`color`, `border`,
  `font`, `font-weight`, `radius`, `layout`). Every variable's Web code syntax is its
  CSS name, like `var(--color-accent)`. **Why:** a designer who reads a variable in
  Figma should be able to find it in the code. **Status:** Done.
- **Decision:** the fonts and the weight went in too, even though the prompt only
  named colour, radius and spacing. **Why:** they're raw values in tokens.css, and
  their roles (`--font-display`, `--font-text`, `--font-weight-display`) point at
  them, so leaving them out would have left three roles with nothing to alias.
  Prompt G's text styles can use them. **Status:** Done, for Derek to confirm.
- **Decision:** each font variable holds only the first family ("Big Shoulders",
  "Host Grotesk"). The fallback fonts stay in CSS. **Why:** a Figma font variable
  has to name one installed family. Both are installed in Figma, and Big Shoulders
  has the ExtraBold (800) that display text uses. **Status:** Done.
- **Decision:** primitives are hidden from Figma's pickers (no scopes). Each semantic
  variable is scoped by how the code uses it: backgrounds to fills, text colours to
  text, `border/*` to strokes. `color/accent` and `color/accent-bright` get fills,
  strokes and text, because the code uses them for all three. `border/grid-bg` and
  `border/grid-bg-faint` get fills too, because the grid draws its lines with them as
  backgrounds. **Why:** designers should only be offered roles, and only where they
  apply. **Status:** Done.
- **Decision:** the variables were built from a parse of tokens.css, not retyped,
  then read back from Figma. **Why:** to rule out typos in 71 values. **Result:**
  every value matches tokens.css, all 36 aliases point into Primitives, and every
  scope and code syntax is set. Nothing was wrong. **Status:** Done.
- **Couldn't alias:**
  - `--layout-max-width` (1240px) is in Semantic as a plain number. The code doesn't
    alias it to a primitive either, so there's nothing to point at. Aliasing it would
    take a new primitive in tokens.ts first. That's Derek's call.
  - `--layout-side-pad` (`clamp(1.5rem, 6vw, 6rem)`) isn't in Figma. A Figma variable
    holds one fixed number. It's already in GAPS.md under the case-study section frame.
- **Found:** tokens.css has no spacing scale. The only spacing value is
  `--layout-max-width`, so Primitives has no spacing variables. Spacing elsewhere
  is written inline in components.
- **Found:** the official Figma connection handled aliases and code syntax without
  trouble, so the guide's fallback (Southleft's Figma Console MCP) wasn't needed.

## Text styles (Move 16)

Prompt G, run on 2026-11-30 in the same Figma file. Five text styles, named exactly
as the prompt asked.

| Style | Font | Size | Line height | Letter spacing | Case | Taken from |
|---|---|---|---|---|---|---|
| Display | Big Shoulders ExtraBold (800) | 115.2px (7.2rem) | 98% | -1% | | case-study `h1`, `src/pages/CaseStudy.tsx` |
| Heading | Big Shoulders ExtraBold (800) | 43.2px (2.7rem) | 115% | 0 | | `h2Style`, same file |
| Body | Host Grotesk Regular (400) | 13.76px (0.86rem) | 175% | 0 | | `bodyP`, same file |
| Label | Host Grotesk Regular (400) | 9.92px (0.62rem) | auto | 18% | upper | `src/ui/Label.css` |
| Eyebrow | Host Grotesk Regular (400) | 10.88px (0.68rem) | auto | 24% | upper | `src/ui/Eyebrow.css` |

- **Decision:** take each size from the code that owns the role. **Why:** the prompt
  names tokens.ts and global.css, but those hold only the fonts and the display
  weight, with no sizes. COMPONENTS.md had already marked the case study's `h2Style`
  and `bodyP` as "text styles (Prompt G in Figma)". **Status:** Done.
- **Decision:** Display is the case-study headline, not the home page's name.
  **Why:** the headline is shared by every case study, and it comes from the same
  file as Heading and Body. The home name (`.hx__name` in `hero.css`: up to 7.3rem,
  line height 0.84) is a one-off. **Status:** Done, for Derek to confirm.
- **Decision:** Display and Heading hold the size a desktop 1440 wide gets, which is
  the top of each `clamp()`. Each style's description gives the full `clamp()` and
  the phone size (48px and 28.8px). **Why:** a Figma text style holds one size, and
  the prompt asked for one style per role. **Status:** Done. Phone styles are in
  GAPS.md, if Derek wants them.
- **Decision:** the styles are bound to the Move 15 variables. Display and Heading
  use `font/display` and `font-weight/display`, and the other three use `font/text`.
  Sizes, line heights and letter spacing aren't bound, because the code has no
  tokens for them. Body, Label and Eyebrow use the browser's default weight (400),
  which isn't a token either. **Why:** changing a font variable should update every
  style that uses it. **Status:** Done.
- **Decision:** each style's description gives its CSS, its colour role and its
  source file. Colour isn't part of a Figma text style. **Why:** so a designer can
  find the code from Figma. **Status:** Done.
- **Result:** read back from Figma, every value matches the table and every binding
  is set. A temporary sample, captured and then deleted, showed both fonts drawing
  for real, not a stand-in.
- **Found:** both fonts are available in Figma. Big Shoulders there has a weight axis
  but no optical size, so it draws at one fixed optical size. A test word measured
  1022px in Big Shoulders, 995px in Big Shoulders Display (the optical size the
  site's headline gets) and 1060px in Big Shoulders Text. So Display is about 3%
  wider in Figma than on the site. Logged in GAPS.md.

## Button in Figma (Move 17)

Prompt H, run on 2026-11-30. Read from the Storybook MCP (`docs-show ui-button`),
and measured in each story with Chrome at 1440 wide, 2×.

- **Decision:** the set has two variant properties, `variant` (outline, solid) and
  `size` (default, compact), plus a `label` text property. The names and values are
  the code's, in lower case. **Why:** the prompt named `variant` and the label, but its
  "Done when" asks for the same choices as Storybook's Controls, and those include
  `size`. `href` and `onClick` change behaviour, not looks, so they aren't in Figma.
  **Status:** Done.
- **Decision:** all four combinations are built, including solid/compact, which the
  site doesn't use. **Why:** Storybook's Controls allow it. Its description says there's
  no story for it. **Status:** Done.
- **Decision:** no hover, pressed or focus states. **Why:** they aren't Controls in
  Storybook. They're in GAPS.md, if Derek wants them in Figma. **Status:** Open.
- **Decision:** outline/default is the default variant and sits top left. **Why:** it's
  the default in `buttonClass.ts`. **Status:** Done.
- **Decision:** four new text styles, Button/Default, Button/Default Bold,
  Button/Compact and Button/Compact Bold, all bound to `font/text`. **Why:** the prompt
  says to use the Move 16 styles, but none of them match the Button's text (11.84px
  at 0.14em, or 11.2px at 0.18em, in 400 or 700). Using one would have changed how
  the button looks, and code wins. A Figma style holds one weight, so solid's 700
  needs styles of its own. **Status:** Done.
- **Decision:** padding and gap are plain numbers, set to the CSS values (16/24,
  16/27.2 and 8/16, gap 9.6). The 1px stroke counts toward the size, as a CSS border
  does (`strokesIncludedInLayout`). **Why:** the code has no spacing tokens to bind
  them to, and CLAUDE.md says never to invent one. **Status:** Done. In GAPS.md.
- **Decision:** the set's description is Storybook's, word for word. Each variant's
  description is its story's, followed by the story link. The set's documentation
  link is the Button docs page. All the links are `localhost:6006`. **Why:** there's no
  published Storybook yet. **Status:** Done. In GAPS.md.
- **Decision:** descriptions are set as Markdown (`descriptionMarkdown`). **Why:**
  setting the plain `description` stored the apostrophe as `&#39;`. As Markdown, the
  backticked names also show as code, the way Storybook shows them. **Status:** Done.
- **Decision:** the empty "Page 1" was renamed UI. The set and a review frame
  ("Button / Review", the four variants as instances with their story labels) sit on
  it. **Why:** Storybook groups Button under UI, and Prompt O groups Figma
  components by Storybook folder. **Status:** Done.
- **Result:**
  - Bindings, read back from Figma: every fill, stroke, radius and text colour is
    bound to a variable, and every label uses a Button text style. Nothing was
    unbound.
  - Measured against the stories: heights match exactly (50px default, 33px
    compact), and Figma's line height matched Chrome's "normal" with no override.
  - Widths: Figma is 0.8 to 1.3px narrower. Solid is 154.4 against 155.64px,
    outline 121 against 121.83, compact 98 against 99.06, solid/compact 132 against
    133.27.
  - Colours, weights, capitals and corners look the same side by side.
- **Found:** Chrome adds letter spacing after the last letter, and Figma doesn't. That
  explains the width difference. Padding wasn't changed to hide it. Logged in GAPS.md.

## Chip and Eyebrow in Figma (Move 18)

Prompt I, run on 2026-11-30. Read from the Storybook MCP (`docs-show ui-chip`,
`docs-show ui-eyebrow`), and measured in each story with Chrome at 1440 wide, 2×.

- **Decision:** both are single components, not sets, each with a `label` text
  property. **Why:** neither has a prop that changes how it looks. Chip's only prop,
  `as` (span or li), changes the HTML element, so Figma has no property for it, as
  with Button's `href`. **Status:** Done. In GAPS.md, for the parity check.
- **Decision:** Eyebrow uses the Eyebrow text style from Move 16 unchanged, with
  `color/text-muted`. **Why:** that style was taken from `Eyebrow.css`, and it matches
  the story exactly (10.88px, 0.24em, 14px tall). **Status:** Done.
- **Decision:** a new Chip text style (Host Grotesk Regular, 9.28px, 10%, upper,
  bound to `font/text`). **Why:** Chip's text is 0.58rem at 0.1em, which matches no
  existing style. **Status:** Done.
- **Decision:** Chip has square corners, a 1px `border/chip` stroke that counts toward
  its size, no fill, `color/text-body` text, and padding 4.16/8 as plain numbers.
  **Why:** that's `Chip.css`, which has no radius and no spacing token. **Status:** Done.
- **Decision:** descriptions are Storybook's, word for word, as Markdown, followed by
  each story's link. The documentation link is the component's docs page. **Why:** the
  same as Button. Text styles don't take Markdown, so the Chip style's description is
  plain text with no apostrophes, to avoid the `&#39;` problem. **Status:** Done.
- **Decision:** each component has a review frame beside it with its stories as
  instances: Chip's Default and Skill List (four tags, 6.4px apart, the story's gap),
  and Eyebrow's Chapter Label and Case Study Line. **Status:** Done.
- **Result:**
  - Bindings, read back from Figma: Chip's stroke is `border/chip` and its text is
    `color/text-body` in the Chip style. Eyebrow's text is `color/text-muted` in the
    Eyebrow style. Nothing is unbound, and neither has a fill.
  - Heights match exactly: Chip 22.32 against 22.31px, Eyebrow 14 against 14.
  - Chip widths are 0.2 to 0.8px narrower: 96 against 96.42, 53 against 53.16,
    106 against 106.8, and 116 against 116.27.
  - Eyebrow widths are about 2px narrower: 65 against 67.31 ("Context") and 113
    against 114.94 ("Case study 04"), the 2.6px of letter spacing Chrome adds after
    the last letter.
  - Side by side, the boxes, tracking, capitals and colours look the same.
- **Status:** GAPS.md is committed with this move, so Move 19's commit has nothing
  left to do.

## Eyebrow's dashed line (from Figma, after Move 19)

Run on 2026-11-30, on the branch `figma-eyebrow`. The first change to go from Figma
to code. Derek drew a thin dashed olive line along the top of the Figma Eyebrow.
Claude Code read it with the Figma MCP, compared it with the code and the Storybook
MCP, and listed the differences and the files it would change before touching any
code.

- **Decision:** the line is an option, `rule`, used only for the chapter names
  (ChapterHeading). The hero's "Case study 04" line and its right-hand eyebrow have
  none. **Why:** Derek: "Let's just do it on the chapter label for now." The hero's
  eyebrows sit either side of a solid 46px olive hairline, which a dashed line might
  compete with. **Status:** Done, in code and Figma.
- **Decision:** `rule` is a boolean prop that adds the class `ui-eyebrow--rule`, like
  Button's `ui-button--compact`. In Figma, Eyebrow became a component set with a
  `rule` variant (false, true), with false as the default, as in code. **Why:** it
  changes how Eyebrow looks, so it's a variant, as Button's `variant` and `size` are.
  Derek's component became the `rule=true` variant, so his line, its `color/accent`
  binding and its dashes are unchanged. **Status:** Done. The Figma review frame shows
  Chapter Label with the line and Case Study Line without, as the stories do.
- **Decision:** the line is a repeating gradient using Figma's numbers (0.25px thick,
  1.4px dashes, 1.5px gaps), not a border. **Why:** the first version was a 0.25px
  CSS `dotted` border, which Derek had accepted ("Roundup is acceptable. The CSS dot
  is close enough for this example."). Chrome drew it as 1px dots with 1px gaps, and
  in Storybook Derek said: "It looks too much like really close dots. It should look
  like dashes with spaces." Figma's dashes read as dashes because each is about six
  times longer than the line is thick, and Chrome draws any border at least 1px thick.
  So six versions were rendered in the story at 1× and 2× and compared with Figma's
  own export: the dotted border, a dashed border (14 long, heavy dashes), and
  gradients 1px, 0.5px and 0.25px thick. The 0.25px gradient matched best: at 2×,
  24 dashes across "Context" against Figma's 23, at the same brightness. **Status:**
  Done; what's left is in GAPS.md.
- **Decision:** each dash is 1.65px and each gap 1.25px, keeping Figma's 2.9px
  rhythm. **Why:** Figma's round ends add half the line's width (0.125px) to each end
  of a dash. Without that, the dashes came out a little short of Figma's. **Status:**
  Done.
- **Decision:** the line runs the whole box, including the 2.6px of letter spacing
  Chrome adds after the last letter. Figma's stops at the last letter. **Why:** Derek:
  "let's do it to the end of the box." **Status:** Done; in GAPS.md.
- **Result:**
  - A background takes no space, as Figma's line doesn't. In the Eyebrow and
    ChapterHeading stories, at 1× and 2×, every box and text position is the same as
    before the line existed. The only pixels that change are the line's one row.
  - Case Study Line is unchanged.
  - Types check and all 130 tests pass. Storybook's docs list the `rule` prop.
  - Descriptions: Eyebrow.tsx's comment (Storybook's description) and the Figma set's
    description both say when to use `rule`. Each Figma variant has its own line.

## Article: "Some Assembly Required" (2026-12-01, branch `article-some-assembly-required`)

The article came from Claude Docs as a hand-off (`portfolio-2026-case-study/handoff/`):
the text, two diagrams, and a HANDOFF.md with its rules and media map. Built on its own
branch, from `figma-eyebrow`.

- **Decision:** an article template, not a case study. Its address is
  `/writing/:slug`, rendered from a data file in `src/data/articles/`, so another
  article is a new data file. **Why:** Derek: "It's definitely not a case study ...
  It's kind of a exploration ... more like an article ... an article template.
  Assuming I make more of these." **Status:** Done.
- **Decision:** Derek's wording stays as he wrote it.
  - A script compares the page with the Markdown word for word (0 differences).
  - The typos Derek approved are fixed: a double space, "Design System",
    "colour", "one off".
  - "Censored moments" stays. Derek: "that was mostly a joke on me cursing."

  **Status:** Done.
- **Decision:** each section number sits in its heading, as written ("1. …"), and a
  guide down the right-hand side marks the section you're reading. **Why:** Derek:
  "I don't like the size of the section header numbers. It's too small to figure out
  where you were ... a scrolling guide on the right side that updates you with the
  part you're at." **Status:** Done (wide screens only; on a phone, the headings).
- **Decision (replaced Dec 2: gotchas are Callout's `caution` tone, see "Round two"):** the gotchas use Callout as it is. **Why:** Derek: "It's fine that the
  gotchas reuse the call out. That's a good idea to keep with the design system."
  The body text is 1rem. Derek: "I'm okay with the body text size."
- **Decision:** Christine Vallaure stays, and her name links to her article. **Why:**
  Claude advised keeping the credit, since her rule is quoted. Derek: "Let's leave
  Christine in there, but. Mostly just link it to her article of design systems."
  The thank-you line goes. Section 6 becomes a short "What's next" footnote about a
  Figma plugin, drafted from what Derek said.
- **Decision:** Eyebrow's dashed line is at least 0.5px. On a standard (1×) screen it's
  now 0.5px. High-resolution screens keep Figma's 0.25px: at 2× the label is 0 px
  different. **Why:** the article says "I chose 0.5px as the minimum width"
  (Derek's words for the blank), so the code makes it true. Derek let Claude decide
  how ("have you answer whatever sounds right"). **Status:** Done
  (`src/ui/Eyebrow.css`; GAPS.md's Figma row updated).
- **Decision:** the pull-request blank becomes the change itself. It's a code block
  of the "Eyebrow rule from Figma" commit, with the three excerpts Derek pasted
  (Eyebrow.css, Eyebrow.tsx, ChapterHeading.tsx). **Why:** Derek: "recreate one
  based on what I give you."
- **Decision:** the prompts Derek ran become copyable snippets, not screenshots.
  - The four Figma-library prompts and the compare prompt are copied from the
    Nov 30 session, with each Figma link replaced by a placeholder.
  - The connection check is `claude mcp list`'s two lines. The recording never
    showed `/mcp`, so these are real output from running it now.

  **Why:** Derek: "turn some of those screenshots into text snippets for people to
  use ... as well as establishing some of the prompts that I used."
- **Decision:** nothing in `public/` shows Derek's folders, and nothing is blurred.
  The videos are cropped to the Figma window (and, in library-build, the Storybook
  parts to the same size around the docs), so the terminal is out of frame. The
  few frames where the screen slides past the terminal are cut, so each switch to
  Figma is a straight cut to the settled screen. The Figma stills are Derek's own
  screenshots, paired with Claude Code's words as text. **Why:** Derek: "I'd rather
  them not know, All of my directories". A first version blurred the terminal and
  the slides instead. Derek: "Honestly, I had the 1st video with the whole section
  blurred out. Annoying ... when you go back, the whole screen is blurred out, so I
  can't even see the comparison view of the figma screen."
- **Decision:** both diagrams are inline SVG, as the hand-off asked, so their
  animation, hover and keyboard focus work. On every re-render, React rewrote the
  SVG, which restarted flow-at-a-glance's moving dot; the markup object is now kept
  stable. "Components and tokens" also wraps onto two lines to fit its card. On a phone,
  each diagram scrolls sideways at 600px wide rather than shrinking its text
  (replaced Dec 2: nothing scrolls sideways on a phone; see below).
  Pause motion stops the dot too, not only the system setting. The article page
  loads on its own, when it's opened, so the home page's bundle doesn't grow.
- **Decision:** the article is a fifth tile on the home page. On a wide screen it's
  two columns, Sage over Bexa on the left, and the article over Parker & Ace over
  PLMC on the right. **Why:** Derek: "I like option two, but the top left should be
  sage, the bottom Left should be Bexa. The top right should be the article."
  - The tile rests on the Eyebrow in Figma with the coded Eyebrow on a card. The
    Eyebrow alone "looks funny".
  - Its video, played on hover, is the Figma edit with the line then showing up in
    Storybook.
- **Decision:** sections 3a and 3b use the build's own captures from the case-study
  folder (steps 2 to 21): the branch, the two token layers and their test,
  Storybook's sample stories, the labels contact sheet, the 47-card contact sheet, a
  before/after/diff, the hover bug, the focus-ring check, a story against its page
  block, and the focus-ring fix. Slot 3's Claude Code answer was never captured, so
  the question was asked again in a fresh session on Dec 1 and the real answer is
  shown as text, marked as asked again. Three Button shots were left out because
  they show Derek's email. Pictures open full size. **Why:** Derek: "Specifically
  for step 3 A and B, the build, I think that would be really essential."
- **Decision:** "Who owns what" (slot 18) is Derek's own FigJam map of how the work
  flows, redrawn as an SVG in the FigJam board's style, in place of the
  who-owns-what diagram from the hand-off. It runs as one vertical column: Single
  Run (set up once) ends in the core files, marked "Kept current after every
  change", and The work is done is a loop, with Deploy feeding back into "Tickets
  come in here" ("More tickets come in"). One step is added, "Edits in Figma;
  Claude Code compares and updates the code", so it matches section 5's round
  trip, and its note "Claude Code updates the core files" points back up to them.
  Typos fixed with Derek's OK. A first version kept the board's side-by-side rows,
  stacked; Derek: "it looks like it's not balanced correctly. Let's format
  everything to be in more of a vertical format," and "It's missing the part, where
  the work is sort of, like once it's done, more tickets come in here. That's sort
  of a loop." Its colors are
  FigJam's (board grey, salmon stickies, teal side boxes), not site tokens, on
  purpose; logged in GAPS.md. Built by `handoff/make-how-the-work-flows.py` in the
  case-study folder. **Why:** Derek: "I never really liked the who owns what flow.
  It doesn't feel right to me," and "let's stick with the fig jam board style. And
  you can recreate that to be more appropriate sized and look sharper."
- **Decision:** slot 12 (the stroke settings, clip1-2600) is dropped. Derek: "Im not
  sure what a good image would be for the clip-1-2600.jpg would actually be. Seems not
  needed." The other slots keep their hand-off numbers, so the article test now
  checks that slots are in order rather than that they have no gaps.
- **Decision:** under the compare image (slot 13), a picture of the Eyebrow in Figma
  beside the same Eyebrow in Storybook. **Why:** Derek asked for "screenshots of both
  the Figma and the Storybook display ... side by side," taken from the videos, and
  then: "that could go batter under the "compare" image". Both halves are frames
  from the full-size recordings behind the hook video (clip1 at 26:34.2, Figma at
  1016%; clip5 at 1:16.3, Storybook at 100%), cropped to the canvas only, so no
  terminal, folder or browser bar shows. The Eyebrow is the same width in both:
  Storybook stays at its recorded size and Figma is scaled down to match, with a
  light sharpen on the Storybook half for the video's softness. Made by
  `article/build-shots/figma-storybook.html` in the case-study folder.
- **Decision:** section 2 says plainly that Christine's series was the inspiration and
  that the tedious parts are what Derek ran into on his own site, not a criticism of
  her flow. A new paragraph sits just before "One confession before we start", and
  "The guide I started from" now says it was written for this site, not part of her
  series. **Why:** Derek: "I really want to make sure that people don't think I'm
  judging her, um, structure as difficult or convoluted. I just want to make sure
  that they know that it was so interesting to me that I thought I had to try it.
  And I found out some of the more tedious tasks along the way."
- **Decision:** "her two-part series" is now "her three-part series", linked to Part 1.
  Christine calls it "In-System Design: a three-part series" on all three posts (Oct
  27, Nov 3 and Nov 10); the "In-System Design flow" link stays on Part 3. **Why:**
  Derek: "It is a 3 part series."
- **Decision:** section 2 gets a hand-drawn light bulb beside its heading
  (ArticleBulb, set by `ornament: 'bulb'` on the section). When the section scrolls
  into view it slides in from the side, flickers on like an old bulb, then puts out
  its rays, once. With motion off it's simply there, lit. On a wide screen (1400px
  and up) it sits in the margin left of the heading, larger from 1520px; narrower,
  it floats at the heading's right and comes in from the right. It's drawn in the
  site's tokens, so it lights olive-white, not the yellow of Derek's sketch; a
  yellow would need a new token. **Why:** Derek: "I also thought it might be fun to
  have a little light bulb come in from the side and light, like an old school
  halogen bulb when it got to that part of the article."
- **Decision:** a light trim, after a critique (29 desktop screens, 26 media, each point
  made 3 to 7 times). Derek chose: light trim; for designers copying the flow, so the
  install gotchas, the branch-naming note, the setup snippets and every prompt stay; the
  recipe shape, finished result first; the 11 labels as a real table. Cut: 18 repeated or
  story sentences, 12 pictures and snippets (grey slots 15, 16 and 17 won't be shot).
  Moved: "The files that keep it running" up to section 2, the hover-bug picture to
  section 4, the commit block up to its own subsection. The hook's poster is now the
  finished result. Every cut is listed, with the files from before, in
  `handoff/before-trim/` in the case-study folder. Result: about 23 desktop screens, 14
  media. **Why:** Derek: "It feels very long, if I'm being honest," and "I like the
  concept of, The recipe where you see the end product up front and then all the steps
  to get there."
- **Decision:** the bulb is redrawn in the style of Derek's new illustrated avatar: bold
  navy outlines over flat fills, a pale yellow blob behind, golden sparks, and the
  four-point sparkles from his sketch. Unlit it's a grey bulb; lit, the glass warms to
  cream and yellow, the filament turns gold, then the blob and sparkles pop in. Its
  colours are three new tokens taken from the avatar (`ink900` #25263b, `sun200`
  #fedb8c, `sun500` #febd05, as the roles `drawingLine`, `drawingGlow` and
  `drawingSpark`), so the yellow is the avatar's, not invented. The Figma library
  doesn't have them yet (GAPS.md). **Why:** Derek: "For the light bulb, I have a
  slightly different design direction ... the 2nd one is the updated design for the
  avatar that I'm going to use. They should be similar if possible."
- **Decision:** the yellow blob behind the bulb is gone; the bulb and its sparkles
  stand on the page's own background. The glass still warms to the avatar's yellow.
  **Why:** Derek: "The background of the light looks weird. Maybe remove it. That
  weird, uh, vector thing in the background."
- **Decision:** the list of files in section 2 (CLAUDE.md, GUIDE.md, DECISIONS.md,
  GAPS.md) leads each item with a small Markdown file icon instead of the olive dash:
  a page with a folded corner and the Markdown mark (M and a down arrow), in the
  accent. It's a list option (`marker: 'file'`), so other lists keep their dashes.
  The design system has no icons, so it's drawn by hand (GAPS.md). The icon is 1.75rem
  wide, no dash beside it, with a little more space between the items than other lists
  get. **Why:** Derek: "Make these into icons that represent MD files instead of little
  dashes," then "make it 30% larger and remove the hyphen, it's not needed anymore. Also
  add a little bit of space between each one of the paragraphs."
- **Decision:** in the 11-labels table, the values that differ are outlined in a red,
  rounded box instead of set in bold, and the caption says "Values outlined in red".
  The red is a new token, `flag` (`brick400`, #e0604f), 5:1 on the page background,
  since the system had no red. **Why:** Derek: "people are just going to glance over
  this and not really quite get the correlation right away."
- **Decision:** on the home page, the article's tile has a small page icon (a page
  with lines of text) before its name, so it reads as an article among the case
  studies. The case-study tiles don't change: it's a `kind: 'article'` on the work
  item. Screen readers hear "Article" before the name. On hover, its title lines up
  with the name, not the icon. **Why:** Derek: "I don't want to change the case
  studies. I just want to call out the article a little bit so maybe... There's like
  an article icon in the, in the tile or something subtle."
- **Decision:** the article gets two closing sections and a second footnote. Section 6,
  "Four other ways to use it", walks through four hypothetical runs of the same loop
  (a new component, a brand color change, a new state for an existing component, a
  change that starts in code) as short numbered steps, no screenshots, and says they
  weren't recorded. Section 7, "What I learned along the way", has Derek's two
  learnings (it took longer than expected; most designers would find the setup a lot
  of work, system designers not) and two suggested from the build (the cleanup paid
  off on its own; the job became reviewing and deciding). "Would I do it again?" is a
  footnote above "What's next", so `footnote` became `footnotes`, a list. **Why:**
  Derek: "I also want to add in some kind of learnings along the way, because I think
  that's important," and "it would be fun to put like 3 or 4 case studies in how to
  use the integration... it doesn't have to be screenshots."
- **Decision:** nothing in the article scrolls sideways on a phone. The diagrams shrink
  to the column's width (the workflow map's text gets small on a phone, about 6px),
  code in the change block wraps instead of scrolling, and the tables tighten their
  text and padding under 400px and again under 360px. The diagrams and the code
  aren't keyboard stops anymore, since there's nothing to scroll. Checked at 320,
  360, 390 and 430px. **Why:** Derek: "Never allow side scroll on phones. Shrink it
  if it needs to be. Fitting within the screen."
- **Decision:** slot 13 is a "before" picture on the same layout as the Figma and
  Storybook side-by-side under it: Figma unchanged, Storybook with the line as tight
  dots, the bug that needed fixing. The recordings caught those dots on CONTEXT, not
  EYEBROW, so the Storybook half is the after frame with its dashes replaced by dots
  at the recording's size, spacing and colour, scaled to this zoom; its caption says
  it's recreated. The picture under it now starts "After the fix". **Why:** Derek:
  "recreate the issue we initially saw... make it the exact same proportions as the
  image on the bottom, just the incorrect stroke."
- **Decision:** "The other eight all came from my one line" became "The other eight
  were all caused by the one dashed line I'd added in Figma. Here are the main ones:",
  since five are listed. Derek's other wording stays as he wrote it. The nine pictures
  the article no longer uses are deleted from `public/` (their sources stay in the
  case-study folder). **Why:** Derek: "That's hard to even understand what that
  means... Keep all of my wording, I'm good with that."
- **Status:** shipped Dec 2 (PR #21, merged to `main`). No grey slots left.

### Round two: breaking up the long read (2026-12-02, after launch)

- **Decision:** section 2 ("The setup") sits on a band of its own color, edge to edge:
  a new `bgBand` role pointing at a new primitive, `slate900` (#1e1d25, the avatar's
  navy `ink900` at half over `umber950`). The band is a box-shadow clipped to the
  section, so it reaches both window edges without making anything wider. **Why:**
  Derek: "swap the background color out. Just to break up the monotony of the site
  because it's a very long scroll." Of the options tried (a dark olive, a light
  "paper" band, a navy band, this slate), slate is the one that both reads as a
  change and keeps grey text above 4.5:1 (`textMuted` 4.64:1). A 14% olive dropped
  grey text to 4.17:1, and the guide's links float over the band on a wide screen;
  the paper band would have meant re-theming the diagram, the guide and every piece
  inside it.
- **Decision:** a gotcha is a Callout with a new `caution` tone, not the dashed note:
  a gold caution sign drawn like the bulb (gold plate, navy outline), "Gotcha" in
  gold, hazard stripes down the left edge, and the text at body size (0.95rem, not
  0.76rem). On a phone the sign moves up beside the label so the text gets the full
  width. Gold is a new `caution` role pointing at `sun500`, the bulb's spark. This
  replaces the earlier "gotchas use Callout as it is" decision; it stays in the
  design system as a Callout tone, with a story and tests. **Why:** Derek: "The
  gotchas don't feel like they carry the right weight... maybe we need to add another
  design or something to make that pop a little bit more."
- **Decision:** in section 5, "Change one line in Figma" and "Compare before changing
  anything" are one subsection of three numbered steps down a dashed line: What
  changed, Where it went, How it updated. Every sentence is Derek's, in its order. The
  two full-width side-by-sides became three half-width crops of the same frames: the
  Figma panel in step 1, Storybook before and after side by side in step 3, with one
  caption (TRIM-LOG.md has the old ones). Slot 13 is retired. New article blocks:
  `steps` (each step holds blocks) and `pair` (tagged pictures side by side, stacked
  on a phone). **Why:** Derek: "it feels very repetitive. I feel like we can make that
  much more organized and condensed... showing what was changed and where it went and
  how it updated."
- **Decision:** sections can open with an illustration edge to edge (`header`,
  ArticleBanner): isometric line drawings in the style of a reference Derek shared
  (round navy lines, halftone shading, dotted callouts), on the site's olive
  (`accentBright`, the band the case studies' FlowStrip uses) with the avatar's navy
  lines. 3a shows the audit scanning every element; 3b shows the pieces grouped into
  components. They pass over the guide as you scroll. **Why:** Derek: "The sections
  need an image header to break up the monotony, maybe even a full width image... I
  think that would be a good style to hold through the rest of the article."
- **Decision (Dec 2, later; replaces the float below):** on a wide screen (1600px and
  up) a gotcha card hangs in the margin left of the text column, out of the text,
  level with the paragraph it belongs with; the text keeps its full width. Cards in a
  row share one holder and stack, so they can't land on each other; "one line in
  Figma is a dozen decisions" moved down to after the list it sums up so it clears
  the card above it. Checked with no overlaps at 1600, 1680, 1728, 1920 and 2560px.
  Narrower, the card sits in the flow at the column's width. Everywhere it slides in
  from the left as it comes into view (a scroll-driven animation, off with motion
  off; browsers without it just show the card). **Why:** Derek: "they should be
  literally out of the text column. On mobile... and on smaller screens, they can
  slide in, but I think this is a good way to break it up on large screens."
- **Decision (replaced: see above; the card look stays):** a gotcha is a card that floats left
  beside the text it belongs with: a gold strip with a navy caution sign and
  "Gotcha", over a cream card in navy text, with an olive slab edge down its left and
  bottom like the platforms in the drawings. Paragraphs wrap round it; lists,
  headings, code and notes narrow beside it; pictures, tables, the steps and the
  accordion start below it. Under 720px it's a full-width card in the flow. Since a
  float sits beside what follows it, each gotcha moved to just before its text
  (TRIM-LOG.md lists the moves; no wording changed). New roles: `surfaceLight`
  (`sand100`) and `inkOnLight` (`ink900`, 11.9:1 on the card, 8.8:1 on the gold).
  A long gotcha before a wide picture leaves some space beside its paragraph ("you
  have more colors" is the most). **Why:** Derek: "I still don't like the gotchas.
  They just don't feel right. Maybe they need to float to the left of the text. Like
  a card."
- **Decision:** section 4 opens with Derek's picture (a robot handing him a gift box
  tagged with the Figma logo), whole, on a cream band (`surfaceLight`) edge to edge;
  its white multiplies into the band, so there's no white box. A section's `header` is
  now a drawing (`{ svg }`) or a picture file (`{ src, alt, width, height }`).
  The picture as supplied gave Derek three hands; the third, armless one (the lower
  far-left hand) is painted out, its outline removed where it only met the background
  and kept where it edges the other hand, the background refilled from its
  surroundings (`tools/remove-extra-hand.py` in the case-study folder; the fixed
  full-size file is `article/build-shots/robot-gift-two-arms.png`). **Why:** Derek:
  "Here's an image for section 4," then "the guy has 3 arms. Are you able to remove
  one of the arms?"
- **Decision:** 3b's header is Derek's Component Match picture (a memory game of
  matching component cards, Derek at a laptop, the robot pointing at a match), not
  the isometric drawing; the drawing's file is gone from the repo (the generator in
  the case-study folder can remake it). Where the light band is wider than a picture,
  the picture's sides fade into it (5%), so the table and background shape that run
  off its edges don't stop in a hard line; a phone shows it full width, unfaded.
  Then 3a's header became Derek's picture too, a hand-drawn find-the-components
  puzzle (`audit-workspace.jpg`), so the isometric drawings are retired and a header
  is always a picture file (ArticleBanner lost its drawing variant). Its lettering
  is misspelled in places ("Butten", "Teggle syitns", "Checkkox", "Drepdown Pield",
  "Text inpat", "Hamburger nema", "Toast nottication", "Broken copobonent", and on the
  board and the to-do list); flagged to Derek, who sent a new version without the
  labels (only "Button", "Dropdown", "Design System Audit" and "Audit To-Do"). It's
  cropped to the drawing (its white sides were 3:1 margin the band already gives),
  1800 × 710. On a phone every header picture fills the width and the band takes
  its height, so there's no empty band above and below. **Why:**
  Derek: "I changed my mind a little bit for 3B. Here is an image of a component
  matching game. I'm going to update the 3A images as well with something similar."
- **Decision:** section 6's four ways are an accordion: native `<details>`, each with
  its title as a subheading, an icon in an olive tile (a component's four diamonds, a
  color drop, a cursor pressing a button, code) and a chevron; all closed at first.
  **Why:** Derek: "the 4 ways to use it... could be an accordion dropdown with an
  icon."
- **Decision:** section 7 is the article's conclusion: its heading reads "In
  conclusion: What I learned along the way" (a section's `lead` stands in for its
  number in the heading), while the guide keeps "7." so the list of sections still
  counts. **Why:** Derek: "turn number 7 into a conclusion... keep the number 7 in
  this article navigation... right now it doesn't feel like there's an ending."
- **Decision:** the two full-width Eyebrow side-by-sides the steps replaced
  (`figma-storybook.jpg`, `figma-storybook-before.jpg`) are deleted from `public/`;
  their sources stay in the case-study folder.
- **Status:** shipped Dec 2 (PR #22, merged to `main`).

### No TL;DR at the top (tried 2026-12-02, dropped 2026-12-03)

- **Decision:** the article has no TL;DR. One was tried on the `article-tighten`
  branch (a dashed frame under the title, one line per section, each linking down to
  its section) and taken out before it was committed. Don't add it back without
  Derek asking. A short intro under the title takes its place (below). **Why:**
  Derek: "Remove the TLDR. I don't like it."

### Tightened (2026-12-02, evening, branch `article-tighten`)

- **Decision:** the article's text is Derek's tighter version
  (`some-assembly-required.tight`, given as a `.txt` in Downloads): same structure,
  shorter wording, shorter gotchas, and the Figma components picture at a new size
  (1000 × 1030) with new alt text. `article-source.md` in the case-study folder is the
  older, longer text now, so the word check no longer matches it.
- **Decision:** the article opens with a short intro under the title, in Derek's
  wording ("I'd read a lot about building design systems with AI..." through
  "Enjoy."), a size up from the body text (1.15rem on a phone to 1.3rem wide, against
  1rem) in the body colour, as wide as the reading column. It's the article's `intro`
  field; `.art-intro` is hand-built (GAPS.md). **Why:** Derek: "I want to instead
  have a short intro paragraph. the font size should be larger than the typical
  paragraph text."
- **Decision (replaces the gotcha card, its margin placement and its slide-in):** a
  gotcha is a quick note in the margin of the text: Callout's `caution` tone is a 2px
  gold rule down the left, the bold title in the text colour, the short line after
  it in the body colour at 0.92rem, no background, shadow, strip, sign or visible
  label ("Gotcha" stays, for screen readers only). Gotchas sit in the text flow at
  every width, with no animation. The `inkOnLight` role went with the card;
  `surfaceLight` stays for the header pictures' band. **Why:** Derek asked for "a
  quick margin-style note, not a card".
- **Decision:** the article ends with the same "Next case study" row as a case study
  (NextCaseFooter), pointing at Sage Healthspan, after the footnotes and before the
  site footer.
- **Decision:** an article's header shows "Writing" beside the wordmark (under it on
  a phone, where the row is full down to 320px), so it's clear where the page lives.
  CaseStudyHeader takes an optional `section`; case studies don't pass one.
- **Status:** pushed Dec 3 on branch `article-tighten`, in a pull request. The cropped
  `figma-components.jpg` wasn't found (not in the repo root, Downloads or Desktop),
  so the old picture still shows under the new size and alt text.

### The build in three jobs (2026-12-07 to 08, branch `content-update`)

- **Decision:** the build is three jobs, each its own section: 1. "Audit the code"
  (was 3a), 2. "Decide what's a component" (was 3b, "Components"; the contact sheet
  and the kinds table moved in) and 3. "Replace, one place at a time" (new; the
  make/swap/diff/sign-off rhythm, Button, the five more and the case-study stories
  moved in from 3b, with a closing line). Derek's text is moved whole; the new text
  is the table, connectors and the closing line. Sections 4 to 7 keep their numbers. **Why:** Derek, with another AI,
  found it too wordy: "I want to break it up better for more understanding about
  what is going on", in three phases: setup, foundation, replacement.
- **Decision:** the opening two sections (the hook clip and the setup) have no
  number, so the numbers start with the build. A section can leave out `number` and
  take an `id` instead (`#s-hook`, `#s-setup`); its heading and its guide entry then
  show no number. A test checks every section has one or the other, and no two match.
  The old anchors `#s-3a` and `#s-3b` are gone, and `#s-1` and `#s-2` now go to Audit
  and Decide. **Why:** Derek: "are the first 2 even worth a number? The first one is
  kinda the hook... Then the second one is the inspiration. I think 3a is the first
  one."
- **Decision:** the three-jobs table (Job / Claude Code does / I decide) closes the
  setup, under "The build, in three jobs", just before section 1, not inside it.
  **Why:** Derek: "the graph with Audit, decide, replace should go above the numbers.
  Its weird to mention all 3 in the first one."
- **Decision:** the kinds table's lead-in says it leaves things out ("leaving out a
  few unused files and one-offs"): its rows add up to 41 of the 47 cards.
- **Decision:** a third footnote, "Same parts, different instructions", sits between
  "Would I do it again?" and "What's next": this is one of many ways to set the flow
  up. **Why:** Derek: "remind people that this is just one of a 100 ways people are
  proposing that this workflow can be established."
- **Decision:** no summary line at the top of each job. A bold one-liner opened
  each of the three at first; it said again what the heading and the table's row
  already say, so it's gone, and each job opens on Derek's own paragraph. **Why:**
  Derek: "yeah, no repeating please."
- **Decision:** the line over the table is in Derek's words: "Here's the outline for
  the heavy lifting Claude Code does in the beginning, **before** any Figma gets
  done." The table has no caption. **Why:** Derek: the earlier line ("The build came
  down to three jobs. Claude Code did the measuring. I made the calls.") "sounds very
  AI generated"; the caption said the same thing again.
- **Status:** shipped Dec 8: branch `content-update`, merged to `main` in a pull
  request.

### The narrated walk (2026-12-09, branch `article-narration`)

- **Decision:** the avatar can narrate the article. A Listen button under the intro
  ("Listen to a 3-minute walk-through", Button `outline`) opens the call card and plays
  the whole walk in place of his hello, with no short version first. **Why:** Derek:
  "because of how dense the sum assembly required article is, it might be really
  great to have that as something that my AI can narrate."
- **Decision:** the walk is Derek's own script, word for word
  (`portfolio-2026-case-study/handoff/narration-script.md`), in ten clips
  (`art-sar-1` to `10`) split at his paragraph breaks. A clip can bring its part of
  the page up as it starts: the top, a section, or a subheading with an `id` (the
  setup's "The files that keep it running" is `files`). The data is `ARTICLE_WALKS`
  in `src/components/avatar/lines.ts`. **Why:** Derek: "keep it in my voice for now."
  The lines flagged against the article ("mostly hands-off", the sand shades,
  "pushed the change back to code", "Before letting Claude touch anything") stay as
  he wrote them.
- **Decision:** the four files moved into "How things were", so he names them while
  the page shows them; the clip scrolls to the file list. **Why:** Derek: "I wonder
  if it would sound better if the 4 files ... should go in the beat 2 where they are
  in the article?", then his rewrite of that part.
- **Decision:** the walk's voice is sped up 1.11x, not the other lines' 1.25x, with
  the same +1 semitone. ElevenLabs read this text faster than the earlier lines, so
  1.25x would have run at about 5.4 syllables a second against the other lines'
  median of 4.83; 1.11x lands each clip between 4.6 and 5.2. **Why:** Derek: "match
  the speed of the other voice elements after the voice render." The recordings as
  made are in the hey-avatar repo (`speech/art-sar-*`), so the speed can change
  without paying for new ones.
- **Decision:** while he talks, a small round Pause / Resume icon sits in the bottom-
  right corner of his picture, on the compact card too, so it needs no hover or tap
  to reach. It holds any line mid-sentence (the voice, the mouth and the captions),
  and a walk waits with it. Built by hand like the tile's other controls (GAPS.md).
  **Why:** Derek: "I need to be able to pause it since its so dang long", then "it
  should only be there when they hover, or maybe smaller and just the icon on the
  bottom right corner." The icon, because phones have no hover.
- **Decision:** analytics: `AvatarOpened` gets the source `article`, and the walk is
  `AvatarPromptSelected` with the kind `article-walk` and the id
  `listen-some-assembly-required` (`docs/analytics-events.md`).
- **Status:** shipped Dec 9: branch `article-narration`, merged to `main` in a pull
  request.

### The find-it game (2026-12-09, branch `find-game`)

- **Decision:** section 1's header picture is a game: Derek's new version of the
  picture, titled "Find these elements in the image", with the twelve to find along
  the top (`audit-find-2400.jpg`, and `-4296` for a phone's full-screen view;
  `audit-workspace.jpg` retired). **Why:** Derek: "I wanted to create two in-article
  games that people can play while they're going through the article ... I'm
  basically turning the images into the game." Search-and-find first; the matching
  game (section 2's picture) comes next.
- **Decision:** played in the picture itself: click an element where it hides and it
  gets a ring, and a count under that element along the top fills in. On a phone the
  picture is too small to tap, so a Play button opens it full screen, at the screen's
  height, scrolling sideways. **Why:** Derek picked "In the picture" over a separate
  game area.
- **Decision:** find 3 copies of each element, or all of them where it has fewer
  (29 finds in all: the tooltip hides once, five elements twice, six three times or
  more). **Why:** Derek: "maybe just a few of every copy. Like 3."
- **Decision:** a miss is a small circle that fades, never a penalty; "Show me" puts
  dashed rings round every copy not found yet and ends the round; "Start over" clears
  it. A tap needn't land on the lines: each copy's area grows to at least 120 pixels
  of the picture across. Hiding spots are boxes read off the drawing by hand
  (`find-game.ts`), and a test checks each one is found by a click on its middle.
- **Decision:** the rings and the miss circle animate like everything else, so Pause
  motion stops them.
- **Status:** built Dec 9 on branch `find-game`; Derek played it on localhost: "That
  looks great", the phone's full-screen view included. He may edit the words later.

### The match game (2026-12-09, branch `find-game`)

- **Decision:** section 2's header picture is a memory game: twelve tiles face down
  on the picture's board, a pair of each face. Flip two; a match stays up, a miss
  turns back down after a second (or at once, when you flip the next tile). **Why:**
  Derek's note on the picture: "a tile-flipping game ... Something very simple where
  you flip the card and if they match they stay up and if they don't match they try
  again. Maybe it can keep score somewhere as well."
- **Decision:** the score is the same line under the band as the find-it game's:
  the last try (a match, or no match), pairs found and tries. A finished game says
  how many tries it took and remembers the best in this browser (`localStorage`,
  `game_best:sar-component-match`), so a second game can beat it.
- **Decision:** the tiles are drawn, not cut from the picture: each face and the back
  is an SVG file made to match Derek's tiles (navy outline, cream face with an orange
  lip, purple back with a sparkle), and the picture has its own drawn tiles painted
  out (a smooth fit to the yellow around them), so a tile flips over yellow, not over
  a copy of itself. Both are made by scripts in the case-study folder
  (`handoff/match-game/`). The six faces: Button, Toggle and Typography from the
  picture; Text input and Card from the books beside the robot; Checkbox from the
  find-it game. **Why:** Derek offered vectors ("Let me know if you need more screens
  or things to be vectorized"); these stand in until he makes his own, and swapping
  a file swaps a tile.
- **Decision:** on a phone the picture shows only its title and board, so the tiles
  are about 80px across; no full-screen view needed. With Pause motion, a flip is a
  swap.
- **Status:** built Dec 9 on branch `find-game`; Derek played it on localhost: "I
  think you got it on the 1st try." Not pushed yet.

---

## PADI splash page (2026-12-10, branch `claude/project-thread-ofm98c`)

- **Decision:** the splash page Derek built for his PADI applications lives at
  padi.derekjmoore.com/treasure, as its own small site in `sites/padi/` (a Worker named
  `padi-splash`, static files only), not inside the portfolio. **Why:** Derek: "I'd like
  the link to be padi.derekjmoore.com/treasure". It's a full-screen WebGL fish tank with no
  site header, footer, chassis or avatar, so it doesn't need the portfolio's React app,
  and three.js stays out of the portfolio's bundle. padi.derekjmoore.com/ sends visitors
  to /treasure (Claude's default, `public/_redirects`).
- **Decision:** `sites/` is left out of oxlint (`.oxlintrc.json`), since it holds the
  minified three.js. TypeScript, Vite and the tests don't look there.
- **Decision:** it's built by hand, not from `src/ui/` or the tokens: its own colours,
  Fredoka for its few words, glass pill buttons. Logged in GAPS.md. **Why:** it was
  built and approved as a separate test page (water colour, chest, bubble burst and menu
  all signed off by Derek on Dec 10), and is moved here as he approved it. Derek: "I
  think that looks good. Lets get it to code."
- **Decision:** the hidden chest stays hidden: a hard flick up over it opens the lid, a
  burst of mixed-size bubbles fills the screen, then a deep blue to purple screen shows
  Portfolio, Prototype, LinkedIn and Back. It stays up until Back (or Escape). **Why:**
  Derek: "I'm fine if the user needs to figure out the mechanics. I think it adds to the
  fun." The no-timer default was Claude's pick, told to Derek.
- **Decision:** Prototype links to the PADI Partner Portal prototype. The test page's title
  became "Derek Moore · Dive in", with a plain description.
- **Decision (Dec 10, after the first deploy):** the Prototype links go to
  prototype.derekjmoore.com/padi/, not the Worker's workers.dev address. **Why:** Derek:
  "let's do prototype.derekjmoore.com slash PADI. I imagine I'm going to do more
  prototypes." So prototype.derekjmoore.com is one small router Worker (`prototypes`, in
  `sites/prototype/`) that passes /padi/… to the `padi-prototype` Worker through a service
  binding; each new prototype is one more line there (its README). /padi redirects to
  /padi/ because the prototype links its files relatively; anything else redirects to
  derekjmoore.com (Claude's default). `src/data/gallery.ts` still links the workers.dev
  address; it isn't changed here.
- **Decision:** the page has its own favicon, a blue globe with latitude and longitude
  lines and a white D in the middle. **Why:** Derek: "a blue circle with a D in the
  middle, but the blue circle will be similar to the PADI one with the latitude and
  longitude lines." The blue (#174293) is sampled from the PADI globe on the chest; the D
  is the portfolio favicon's Big Shoulders D (Claude's pick). The first deploy pointed at
  a /favicon.svg the site didn't have.
- **Decision:** the animals may come to rest on the chest and hide it. **Why:** Derek:
  "It's fine if the animals block the chest. That's just a physics thing."
- **Decision:** accessibility isn't a goal for this page. The review's points (the chest
  menu doesn't keep or return focus, zoom is locked, the canvas label has no role) are left
  as they are. **Why:** Derek: "I'm not worried about accessibility on this."
- **Decision:** unused code is gone, and a resize lays the tank out once the size settles.
  Removed: the first height-field water (replaced by the particle water), the particle
  water's unused push, tilt and bounce, the splash curtains (switched off), the simple toy
  animals the 3D figurines replaced (plus the unused dolphin and ray), an unused back-glass
  material, and leftover objects and shader values nothing read. A resize now waits 150 ms
  for the size to settle, since each one rebuilds the tank, refits the water and resizes
  the render targets, and a window drag fires dozens. **Why:** Derek, after the review:
  "Remove the unused code lines" and, on resizing, "If I can limit it, let's limit it."
- **Decision:** the boat is Derek's clay dive boat, rebuilt in three.js from his picture
  (`~/Downloads/new boat.png`): a blue hull with a cream band and an orange rub rail, a
  cream cabin with a porthole, a side window and a windscreen under a blue roof with a
  stack, two yellow tanks, a dive flag that waves, cream deck rails and a boarding ladder.
  The hull's lines (deck line, keel line, band heights) and every part's place were
  measured off the picture, and a side-on render was laid over it to check the match. At
  night the windows glow amber and a lamp inside the cabin warms the deck, rails and roof.
  The surface has a faint pressed-clay dent (a `CLAY` bump in the shared stone shader, no
  change of colour). The pieces are merged into one mesh per material, about seven draw
  calls. **Why:** Derek: "I have never liked the boat that is on this landing page. So, I
  created a new image of a boat that I like ... the cabin lights turn on at night, so that
  will need to be modeled as well." The waterline sitting across the lower blue was
  Claude's pick.
- **Decision:** the boat floats. Before, it was pinned to the water's height at its middle
  and turned to the local slope each frame, so it jumped with every ripple and could never
  go under. Now the water lifts it at seven points along the keel, as much as each one is
  under the surface, and drags on it where it's wet. So it lags the water a little, rides
  a long swell bow up then bow down, lets a steep crest wash over the deck and bobs back
  up, and falls if the water drops away. Guards: lift is capped (a hull full of air only
  rises so fast), past about 25° it pushes harder to come level, so it never turns over,
  how fast the water can drag it up is capped, and it can't fly more than about two boat
  heights above the water. A shake of the whole tank still nudges it, less than before. A
  drag on the screen reaches it only through the water. The physics was tuned on test
  waves (`floatBoat` in the page) before it went in. **Why:** Derek: "the boat seems to
  react too strongly and is not able to go below the water. Is there a way to get it to
  react more natural when the waves are larger?"
- **Decision:** the tanks can fall off. They ride on deck until the boat's speed changes
  by 3 to 3.8 in about a tenth of a second (a hard flick or a big jolt; a gentle shake keeps
  them on), or it tips past 43°. Then they keep the speed they had, hop the rail toward
  you, splash in, sink faster than the animals (steel) and lie on their side on the sand.
  After 30 s the sand takes them back and they pop up on deck again. Their grip is one
  number in `tankStep`. **Why:** Derek: "Is there a way that if the boat moves too fast
  the tanks fall into the water?" The thresholds and the return to the deck were Claude's
  picks.
- **Decision:** opening the chest is cinematic. The flick still pops the lid and sends out
  the bubble gush. Then a wall of whitewash (churning foam torn into upward streaks, packed
  with tiny bubbles and a spray of bigger ones ahead of it) rises up the screen and
  swallows it while the tank pushes in toward the chest. At full white the tank stops and
  the circling-shark ocean takes its place. The foam then breaks into holes from the
  bottom and lifts away, and the three links pop in over the sharks. Back runs it the
  other way, faster. The foam is one shader on its own small canvas over everything (it
  has to cover the links' screen too), drawn at about 400k pixels and only while it runs.
  The tank does no physics and no drawing while the links are up. **Why:** Derek: "make
  the bubbles that come out of the chest, more of a cinamatic experience? I want it to
  feel like you are being consumed by whitewash and bubbles, then it clears with the 3
  options."
- **Decision:** the links sit over Derek's circling-shark ocean: the `rive-ocean` scene,
  the signed build from the PADI onboarding (`public/ocean.riv`, no watermark), on the Rive
  web runtime `@rive-app/webgl2@2.59.0` (the current version, pinned, from unpkg). The
  runtime and the file load only when someone presses or flicks the chest, never for
  everyone. The foam holds white until the ocean is ready, and if it fails the old
  blue-to-purple screen shows. The scene's `dive` number swims the view up into the light
  while the screen is white, and is let go as the foam clears, so the view pulls back to
  the sharks. Clicks still scatter the sharks. The buttons are navy glass so they read
  over the bright water. **Why:** Derek: "It might actually be cool to have the circling
  shark Rive animation used in the background when they are making the decision to click
  on my portfolio, prototype, or linkedin post." The swim-up pull-back and the navy
  buttons were Claude's picks.
- **Decision:** phones that ask before sharing motion (iPhones) get a "Turn on shake"
  button at the top left. Safari only allows the motion prompt from a tap it counts as a
  real gesture. The page had asked on the first finger-lift anywhere, which on the canvas
  may not count, and it never asked again after a try that failed. Now the button asks
  first thing in its tap, any later tap retries until one counts, and the button goes
  once motion is on (or says "Shake is off" if it's refused). Add `?motion` to the address
  for a readout of the permission, the motion events and the shakes. **Why:** Derek: "I
  don't think the site is using the phone excelleramitor for the motion."
- **Decision:** both Prototype links (the Dive in menu and the chest's) say "Not designed
  for mobile view" under the label, on every device. **Why:** Derek: "on the link to the
  Prototype, please mentions its not designed for mobile view."
- **Decision:** everything in the tank bumps into everything else, not only the letters.
  Each letter, animal, the diver, a loose tank and the boat is a capsule on the screen (a
  line with a radius) taken from its box as it's turned, plus how far it reaches toward and
  away from the glass. Two things touch only where those depths overlap, so the fish that
  swims in front of the letters still passes in front of them. The heavier one wins: a stone
  letter hardly moves when a fish hits it, and the boat dips and tilts when a letter lands on
  its deck. Two rules keep the name readable: an animal that lands on a letter sitting at
  home slips off the front after about a second and a half, and anything resting on the
  boat slides off the nearer end after about half a second (out of the water nothing pulls
  a letter home, so it would ride the boat forever). The letters keep their own round bump
  with each other, so they pile up as before. The whole check costs about 0.04 ms a frame.
  **Why:** Derek asked whether the creatures and boat bump into each other, then: "yeah,
  lets let them bump." The two slip-off rules were Claude's picks.
- **Decision:** a kelp bed stands in front of everything in both bottom corners, rooted just
  inside the front glass. It's tallest at the screen edges and shorter toward the middle,
  so the middle stays clear. It has three kinds of plant:
  - giant kelp (Macrocystis, new): a stipe with long golden blades, each on a small gas float
  - feather boa kelp (Egregia, already in the tank)
  - surfgrass (Phyllospadix, new): low tufts of bright green ribbons

  Phones get about half the plants. They all sway in the same current as the plants
  behind. **Why:** Derek: "can you add more seaweed but maybe have it look like it is in
  front of the objects? Closer to the bottom of the screen on both sides. The Pacific Ocean
  has a lot of sea weed when it is healthy." The choice of Pacific species was Claude's.
- **Decision:** the hint that drifts across now says how to open the chest first: "Quickly
  swipe the water up from the chest to open it" on phones, and "drag" instead of "swipe" on
  a computer. The old play hint follows it. If the chest is still shut 20 s after that, the
  chest hint drifts by once more. Longer lines drift slower. **Why:** Derek: "its not clear
  for users how to open the chest. They miss the bubble animation and just click on the
  'dive in'. Maybe the words that scroll across at the beginning could indicate them to
  quickly swipe the water up to open the chest?" The wording is his.
- **Decision:** the splash page records in LogRocket, in the portfolio's project
  (`hsztbz/portfolio-site-traffic`), from LogRocket's CDN script since the page has no
  build. It only records on derekjmoore.com addresses, and `?analytics=off` works as on the
  portfolio but has to be set on this site separately. The tank is a canvas, so replays
  probably show it blank. Custom events cover what happens inside it: `TreasureChestOpened`
  and `ShakePermission`. The details are in `docs/analytics-events.md`. **Why:** Derek: "can
  you add analytics to this as well. It can be bundled with the portfolio site Log Rocket
  id." The two events were Claude's picks, to show whether people find the chest.
- **Decision:** a realism pass, five small things that make the tank look more real and
  sharper:
  - **Soft shadows on the sand** under the letters, animals, diver, loose tanks, rocks,
    chest and boat. Underwater light comes mostly from above, so each shadow sits under its
    owner, fainter and wider the higher it is, and a little toward the back, away from the
    sun. The boat's is only a faint, wide patch. The shadows follow the dunes, take on the
    water's colour in the distance the way the sand does, and fade at night. One draw for
    all of them.
  - **The rippling light on the tops of things.** The bands of light the waves focus
    already played on the sand. Now they also fall on the letters, animals, chest, diver
    and rocks: brightly on upward faces, faintly on sides, and only under the water.
  - **Sharper on phones.** Phones now draw at up to 2× (they were capped at 1.5×, so a 3×
    iPhone drew at half its sharpness). The page already steps down by itself if frames run
    slow.
  - **Marine snow:** 160 drifting specks (90 on phones) that move with the current, sink
    slowly, and are brighter near the glass.
  - **A deeper edge fall-off under the water,** strongest in the bottom corners, on top of
    the light lens vignette that was there.

  Cost, measured with a software GPU, so only good for comparing: the whole of the Dec 11
  work (bumps, kelp and this pass) took a desktop frame from 132 to 144 ms, and a phone
  frame at the old resolution from 100 to 108 ms. The 2× phone resolution is the real
  cost: 167 ms against 108 ms. Script time per frame went from 2.5 to 3.0 ms. Red light
  fading with depth was left out on purpose: it would be more accurate, but it would dull
  the orange diver, starfish and octopus, and the page is meant to feel like a toy. **Why:**
  Derek asked for "low lift elements that will improve the visuals to looks more realistic
  or crisp", then "do them all as long as they don't compromise proformance much." If the
  phone feels less smooth, the 2× cap is the one line to take back (`DPR` near the top of
  the script).
- **Decision:** a loader, animals that arrive late drop in, the sharks download early, and a
  fish cursor (Dec 11):
  - **The loader is the dive boat, drawn and then coloured in,** in the middle of a sky-and-sea
    card. It's drawn in navy ink while three.js downloads. It's coloured in from the
    waterline up while the tank is built. Then the card fades into the tank.
    - Building the tank holds the page for a moment, and a drawing animation would freeze
      half drawn. So the colouring is a transform the browser keeps moving by itself.
    - The build waits for the ink to finish, about a second. On a fast connection the tank
      therefore shows about a second later than before. On a slow one the loader costs
      nothing.
    - It's SVG and CSS, not Rive: Rive's runtime is 1.1 MB compressed, bigger than
      everything the loader is waiting for.
  - **The animals are their own file now,** `toys.json`, asked for once three.js is in. The
    page drops from 138 KB to 71 KB compressed, so the tank shows sooner.
    - If the animals land while the loader still covers the tank, they start where they
      would be.
    - If they land after, they drop in from the sky one by one, splash in and sink.
    - `?drop` on the address always drops them in, to see it on a fast connection.
  - **The shark ocean's files download ahead, but its engine waits for the chest.** They're
    prefetched into the browser's cache about 3 seconds after the animals have landed, so
    the sharks are ready about half a second after the chest is touched. With Data Saver on,
    they still wait for the chest.
    - The first build started the engine early as well, and kept it paused. That added 27 MB
      to the tab (218 MB against 191 MB live), measured after Derek's Chrome lost its tabs
      while trying it. No cause for that was found.
    - Starting the engine only at the chest brought the tab to 185 MB, below the live
      version. All builds held 60 fps at his screen's full 2× size.
  - **The first hint waits for the tank,** so it can't drift across the loader.
  - **Under the water the mouse cursor is a small orange fish.** Its nose is the point. It
    turns to face the way it swims, tilts as it climbs or dives, beats its tail faster the
    faster it goes, and lets out a bubble now and then. In the sky, over the buttons and
    on touch screens it is the normal cursor.

  **Why:** Derek asked to "put the boat in the center and load it up like filling in a
  drawing for the initial loader," and to "download the shark." For whatever finishes after
  the tank: "since this is a play off toys. How about if they finish loading after the tank
  they fall in form the sky and sink. If they load before, they start as they are in the
  scene." On the cursor: "can you make the cursor turn into a fish when its underwater? I
  want to see if that looks fun."
- **Decision:** a share card and a full set of icons (Dec 11).
  - **The card:** Open Graph and Twitter tags with a 1200×630 picture of the tank: a real
    capture at 2× with the button and hints hidden, picked from eight loads as the one
    where no animal covers the name.
    - The card's title is the portfolio's, "Derek Moore — Product & Systems Designer", so a
      recruiter reads the role first. The page's own tab title stays "Derek Moore · Dive in".
    - The description is the page's existing one, which names the PADI prototype.
    - The canonical address is /treasure, the address the root redirects to.
  - **The icons:** the SVG globe was there and served correctly, but nothing else was.
    `favicon.ico` and `apple-touch-icon.png` are now made from it, for Safari, Google, link
    previews and iPhones.

  **Why:** Derek: "Its missing some Open GL stuff. Can you also make sure the favicon is
  loading correctly? I don't see it on the live site. The purpose of this page is to reach
  someone at PADI that is in charge of hiring people but also creatives will look at it."
- **Status:** live at padi.derekjmoore.com/treasure since Dec 10 (`npx wrangler deploy`
  from `sites/padi/`, run at Derek's request). Redeployed Dec 10 with everything above
  (version 8d9079fe, then 3e91249c with the shake button and the prototype note), and on Dec 11
  with the bumps, the front kelp bed, the chest hint, LogRocket and the realism pass (c14f259a),
  then with the boat loader, the dropping animals, the prefetched shark files and the fish cursor (89732f9d),
  then with the share card and the full icon set (1cd37aba), and prototype.derekjmoore.com went live the same day (`npx wrangler
  deploy` from `sites/prototype/`, version 01a83e32): /padi/ serves the PADI prototype
  through the router, and the bare address goes to derekjmoore.com. Derek: "let's fix the
  prototype dot Derek J.Mork.com/paddylink as well as push this up so I can see what it
  looks like. I'm not worried about people visiting or clicking around as it's,
  obviously, just for testing right now." Both still ship by hand with wrangler, from
  this branch, not through main's pipeline.

## Scope and governance (from the chat about the guide)

- **Decision:** everything on the site goes into the design system, with the caveat
  that we may not capture every component on the first pass. **Why:** Derek: "Ideally,
  in a well governed design system, everything on the site is within the design
  system." **Status:** Agreed; became Step 3 (Prompts J to P).
- **Decision:** classify each component by kind: Primitive, Block, Chrome, Experience,
  Page, Behavior, plus Unused for files nothing renders. **Why:** Derek: "an important
  part of each Design is understanding which ones are components and not, and which
  ones are sort of one off." **Status:** Agreed.
- **Decision:** review the inventory visually on a screenshot contact sheet before
  any code changes. **Why:** Derek asked for a visual review step and said "Yes."
  **Status:** Agreed (Prompt J).
- **Decision:** platform rules live at the component level and follow each platform's
  guidance (WCAG 2.2 AA for web; Apple's and Google's guidelines if native ever
  comes). **Why:** Derek: "as long as it's adhering to the best practice guidance."
  **Status:** Agreed.
- **Decision:** plan for heavy token use in the Figma steps. **Why:** Derek: "You're
  gonna want to make sure you have lots of tokens for the step." **Status:** Noted.

## Keeping everything in one place

- **Decision:** the repo becomes the one source of truth for the guide and this file,
  in `docs/in-system-design/`, with the revised prompts written into GUIDE.md. Claude
  Code updates both after each move and commits them with that move (a rule in
  CLAUDE.md), and the branch is pushed so every session reads the same thing.
  **Why:** Derek: "I am a little worried that my claw code and what we're talking
  about is starting to branch off." **Status:** Agreed 2026-11-19, when Derek asked
  for the build docs to go into the repo; Done in `87c0522`, and the branch was pushed.
  gaps.md stays outside the repo for now; the guide's GAPS.md (Moves 18 to 19) is
  where it lands. (It landed earlier, on 2026-11-20: see "Component inventory".) The
  old DECISIONS.md in the case-study folder was deleted, so this file is the only
  copy.
- **Decision:** fix the guide where it drifted from what was run: Move 5 stages files
  by name, the "Done when" lines for Moves 6 and 7 point to the approved differences,
  the intro's counts are corrected (223 style blocks; the patterns weren't used),
  Move 8 shows the install command that actually ran, and Prompt D names
  `preview.tsx`, which is what Storybook 10.6 creates. **Why:** CLAUDE.md's rule
  (update the guide with each move). **Status:** Done with the Move 8 commit.

## Case study copy in Derek's voice (2026-12-14, branches `bexa-copy` and `sage-copy`)

- **Decision:** case study copy follows Derek's voice guide, "The Curious Builder."
  - Plain, direct language that reads like a person thinking out loud, not a pitch.
  - The why behind decisions, what broke and how it was fixed, seen from a reviewer's
    side (judgment, edge cases, keeping the system honest).
  - Strict rules: no em dashes; cut "actually," "real," "just" and marketing words;
    honesty over hype.

  Bexa is first. Derek expects traffic there soon.
  - Facts and numbers are unchanged, and his own lines that already fit were kept.
  - **What changed:**
    - The slogan-shaped lines: "The audit wasn't a delay. It was the work." and "the
      difference between hoping … and knowing".
    - The aphorisms: "trust is the product" and "One tool for everyone serves no one".
    - "never happens quietly again", "Unique applications", "actually" and "real".
    - Every em dash on the page, the alt text included. The footer's "— the community
      vet." became "the community vet.": the note is already set apart in small italics.
  - The headline is now "One device screens for cancer. Running it as a service took four
    systems." It wraps to the same number of lines as before on desktop and phone.
  - The mass stat read "1,600+", which was wrong. It is now "16k+", in the same form as
    the "9k+" exams next to it. Derek: "It is 16,000."

  **Why:** Derek: "I wanna make sure that the content doesn't sound robotic or AI
  generated," with the guide above ("NEVER use em dashes", "Prioritize honesty over
  hype").

  **Status:** Done. Merged with PR #29 on 2026-12-14. Still open:
  - Parker & Ace and PLMC still end their footer notes with an em dash.

- **Decision:** Sage gets the same pass, on `sage-copy`, built on `bexa-copy` so the two
  edits to this file don't conflict.
  - Facts and numbers are unchanged. The lesson "Follow the data over your own bet." and
    its text are Derek's and stay as they are.
  - **What changed:**
    - The pitch lines: the headline's "Now you can read it." (now "Most of it goes
      unread."), "next steps you can act on", "readable and actionable", "the site that
      sells the same promise", "for the world around you", "room to breathe".
    - The slogan-shaped lines: "We made our bets. The data moved them.", "Guidance,
      never diagnosis.", "Following the evidence beat defending the plan.", "It's the
      difference between a number you rely on and one you second-guess", "When free
      love meets paid".
    - "Everyone's health data" became "People already have years of health data". It
      was an overclaim.
    - Every "actually", "just" and "real", and every em dash, alt text and the footer
      note included.
  - The new outcome lead and first lesson use Derek's own line from the avatar
    narration: "the feature people loved wasn't the one we thought they'd pay for."

  **Why:** Derek, after Bexa: "I kinda want to do the same thing for Sage."

  **Status:** Done. Merged with PR #30 on 2026-12-14.

- **Decision:** the avatar's narration stays as it is and doesn't have to match the page.
  This covers the `cs-*` scripts and audio in `public/avatar/speech/`.
  **Why:** Derek prefers the avatar not saying the same thing the page shows: "I think
  it makes it a little bit more unique of an experience."

  The numbers check out. Bexa's 9k+ exams on the page is right. The narration's
  "sixteen thousand" was meant as masses located, not exams, and Derek is fine with it
  as is.

  **Status:** Agreed 2026-12-14.
