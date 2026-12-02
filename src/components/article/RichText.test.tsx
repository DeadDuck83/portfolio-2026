import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import RichText from './RichText';

describe('RichText', () => {
  it('draws **bold**, `code` and [a blank], and keeps the rest exactly as written', () => {
    const { container } = render(
      <p>
        <RichText text="**Make it:** run `npm test`, then fill [links to her Part 1 and Part 2]. Done 😬" />
      </p>,
    );
    expect(container.querySelector('strong')?.textContent).toBe('Make it:');
    expect(container.querySelector('code')?.textContent).toBe('npm test');
    const todo = container.querySelector('.art-todo');
    expect(todo?.textContent).toBe('To do links to her Part 1 and Part 2');
    // the words around the marks are untouched
    expect(container.textContent).toBe('Make it: run npm test, then fill To do links to her Part 1 and Part 2. Done 😬');
  });

  it('draws [words](https://…) as a link to another site, in a new tab', () => {
    const { container } = render(<RichText text="Christine's [In-System Design flow](https://example.com/isd), in two parts." />);
    const a = container.querySelector('a');
    expect(a?.textContent).toBe('In-System Design flow');
    expect(a).toHaveAttribute('href', 'https://example.com/isd');
    expect(a).toHaveAttribute('target', '_blank');
    expect(container.querySelector('.art-todo')).toBeNull();
    expect(container.textContent).toBe("Christine's In-System Design flow, in two parts.");
  });

  it('leaves text without marks alone', () => {
    const { container } = render(<RichText text={'It was "close", not identical: 1 * 2 = 2.'} />);
    expect(container.textContent).toBe('It was "close", not identical: 1 * 2 = 2.');
    expect(container.querySelector('strong, code, .art-todo')).toBeNull();
  });
});
