import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import type { ArticleBlock } from '../../data/articles/types';
import { articles } from '../../data/articles';
import ArticleSnippet from './ArticleSnippet';

const blocks = articles['some-assembly-required'].sections.flatMap((s) => s.blocks);
const snippet = blocks.find((b): b is Extract<ArticleBlock, { kind: 'snippet' }> => b.kind === 'snippet' && b.label === 'The compare prompt');
if (!snippet) throw new Error('no compare prompt');

const meta = {
  title: 'Article/ArticleSnippet',
  component: ArticleSnippet,
  decorators: [(Story) => <div style={{ maxWidth: '46rem' }}>{Story()}</div>],
} satisfies Meta<typeof ArticleSnippet>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The compare prompt from "Some Assembly Required", ready to copy. */
export const ComparePrompt: Story = {
  args: { label: snippet.label, text: snippet.text },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: `Copy: ${snippet.label}` })).toBeVisible();
  },
};
