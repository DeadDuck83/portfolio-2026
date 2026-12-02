import type { Article } from './types';
import flowAtAGlance from './some-assembly-required/flow-at-a-glance.svg?raw';
import howTheWorkFlows from './some-assembly-required/how-the-work-flows.svg?raw';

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
  sections: [
    {
      number: "1",
      title: "I changed a component in Figma, and the code followed",
      blocks: [
        { kind: "media", slot: 1, type: "video", text: "Video, Part 2: you edit the Eyebrow in Figma, Claude Code reads the change, and the new Eyebrow shows up in Storybook.", file: "recording/web/hook.mp4", src: "/writing/some-assembly-required/hook.mp4", poster: "/writing/some-assembly-required/hook.jpg", alt: "Screen recording: a dashed line is added along the top of the Eyebrow component in Figma, then the same line shows up on the Eyebrow in Storybook.", caption: "You edit the Eyebrow in Figma, Claude Code reads the change, and the new Eyebrow shows up in Storybook.", width: 906, height: 804 },
        { kind: "p", text: "That clip is the promise of an AI design system: Figma stays my canvas, the code stays the truth, and an agent carries changes between them. I'd read about it so many times that I had to just try it on my own portfolio. There are tons of ways to try and solve this problem. This is just one that I saw a few times, and it's in my nature to scratch at something till I understand it." },
        { kind: "p", text: "Here's what it actually took: about 20 commits over two days, 10 shared components, 130 passing tests, and a person checking every change before it landed. It works. It is not a button you press. Some assembly required." },
      ],
    },
    {
      number: "2",
      title: "The setup: Christine's flow on a vibe-coded site",
      ornament: "bulb",
      band: true,
      blocks: [
        { kind: "p", text: "I followed Christine Vallaure's [In-System Design flow](https://christinevallaure.substack.com/p/in-system-design-from-code-prototype), from her [three-part series](https://christinevallaure.substack.com/p/building-an-ai-ready-design-system) on building an AI-ready design system. The agent only ever builds from real components, so the system it reads has to exist in code first." },
        { kind: "rule", quote: "Code always wins. Figma is a mirror, not a second truth.", text: "Christine Vallaure's rule, and the one everything in this build leans on." },
        { kind: "media", slot: 2, type: "diagram", text: "Diagram: the flow at a glance. Code components and tokens, then Storybook with its agent add-on, then a rules file for the agent, then a Figma library built from the code, then prototypes on their own branches, then review and merge.", file: "handoff/flow-at-a-glance.svg", svg: flowAtAGlance, caption: "The flow at a glance." },
        { kind: "p", text: "Her series was the inspiration for all of this. It was so interesting to me that I had to try it, and the tedious parts in this article are ones I found along the way, applying it to my own site. None of them are a criticism of her flow." },
        { kind: "p", text: "One confession before we start: my portfolio was vibe coded. It looked consistent, but it had no component library. It had 223 inline style blocks 😬. Most real products start somewhere like that, so don't be so judgy." },
        { kind: "h3", text: "This isn't a hands-off flow" },
        { kind: "gotcha", title: "a pushed branch isn't a deployed site.", text: "My host builds every branch I push, but only `main` deploys. I assumed a push would go live and had to check the hosting dashboard to be sure." },
        { kind: "p", text: "The setup is the hard part, and it stays technical after that. You'll run Storybook locally, work on branches, read diffs and approve every visual change. Each request to Claude Code took a while, too. I'd often wait 12 to 30 minutes for a session to finish a request, so watch your tokens, everyone." },
        { kind: "p", text: "What you need before step one:" },
        { kind: "list", ordered: false, items: ["**Claude Code** running inside your repo, with the official Figma connection.", "**Storybook 10 or later** with its MCP add-on, so the agent can look up your components.", "**A repo on branches**, so nothing touches your live site until you merge.", "**Comfort in a terminal.** You don't need to write the code, but you need to read what changed."] },
        { kind: "h3", text: "The files that keep it running" },
        { kind: "p", text: "They're plain text files that live in the repo right beside the code, and Claude Code is told to read them before it changes anything. Think of them as the design system's memory. Without them, every new session starts from zero and fills the holes with guesses." },
        { kind: "list", ordered: false, marker: "file", items: ["**CLAUDE.md, the house rules:** the first file Claude Code reads. It says to build only from the existing components and tokens, to check Storybook first, and to keep the other files up to date after every step.", "**GUIDE.md, the recipe:** every step of the build, with the prompts as I actually ran them. A person or an AI can follow it to rebuild the system or repeat one step.", "**DECISIONS.md, the why:** each choice, who made it and why. Before Claude Code changes something, it checks here, so a choice I made on purpose doesn't get quietly \"fixed\" back.", "**GAPS.md, the known differences:** everything that isn't right yet, or that we agreed to live with, like the Eyebrow coming out about 2 pixels narrower in Figma. It's the honest to-do list, so nobody has to rediscover the same problem."] },
        { kind: "p", text: "I think this is the biggest gap in most tutorials on this. Keep these files current and the system stays readable for the next designer, developer or AI that opens it. Let them drift, and the AI starts reading your gaps as decisions. It turns your code base into a conversation of how things got to where they are and why." },
      ],
    },
    {
      number: "3a",
      title: "The build, chapter one: Audit",
      header: { src: "/writing/some-assembly-required/audit-workspace.jpg", alt: "Illustration: a hand-drawn find-the-components puzzle. Along the top, the components to find: a button, a toggle, a checkbox, a dropdown, a text input, a color palette, a modal, a tooltip, a hamburger menu, a toast, a star icon and a broken component. Below, a cluttered design studio where they hide on shelves, screens and a Design System Audit board, with a cat asleep on the desk.", width: 1800, height: 710 },
      blocks: [
        { kind: "p", text: "Before the agent could build anything, it had to find out what my site really was. The audit took the first day, and it changed the plan more than once." },
        { kind: "h3", text: "Work on a branch, and write it all down" },
        { kind: "p", text: "Everything happened on one branch, `feature/design-system-foundation`, with one commit per step. The live site never moved." },
        { kind: "note", label: "Still refining", title: "how branches are named.", text: "The branches in this build are too specific. Design updates usually aren't one-off edits. They cover a whole component, or a whole flow. So I'm thinking about naming branches by the piece of work instead, based on a Jira ticket or whatever your team uses to track it." },
        { kind: "p", text: "I also moved the build notes into the repo: a guide with the prompts as I actually ran them, and a decisions file saying why each choice was made. A rules file tells Claude Code to update both after every step. I did this because, I was a little worried that Claude Code and what we were talking about were starting to branch off. Those two files are why this article could be written at all." },
        { kind: "h3", text: "Check the plan against the real code" },
        { kind: "p", text: "The guide I started from (written for my site, not part of Christine's series) had picked its components by counting how often a name appeared in my code, not by looking at what the site actually shows. So it asked for things nothing on the page used, like that solid button and eyebrow pattern. Before running each prompt, I had Claude Code check it against the live pages. Running it as written could have built components we no longer use. The first three prompts were rewritten from the live code." },
        { kind: "h3", text: "Tokens in two layers" },
        { kind: "gotcha", title: "you have more colors than you think.", text: "My tokens file listed 35 colors. The rest of the code used 121 different color values, typed straight into 27 files instead of pulled from tokens. It got almost silly: my sand text color alone showed up at 13 different see-through strengths. Before you design your token layers, have Claude Code count every color written directly into your code, so you know the real size of the mess. Then don't try to fix them all at once. Swap each one for a token as you touch that part of the site." },
        { kind: "p", text: "Colors, type and spacing were split into raw values (an olive, a sand) and roles (accent, muted text). They're generated into CSS variables the site reads, with a test that fails if the two drift apart. Figma variables point at those same names later. This will be important for unifying the design system." },
        { kind: "media", type: "screenshot", text: "Raw values and roles in tokens.ts, and the CSS variables generated from them.", src: "/writing/some-assembly-required/token-layers.jpg", width: 1600, height: 487, alt: "Two files side by side: tokens.ts with raw olive values and roles like accent and textMuted pointing at them, and the tokens.css generated from it.", caption: "Raw values and roles in tokens.ts, and the CSS variables generated from them." },
        { kind: "h3", text: "Storybook, and an agent that can read it" },
        { kind: "gotcha", title: "the sample files break your build.", text: "Storybook's installer adds example stories. Two of their unused imports failed my strict TypeScript build, which would have broken the deploy." },
        { kind: "gotcha", title: "check the import lines in your docs.", text: "Storybook's snippets said `import { Eyebrow } from 'portfolio'`, a package that doesn't exist. Fixing it meant switching on an experimental Storybook setting, so that's the first thing to check after an upgrade." },
        { kind: "p", text: "Storybook is where each component lives on its own, with its states and a short note on when to use it. Its MCP add-on lets Claude Code ask \"which components exist?\" before building anything. The test: in a fresh session I asked \"Which component should I use for a section label?\" and it answered Eyebrow, found through Storybook." },
        { kind: "snippet", label: "Claude Code in a fresh session (asked again on Dec 1)", text: "> Which component should I use for a section label?\n\n(It looked it up in Storybook: docs-list, then docs-show for Eyebrow and for Label.)\n\nUse Eyebrow (src/ui/Eyebrow). It's the small uppercase label that introduces a section or headline.\n\n  import Eyebrow from '../ui/Eyebrow';\n  <Eyebrow>Selected work</Eyebrow>\n\n- rule adds a thin dashed olive line along the top. The docs limit it to a case study's chapter names. Leave it off anywhere else.\n- Case-study chapters: use ChapterHeading instead of a bare Eyebrow. It already renders the chapter name as <Eyebrow rule>.\n- Field or panel names like Role, Org, TL;DR or \"What I learned\" use Label, not Eyebrow. Its tone prop is accent (green, the default) or muted (grey).\n- Not for these: neither component is meant for nav links, stat labels, figure tags or step numbers.\n\nImport it with a relative path like the one above. The project has no src/ alias." },
        { kind: "media", slot: 3, type: "screenshot", text: "Screenshot: Claude Code answering with Eyebrow, and the Storybook page it read.", file: null, src: "/writing/some-assembly-required/storybook-eyebrow.jpg", width: 1600, height: 950, alt: "Storybook's Eyebrow page: the chapter label CONTEXT with its dashed line, the props table with children and rule, and the component list in the sidebar.", caption: "The Eyebrow page in Storybook, the one Claude Code read." },
        { kind: "h3", text: "Take inventory, visually" },
        { kind: "p", text: "Then Claude Code listed every repeated element that wasn't a component yet. I reviewed them on a contact sheet: real screenshots from the running site, each with its computed size, spacing and color. Reviewing pictures instead of code is what let me make the calls quickly." },
        { kind: "p", text: "The full inventory came back as a second contact sheet: 47 cards, each a real screenshot from the running site, on desktop and phone where the layout changes. I went through and marked each one as a real component, a one-off or unused." },
        { kind: "media", slot: 5, type: "screenshot", text: "Screenshot: the 47-card contact sheet, step-20/contact-sheet.html in the case-study folder.", file: "step-20/contact-sheet.html", src: "/writing/some-assembly-required/contact-sheet.jpg", width: 1600, height: 1309, alt: "The top of the components contact sheet: the counts by kind (Primitives 13, Blocks 11 and more), then cards for Button, Chip, Eyebrow and Label, each with a screenshot, its files, kind, where it is used and its Storybook folder.", caption: "The top of the 47-card contact sheet." },
      ],
    },
    {
      number: "3b",
      title: "The build, chapter two: Components",
      header: { src: "/writing/some-assembly-required/component-match.jpg", alt: "Illustration: a Component Match memory game, a grid of cards with matching pairs of buttons, toggles and type samples turned face up, between a cartoon Derek at a laptop and a robot pointing at a match, beside books labelled Buttons, Inputs, Typography and Cards.", width: 1600, height: 800 },
      blocks: [
        { kind: "p", text: "By the end of day two the site had 10 shared components, each with a Storybook page showing its states, tests, and notes the agent can read. Every one went through the same four steps, and if you've ever built a Figma library, they'll feel familiar." },
        { kind: "h3", text: "The rhythm that claude code does with you (one time): make it, swap it in, spot the difference, sign off" },
        { kind: "list", ordered: true, items: ["**Make it:** Think of selecting a frame you've already drawn and choosing Create component. Claude Code takes something the site already shows, like a button, and turns it into one reusable component built only from the design tokens.", "**Swap it in:** One hand-built copy on the site gets replaced with an instance of the new component. Just one spot, not the whole site, so if something looks off you know exactly where it came from.", "**Spot the difference:** Claude Code screenshots every page before and after the swap and lays them on top of each other. Any pixel that changed gets highlighted, even changes too small to notice by eye.", "**Sign off:** Like a design review. I go through each highlighted change and decide: that's what I wanted, or send it back."] },
        { kind: "media", slot: 6, type: "screenshot", text: "Screenshot: a before and after review page with a difference highlighted.", file: null, src: "/writing/some-assembly-required/before-after-diff.jpg", width: 1600, height: 269, alt: "A review page row: the two personas before, after, and a diff where only their subtitles are highlighted in red.", caption: "Before, after, and the pixels that changed: here, only the subtitles." },
        { kind: "h3", text: "Button first" },
        { kind: "p", text: "The site drew the same button three different ways. One Button component replaced them, with two variants (solid and outline) and two sizes. Hover and keyboard focus moved into CSS. I asked for a focus-ring contrast check before committing." },
        { kind: "h3", text: "Five more at once" },
        { kind: "p", text: "Once the inventory was reviewed, I promoted the five that were ready to go. That was a Label for the small uppercase text, a dashed Callout, an Aside, a grid with hairline rules, and four hand-built buttons moved onto Button." },
        { kind: "table", head: ["Kind", "Count", "Examples"], rows: [["Primitives", "13", "Button, Label, Eyebrow, TextLink"], ["Blocks", "10", "StatBand, DecisionLog, FlowStrip"], ["Experiences", "8", "Hero, the avatar pieces"], ["Pages", "4", "Home, CaseStudy"], ["Chrome", "3", "Header, footer"], ["Behaviors", "3", "ScrollManager, Reveal"]] },
        { kind: "gotcha", title: "removing a component is its own project.", text: "I found a few files nothing renders anymore. Deleting them isn't one step: have Claude Code list every place a component is used, mark it deprecated so Storybook flags it, move those uses to its replacement, then delete it on its own branch for review. For this build I kept them, marked Unused." },
        { kind: "p", text: "Outside of this exercise, I'd do this sorting directly in FigJam. It's what I do regularly when creating design systems: map the system by exploring the existing code base and trying to rule out duplicates. It's a much longer, more tedious process." },
        { kind: "h3", text: "Stories for the case-study blocks" },
        { kind: "p", text: "The nine blocks my case studies are built from got 21 stories in Storybook, all filled with real copy from my PLMC and Sage case studies, never invented text. Each story was checked against the same block on the live page. Writing the stories also surfaced real accessibility failures, like grey text too faint to read and rows that didn't tell screen readers whether they were open." },
        { kind: "media", type: "screenshot", text: "Keyboard focus on a decision-log row: the browser's blue ring before, the site's olive ring after.", src: "/writing/some-assembly-required/focus-ring.jpg", width: 1600, height: 344, alt: "A decision-log row with keyboard focus, twice: above, the browser's blue ring; below, the site's olive ring.", caption: "Keyboard focus on a decision-log row: the browser's blue ring before, the site's olive ring after." },
      ],
    },
    {
      number: "4",
      title: "Where the human was needed",
      header: { src: "/writing/some-assembly-required/robot-gift.jpg", alt: "Illustration: a smiling robot hands a gift box tagged with the Figma logo to a cartoon Derek, in glasses and a flowered shirt, reaching out for it.", width: 1600, height: 800 },
      blocks: [
        { kind: "h3", text: "Eleven labels that almost matched" },
        { kind: "p", text: "My site had 11 small uppercase labels. To the eye they were one style. In the code they were 11 copies that drifted: some at 0.6rem and some at 0.62rem, letter spacing anywhere from 0.16em to 0.2em, one grey hard-coded as a hex value instead of a token. A pixel or two here, a shade of hex there." },
        { kind: "table", head: ["Label", "Size", "Letter spacing", "Color"], rows: [["TL;DR", "0.62rem", "0.18em", "Olive"], ["Feature this", "0.62rem", "0.18em", "Olive"], ["What I learned", "0.62rem", "0.18em", "Olive"], ["If I did it again", "0.62rem", "0.18em", "Olive"], ["Role / Org / Timeline / Scope", "0.62rem", "0.18em", "**Grey**"], ["User 01 / User 02", "0.62rem", "0.18em", "Olive"], ["Context panel label", "0.62rem", "0.18em", "**Grey**"], ["Decision log column labels", "**0.6rem**", "0.18em", "**Grey**"], ["Image collage title", "0.62rem", "**0.2em**", "Olive"], ["Collage caption tag", "**0.6rem**", "**0.16em**", "Olive"], ["Flow viewer counter", "0.62rem", "0.18em", "**Light grey**"]], caption: "The 11 labels as Claude Code measured them. Values outlined in red differ from the most common one." },
        { kind: "p", text: "Claude Code could measure every difference. It couldn't tell me which one was right. So I made the decision for unity and simplicity. I used the green and grey that most of the 11 labels already used, and picked one size and letter spacing the same way. Four of the 11 changed slightly. The other seven already matched." },
        { kind: "p", text: "The dashed callout had the same problem in one line of CSS. Its border color sat at 45% opacity, between two existing tokens at 40% and 50%. Nobody would ever see that, but a design system has to name it, so it became a token of its own." },
        { kind: "h3", text: "What I caught along the way" },
        { kind: "gotcha", title: "\"I found a bug and fixed it\" still needs a look.", text: "Claude Code said that many times. It was often right, but that review turned a weekend project into a fasting need for completion." },
        { kind: "p", text: "These are the moments where trusting the output would have shipped a mistake." },
        { kind: "list", ordered: false, items: ["**The comparison missed a hover bug.** A comparison with a small tolerance called the header hover state identical. An exact diff found 331 changed pixels and a hover bug.", "**The bottom of long pages was never checked.** Chrome can't capture a screenshot taller than 16,384 device pixels, and the rest comes back blank on both sides of a diff. Every long page since the third step had skipped its bottom, footer included. Captures are now taken in parts and stitched.", "**The suggested label size didn't fit on phones.** The guide's Eyebrow size, .70rem, pushed one heading onto its own line on phones. I chose .68rem and accepted that each case study shifts up 1 to 3 pixels.", "**The test expected nothing to change.** One step said it was done when the branch matched the old screenshots, but I'd approved changes on purpose. I rewrote the test to \"differs only where I approved\"."] },
        { kind: "media", type: "screenshot", text: "The header's hover bug, before and after.", src: "/writing/some-assembly-required/hover-bug.jpg", width: 1200, height: 857, alt: "The header Contact button at rest, on hover and after hover, before and after, on desktop and phone. Before, it stayed beige after hover; after, it returns to its olive tint.", caption: "The header's hover bug, before and after." },
      ],
    },
    {
      number: "5",
      title: "The Figma round trip",
      blocks: [
        { kind: "p", text: "Part 1 built the system in code. This part tests the promise at the top of this article: change something in Figma and have the code follow. I recorded it start to finish in one afternoon." },
        { kind: "h3", text: "Build the Figma library from the code" },
        { kind: "p", text: "I started from an empty Figma file. Before anything else, I typed `/mcp` in Claude Code to check that both the Figma and Storybook connections were on." },
        { kind: "snippet", label: "Both connections on (claude mcp list)", text: "plugin:figma:figma: https://mcp.figma.com/mcp (HTTP) - ✔ Connected\nportfolio-sb: http://localhost:6006/mcp (HTTP) - ✔ Connected" },
        { kind: "p", text: "Then Claude Code read the components through Storybook and the tokens from the repo, and built the library one step at a time, committing after each one:" },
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
        { kind: "p", text: "It took about 25 minutes." },
        { kind: "media", slot: 8, type: "video", text: "Video: library-build.mp4, the 25 minutes in 30 seconds.", file: "recording/web/library-build.mp4", src: "/writing/some-assembly-required/library-build.mp4", poster: "/writing/some-assembly-required/library-build.jpg", alt: "Screen recording, sped up: Claude Code builds the Figma library (variables, text styles, Button, Chip and Eyebrow) while Storybook shows each component.", caption: "The 25 minutes in 30 seconds.", width: 906, height: 828 },
        { kind: "media", slot: 10, type: "screenshot", text: "Screenshot: clip1-1800, the Button set and its review frame.", file: "recording/clip1-1800.jpg", src: "/writing/some-assembly-required/figma-components.jpg", alt: "Figma's Assets page: the Button set in solid and outline, two sizes, beside its review frame of the Storybook stories, with Chip and Eyebrow below.", caption: "The Button set and its review frame, with Chip and Eyebrow below.", width: 1800, height: 1308 },
        { kind: "p", text: "Then it measured the Figma copies against Storybook. They were close, not identical. The Eyebrow came out about 2 pixels narrower, because Chrome adds letter spacing after the last letter and Figma doesn't. Instead of hiding that, Claude Code wrote it into GAPS.md under a new heading, \"Figma: where it differs from the code\". A mirror that's two pixels off is fine(ish), as long as it's documented." },
        { kind: "p", text: "It also handed back three questions it wasn't going to guess at: which headline the Display style should match, whether phones need their own text styles, and whether Button needs hover, pressed and focus states in Figma. I parked all three." },
        { kind: "h3", text: "Change one line in Figma" },
        {
          kind: "steps",
          steps: [
            {
              label: "What changed",
              blocks: [
                { kind: "p", text: "On a new branch, `figma-eyebrow`, I made one small edit. I gave the Eyebrow a dashed line along its top: a quarter of a pixel thick, in the accent olive, with round ends. It's the kind of detail a designer adds in ten seconds." },
                { kind: "pair", items: [{ src: "/writing/some-assembly-required/eyebrow-figma.jpg", alt: "The Eyebrow component in Figma, on the light canvas, with a dashed olive line along its top.", width: 920, height: 460, tag: "Figma" }] },
              ],
            },
            {
              label: "Where it went",
              blocks: [
                { kind: "gotcha", title: "a Figma edit doesn't make a commit.", text: "Right after the edit, I asked Claude Code to push my Eyebrow change. There was nothing of it in git to push. The Figma file isn't in your repo, so git can't see a change until Claude Code reads it and writes code. The order is: edit in Figma, have Claude Code compare and update the code on a branch, check Storybook, then commit and push." },
                { kind: "p", text: "I gave Claude Code the link to the Eyebrow and asked it to compare Figma with the code and change nothing yet. It's the prompt I'd run after any Figma edit." },
                { kind: "snippet", label: "The compare prompt", text: "Use the Figma MCP to read the Eyebrow component in [Figma link to the Eyebrow] Compare it with src/ui/Eyebrow.tsx, src/ui/Eyebrow.css and its story (Storybook MCP). List every difference. Don't change code yet. List every file you would change, and tell me which one I should open to review." },
                { kind: "p", text: "It came back in two and a half minutes with 12 differences. Four were older gaps already written down. The other eight were all caused by the one dashed line I'd added in Figma. Here are the main ones:" },
                { kind: "list", ordered: false, items: ["A quarter-pixel line rounds up on most screens.", "CSS can't set the length of a dash, so a plain dashed border won't match Figma.", "A border adds height, which would shift the hero on every case study by up to a pixel.", "The line would run past the last letter, into the letter spacing.", "The Eyebrow appears seven times on every case study, so this wasn't a small change."] },
                { kind: "gotcha", title: "one line in Figma is a dozen decisions in code.", text: "Keeping a design system running isn't the agent copying your change. It's the agent listing everything your change touches, and you reviewing/deciding." },
                { kind: "p", text: "I put the line on the chapter label only, for now. On thickness, rounding up was fine: the CSS dot was close enough for this example." },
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
        { kind: "p", text: "The first version used CSS's own dotted line, and on paper it was close enough. In Storybook, Chrome drew it as 1-pixel dots with 1-pixel gaps. It looked too much like really close dots, when it should look like dashes with spaces." },
        { kind: "media", slot: 14, type: "picture", text: "Picture: posters/dashes.jpg, zoomed in on the dotted line before the fix. Use dashes.mp4 if you want it moving.", file: "recording/web/posters/dashes.jpg", src: "/writing/some-assembly-required/dashes.mp4", poster: "/writing/some-assembly-required/dashes.jpg", alt: "Close-up of the chapter label CONTEXT in Storybook, with the line along its top drawn as tiny dots.", caption: "Zoomed in on the dotted line, before the fix.", width: 1280, height: 828 },
        { kind: "gotcha", title: "look at it on a normal screen too.", text: "On a high-resolution screen the line looks right. On a standard one it's about 40% as bright and nearly disappears. That's in GAPS.md as a follow-up. I chose 0.5px as the minimum width." },
        { kind: "p", text: "Browsers don't draw dotted and dashed lines the same way, and none of them draw Figma's. My guess was that this should be a new element created within the component. Claude Code rendered six versions side by side with Figma's export and picked one: the line drawn as a repeating gradient instead of a border. Each dash is a quarter pixel longer than Figma's number, because Figma's round ends add that much. The box stays 14 pixels tall, so nothing on the page moves. It's 24 dashes to Figma's 23, which I can live with." },
        { kind: "p", text: "My \"new element\" became an option instead. Eyebrow now has a `rule` setting, in code and in Figma, and only the chapter labels turn it on." },
        { kind: "h3", text: "Commit what you meant to change" },
        { kind: "p", text: "Before committing, I asked Claude Code which files changed. Seven did, and only one of them changes how anything looks:" },
        { kind: "list", ordered: false, items: ["**Code:** Eyebrow.css (the line itself), Eyebrow.tsx (the new rule option), Eyebrow's stories, and ChapterHeading.tsx, which turns it on.", "**Docs:** GAPS.md, DECISIONS.md and GUIDE.md, each updated with what changed and why."] },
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
        { kind: "h3", text: "The flow in a nutshell, for future use" },
        { kind: "media", slot: 18, type: "diagram", text: "Diagram: how the work flows, from Derek's FigJam map. Set up once, then a loop for every ticket.", file: "handoff/make-how-the-work-flows.py", svg: howTheWorkFlows, caption: "My FigJam map of how the work flows: set up once, then a loop for every ticket." },
        { kind: "aside", label: "For developers", text: "Figma proposes, code decides. A designer's edit becomes a branch and a pull request like any other change, and nothing reaches the live site until it's merged to `main`." },
      ],
    },
    {
      number: "6",
      title: "Four other ways to use it",
      blocks: [
        { kind: "p", text: "The Eyebrow was one small change. Here's how the same loop would handle four other kinds of work. I haven't recorded these. They're how I'd run them, with the same files, prompts and checks." },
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
        { kind: "list", ordered: false, items: ["**It was more complicated, and took longer, than I thought it would.** Setting this up was a lot more work than I expected, and that's on a portfolio with 10 components, not a product with hundreds.", "**It makes sense to me, but most designers I know would find it a lot of work.** From a technical point of view, the flow makes sense to me. For most designers I know and work with, it's a lot more work to get set up and established the way they need. For system designers, it isn't much extra overhead. It's very clear which parts help build the system and which parts help drive the design.", "**The cleanup was worth it, even before Figma came in.** The audit alone found 121 color values typed straight into the code, 11 labels that almost matched and real accessibility failures. If you only got through the audit and the components, you'd still end up with a better site.", "**My job turned into reviewing and deciding.** Claude Code did the building and the measuring. Most of my time went into reading what changed and choosing what was right: the same calls as a design review, just a lot more of them."] },
      ],
    },
  ],
  footnotes: [
    { label: "Would I do it again?", text: "Probably not at this scale. But is it beneficial for a company with a very established brand, or one that wants to streamline its design process using AI? Sure, it makes sense." },
    { label: "What's next", text: "Next, I want to create a Figma plugin that does this in a more streamlined way, instead of me going in and out so often. It would be purpose-built for this type of flow." },
  ],
};
