import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';
import { caseStudies } from '../data/caseStudies';
import { articles } from '../data/articles';
import Callout from './Callout';

// a real gotcha from "Some Assembly Required" (one with no inline marks)
const gotcha = articles['some-assembly-required'].sections
  .flatMap((s) => s.blocks)
  .find((b) => b.kind === 'gotcha' && b.title.startsWith("Storybook's starter files"));

const meta = {
  title: 'UI/Callout',
  component: Callout,
  decorators: [(Story) => <div style={{ maxWidth: 560 }}>{Story()}</div>],
} satisfies Meta<typeof Callout>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Without a link: Bexa's "Feature this" note in Solution. */
export const WithoutLink: Story = {
  args: {
    label: caseStudies.bexa.solution.feature?.label ?? 'Feature this',
    children: caseStudies.bexa.solution.feature?.text,
  },
};

/** With a link: Sage's TL;DR, whose link opens the image collage. */
export const WithLink: Story = {
  args: {
    label: 'TL;DR',
    children: caseStudies.sage.tldr,
    link: { label: 'Show me the images →', onClick: fn() },
  },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Show me the images →' }));
    await expect(args.link?.onClick).toHaveBeenCalled();
  },
};

/** Caution: a gotcha from "Some Assembly Required", a quick note in the margin of the text with a gold rule. "Gotcha" is read out, not shown. */
export const Caution: Story = {
  args: {
    label: 'Gotcha',
    tone: 'caution',
    children:
      gotcha?.kind === 'gotcha' ? (
        <>
          <strong>{gotcha.title}</strong> {gotcha.text}
        </>
      ) : null,
  },
  play: async ({ canvas }) => {
    // the label is there for screen readers, in a visually hidden span; nothing else is drawn
    await expect(canvas.getByText('Gotcha')).toHaveClass('ui-callout__sr');
    await expect(canvas.queryByRole('img')).toBeNull();
  },
};
