# Gaps

What the site still builds by hand, and what should replace each one (the rule is in
CLAUDE.md). The older gaps from `portfolio-2026-case-study/gaps.md`, outside the repo,
moved here on 2026-11-20 (see "Older gaps" below).

## Waiting (component inventory, 2026-11-19)

From the inventory Derek reviewed after Move 12. Each of these waits on something before
it can be built. The decisions are in `docs/in-system-design/DECISIONS.md`, under
"Component inventory".

### Patterns drawn inline

| Pattern | Where | Places | Should become | Waiting on |
|---|---|---|---|---|
| Uppercase nav link | `src/components/home/SiteHeader.tsx:108, 111` (desktop), `:141, 155, 169` (phone menu); `src/components/casestudy/CaseStudyHeader.tsx:54` (← All work), `:99` (section nav) | 7 | One nav-link component in `src/ui/` | A design call: there are four sizes (0.62 to 0.8rem), so one size moves both headers. The section nav (`:99`) already matches the small label exactly (0.62rem, 0.18em, `textFaint`). |
| Stat: big number with a small label | `src/components/casestudy/StatBand.tsx:23` (number), `:26` (label); `src/styles/about-rail.css:286–310` | 2 | A stat component | A design call: the labels match, but the number's size and colour don't, and StatBand counts up. |
| Arrow buttons (← →), and the flow viewer's Close beside them | `src/components/casestudy/FlowStrip.tsx:170, 180` (the strip, `.stripArrow`), `:291, 294` (the viewer, `.arrow`), `:297` (the viewer's Close, `.close`) | 5 | Button, with an icon-only form | Button has no icon-only form yet, and the strip's arrows use each case study's brand colours. The viewer's Close is styled as one set with its arrows, so it moves with them (DECISIONS.md, "Five promotions"). |
| Media tile: cover and title, linking to a piece of work | `src/components/home/Hero.tsx:162, 168` (styles in `hero.css:334–475`); `src/pages/Gallery.tsx:97` (GalleryTile) | 2 | One tile component, if the two designs converge | They're two different designs, and the Gallery page isn't linked from the site. |
| Case-study section frame: top rule, alternating background, inner padding | `src/pages/CaseStudy.tsx:253, 291, 330, 377, 454` | 5 | A section component in the Case study folder | Its padding is `layout.sidePad`, a `clamp()` that Figma variables can't hold (Move 15). |
| Avatar card's tile controls: small see-through pills over his picture (Mute, Camera off), and the round Pause / Resume icon in its bottom-right corner (added 2026-12-09 for the article walk) | `src/components/avatar/AvatarCall.tsx` (`.tileControls`, styles in `avatarGuide.module.css`) | 3 | Button, with a small form for over a picture (and an icon-only one) | A design call: they sit over the avatar, so they need a see-through look Button doesn't have |

### Components outside `src/ui/`

| Component | Where it renders | Should go | Waiting on |
|---|---|---|---|
| SiteFooter | `src/pages/Home.tsx:49`, `src/pages/CaseStudy.tsx:535`, `src/pages/Gallery.tsx:92` | Storybook's Site folder | Prompt L (Move 22) |
| AvatarToggle: the cartoon / real avatar switch, his two faces either side of a small track (`src/components/AvatarToggle.tsx`, `AvatarToggle.css`; added 2026-12-03) | SiteFooter, next to Pause motion | A Switch in `src/ui/`, with an optional image or icon on each side | There's no switch in `src/ui/` yet; built by hand from tokens.css variables |

ChapterHeading, PlaceholderFigure and PersonaCard left this table on 2026-11-20: they have
stories in the Case study folder (Prompt K), with the other six case-study blocks.

### The PADI splash page (`sites/padi/`, added 2026-12-10)

Its own site at padi.derekjmoore.com/treasure, outside the portfolio app.

| What | Where | Should become | Waiting on |
|---|---|---|---|
| The whole page: standalone HTML with its own colours, type (Fredoka) and three.js, outside React | `sites/padi/public/treasure.html` | Its colours as tokens; its glass pill buttons and outlined Back a Button form for over a picture or a dark screen | A call on whether the page joins the system at all, or stays a one-off like a gallery piece |
| The menu screen: full-screen deep blue to purple overlay with four buttons | `sites/padi/public/treasure.html` (`#loot`) | A full-screen menu (dialog) component in `src/ui/` | The same call |

## Older gaps (moved from the case-study gaps.md, 2026-11-20)

### Buttons that weren't Button yet: switched

