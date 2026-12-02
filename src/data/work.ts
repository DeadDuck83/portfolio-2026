/**
 * "Selected work" rows on the home page.
 * `title` is the product thesis (what it is); `brand` is the company / case name.
 * `imageSrc` is the row's card image, shown whole beside the copy.
 */
export interface WorkItem {
  n: string;
  /** Product thesis — the lead headline on the work band. */
  title: string;
  /** Company / case name — quiet label under the thesis. */
  brand: string;
  roleTag: string;
  description: string;
  tags: string[];
  /** Card image (1199×731) — shown whole beside the copy in the work row. */
  imageSrc: string;
  imageAlt: string;
  /**
   * object-position for the hero tile, which crops the image to fill its
   * slot. Defaults to centre; set x toward what must stay in frame.
   */
  imageFocus?: string;
  /**
   * Hero tile cover video: a muted loop, with its first frame as the poster
   * (also what reduced-motion visitors see). Narrow layouts show it at its
   * own shape. Sources live outside the repo in ../cover-videos.
   */
  video?: { src: string; poster: string; width: number; height: number };
  /** External URL (new tab). */
  href?: string;
  /** Internal case-study route, e.g. "/work/plmc". */
  to?: string;
  /** Text shown as the CTA. */
  endLabel: string;
  /** Trailing glyph after endLabel: "↗" external, "→" internal, none. */
  endGlyph?: '↗' | '→';
  /** What it is when it isn't a case study. `article`: its home tile gets a small page icon before the name. */
  kind?: 'article';
}

export const work: WorkItem[] = [
  {
    n: '01',
    title: 'AI-powered healthspan insights',
    brand: 'Sage Healthspan',
    roleTag: 'Product Owner · Consumer Health',
    description:
      'Founding product hire on a consumer health app: scan old lab results, build a personal timeline, and surface AI gap analysis people can act on — zero to 6,000+ users.',
    tags: ['0 → 1', 'AI Insights', 'Consumer Health', 'OCR / Data'],
    imageSrc: '/work/sage.jpg',
    imageAlt: 'Sage app home screen surrounded by biological age, insights and lab result cards',
    video: { src: '/work/sage-hero-v4.mp4', poster: '/work/sage-hero-v3.jpg', width: 2000, height: 1500 },
    to: '/work/sage',
    endLabel: 'Case study',
    endGlyph: '→',
  },
  {
    // an article, not a case study: second here, so a phone shows it near the top;
    // on a wide screen hero.css puts it top right
    n: '05',
    title: 'Setting up an AI design system',
    brand: 'Some Assembly Required',
    roleTag: 'Article · Design systems',
    description: 'Figma stays my canvas, the code stays the truth, and an agent carries changes between them.',
    tags: ['Article', 'Design systems', 'AI', 'Figma'],
    imageSrc: '/work/some-assembly-required.jpg',
    imageAlt: 'The Eyebrow component in Figma beside the same Eyebrow in Storybook, each with a dashed line along its top',
    // the Figma edit, then the line showing up in Storybook (cropped from the article's opening video)
    video: { src: '/work/some-assembly-required.mp4', poster: '/work/some-assembly-required.jpg', width: 900, height: 562 },
    to: '/writing/some-assembly-required',
    kind: 'article',
    endLabel: 'Article',
    endGlyph: '→',
  },
  {
    n: '02',
    title: 'Four systems around one exam',
    brand: 'Bexa Suite',
    roleTag: 'UX / Product Designer · Bexa',
    description:
      'Designed four connected systems around an FDA-cleared breast-cancer screening device: patient app, scheduling ops, examiner clinical, and device quality — turning one exam into a working medical service.',
    tags: ['0 → 1', 'Software + Hardware', 'Multi-product', 'FDA / Quality'],
    imageSrc: '/work/bexa.jpg',
    imageAlt: 'Bexa patient app, scheduling calendar, clinical exam and quality dashboard',
    video: { src: '/work/bexa-hero-v3.mp4', poster: '/work/bexa-hero-v3.jpg', width: 1440, height: 1440 },
    to: '/work/bexa',
    endLabel: 'Case study',
    endGlyph: '→',
  },
  {
    n: '03',
    title: 'Clinic and booking for neighborhood vets',
    brand: 'Parker & Ace',
    roleTag: 'Founding Designer / Product',
    description:
      'Founding designer at a veterinary startup, shaping the core booking and clinic flows for a two-sided marketplace around real vendor constraints.',
    tags: ['Two-sided Marketplace', '0 → 1', 'Strategy'],
    imageSrc: '/work/parkerandace.jpg',
    imageFocus: '57% 50%',
    imageAlt: 'Parker & Ace website on a laptop beside the appointment app',
    to: '/work/parker-ace',
    endLabel: 'Case study',
    endGlyph: '→',
  },
  {
    n: '04',
    title: 'One patient picture for every visit',
    brand: 'PLMC',
    roleTag: 'UX Designer / Frontend · Metagenics',
    description:
      "Original designer on a zero-to-one clinic experience. Built the five functions of health behind its scoring system and the summary that shows a patient's whole picture at once.",
    tags: ['0 → 1', 'Health Scoring System', 'Service Design', 'User Research'],
    imageSrc: '/work/plmc.jpg',
    imageFocus: '58% 50%',
    imageAlt: 'Clinician reviewing the PLMC health summary on a wall screen with a patient',
    to: '/work/plmc',
    endLabel: 'Case study',
    endGlyph: '→',
  },
];
