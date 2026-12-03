import { afterEach, describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import AvatarToggle from './AvatarToggle';
import { avatarLook, lookAsset, setAvatarLook } from './avatar/look';

describe('AvatarToggle', () => {
  afterEach(() => {
    setAvatarLook('cartoon');
    localStorage.clear();
  });

  it('shows the cartoon by default and switches to the real avatar and back', async () => {
    const user = userEvent.setup();
    render(<AvatarToggle source="footer" />);
    const sw = screen.getByRole('switch', { name: 'Real avatar' });
    expect(avatarLook()).toBe('cartoon');
    expect(sw).toHaveAttribute('aria-checked', 'false');
    expect(sw).toHaveAttribute('title', 'Switch to real avatar');
    await user.click(sw);
    expect(avatarLook()).toBe('real');
    expect(sw).toHaveAttribute('aria-checked', 'true');
    expect(localStorage.getItem('avatar_look')).toBe('real');
    await user.click(sw);
    expect(avatarLook()).toBe('cartoon');
    expect(sw).toHaveAttribute('aria-checked', 'false');
    expect(localStorage.getItem('avatar_look')).toBe('cartoon');
  });

  it("shows both of his faces, the one on show marked", async () => {
    const user = userEvent.setup();
    const { container } = render(<AvatarToggle source="footer" />);
    const faces = () => [...container.querySelectorAll('img')].map((i) => [i.getAttribute('src'), i.hasAttribute('data-on')]);
    expect(faces()).toEqual([
      ['/avatar/cartoon/face.webp', true],
      ['/avatar/real/face.webp', false],
    ]);
    await user.click(screen.getByRole('switch'));
    expect(faces()).toEqual([
      ['/avatar/cartoon/face.webp', false],
      ['/avatar/real/face.webp', true],
    ]);
  });

  it("points at the chosen avatar's own files", () => {
    expect(lookAsset('cartoon', 'avatar.riv')).toBe('/avatar/cartoon/avatar.riv');
    expect(lookAsset('real', 'shirts/2.webp')).toBe('/avatar/real/shirts/2.webp');
  });
});