Logged 2026-11-19, Derek: "Log the three missed buttons (Tidy it up toggle, collage open
and Close, phone Menu) as a gap to fix after Storybook." Switched on 2026-11-20, approved by
Derek and committed as "Five promotions" (DECISIONS.md, "Five promotions"):
- the Tidy it up toggle, the image collage's Close, the full-size view's Close and the
  phone Menu are on Button (outline, compact), the toggle with `aria-pressed`;
- "Show me the images →" is the Callout's link.

The flow viewer's Close isn't switched: it waits with the arrows (above).

### Also open

The "Next case study" label and the context panel's scattered tags are settled as one-offs
that stay inside their components (COMPONENTS.md; Derek: "They're one offs.").

| Gap | Where | Now | Should become, and when |
|---|---|---|---|
| Motion tokens | `src/ui/Button.css:7` (`--ui-button-ease`, a literal curve) | | A motion token. Code only: Figma can't store easing. |
| Layout tokens | `src/theme/tokens.ts:142` (`layout.sidePad`, a `clamp()`) | | A layout token, once there's a way to hold a `clamp()`; Figma variables can't (Move 15). |

## Article page (branch `article-some-assembly-required`, 2026-12-01)

The article template (`src/pages/Article.tsx`, `src/components/article/`, `src/styles/article.css`)
uses Eyebrow, Callout, Aside, Label and PlaceholderFigure as they are. These parts are
its own, built by hand:

