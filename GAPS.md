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

### Components outside `src/ui/`

| Component | Where it renders | Should go | Waiting on |
|---|---|---|---|
| SiteFooter | `src/pages/Home.tsx:49`, `src/pages/CaseStudy.tsx:535`, `src/pages/Gallery.tsx:92` | Storybook's Site folder | Prompt L (Move 22) |

ChapterHeading, PlaceholderFigure and PersonaCard left this table on 2026-11-20: they have
stories in the Case study folder (Prompt K), with the other six case-study blocks.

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

## Figma: where it differs from the code

The Figma file mirrors the code, and the code wins. These are the differences that
couldn't be fixed in Figma, or that wait on a call.

| Gap | Where | Now | Should become, and when |
|---|---|---|---|
| Fluid type sizes | Display and Heading text styles (Move 16); the code is `clamp()` in `src/pages/CaseStudy.tsx` (`h1`, `h2Style`) | Figma holds the desktop size only (115.2px and 43.2px). Each style's description gives the `clamp()` and the phone size. | Phone text styles (for example Display/Phone at 48px and Heading/Phone at 28.8px), if Derek designs phone screens in Figma. |
| Big Shoulders' optical size | Display and Heading text styles (Move 16) | The site's Big Shoulders has an optical-size axis, and the browser sets it from the font size. Figma's copy has only weight, at one optical size in between, so the Display style draws about 3% wider than the site's headline. The Heading style should be close. | Nothing in Figma can fix it now. Code still wins. Check the Display width against Storybook when a component uses it. |
| Letter-spaced text is narrower | Button (Move 17), Chip and Eyebrow (Move 18) | Chrome adds the letter spacing after the last letter too, and Figma doesn't. So the Figma versions are narrower than their stories by about one letter's spacing: Button 0.8 to 1.3px (154.4 against 155.6px for "Get in touch"), Chip 0.2 to 0.8px, and Eyebrow 1.9 to 2.3px, because its spacing is the widest (0.24em). Text starts in the same place; only the space after it is shorter. Heights match exactly (Button 50 and 33px, Chip 22.3px, Eyebrow 14px). | Nothing: padding is kept at the CSS values rather than padded out to hide it. Allow for it when lining things up next to an Eyebrow in Figma. |
| Eyebrow's dashed line | Eyebrow's `rule=true` variant; `.ui-eyebrow--rule` in `src/ui/Eyebrow.css` (drawn in Figma first, 2026-11-30) | The code draws Figma's line as a repeating gradient: 0.25px thick, with 1.4px dashes and 1.5px gaps, and each dash 0.25px longer to allow for Figma's round ends. At 2× it closely matches Figma's export: 24 dashes across "Context" against 23, at the same brightness. Two differences remain. The code's line runs the whole box, 2.6px past the last letter, while Figma's stops at the last letter. And on a 1× screen it's about 40% as bright as Figma's, because a 0.25px line covers only a quarter of a pixel. | Nothing for the length: Derek chose "to the end of the box". If it's too faint on 1× screens, make it thicker there only, for example 0.5px under a resolution media query. |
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
