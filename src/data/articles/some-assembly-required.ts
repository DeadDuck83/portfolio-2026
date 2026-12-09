import type { Article } from './types';
import flowAtAGlance from './some-assembly-required/flow-at-a-glance.svg?raw';
import howTheWorkFlows from './some-assembly-required/how-the-work-flows.svg?raw';
import { auditFindGame } from './some-assembly-required/find-game';
import { componentMatchGame } from './some-assembly-required/match-game';

/**
 * "Some Assembly Required": Derek's article on setting up an AI design system on
 * this site. The text is his, converted from the article's Markdown
 * (`portfolio-2026-case-study/handoff/article-source.md`) without rewording; only the
 * Draft notes are left out. Media slots point at their source files in the
 * case-study folder until the files are copied into `public/`.
 */
export const someAssemblyRequired: Article = {
  slug: 'some-assembly-required',
  title: { lead: 'Some Assembly Required:', rest: 'Setting Up an AI Design System, and Keeping It Running' },
  date: 'Dec 1, 2026',
  author: 'Derek Moore',
  intro: "I'd read a lot about building design systems with AI, and I wanted to test it for myself. My approach goes in a loop: start with the code, build a Figma design system from it, iterate there, then bring the changes back into code. It's a long read, so bear with me, but I figured out a lot along the way. Enjoy.",
  sections: [
    {
      id: "hook",
      title: "I changed a component in Figma, and the code followed",
      blocks: [
        { kind: "media", slot: 1, type: "video", text: "Video, Part 2: you edit the Eyebrow in Figma, Claude Code reads the change, and the new Eyebrow shows up in Storybook.", file: "recording/web/hook.mp4", src: "/writing/some-assembly-required/hook.mp4", poster: "/writing/some-assembly-required/hook.jpg", alt: "Screen recording: a dashed line is added along the top of the Eyebrow component in Figma, then the same line shows up on the Eyebrow in Storybook.", caption: "You edit the Eyebrow in Figma, Claude Code reads the change, and the new Eyebrow shows up in Storybook.", width: 906, height: 804 },
        { kind: "p", text: "That clip is the promise of an AI design system: Figma stays my canvas, the code stays the truth, and an agent carries changes between them. I'd read about it so often that I had to try it on my own portfolio. It's in my nature to scratch at something till I understand it." },
        { kind: "p", text: "Here's what it actually took: about 20 commits over two days, 10 shared components, 130 passing tests, and a person checking every change before it landed. It works. It is not a button you press. Some assembly required." },
      ],
    },
    {
      id: "setup",
      title: "The setup: Christine's flow on a vibe-coded site",
      ornament: "bulb",
      band: true,
      blocks: [
        { kind: "p", text: "I followed Christine Vallaure's [In-System Design flow](https://christinevallaure.substack.com/p/in-system-design-from-code-prototype), from her [three-part series](https://christinevallaure.substack.com/p/building-an-ai-ready-design-system) on building an AI-ready design system. The agent only builds from real components, so the system has to exist in code first." },
        { kind: "rule", quote: "Code always wins. Figma is a mirror, not a second truth.", text: "Christine Vallaure's rule, and the one everything in this build leans on." },
        { kind: "media", slot: 2, type: "diagram", text: "Diagram: the flow at a glance. Code components and tokens, then Storybook with its agent add-on, then a rules file for the agent, then a Figma library built from the code, then prototypes on their own branches, then review and merge.", file: "handoff/flow-at-a-glance.svg", svg: flowAtAGlance, caption: "The flow at a glance." },
        { kind: "p", text: "Her series inspired all of this. The tedious parts below are ones I hit applying it to my own site, not a criticism of her flow." },
        { kind: "p", text: "One confession: my portfolio was vibe coded. It looked consistent, but it had no component library and 223 inline style blocks 😬. Most real products start somewhere like that, so don't be so judgy." },
        { kind: "h3", text: "This isn't a hands-off flow" },
        { kind: "gotcha", title: "Pushed isn't published.", text: "Branches build. Only `main` deploys." },
        { kind: "p", text: "Setup is the hard part, and it stays technical. You'll run Storybook locally, work on branches, read diffs and approve every visual change. Requests often took Claude Code 12 to 30 minutes, so watch your tokens." },
        { kind: "p", text: "What you need before step one:" },
        { kind: "list", ordered: false, items: ["**Claude Code** in your repo, with the official Figma connection.", "**Storybook 10 or later** with its MCP add-on, so the agent can look up your components.", "**A repo on branches**, so nothing touches your live site until you merge.", "**Comfort in a terminal.** You don't write the code, but you read what changed."] },
        { kind: "h3", text: "The files that keep it running", id: "files" },
        { kind: "p", text: "Plain text files in the repo, right beside the code, that Claude Code reads before it changes anything. They're the design system's memory. Without them, every session starts from zero and fills the holes with guesses." },
        { kind: "list", ordered: false, marker: "file", items: ["**CLAUDE.md, the house rules:** build only from existing components and tokens, check Storybook first, and update the other files after every step.", "**GUIDE.md, the recipe:** every step, with the prompts as I ran them, so a person or an AI can repeat it.", "**DECISIONS.md, the why:** each choice and who made it, so a choice I made on purpose doesn't get quietly \"fixed\" back.", "**GAPS.md, the known differences:** what isn't right yet, or what we agreed to live with, like the Eyebrow coming out about 2 pixels narrower in Figma."] },
        { kind: "p", text: "I think this is the biggest gap in most tutorials. Keep these files current and the system stays readable for the next designer, developer or AI. Let them drift, and the AI starts reading your gaps as decisions. They're also why this article could be written at all." },
        { kind: "h3", text: "The build, in three jobs" },
        { kind: "p", text: "Here's the outline for the heavy lifting Claude Code does in the beginning, **before** any Figma gets done." },
        { kind: "table", head: ["Job", "Claude Code does", "I decide"], rows: [["Audit", "Reads the code and lists every repeated piece and raw value", "Whether the plan still fits the site (mine didn't)"], ["Decide", "Groups the look-alikes and lays them out on one contact sheet", "What's a component, a variant or a one-off"], ["Replace", "Swaps in one place at a time and compares every page, pixel by pixel", "Whether each changed pixel stays"]] },
      ],
    },
    {
      number: "1",
      title: "Audit the code",
      header: { src: "/writing/some-assembly-required/audit-find-2400.jpg", srcSet: "/writing/some-assembly-required/audit-find-2400.jpg 2400w, /writing/some-assembly-required/audit-find-4296.jpg 4296w", game: auditFindGame, alt: "Illustration: a hand-drawn find-the-components game, titled \"Find these elements in the image\". Along the top, the components to find: a button, a toggle, a checkbox, a dropdown, a text input, a color palette, a modal, a tooltip, a hamburger menu, a toast, a star icon and a broken component. Below, a cluttered design studio where they hide on shelves, screens and a Design System Audit board, with a cat asleep on the desk.", width: 2400, height: 1091 },
      blocks: [
        { kind: "p", text: "Before building anything, Claude Code read the code and listed what it found: every repeated piece of UI, the raw values (colors, type sizes, spacing and corner radii) and repeated layouts, like the grid used across the case studies. The audit took the first day and changed the plan more than once." },
        { kind: "h3", text: "Work on a branch" },
        { kind: "p", text: "Everything happened on one branch, `feature/design-system-foundation`, with one commit per step. The live site never moved." },
        { kind: "note", label: "Still refining", title: "how branches are named.", text: "Design updates usually cover a whole component or flow, not one edit. Next time I'd name branches after the piece of work, like a Jira ticket." },
        { kind: "h3", text: "Check the plan against the real code" },
        { kind: "p", text: "My starting guide (written for my site, not part of Christine's series) picked components by counting names in the code, not by looking at the pages. So it asked for things nothing on the site used. I had Claude Code check each prompt against the live pages, and the first three were rewritten." },
        { kind: "h3", text: "Tokens in two layers" },
        { kind: "gotcha", title: "35 colors in my tokens. 121 in my code.", text: "One sand came in 13 see-through strengths. Count yours first." },
        { kind: "p", text: "Colors, type and spacing were split into raw values (an olive, a sand) and roles (accent, muted text). They generate the CSS variables the site reads, with a test that fails if the two drift apart. Later, Figma's variables point at the same names." },
        { kind: "media", type: "screenshot", text: "Raw values and roles in tokens.ts, and the CSS variables generated from them.", src: "/writing/some-assembly-required/token-layers.jpg", width: 1600, height: 487, alt: "Two files side by side: tokens.ts with raw olive values and roles like accent and textMuted pointing at them, and the tokens.css generated from it.", caption: "Raw values and roles in tokens.ts, and the CSS variables generated from them." },
        { kind: "h3", text: "Storybook, and an agent that can read it" },
        { kind: "gotcha", title: "Storybook's starter files came with a free broken build.", text: "Two unused imports. Delete the samples before you deploy." },
        { kind: "gotcha", title: "My docs imported from a package that doesn't exist.", text: "Check Storybook's import snippets after every upgrade." },
        { kind: "p", text: "Storybook holds each component on its own, with its states and a note on when to use it. Its MCP add-on lets Claude Code see what exists before building. The test: in a fresh session I asked which component to use for a section label, and it answered Eyebrow." },
        { kind: "snippet", label: "Claude Code in a fresh session (asked again on Dec 1)", text: "> Which component should I use for a section label?\n\n(It looked it up in Storybook: docs-list, then docs-show for Eyebrow and for Label.)\n\nUse Eyebrow (src/ui/Eyebrow). It's the small uppercase label that introduces a section or headline.\n\n  import Eyebrow from '../ui/Eyebrow';\n  <Eyebrow>Selected work</Eyebrow>\n\n- rule adds a thin dashed olive line along the top. The docs limit it to a case study's chapter names. Leave it off anywhere else.\n- Case-study chapters: use ChapterHeading instead of a bare Eyebrow. It already renders the chapter name as <Eyebrow rule>.\n- Field or panel names like Role, Org, TL;DR or \"What I learned\" use Label, not Eyebrow. Its tone prop is accent (green, the default) or muted (grey).\n- Not for these: neither component is meant for nav links, stat labels, figure tags or step numbers.\n\nImport it with a relative path like the one above. The project has no src/ alias." },
        { kind: "media", slot: 3, type: "screenshot", text: "Screenshot: Claude Code answering with Eyebrow, and the Storybook page it read.", file: null, src: "/writing/some-assembly-required/storybook-eyebrow.jpg", width: 1600, height: 950, alt: "Storybook's Eyebrow page: the chapter label CONTEXT with its dashed line, the props table with children and rule, and the component list in the sidebar.", caption: "The Eyebrow page in Storybook, the one Claude Code read." },
      ],
    },
    {
      number: "2",
      title: "Decide what's a component",
      header: { src: "/writing/some-assembly-required/component-match-board-2400.jpg", srcSet: "/writing/some-assembly-required/component-match-board-2400.jpg 2400w, /writing/some-assembly-required/component-match-board-3600.jpg 3600w", game: componentMatchGame, alt: "Illustration: the Component Match game, titled \"Find the matching design components\", between a cartoon Derek at a laptop and a smiling robot sitting on books labelled Buttons, Inputs, Typography and Cards.", width: 2400, height: 989 },
      blocks: [
        { kind: "p", text: "Claude Code can measure everything, but it can't tell what matters. So it listed every repeated element that wasn't a component yet, as a contact sheet: 47 real screenshots from the running site, each with its size, spacing and color. Reviewing pictures instead of code let me quickly mark each one as a component, a one-off or unused." },
        { kind: "media", slot: 5, type: "screenshot", text: "Screenshot: the 47-card contact sheet, step-20/contact-sheet.html in the case-study folder.", file: "step-20/contact-sheet.html", src: "/writing/some-assembly-required/contact-sheet.jpg", width: 1600, height: 1309, alt: "The top of the components contact sheet: the counts by kind (Primitives 13, Blocks 11 and more), then cards for Button, Chip, Eyebrow and Label, each with a screenshot, its files, kind, where it is used and its Storybook folder.", caption: "The top of the 47-card contact sheet." },
        { kind: "p", text: "Here's how the cards sorted, leaving out a few unused files and one-offs:" },
        { kind: "table", head: ["Kind", "Count", "Examples"], rows: [["Primitives", "13", "Button, Label, Eyebrow, TextLink"], ["Blocks", "10", "StatBand, DecisionLog, FlowStrip"], ["Experiences", "8", "Hero, the avatar pieces"], ["Pages", "4", "Home, CaseStudy"], ["Chrome", "3", "Header, footer"], ["Behaviors", "3", "ScrollManager, Reveal"]] },
        { kind: "p", text: "Normally I'd do this sorting in FigJam, mapping the system from the code and ruling out duplicates. It's a much longer process." },
      ],
    },
    {
      number: "3",
      title: "Replace, one place at a time",
      blocks: [
        { kind: "p", text: "By the end of day two the site had 10 shared components, each with a Storybook page, tests and notes the agent can read. Every one went through the same four steps. If you've built a Figma library, they'll feel familiar." },
        { kind: "h3", text: "The rhythm: make it, swap it in, spot the difference, sign off" },
        { kind: "list", ordered: true, items: ["**Make it:** like selecting a frame and choosing Create component. Claude Code turns something the site already shows into one component built only from tokens.", "**Swap it in:** one hand-built copy gets replaced with the component. Just one spot, so if something looks off you know where it came from.", "**Spot the difference:** Claude Code screenshots every page before and after and highlights every pixel that changed, even ones too small to see.", "**Sign off:** like a design review. I check each change and keep it or send it back."] },
        { kind: "media", slot: 6, type: "screenshot", text: "Screenshot: a before and after review page with a difference highlighted.", file: null, src: "/writing/some-assembly-required/before-after-diff.jpg", width: 1600, height: 269, alt: "A review page row: the two personas before, after, and a diff where only their subtitles are highlighted in red.", caption: "Before, after, and the pixels that changed: here, only the subtitles." },
        { kind: "h3", text: "Button first" },
        { kind: "p", text: "The site drew the same button three ways. One Button replaced them, with two variants (solid and outline), two sizes, and hover and focus in CSS. I asked for a focus-ring contrast check before committing." },
        { kind: "h3", text: "Five more at once" },
        { kind: "p", text: "After the inventory review, five more were ready: a Label for small uppercase text, a dashed Callout, an Aside, a grid with hairline rules, and four hand-built buttons moved onto Button." },
        { kind: "gotcha", title: "Deleting a component isn't a keystroke.", text: "List its uses, deprecate it, move them over, then delete it on its own branch." },
        { kind: "h3", text: "Stories for the case-study blocks" },
        { kind: "p", text: "The nine blocks my case studies are built from got 21 stories, filled with real copy from my PLMC and Sage case studies and checked against the live pages. Writing them surfaced real accessibility failures, like grey text too faint to read and rows that didn't tell screen readers whether they were open." },
        { kind: "media", type: "screenshot", text: "Keyboard focus on a decision-log row: the browser's blue ring before, the site's olive ring after.", src: "/writing/some-assembly-required/focus-ring.jpg", width: 1600, height: 344, alt: "A decision-log row with keyboard focus, twice: above, the browser's blue ring; below, the site's olive ring.", caption: "Keyboard focus on a decision-log row: the browser's blue ring before, the site's olive ring after." },
        { kind: "p", text: "When the last place switched, the old hand-written styles were gone, and the live site was running on the design system." },
      ],
    },
    {
      number: "4",
      title: "Where the human was needed",
      header: { src: "/writing/some-assembly-required/robot-gift.jpg", alt: "Illustration: a smiling robot hands a gift box tagged with the Figma logo to a cartoon Derek, in glasses and a flowered shirt, reaching out for it.", width: 1600, height: 800 },
      blocks: [
        { kind: "h3", text: "Eleven labels that almost matched" },
        { kind: "p", text: "My site had 11 small uppercase labels. To the eye they were one style. In the code they were 11 copies that had drifted, a pixel here and a shade of grey there." },
        { kind: "table", head: ["Label", "Size", "Letter spacing", "Color"], rows: [["TL;DR", "0.62rem", "0.18em", "Olive"], ["Feature this", "0.62rem", "0.18em", "Olive"], ["What I learned", "0.62rem", "0.18em", "Olive"], ["If I did it again", "0.62rem", "0.18em", "Olive"], ["Role / Org / Timeline / Scope", "0.62rem", "0.18em", "**Grey**"], ["User 01 / User 02", "0.62rem", "0.18em", "Olive"], ["Context panel label", "0.62rem", "0.18em", "**Grey**"], ["Decision log column labels", "**0.6rem**", "0.18em", "**Grey**"], ["Image collage title", "0.62rem", "**0.2em**", "Olive"], ["Collage caption tag", "**0.6rem**", "**0.16em**", "Olive"], ["Flow viewer counter", "0.62rem", "0.18em", "**Light grey**"]], caption: "The 11 labels as Claude Code measured them. Values outlined in red differ from the most common one." },
        { kind: "p", text: "Claude Code could measure every difference. It couldn't tell me which one was right. So I went with the color, size and letter spacing most of them already used. Four labels changed slightly, and seven already matched." },
        { kind: "p", text: "The dashed callout had the same problem: a border at 45% opacity, between tokens at 40% and 50%. Nobody would see it, but a design system has to name it, so it became a token of its own." },
        { kind: "h3", text: "What I caught along the way" },
        { kind: "gotcha", title: "\"I found a bug and fixed it\" is not a code review.", text: "Often right. Still check." },
        { kind: "p", text: "These are the moments where trusting the output would have shipped a mistake." },
        { kind: "list", ordered: false, items: ["**The comparison missed a hover bug.** With a small tolerance it called the header hover identical. An exact diff found 331 changed pixels.", "**The bottom of long pages was never checked.** Chrome can't capture a screenshot taller than 16,384 device pixels, so footers came back blank on both sides of the diff. Captures are now taken in parts and stitched.", "**The suggested label size didn't fit on phones.** The guide's .70rem pushed one heading onto its own line. I chose .68rem and accepted that case studies shift up 1 to 3 pixels.", "**The test expected nothing to change.** But I'd approved changes on purpose, so I rewrote it to \"differs only where I approved\"."] },
        { kind: "media", type: "screenshot", text: "The header's hover bug, before and after.", src: "/writing/some-assembly-required/hover-bug.jpg", width: 1200, height: 857, alt: "The header Contact button at rest, on hover and after hover, before and after, on desktop and phone. Before, it stayed beige after hover; after, it returns to its olive tint.", caption: "The header's hover bug, before and after." },
      ],
    },
    {
      number: "5",
      title: "The Figma round trip",
      blocks: [
        { kind: "p", text: "Part 1 built the system in code. This part tests the promise at the top: change something in Figma and have the code follow. I recorded it in one afternoon." },
        { kind: "h3", text: "Build the Figma library from the code" },
        { kind: "p", text: "I started from an empty Figma file and typed `/mcp` in Claude Code to check that the Figma and Storybook connections were on." },
        { kind: "snippet", label: "Both connections on (claude mcp list)", text: "plugin:figma:figma: https://mcp.figma.com/mcp (HTTP) - ✔ Connected\nportfolio-sb: http://localhost:6006/mcp (HTTP) - ✔ Connected" },
        { kind: "p", text: "Then Claude Code read the components through Storybook and the tokens from the repo, and built the library in four steps, committing after each:" },
        { kind: "list", ordered: true, items: ["**Variables:** 71 of them, 34 raw values and 37 roles, with every role pointing at its raw value. The same two layers as the code.", "**Text styles:** Display, Heading, Body, Label and Eyebrow.", "**Button:** solid and outline, in two sizes, with every color and size bound to a variable.", "**Chip and Eyebrow:** the last two pieces."] },
        {
          kind: "snippets",
          summary: "The four prompts, as I ran them",
          items: [
            { label: "1 \u00b7 Variables", text: "Use the figma-generate-library skill. In this Figma file: [link to your Figma file]\n\nCreate variables from src/theme/tokens.css:\n1. A \"Primitives\" collection with every raw colour, radius and spacing value.\n2. A \"Semantic\" collection where each variable is an alias of a Primitive, not a copied hex.\n3. Set each variable's code syntax (Web) to its CSS variable name, like var(--color-accent).\nDon't create components yet. When done, list what you made and anything you couldn't alias." },
            { label: "2 \u00b7 Text styles", text: "In the same Figma file, create text styles from the fonts, weights and sizes in src/theme/tokens.ts and src/styles/global.css. Name them by role (Display, Heading, Body, Label, Eyebrow). Tell me if a font isn't available in Figma." },
            { label: "3 \u00b7 Button", text: "Use the Storybook MCP to read Button (docs-show). Then in the same Figma file, create a Button component set that matches it exactly:\n- the same props as variants or properties (variant: solid / outline, plus label text)\n- fills, strokes, radius and text bound to the variables and text styles you made, never raw hex\n- the component description from Storybook, plus a link to its story\nThen take a screenshot of the Figma component and compare it with the Storybook story. Log any difference you couldn't fix in GAPS.md." },
            { label: "4 \u00b7 Chip and Eyebrow", text: "Do the same for Chip and Eyebrow: read each with the Storybook MCP, build a matching component in the same Figma file bound to variables and text styles, compare screenshots, and log gaps in GAPS.md." },
          ],
        },
        { kind: "media", slot: 8, type: "video", text: "Video: library-build.mp4, the 25 minutes in 30 seconds.", file: "recording/web/library-build.mp4", src: "/writing/some-assembly-required/library-build.mp4", poster: "/writing/some-assembly-required/library-build.jpg", alt: "Screen recording, sped up: Claude Code builds the Figma library (variables, text styles, Button, Chip and Eyebrow) while Storybook shows each component.", caption: "About 25 minutes of building, in 30 seconds.", width: 906, height: 828 },
        { kind: "media", slot: 10, type: "screenshot", text: "Screenshot: clip1-1800, the Button set and its review frame.", file: "recording/clip1-1800.jpg", src: "/writing/some-assembly-required/figma-components.jpg", alt: "The Figma canvas: the Button set in solid and outline, two sizes, above its review frame of the Storybook stories, with Chip and Eyebrow and their review frames below.", caption: "The Button set and its review frame, with Chip and Eyebrow below.", width: 1000, height: 1030 },
        { kind: "p", text: "The Figma copies came out close, not identical. The Eyebrow is about 2 pixels narrower, because Chrome adds letter spacing after the last letter and Figma doesn't. Claude Code logged it in GAPS.md instead of hiding it. A mirror that's two pixels off is fine(ish), as long as it's documented." },
        { kind: "p", text: "It also handed back three questions it wouldn't guess at, like whether Button needs hover, pressed and focus states in Figma. I parked them." },
        { kind: "h3", text: "Change one line in Figma" },
        {
          kind: "steps",
          steps: [
            {
              label: "What changed",
              blocks: [
                { kind: "p", text: "On a new branch, `figma-eyebrow`, I gave the Eyebrow a dashed line along its top: a quarter pixel thick, accent olive, round ends. It's the kind of detail a designer adds in ten seconds." },
                { kind: "pair", items: [{ src: "/writing/some-assembly-required/eyebrow-figma.jpg", alt: "The Eyebrow component in Figma, on the light canvas, with a dashed olive line along its top.", width: 920, height: 460, tag: "Figma" }] },
              ],
            },
            {
              label: "Where it went",
              blocks: [
                { kind: "gotcha", title: "Figma doesn't do git.", text: "Nothing to push until Claude Code turns the edit into code." },
                { kind: "p", text: "I gave Claude Code the Eyebrow's link and asked it to compare Figma with the code and change nothing yet. I'd run this prompt after any Figma edit." },
                { kind: "snippet", label: "The compare prompt", text: "Use the Figma MCP to read the Eyebrow component in [Figma link to the Eyebrow] Compare it with src/ui/Eyebrow.tsx, src/ui/Eyebrow.css and its story (Storybook MCP). List every difference. Don't change code yet. List every file you would change, and tell me which one I should open to review." },
                { kind: "p", text: "Two and a half minutes later it listed 12 differences. Eight came from my one dashed line. The main ones:" },
                { kind: "list", ordered: false, items: ["A quarter-pixel line rounds up on most screens.", "CSS can't set a dash's length, so a dashed border won't match Figma.", "A border adds height, shifting the hero on every case study by up to a pixel.", "The line would run past the last letter.", "The Eyebrow appears seven times on every case study."] },
                { kind: "gotcha", title: "One line in Figma, a dozen decisions in code.", text: "The agent lists them. You make them." },
                { kind: "p", text: "I put the line on the chapter labels only, for now, and accepted the rounding." },
              ],
            },
            {
              label: "How it updated",
              blocks: [
                {
                  kind: "pair",
                  items: [
                    { src: "/writing/some-assembly-required/eyebrow-storybook-before.jpg", alt: "The Eyebrow in Storybook before the fix: the line along its top drawn as tight dots.", width: 920, height: 460, tag: "Storybook, before the fix" },
                    { src: "/writing/some-assembly-required/eyebrow-storybook-after.jpg", alt: "The Eyebrow in Storybook after the fix: the line along its top drawn as dashes, like Figma's.", width: 920, height: 460, tag: "Storybook, after" },
                  ],
                  caption: "Before the fix, Figma's dashes came out as tight dots (recreated from the recordings). After it, dashes, like Figma's (a frame from the recordings).",
                },
              ],
            },
          ],
        },
        { kind: "h3", text: "Check it by eye, not by the numbers" },
        { kind: "p", text: "The first version used CSS's own dotted line. Close enough on paper, but Chrome drew it as tight 1-pixel dots instead of dashes." },
        { kind: "media", slot: 14, type: "picture", text: "Picture: posters/dashes.jpg, zoomed in on the dotted line before the fix. Use dashes.mp4 if you want it moving.", file: "recording/web/posters/dashes.jpg", src: "/writing/some-assembly-required/dashes.mp4", poster: "/writing/some-assembly-required/dashes.jpg", alt: "Close-up of the chapter label CONTEXT in Storybook, with the line along its top drawn as tiny dots.", caption: "Zoomed in on the dotted line, before the fix.", width: 1280, height: 828 },
        { kind: "gotcha", title: "Retina lies.", text: "On a standard screen the line almost vanished, so 0.5px is now the minimum." },
        { kind: "p", text: "Browsers don't draw dashed lines the way Figma does. Claude Code rendered six versions beside Figma's export and picked one: a repeating gradient instead of a border. The box stays 14 pixels tall, so nothing moves, and it's 24 dashes to Figma's 23, which I can live with." },
        { kind: "p", text: "I'd guessed it needed a new element. It became an option instead: Eyebrow has a `rule` setting, in code and Figma, and only the chapter labels turn it on." },
        { kind: "h3", text: "Commit what you meant to change" },
        { kind: "p", text: "Before committing, I asked which files changed. Seven did: four code files and the three docs. Only Eyebrow.css changes how anything looks." },
        { kind: "p", text: "Then one commit, \"Eyebrow rule from Figma\", on the `figma-eyebrow` branch, and a push." },
        {
          kind: "change",
          title: "Eyebrow rule from Figma",
          branch: "figma-eyebrow",
          files: [
            { path: "src/ui/Eyebrow.css", code: ".ui-eyebrow--rule {\n  background-image: repeating-linear-gradient(\n    to right,\n    var(--color-accent) 0 1.65px,\n    transparent 1.65px 2.9px\n  );\n  background-size: 100% 0.25px;\n  background-position: left top;\n  background-repeat: no-repeat;\n}" },
            { path: "src/ui/Eyebrow.tsx", code: "export type EyebrowProps = HTMLAttributes<HTMLSpanElement> & {\n  /** A thin dashed olive line along the top. Only for chapter names. */\n  rule?: boolean;\n};\n\nexport default function Eyebrow({ rule = false, className, ...props }: EyebrowProps) {\n  const cls = ['ui-eyebrow', rule && 'ui-eyebrow--rule', className].filter(Boolean).join(' ');\n  return <span {...props} className={cls} />;\n}" },
            { path: "src/components/casestudy/ChapterHeading.tsx", code: "<Eyebrow rule>{meta.label}</Eyebrow>" },
          ],
        },
        { kind: "h3", text: "The flow in a nutshell" },
        { kind: "media", slot: 18, type: "diagram", text: "Diagram: how the work flows, from Derek's FigJam map. Set up once, then a loop for every ticket.", file: "handoff/make-how-the-work-flows.py", svg: howTheWorkFlows, caption: "My FigJam map of how the work flows: set up once, then a loop for every ticket." },
        { kind: "aside", label: "For developers", text: "Figma proposes, code decides. A designer's edit becomes a branch and a pull request like any other change, and nothing reaches the live site until it's merged to `main`." },
      ],
    },
    {
      number: "6",
      title: "Four other ways to use it",
      blocks: [
        { kind: "p", text: "The Eyebrow was one small change. Here's how I'd run four other kinds of work through the same loop. I haven't recorded these yet." },
        {
          kind: "accordion",
          items: [
            {
              title: "A new component",
              icon: "component",
              blocks: [
                { kind: "list", ordered: true, items: ["Pull the repo, start a branch named for the ticket, and check that the Figma and Storybook connections are on.", "Design it in Figma with the library's variables and text styles, so every color and size already has a token behind it.", "Before building, ask Claude Code to search Storybook for anything close. A lot of \"new\" components turn out to be a variant of one you already have.", "Have it build the component from the tokens, write its stories, and compare Storybook with your Figma frame.", "Review the differences, then have Claude Code add it to the Figma library from the code, so Figma stays a mirror. Push the branch for review."] },
              ],
            },
            {
              title: "A brand color change",
              icon: "color",
              blocks: [
                { kind: "list", ordered: true, items: ["Pull the repo, start a branch, and change the raw value in Figma's variables, not each place it's used.", "Ask Claude Code to compare Figma's variables with the tokens and change nothing yet. It should list every role and component that uses that color.", "Update the raw value in the tokens. The roles point at it, so they change with it, in the code and in Figma.", "Review every page before and after. A color change touches everything, so check contrast too."] },
              ],
            },
            {
              title: "A new state for a component you already have",
              icon: "state",
              blocks: [
                { kind: "p", text: "Like the hover, pressed and focus states I parked for Button." },
                { kind: "list", ordered: true, items: ["Pull the repo, start a branch, and add the state to the component in Figma.", "Run the compare prompt. Claude Code lists what the new state touches in code, like a new option or a CSS rule.", "Have it add the state with a story for it, and swap it in on one page first.", "Approve the differences, and log anything Figma can't match in GAPS.md."] },
              ],
            },
            {
              title: "A change that starts in code",
              icon: "code",
              blocks: [
                { kind: "p", text: "Sometimes a developer fixes something first, like spacing that breaks on a phone." },
                { kind: "list", ordered: true, items: ["The fix lands on its own branch, with a note in DECISIONS.md saying why.", "Pull it, and ask Claude Code to compare the code with the Figma library.", "Have it update the Figma component to match. Code always wins, so Figma follows.", "Check the Figma component by eye before you sign off."] },
              ],
            },
          ],
        },
      ],
    },
    {
      number: "7",
      title: "What I learned along the way",
      lead: "In conclusion",
      blocks: [
        { kind: "list", ordered: false, items: ["**It took longer than I thought.** And that's a portfolio with 10 components, not a product with hundreds.", "**It makes sense to me, but it's a lot for most designers.** For most designers I work with, it's a lot of setup. For system designers it's little extra overhead, and it's clear which parts build the system and which drive the design.", "**The cleanup was worth it on its own.** The audit found 121 hard-coded colors, 11 labels that almost matched and real accessibility failures. Stop after the components and you'd still have a better site.", "**My job turned into reviewing and deciding.** Claude Code built and measured. I read what changed and chose what was right: a design review, just a lot more of them."] },
      ],
    },
  ],
  // the same row PLMC ends on
  nextCase: { label: 'Sage Healthspan', note: '— the longevity one.', to: '/work/sage' },
  footnotes: [
    { label: "Would I do it again?", text: "Probably not at this scale. For a company with an established brand, or one streamlining its design process with AI, it makes sense." },
    { label: "Same parts, different instructions", text: "This is one way to put it together. People are proposing about a hundred others right now, with the same parts in a different order. Mine worked for one portfolio. Borrow whatever fits yours." },
    { label: "What's next", text: "Next, I want to build a Figma plugin for this flow, so I'm not going in and out so often." },
  ],
};