| Hand-built | Where | Should become | Waiting on |
|---|---|---|---|
| Article text styles: body 1rem / 1.75, subheading 600 1.2rem | `src/styles/article.css` (`.art-p`, `.art-h3`, `.art-list`) | Text-style tokens, and Figma text styles beside Display, Heading and Body | Nothing for now: Derek kept 1rem ("I'm okay with the body text size"); he plans to cut the article's text |
| Lists with olive em-dash bullets and numerals | `article.css` (`.art-list`) | A list style, if case studies need one too | Nothing yet |
| The red outline on a table's flagged values (the 11 labels' odd ones out), in a new `flag` colour token (`brick400`, #e0604f, 5:1 on the page background). The Figma library doesn't have it yet | `article.css` (`.art-table strong`), `src/theme/tokens.ts` | The `flag` variable in Figma; a Table primitive with a flagged-cell option | The next Figma variables pass, and a second table |
| Two page icons drawn by hand: the Markdown file icon that leads each item in a list of files (in accent), and the article icon before the article's name on its home tile (a page with lines of text, in the tile's text colour) | `ArticleBlock.tsx` (`MarkdownFileIcon`), `article.css` (`.art-list--files`, `.art-file-icon`); `Hero.tsx` (`ArticleIcon`), `hero.css` (`.tile__kind`) | An Icon primitive in `src/ui/` (they share the page shape), and the icons in Figma | Nothing: there are two now, so this is ready when Derek wants it |
| The table | `ArticleBlock.tsx` (`table`), `article.css` (`.art-table`) | A Table primitive | A second table anywhere on the site |
| Code: inline code, the code-change block (the commit, then each file's excerpt) and the snippets to copy (prompts, command output; their Copy button is Button) use a monospace font stack with no token and a 4px corner that isn't `radius.control` | `article.css` (`.art-code`, `.art-change`, `.art-pre`, `.art-snippet`), `ArticleSnippet.tsx` | A code font token, and Code and CodeBlock primitives | A second use outside the article |
| The to-do marker for the author's blanks | `RichText.tsx` (`ToDo`), `article.css` (`.art-todo`) | Nothing: it must be gone before the article ships | Derek's blanks |
| A quoted rule: display-face quote inside an Aside | `ArticleBlock.tsx` (`rule`), `article.css` (`.art-rule__quote`) | A pull-quote style or an Aside option | Derek's call |
| Done (Dec 2): a gotcha is Callout's `caution` tone, a quick note in the margin of the text: a 2px rule in `caution` (`sun500`), the bold title in the text colour and the short line in the body colour, "Gotcha" for screen readers only (`.ui-callout__sr`, the site's first visually hidden text). In the text flow at every width. The Figma library has no Callout yet, nor the `caution` variable | `src/ui/Callout.tsx`, `Callout.css` | Callout in Figma, with both tones; a site-wide visually-hidden utility if a second component needs one | The next Figma pass |
| The "Writing" label in the header on an article: Eyebrow beside the wordmark after a hairline, under it on a phone. The header itself is still hand-built with inline styles | `src/components/casestudy/CaseStudyHeader.tsx` (`section`), `src/styles/global.css` (`.cs-head__where`) | A shared site header in `src/ui/` or a Chrome folder, with the section as a prop | The header becoming a component |
| The article's intro under the title: a paragraph a size up from the body text (`clamp(1.15rem, 1.5vw, 1.3rem)`), in the body colour, as wide as the reading column | `src/pages/Article.tsx`, `article.css` (`.art-intro`) | A lead-paragraph text style (a type token or a `src/ui` text primitive), which the case study's intro and the home hero's line could share | A second use |
| The accordion (section 6's four ways): native `<details>` with an icon tile, a subheading and a chevron; four more hand-drawn icons (component, color, state, code) | `ArticleBlock.tsx` (`accordion`, `WAY_ICONS`), `article.css` (`.art-accordion`, `.art-acc`) | An Accordion primitive in `src/ui/` (the snippets disclosure is another take on it), and the Icon primitive below | A second use |
| Numbered steps down a dashed line (one change followed start to finish), and pictures in a tagged pair (Before / After) | `ArticleBlock.tsx` (`steps`, `pair`), `article.css` (`.art-steps`, `.art-pair`) | A Steps block and a compare-pictures block, if case studies want them | A second use |
| A section on a band of its own color, and a section's header picture edge to edge (ArticleBanner: a drawing, or a picture file on a cream `surfaceLight` band). The band's color is a new `bgBand` role (`slate900`, #1e1d25). The Figma library doesn't have it yet | `Article.tsx`, `ArticleBanner.tsx`, `article.css` (`.art-section--band`, `.art-banner`), `src/theme/tokens.ts` | The case-study section frame (above) could share the band; `bgBand` in Figma | The next Figma variables pass |
| The header pictures (3a, 3b, 4) are Derek's own picture files on a cream band (`surfaceLight`); the isometric drawings made for 3a and 3b are retired (the generator in the case-study folder can remake them) | `public/writing/some-assembly-required/audit-find-2400.jpg` (and `-4296`), `component-match-board-2400.jpg` (and `-3600`), `robot-gift.jpg`; `ArticleBanner.tsx` | Nothing | Nothing: Derek's second 3a picture dropped the misspelled labels |
| Done (Dec 9): the find-it game in section 1's header picture. Hand-built: the marks drawn over the picture (a count pill under each item to find, in `drawing-line`, olive once it's found; an `accent` ring round each find; dashed `drawing-line` rings for Show me; a fading circle for a miss), the score line under the band (Label, then a line of body text, then Button `outline`s), and a phone's full-screen view (a native `<dialog>` with the score and Done along the top, the picture scrolling sideways at the screen's height). Hiding spots are boxes read off Derek's drawing by hand | `ArticleFindGame.tsx`, `findGame.ts`, `src/data/articles/some-assembly-required/find-game.ts`, `article.css` (`.art-find`) | A Dialog primitive in `src/ui/` for the full-screen view, and a game frame the matching game can share | The matching game (section 2), the second use |
| Done (Dec 9): the match game in section 2's header picture. Hand-built: twelve tiles over the picture's board (native buttons that flip in 3D), each face and the back a picture file drawn to match Derek's tiles, so their colours are the drawing's, not tokens (like the FigJam diagram); the picture itself has its drawn tiles painted out. The score line is the find-it game's (`.art-game__status`) | `ArticleMatchGame.tsx`, `matchGame.ts`, `src/data/articles/some-assembly-required/match-game.ts`, `public/writing/some-assembly-required/match/*.svg` (made by `handoff/match-game/make-match-tiles.py` in the case-study folder), `article.css` (`.art-match`) | Derek's own vector tiles, if he makes them; a game frame shared with the find-it game | Nothing |
| Links in an article's text: accent, underlined, opening in a new tab (TextLink is the small uppercase kind, for footers) | `RichText.tsx`, `article.css` (`.art-link`) | A body-text link style in `src/ui/`, if case studies ever link out | Nothing yet |
| The guide: the article's sections down the side, docs-style, the one in view marked | `ArticleGuide.tsx`, `article.css` (`.art-guide`) | A docs-style section nav primitive, if a second page wants one (the case-study header's chapter row is another take on it) | Nothing yet |
| The "how the work flows" diagram uses FigJam's colors (board grey, white sections, salmon stickies, teal side boxes, grey outlines) and a system font, not site tokens | `src/data/articles/some-assembly-required/how-the-work-flows.svg` (made by `handoff/make-how-the-work-flows.py` in the case-study folder) | Nothing: it's a picture of Derek's FigJam board, on purpose | Nothing: Derek chose the FigJam board style ("let's stick with the fig jam board style") |
| The light bulb beside section 2's heading: an SVG drawn in the style of Derek's illustrated avatar, with its own keyframes (slide in, flicker on, sparkles pop). Its colours are three new tokens taken from the avatar: `drawing-line` (#25263b), `drawing-glow` (#fedb8c), `drawing-spark` (#febd05). The Figma library doesn't have them yet | `src/components/article/ArticleBulb.tsx`, `article.css` (`.art-bulb`), `src/theme/tokens.ts` | An illustration piece in `src/ui/` if the site gets more drawings; the three drawing variables in Figma | A second drawing, and the next Figma variables pass |

## Figma: where it differs from the code

The Figma file mirrors the code, and the code wins. These are the differences that
couldn't be fixed in Figma, or that wait on a call.

| Gap | Where | Now | Should become, and when |
|---|---|---|---|
| Fluid type sizes | Display and Heading text styles (Move 16); the code is `clamp()` in `src/pages/CaseStudy.tsx` (`h1`, `h2Style`) | Figma holds the desktop size only (115.2px and 43.2px). Each style's description gives the `clamp()` and the phone size. | Phone text styles (for example Display/Phone at 48px and Heading/Phone at 28.8px), if Derek designs phone screens in Figma. |
| Big Shoulders' optical size | Display and Heading text styles (Move 16) | The site's Big Shoulders has an optical-size axis, and the browser sets it from the font size. Figma's copy has only weight, at one optical size in between, so the Display style draws about 3% wider than the site's headline. The Heading style should be close. | Nothing in Figma can fix it now. Code still wins. Check the Display width against Storybook when a component uses it. |
| Letter-spaced text is narrower | Button (Move 17), Chip and Eyebrow (Move 18) | Chrome adds the letter spacing after the last letter too, and Figma doesn't. So the Figma versions are narrower than their stories by about one letter's spacing: Button 0.8 to 1.3px (154.4 against 155.6px for "Get in touch"), Chip 0.2 to 0.8px, and Eyebrow 1.9 to 2.3px, because its spacing is the widest (0.24em). Text starts in the same place; only the space after it is shorter. Heights match exactly (Button 50 and 33px, Chip 22.3px, Eyebrow 14px). | Nothing: padding is kept at the CSS values rather than padded out to hide it. Allow for it when lining things up next to an Eyebrow in Figma. |
| Eyebrow's dashed line | Eyebrow's `rule=true` variant; `.ui-eyebrow--rule` in `src/ui/Eyebrow.css` (drawn in Figma first, 2026-11-30) | The code draws Figma's line as a repeating gradient: 0.25px thick, with 1.4px dashes and 1.5px gaps, and each dash 0.25px longer to allow for Figma's round ends. At 2× it closely matches Figma's export: 24 dashes across "Context" against 23, at the same brightness. Two differences remain. The code's line runs the whole box, 2.6px past the last letter, while Figma's stops at the last letter. And on a standard (1×) screen the code draws it 0.5px, Derek's minimum (2026-12-01): a 0.25px line covered only a quarter of a pixel there and was about 40% as bright as Figma's. High-resolution screens keep 0.25px, as in Figma. | Nothing: Derek chose "to the end of the box" for the length, and 0.5px as the minimum width on standard screens (Figma's line stays 0.25px). |
| Button: no hover, pressed or focus states | Button component set (Move 17); `src/ui/Button.css:30–55` | The set has `variant` × `size`, the choices Storybook's Controls offer. Hover (outline: `color/accent-tint` text on `color/accent-wash`; solid: `color/accent-bright`), pressed (scale 0.97) and the focus ring (2px `color/accent-bright`, 3px out) live only in CSS. | A `state` property, if Derek wants to design those states in Figma. The variables they need already exist. Motion can't be stored in Figma either way. |
| Padding and gaps aren't variables | Button (Move 17), Chip (Move 18); `src/ui/Button.css`, `src/ui/Chip.css` | Button's padding (16/24, 16/27.2, 8/16) and 9.6px gap, and Chip's padding (4.16/8), are plain numbers in Figma, because the code has no spacing tokens to bind them to. So is the Skill List row's 6.4px gap in the Chip review frame, which comes from the story. | Spacing tokens in tokens.ts first, then bind them in Figma. |
| Button: compact padding is fluid | `.ui-button--compact` in `src/ui/Button.css` | Horizontal padding is `clamp(0.6rem, 2vw, 1rem)` in code. Figma holds 16px, the desktop size, and the compact variants' descriptions give the `clamp()`. | Same as the fluid type sizes: a phone value, if phone screens are designed in Figma. |
| Story links only work locally | The documentation links and descriptions of Button (Move 17), Chip and Eyebrow (Move 18) | The links point at `http://localhost:6006`, so they open only on Derek's machine while Storybook is running. | A published Storybook (for example `npm run build-storybook` deployed somewhere), then update the links. |
| Props that only change markup | Button's `href` (Move 17), Chip's `as` (Move 18) | Storybook's Controls offer them, but they change the HTML element (`<a>` or `<button>`, `<span>` or `<li>`), not how it looks, so Figma has no property for them. A Storybook-to-Figma parity check will list them as missing. | Nothing in Figma. The parity check (Prompt P) should treat them as code-only. |

