import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ArticleSnippet from './ArticleSnippet';

describe('ArticleSnippet', () => {
  it('shows the text with its line breaks, and Copy puts it on the clipboard', async () => {
    const user = userEvent.setup();
    const text = 'Use the Storybook MCP to read Button.\n- never raw hex';
    render(<ArticleSnippet label="3 · Button" text={text} />);
    expect(screen.getByText('3 · Button')).toBeInTheDocument();
    expect(document.querySelector('pre code')?.textContent).toBe(text);

    await user.click(screen.getByRole('button', { name: 'Copy: 3 · Button' }));
    expect(await navigator.clipboard.readText()).toBe(text);
    expect(await screen.findByText('Copied')).toBeInTheDocument();
  });
});
