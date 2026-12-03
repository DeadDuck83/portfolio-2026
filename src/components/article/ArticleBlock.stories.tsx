import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import type { ArticleBlock as Block } from '../../data/articles/types';
import { articles } from '../../data/articles';
import ArticleBlock from './ArticleBlock';

// every block, including the ones inside numbered steps and an accordion
const flat = (b: Block): Block[] =>
  b.kind === 'steps'
    ? [b, ...b.steps.flatMap((s) => s.blocks.flatMap(flat))]
    : b.kind === 'accordion'
      ? [b, ...b.items.flatMap((item) => item.blocks.flatMap(flat))]
      : [b];
const blocks = articles['some-assembly-required'].sections.flatMap((s) => s.blocks.flatMap(flat));
// the first block of a kind in "Some Assembly Required", optionally one that matches
const first = (kind: Block['kind'], match = (b: Block) => Boolean(b)): Block => {
  const found = blocks.find((b) => b.kind === kind && match(b));
  if (!found) throw new Error(`no ${kind} block`);
  return found;
};

const meta = {
  title: 'Article/ArticleBlock',
  component: ArticleBlock,
  // the article's reading column
  decorators: [(Story) => <div style={{ maxWidth: '46rem' }}>{Story()}</div>],
} satisfies Meta<typeof ArticleBlock>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A gotcha: a step the assembly instructions left out, as a quick note in the margin of the text (Callout's caution tone: a gold rule, "Gotcha" for screen readers only). */
export const Gotcha: Story = { args: { block: first('gotcha') } };

/** A labelled note ("Still refining"), also a Callout. */
export const Note: Story = { args: { block: first('note') } };

/** A rule someone else wrote, quoted large in an Aside: Christine Vallaure's. */
export const QuotedRule: Story = { args: { block: first('rule') } };

/** A note for one kind of reader, in an Aside with a Label, ending on a to-do. */
export const ForDevelopers: Story = { args: { block: first('aside') } };

/** A paragraph with inline code and a to-do for the author. */
export const ParagraphWithToDo: Story = { args: { block: first('p', (b) => b.kind === 'p' && b.text.includes('[')) } };

/** A numbered list with bold leads. */
export const NumberedList: Story = { args: { block: first('list', (b) => b.kind === 'list' && b.ordered) } };

/** A list of files: each one led by a Markdown file icon instead of a dash. */
export const FileList: Story = {
  args: { block: first('list', (b) => b.kind === 'list' && b.marker === 'file') },
  play: async ({ canvas }) => {
    // still a list of four, with the icons hidden from screen readers
    await expect(canvas.getByRole('list')).toBeInTheDocument();
    await expect(canvas.getAllByRole('listitem')).toHaveLength(4);
    await expect(canvas.queryAllByRole('img')).toHaveLength(0);
  },
};

/** The components table. */
export const Table: Story = { args: { block: first('table') } };

/** The 11 labels: bold values are the ones that differ, with a caption under the table. */
export const TableWithCaption: Story = {
  args: { block: first('table', (b) => b.kind === 'table' && Boolean(b.caption)) },
};

// every slot in the article is filled now, so the placeholder is a real slot with its file taken away
const slot14 = first('media', (b) => b.kind === 'media' && b.slot === 14);

/** A media slot whose file isn't in yet: a grey box saying what goes there. */
export const MediaPlaceholder: Story = {
  args: { block: slot14.kind === 'media' ? { ...slot14, src: undefined, poster: undefined, caption: undefined } : slot14 },
};

/** A change to the code, file by file: the Eyebrow rule from Figma, with the three excerpts. */
export const CodeChange: Story = { args: { block: first('change') } };

/** One change followed start to finish: numbered steps down a dashed line, each with its own blocks. */
export const Steps: Story = {
  args: { block: first('steps') },
  play: async ({ canvas }) => {
    // an ordered list of three, each step a heading
    await expect(canvas.getAllByRole('heading', { level: 4 }).map((h) => h.textContent)).toEqual([
      'What changed',
      'Where it went',
      'How it updated',
    ]);
  },
};

/** Two pictures side by side, tagged Before and After, under one caption. */
export const Pair: Story = {
  args: { block: first('pair', (b) => b.kind === 'pair' && b.items.length === 2) },
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole('img')).toHaveLength(2);
  },
};

/** Four ways of using the flow, each closed under its title and an icon until the reader opens it. */
export const Accordion: Story = {
  args: { block: first('accordion') },
  play: async ({ canvas, userEvent }) => {
    const step = canvas.getByText(/start a branch named for the ticket/);
    // closed until it's opened
    await expect(step).not.toBeVisible();
    await userEvent.click(canvas.getByText('A new component'));
    await expect(step).toBeVisible();
  },
};
