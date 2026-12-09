import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fireEvent } from 'storybook/test';
import { auditFindGame as game } from '../../data/articles/some-assembly-required/find-game';
import { articles } from '../../data/articles';
import ArticleFindGame from './ArticleFindGame';

const header = articles['some-assembly-required'].sections.find((s) => s.header?.game)?.header;
if (!header) throw new Error('no game header');

const meta = {
  title: 'Article/ArticleFindGame',
  component: ArticleFindGame,
  parameters: { layout: 'fullscreen' },
  // the article's reading column, so the band reaches back to the edges as it does on the page
  decorators: [
    (Story) => (
      <div className="art" style={{ minHeight: 0 }}>
        <div className="art-column">
          <div className="art-read">{Story()}</div>
        </div>
      </div>
    ),
  ],
  args: { header, game },
} satisfies Meta<typeof ArticleFindGame>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A click in the picture at a box's middle, in the picture's own pixels. */
function clickAt(board: HTMLElement, [x0, y0, x1, y1]: readonly number[]) {
  const r = board.getBoundingClientRect();
  fireEvent.click(board, {
    clientX: r.left + (((x0 + x1) / 2) / game.width) * r.width,
    clientY: r.top + (((y0 + y1) / 2) / game.height) * r.height,
  });
}

const board = (root: HTMLElement) => root.querySelector<HTMLElement>('.art-find__board')!;

/** Before a find: the picture, and how to play under it. */
export const Start: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('img')).toHaveAttribute('alt', expect.stringContaining('Find these elements'));
    await expect(canvas.getByText(/a few of each, up to 3/)).toBeInTheDocument();
  },
};

/** Two buttons found: both get a ring, Button is done, and the score line says so. */
export const Finding: Story = {
  play: async ({ canvasElement, canvas }) => {
    for (const copy of game.items[0].copies) clickAt(board(canvasElement), copy);
    await expect(canvas.getByText(/2 of 29 found · Button, all 2/)).toBeInTheDocument();
    await expect(canvasElement.querySelectorAll('.art-find__ring')).toHaveLength(2);
  },
};

/** Show me: dashed rings round everything not found yet; Start over clears the round. */
export const ShowMe: Story = {
  play: async ({ canvasElement, canvas, userEvent }) => {
    clickAt(board(canvasElement), game.items[1].copies[0]);
    await userEvent.click(canvas.getByRole('button', { name: 'Show me' }));
    await expect(canvas.getByText(/The rest are circled/)).toBeInTheDocument();
    await expect(canvasElement.querySelectorAll('.art-find__ring--shown').length).toBeGreaterThan(20);
    await userEvent.click(canvas.getByRole('button', { name: 'Start over' }));
    await expect(canvasElement.querySelectorAll('.art-find__ring')).toHaveLength(0);
  },
};

/** Every copy found. */
export const Won: Story = {
  play: async ({ canvasElement, canvas }) => {
    game.items.forEach((item) => item.copies.forEach((copy) => clickAt(board(canvasElement), copy)));
    await expect(canvas.getByText('All 29 found. Nice eye.')).toBeInTheDocument();
  },
};

/** A phone: Play opens the picture full screen, scrolling sideways. */
export const Phone: Story = {
  globals: { viewport: { value: 'mobile1' } },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Play' }));
    await expect(canvas.getByRole('dialog', { name: 'Find-it game' })).toBeVisible();
  },
};
