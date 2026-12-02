import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import type { ArticleBlock as Block } from '../../data/articles/types';
import { articles } from '../../data/articles';
import ArticleBlock from './ArticleBlock';

const blocks = articles['some-assembly-required'].sections.flatMap((s) => s.blocks);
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

/** A gotcha: a step the assembly instructions left out, in a Callout. */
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
const slot13 = first('media', (b) => b.kind === 'media' && b.slot === 13);

/** A media slot whose file isn't in yet: a grey box saying what goes there. */
export const MediaPlaceholder: Story = {
  args: { block: slot13.kind === 'media' ? { ...slot13, src: undefined, caption: undefined } : slot13 },
};

/** A change to the code, file by file: the Eyebrow rule from Figma, with the three excerpts. */
export const CodeChange: Story = { args: { block: first('change') } };
