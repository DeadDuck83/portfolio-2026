import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { articles } from '../../data/articles';
import ArticleBanner from './ArticleBanner';

const sections = articles['some-assembly-required'].sections;
const header = (number: string) => {
  const found = sections.find((s) => s.number === number)?.header;
  if (!found) throw new Error(`no header on section ${number}`);
  return found;
};

const meta = {
  title: 'Article/ArticleBanner',
  component: ArticleBanner,
  parameters: { layout: 'fullscreen' },
  // the article's reading column, so the banner reaches back to the edges as it does on the page
  decorators: [
    (Story) => (
      <div className="art" style={{ minHeight: 0 }}>
        <div className="art-column">
          <div className="art-read">{Story()}</div>
        </div>
      </div>
    ),
  ],
} satisfies Meta<typeof ArticleBanner>;

export default meta;
type Story = StoryObj<typeof meta>;

/** 1, the audit: a find-it game in the picture (ArticleFindGame has its stories). */
export const Audit: Story = {
  args: { header: header('1') },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('img')).toHaveAttribute('alt', expect.stringContaining('Find these elements'));
  },
};

/** 2, deciding what's a component: the Component Match memory game (ArticleMatchGame has its stories). */
export const ComponentMatch: Story = { args: { header: header('2') } };

/** 4, where the human was needed: the robot handing over the Figma gift. */
export const Gift: Story = {
  args: { header: header('4') },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('img')).toHaveAttribute('alt', expect.stringContaining('Figma'));
  },
};
