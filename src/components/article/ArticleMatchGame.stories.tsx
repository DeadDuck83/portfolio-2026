import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { articles } from '../../data/articles';
import { componentMatchGame as game } from '../../data/articles/some-assembly-required/match-game';
import ArticleMatchGame from './ArticleMatchGame';

const header = articles['some-assembly-required'].sections.find((s) => s.header?.game?.kind === 'match')?.header;
if (!header) throw new Error('no match game header');

// the faces in order, twice: tile 1 pairs with tile 7, 2 with 8, and so on
const tiles = [0, 1, 2, 3, 4, 5, 0, 1, 2, 3, 4, 5];

const meta = {
  title: 'Article/ArticleMatchGame',
  component: ArticleMatchGame,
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
  // a best from an earlier visit would change the last line
  beforeEach: () => localStorage.removeItem(`game_best:${game.id}`),
  args: { header, game, tiles },
} satisfies Meta<typeof ArticleMatchGame>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Before a flip: twelve tiles face down, and how to play. */
export const Start: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole('button', { name: /face down/ })).toHaveLength(12);
    await expect(canvas.getByText('Flip two tiles. If they match, they stay up.')).toBeInTheDocument();
  },
};

/** Two that don't match: they show, then turn back down. */
export const Miss: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Tile 1, face down' }));
    await userEvent.click(canvas.getByRole('button', { name: 'Tile 2, face down' }));
    await expect(canvas.getByText('No match · 0 of 6 pairs · 1 try')).toBeInTheDocument();
    await expect(await canvas.findByRole('button', { name: 'Tile 1, face down' }, { timeout: 2000 })).toBeInTheDocument();
  },
};

/** A pair: both stay up, and the score counts it. */
export const Match: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Tile 1, face down' }));
    await userEvent.click(canvas.getByRole('button', { name: 'Tile 7, face down' }));
    await expect(canvas.getByText('A match: Button · 1 of 6 pairs · 1 try')).toBeInTheDocument();
    await expect(canvas.getByRole('button', { name: 'Tile 7: Button, matched' })).toHaveAttribute('aria-disabled', 'true');
  },
};

/** Every pair up: the score, and Play again. */
export const Won: Story = {
  play: async ({ canvas, userEvent }) => {
    for (let i = 1; i <= 6; i++) {
      await userEvent.click(canvas.getByRole('button', { name: `Tile ${i}, face down` }));
      await userEvent.click(canvas.getByRole('button', { name: `Tile ${i + 6}, face down` }));
    }
    await expect(canvas.getByText('All 6 pairs in 6 tries.')).toBeInTheDocument();
    await userEvent.click(canvas.getByRole('button', { name: 'Play again' }));
    await expect(canvas.getAllByRole('button', { name: /face down/ })).toHaveLength(12);
  },
};

/** A phone: the picture shows only its board, so the tiles are big enough to tap. */
export const Phone: Story = {
  globals: { viewport: { value: 'mobile1' } },
};
