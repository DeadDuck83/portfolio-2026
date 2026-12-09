import type { FindGame } from '../types';

/**
 * The find-the-components game in section 1's header picture (Derek's
 * `find-game.png`, cropped to the drawing: audit-find-4296.jpg). Each item is one
 * of the twelve along the top; its copies are where it hides in the studio below.
 * Boxes are in that file's pixels (4296 x 1953), read off the drawing by hand.
 * Names follow the picture's alt text.
 */
export const auditFindGame: FindGame = {
  kind: 'find',
  width: 4296,
  height: 1953,
  goal: 3, // Derek: "maybe just a few of every copy. Like 3."
  items: [
    { id: 'button', label: 'Button', key: [225, 265, 532, 370], copies: [[1860, 730, 2095, 870], [1997, 1310, 2138, 1370]] },
    { id: 'toggle', label: 'Toggle', key: [622, 268, 818, 366], copies: [[2142, 727, 2435, 870], [2165, 1313, 2262, 1367]] },
    {
      id: 'checkbox',
      label: 'Checkbox',
      key: [945, 248, 1072, 368],
      // the board, the main screen, the one on a stand, the clipboard, the to-do list
      copies: [[2465, 727, 2600, 862], [2297, 1310, 2352, 1367], [2442, 1760, 2562, 1880], [1505, 720, 1595, 1010], [1835, 1655, 1940, 1910]],
    },
    {
      id: 'dropdown',
      label: 'Dropdown',
      key: [1185, 268, 1517, 366],
      // the left shelf, the main screen, the laptop, the desk
      copies: [[885, 945, 1133, 1035], [2382, 1310, 2510, 1370], [3010, 1482, 3115, 1528], [1422, 1832, 1722, 1910]],
    },
    { id: 'input', label: 'Text input', key: [1583, 268, 1838, 368], copies: [[1900, 890, 2225, 1035], [3095, 1847, 3422, 1948]] },
    {
      id: 'palette',
      label: 'Color palette',
      key: [1903, 285, 2135, 357],
      // the right shelf, the desk, and standing on end down the main screen's right side
      copies: [[3632, 965, 3850, 1093], [3157, 1730, 3392, 1820], [2567, 1175, 2633, 1355]],
    },
    { id: 'modal', label: 'Modal', key: [2203, 225, 2477, 398], copies: [[818, 1183, 1170, 1400], [3565, 567, 3907, 818]] },
    { id: 'tooltip', label: 'Tooltip', key: [2567, 267, 2783, 405], copies: [[2408, 1025, 2652, 1160]] },
    {
      id: 'menu',
      label: 'Hamburger menu',
      key: [2893, 262, 3036, 357],
      // the main screen's corner, the sign on the left shelf, the note pinned on the right
      copies: [[1830, 1170, 1900, 1220], [445, 833, 622, 960], [3077, 1137, 3212, 1272]],
    },
    { id: 'toast', label: 'Toast', key: [3127, 258, 3502, 368], copies: [[807, 810, 1133, 908], [3493, 1700, 3835, 1805]] },
    {
      id: 'star',
      label: 'Star icon',
      key: [3580, 233, 3718, 368],
      // the left shelf, the board, the box on the right shelf, the coffee cup, the main screen
      copies: [[1025, 593, 1125, 698], [2655, 905, 2785, 1040], [3400, 860, 3575, 1035], [3467, 1385, 3572, 1498], [2562, 1392, 2637, 1460]],
    },
    {
      id: 'broken',
      label: 'Broken component',
      key: [3805, 248, 4057, 375],
      copies: [[2250, 890, 2500, 1030], [1012, 1760, 1222, 1880], [3850, 1797, 4120, 1918]],
    },
  ],
};
