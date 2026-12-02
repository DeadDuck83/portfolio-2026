import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, waitFor } from 'storybook/test';
import { setMotionPaused } from '../../lib/motion';
import ArticleBulb from './ArticleBulb';
import '../../styles/article.css';

const meta = {
  title: 'Article/ArticleBulb',
  component: ArticleBulb,
  // in a section, beside its heading, as in section 2 of "Some Assembly Required";
  // the room on the left is the page's margin, where it sits on a wide screen
  decorators: [
    (Story) => (
      <div className="art-read" style={{ maxWidth: '46rem', paddingLeft: '11rem' }}>
        <section className="art-section">
          {Story()}
          <h2 className="art-h2">
            <span className="art-h2__num">2.</span> The setup: Christine&apos;s flow on a vibe-coded site
          </h2>
          <p className="art-p">
            I followed Christine Vallaure&apos;s In-System Design flow, from her three-part series on building an
            AI-ready design system.
          </p>
        </section>
      </div>
    ),
  ],
} satisfies Meta<typeof ArticleBulb>;

export default meta;
type Story = StoryObj<typeof meta>;

/** As its section comes into view: it slides in, flickers on like an old bulb, and its rays come out. Once. */
export const LightsUp: Story = {
  play: async ({ canvasElement }) => {
    const bulb = canvasElement.querySelector('.art-bulb');
    await expect(bulb).toHaveAttribute('aria-hidden', 'true');
    await waitFor(() => expect(bulb).toHaveAttribute('data-lit', 'true'));
  },
};

/** With motion paused (or reduced by the system): no show, it's simply there, lit. */
export const MotionOff: Story = {
  beforeEach: () => {
    setMotionPaused(true);
    return () => setMotionPaused(false);
  },
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.art-bulb')).toHaveAttribute('data-lit', 'true');
  },
};
