import type { MatchGame } from '../types';

const tile = (id: string) => `/writing/some-assembly-required/match/${id}.svg`;

/**
 * The Component Match game in section 2's header picture: Derek's picture with
 * its tiles painted out (component-match-board-3600.jpg, made by
 * `handoff/match-game/make-match-board.py` in the case-study folder), and twelve
 * tiles drawn to match (`make-match-tiles.py`, beside it). The picture's own
 * faces were Button, Toggle and Typography; Input and Card are the books on the
 * right, and Checkbox is from the audit's game. Edges are in the board's pixels
 * (5000 x 2060), read off the drawn tiles.
 */
export const componentMatchGame: MatchGame = {
  kind: 'match',
  id: 'sar-component-match',
  width: 5000,
  height: 2060,
  cols: [
    [1783, 2177],
    [2207, 2610],
    [2639, 3038],
    [3070, 3476],
  ],
  rows: [
    [510, 919],
    [940, 1352],
    [1382, 1801],
  ],
  back: tile('back'),
  faces: [
    { id: 'button', label: 'Button', src: tile('button') },
    { id: 'toggle', label: 'Toggle', src: tile('toggle') },
    { id: 'type', label: 'Typography', src: tile('type') },
    { id: 'input', label: 'Text input', src: tile('input') },
    { id: 'card', label: 'Card', src: tile('card') },
    { id: 'checkbox', label: 'Checkbox', src: tile('checkbox') },
  ],
  // the title and the board, without most of Derek and the robot
  phone: [1610, 0, 3590, 2060],
};
