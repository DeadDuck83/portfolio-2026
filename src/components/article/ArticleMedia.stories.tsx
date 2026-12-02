import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ArticleBlock } from '../../data/articles/types';
import { articles } from '../../data/articles';
import ArticleMedia from './ArticleMedia';

type Media = Extract<ArticleBlock, { kind: 'media' }> & { src: string };
const blocks = articles['some-assembly-required'].sections.flatMap((s) => s.blocks);
const media = (slot: number) => {
  const b = blocks.find((x): x is Media => x.kind === 'media' && x.slot === slot && Boolean(x.src));
  if (!b) throw new Error(`no media in slot ${slot}`);
  return b;
};

const meta = {
  title: 'Article/ArticleMedia',
  component: ArticleMedia,
  decorators: [(Story) => <div style={{ maxWidth: '46rem' }}>{Story()}</div>],
} satisfies Meta<typeof ArticleMedia>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The opening video: the Figma edit, then the line in Storybook. A muted loop that plays while it's on screen. */
export const Video: Story = { args: { block: media(1) } };

/** The dotted line before the fix, as a short loop. */
export const ShortLoop: Story = { args: { block: media(14) } };