## Accessibility (flagged in Storybook)

| Gap | Where | What it means | Waiting on |
|---|---|---|---|
| EmailLink's accessible name doesn't contain its visible words (axe `label-content-name-mismatch`, WCAG 2.5.3 Label in Name). Flagged on all four EmailLink stories, 2026-11-19. | `src/ui/EmailLink.tsx:81`: the name is always "Copy" plus the address. Three uses show other words: the hero's "Copy email" (`src/components/home/Hero.tsx:86`) and "Contact" in the case-study header (`src/components/casestudy/CaseStudyHeader.tsx:67`) and case footer (`src/components/SiteFooter.tsx:55`). The Contact section shows the address itself (`src/components/home/ContactSection.tsx:62`). | Someone using speech control who says "click Contact" may not reach the button, because its name doesn't include "Contact". | Nothing: left as is for now. Derek: "thats fine, it might be overkill anyway." It was already on the live site; promoting EmailLink didn't change it. WCAG 2.5.3 is Level A, under the WCAG 2.2 AA bar in DECISIONS.md, so it stays listed as a known exception. The fix, if it's wanted later: start the name with the visible words (for example "Contact: copy" plus the address). |
| `textFaint` (`#6f6858`) text that's still under AA: 3.23:1 on the page background, where this size needs 4.5:1 (axe `color-contrast`, WCAG 1.4.3, Level AA). | NextCaseFooter's italic note (`src/components/casestudy/NextCaseFooter.tsx:50`): it passes on desktop, where it's large text (27px, which needs 3:1), but not on a phone, where it's 16px. `textFaint` text in SiteFooter and CaseStudyHeader gets checked with their stories in Prompt L. | Low-vision visitors may not be able to read it. | Derek's call. The fix used for the others: `colors.textMuted`. ChapterHeading's and PersonaCard's subtitles and ContextPanel's caption were fixed that way on 2026-11-20 (below). |
| The flow cards' accessible names don't contain their visible words (axe `label-content-name-mismatch`, WCAG 2.5.3 Label in Name, Level A). Flagged 2026-11-20 on all three FlowStrip stories. | `src/components/casestudy/FlowStrip.tsx:137`: each card is named "{title}: open all {n} screens", but it shows the title with a full stop, the flow's line, and "{n} screens →". | Same as EmailLink: someone using speech control who says the words they see may not reach the card. | Nothing: left as is, a known exception alongside EmailLink. Derek: "fix real failures, stay consistent on 2.5.3." It was already on the live site. The fix, if it's wanted later: start the name with what's shown, for example "The exam room. 9 screens, open them all". |

### Fixed (commit "Case study fixes", 2026-11-20)

Derek: "fix real failures, stay consistent on 2.5.3." Details in DECISIONS.md, "Case study fixes".
- **Contrast:** ChapterHeading's subtitle, PersonaCard's subtitle and ContextPanel's caption are `colors.textMuted` (4.96 to 5.28:1), the grey Label uses. axe: 0 on their stories.
- **Focus in the full-size view:** focus moves to its Close, Tab and Shift+Tab stay inside it (an image's Close, or a video's controls), and closing it returns focus to the image that opened it. Checked with real key presses on a production build.
- **DecisionLog:** each row has `aria-expanded` and `aria-controls`, a closed row's text is hidden from screen readers, and the rows have the site's focus ring.

### Seen while checking the fixes (not flagged by axe)

| Gap | Where | What it means | Waiting on |
|---|---|---|---|
| Closing the image collage doesn't return focus to "Show me the images →"; focus goes to the page itself. | `src/pages/CaseStudy.tsx:70` (`closeCollage`) and the Callout's link (`:226`). | A keyboard user has to find their place again from the top of the page. | Derek's call. The fix: keep a ref to the link and focus it when the collage closes. |
