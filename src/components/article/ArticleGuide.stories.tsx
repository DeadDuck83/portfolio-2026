import type { Meta, StoryObj } from '@storybook/react-vite';
import { articles } from '../../data/articles';
import ArticleGuide from './ArticleGuide';

const { sections } = articles['some-assembly-required'];

const meta = {
  title: 'Article/ArticleGuide',
  component: ArticleGuide,
  decorators: [(Story) => <div style={{ width: '16rem', minHeight: '24rem' }}>{Story()}</div>],
} satisfies Meta<typeof ArticleGuide>;

export default meta;
type Story = StoryObj<typeof meta>;

/** "Some Assembly Required" with section 3a in view: it's marked with the olive line and brighter text. */
export const ReadingSection3a: Story = {
  args: { sections, active: sections.findIndex((s) => s.number === '3a') },
};
