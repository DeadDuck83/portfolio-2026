import type { CaseStudy } from './types';

/**
 * Case study 02 — Bexa Suite (UX / product designer, contract).
 * Structure: Brief → Context → Process → Solution → Outcome (no Users chapter).
 * Images still pending — figures are placeholders until assets land in
 * `public/case-studies/bexa/`.
 */
export const bexa: CaseStudy = {
  slug: 'bexa',
  caseNumber: '02',
  eyebrowRight: 'Bexa · FDA-cleared Breast Screening',

  headlineLead: 'One device screens for cancer. ',
  headlineAccent: 'Running it as a service took four systems.',
  intro:
    "Bexa screens for breast cancer with a handheld device. No radiation, no compression. A device on its own isn't a service, though. Patients need to book and get results, examiners need somewhere to log findings, and someone has to check that the readings hold up. I came in as a contractor to review it and stayed to design the four systems that run it.",
  tldr: 'One FDA-cleared device, four users, four systems: patient, scheduling, examiner, and device quality.',
  meta: {
    role: 'UX / Product Designer · contract',
    org: 'Bexa',
    timeline: '2023 to present · 0 → 1',
    scope: 'Audit · Product Design · Software + Hardware',
  },
  heroFigure: {
    placeholder: 'Hero',
    dims: '2880 × 1260',
    aspect: '16/7',
    innerLabel: 'The Bexa Suite: four systems',
    src: '/case-studies/bexa/Bexa-01-hero.jpg',
    alt: 'Bexa handheld breast screening device and suite',
  },

  // Bexa lavender: the base of the brand background, and MyBexa's date card
  // highlight: the cream, the lightest colour in the brand background
  brand: { color: '#948AAB', ink: '#0e0c09', highlight: '#F9EAE5' },

  // The four apps in the order one exam moves through them, each on the
  // device it runs on: Derek's device pictures (transparent, screen cut out by
  // cover-videos/bexa/tools/prep_frames.py). Mock data throughout (names
  // patched in cover-videos/bexa). `device` is the screens' shape when open.
  flows: [
    {
      title: 'BexaSupport',
      line: 'The ops team sets up clients, locations, and exam events in one place.',
      device: 'monitor',
      frame: { src: '/case-studies/bexa/frames/support.webp', size: [642, 542], screen: [0.0312, 0.0867, 0.9174, 0.5775] },
      // its logo's periwinkle, light blue (the brand set), cream
      glow: ['#7FA6D6', '#C8D9EB', '#F9EAE5'],
      screens: [
        {
          src: '/case-studies/bexa/flows/support-1-client.webp',
          alt: 'BexaSupport client page for Riverbend ISD: contact details, landing page settings, and its list of school locations',
          label: 'A client and its locations',
        },
        {
          src: '/case-studies/bexa/flows/support-2-event.webp',
          alt: 'Create an event, step 1 of 2: choose the location for a new exam event from a searchable list',
          label: 'Create an exam event',
        },
      ],
    },
    {
      title: 'MyBexa',
      line: 'Patients book, check in with a code, and get results, all on their phone.',
      device: 'phone',
      frame: { src: '/case-studies/bexa/frames/mybexa.webp', size: [247, 542], screen: [0.0729, 0.083, 0.8583, 0.81] },
      // teal, the Book Exam pink, the sign-in aqua
      glow: ['#3FB7AA', '#E3A6B8', '#A8E0E2'],
      cover: 3,
      screens: [
        {
          src: '/case-studies/bexa/flows/mybexa-1-login.webp',
          alt: 'Welcome to myBexa: accurate, pain-free breast exams, with Sign in with Microsoft',
          label: 'Sign in with Microsoft',
        },
        {
          src: '/case-studies/bexa/flows/mybexa-2-schedule.webp',
          alt: 'No exam booked yet: Schedule your exam today, with a Book Exam button',
          label: 'Nothing booked yet',
        },
        {
          src: '/case-studies/bexa/flows/mybexa-3-book.webp',
          alt: 'Select appointment: pick a location, a day in the calendar, and an afternoon time slot',
          label: 'Pick a place, a day, a time',
        },
        {
          src: '/case-studies/bexa/flows/mybexa-4-exam.webp',
          alt: 'The booked exam on Feb 27 at 2:00 PM, with the location and a QR code to show at check-in',
          label: 'The exam, with a code to check in',
        },
        {
          src: '/case-studies/bexa/flows/mybexa-5-results.webp',
          alt: 'Exams: the upcoming exam above a list of past results by date',
          label: 'Every result in one place',
        },
      ],
    },
    {
      title: 'BexaClinical',
      line: 'Examiners run the exam and log every finding, right in the room.',
      device: 'tablet',
      frame: { src: '/case-studies/bexa/frames/clinical.webp', size: [661, 511], screen: [0.0575, 0.1468, 0.8094, 0.5832] },
      // the Clinical teal, aqua, cream
      glow: ['#1FAAA9', '#98D8D8', '#F9EAE5'],
      screens: [
        {
          src: '/case-studies/bexa/flows/clinical-1-exam.webp',
          alt: 'An open exam: finding locations on both breast diagrams, exam details, status, patient information, and notes',
          label: 'The exam at a glance',
        },
        {
          src: '/case-studies/bexa/flows/clinical-2-findings.webp',
          alt: 'Findings: each finding location with its scan position, classification status, and ultrasound results',
          label: 'Each finding, located and classified',
        },
      ],
    },
    {
      title: 'BexaQuality',
      line: 'Every metric held to a pass range, so a drifting device gets caught.',
      device: 'laptop',
      frame: { src: '/case-studies/bexa/frames/quality.webp', size: [581, 482], screen: [0.0826, 0.0954, 0.7728, 0.5166] },
      // the dashboard's plum and violet, the brand's darker plum
      glow: ['#4A2563', '#C08AF0', '#877BA3'],
      screens: [
        {
          src: '/case-studies/bexa/flows/quality-1-dashboard.webp',
          alt: 'BexaQuality dashboard: discovery and referral rates against their ranges, mass findings, and total exams',
          label: 'Every metric against its range',
        },
        {
          src: '/case-studies/bexa/flows/quality-2-filter.webp',
          alt: 'The filter panel over the dashboard: date range, client, location, age, ethnicity, and size',
          label: 'Narrow it to any group',
        },
        {
          src: '/case-studies/bexa/flows/quality-3-examiners.webp',
          alt: 'Examiners and mechanics: each examiner with completed exams and a pass or fail for every device check',
          label: 'Every examiner, every check',
        },
        {
          src: '/case-studies/bexa/flows/quality-4-examiner.webp',
          alt: 'One examiner: exam overview, BI-RADS chart, scheduling metrics, and alarms for exam time and force',
          label: 'One examiner, up close',
        },
      ],
    },
  ],

  context: {
    chapter: {
      label: 'Context',
      subtitle: 'a device is only half the product',
    },
    h2: "The device worked. The reporting around it didn't.",
    paragraphs: [
      "Every exam produces two files: the Bexa reading and an ultrasound report. The dashboards built on them looked finished but ran on broken filters and placeholder data, over legacy code from a team long gone. The numbers meant to prove the device worked couldn't be trusted.",
    ],
    panelLabel: 'One exam, four systems',
    chips: [
      'Patient · MyBexa',
      'Ops · BexaSupport',
      'Examiner · BexaClinical',
      'Quality · BexaQuality',
      'Rebranding',
    ],
    captionBefore: 'Legacy app, placeholder data.',
    captionAfter: 'Four systems, new position.',
  },

  process: {
    chapter: {
      label: 'Process',
      subtitle: 'the decision log',
    },
    h2: 'Diagnose first, then build a tool for each person who touches an exam.',
    paragraph: 'Two rules: the data has to be provable, and each user gets a tool shaped around their job.',
    decisions: [
      {
        title: 'Audit before adding.',
        choice: "I traced what was running before designing anything. That's how the placeholder data turned up.",
        cost: 'A slower start, and news nobody wanted. Everything after it depended on knowing which numbers held up.',
      },
      {
        title: 'One service became four.',
        choice: 'Patient, ops, examiner, and quality each got a tool of their own.',
        cost: 'Far more to design, and four things to keep in sync. The trade was that each tool only has to fit one job.',
      },
      {
        title: 'Make the device prove itself.',
        choice:
          'With the medical team I defined what a good evaluation looks like for every metric, plus alerts when a device drifts out of spec.',
        cost: 'Slow, detailed work, metric by metric with the medical team. Without it, nobody could say for sure that a device was reading correctly.',
      },
    ],
    figures: [
      {
        placeholder: 'Fig. A',
        dims: '2800 × 1800',
        aspect: '2800/1800',
        innerLabel: 'Finding Location, annotated states',
        src: '/case-studies/bexa/Bexa-01.jpg',
        alt: 'Bexa Clinical Finding Location screens with design annotations',
        caption: {
          tag: 'FIG. A',
          desc: 'Finding Location states, edge cases included, walked through with the clinical team.',
        },
      },
      {
        placeholder: 'Fig. B',
        dims: '1600 × 1200',
        aspect: '1600/1200',
        innerLabel: 'Imaging + results wireframes',
        src: '/case-studies/bexa/Bexa-02.jpg',
        alt: 'Wireframes for adding imaging and radiologist results',
        caption: {
          tag: 'FIG. B',
          desc: 'Imaging and radiologist results, empty to filled.',
        },
      },
      {
        placeholder: 'Fig. C',
        dims: '1600 × 1200',
        aspect: '1600/1200',
        innerLabel: 'Patient flow wireframes',
        src: '/case-studies/bexa/Bexa-03.jpg',
        alt: 'Early Bexa patient app wireflow',
        caption: {
          tag: 'FIG. C',
          desc: 'Early patient wireflows: one calm path through booking and prep.',
        },
      },
    ],
  },

  solution: {
    chapter: {
      label: 'Solution',
      subtitle: 'four systems, one exam',
    },
    principles: [
      {
        numeral: 'i.',
        title: "MyBexa, the patient's side.",
        text: 'Book, fill in forms, and read results in plain language.',
      },
      {
        numeral: 'ii.',
        title: 'BexaSupport, the operation behind the events.',
        text: 'Clients, locations, examiner schedules, and the numbers behind them.',
      },
      {
        numeral: 'iii.',
        title: "BexaClinical, the examiner's workspace.",
        text: 'Run the exam, record the outcome, add the ultrasound findings.',
      },
      {
        numeral: 'iv.',
        title: "BexaQuality, the device's watchdog.",
        text: 'Pass conditions for every metric, and alerts before a bad reading reaches a result.',
      },
    ],
    feature: {
      text: "Most of it traces back to what the audit found: the numbers couldn't be trusted. BexaQuality is there so a bad number gets flagged instead of slipping through.",
    },
    figures: [
      {
        placeholder: 'Screen 01',
        dims: '2800 × 1800',
        aspect: '2800/1800',
        innerLabel: 'Four systems, one exam',
        src: '/case-studies/bexa/Bexa-04.jpg',
        alt: 'MyBexa, BexaSupport, BexaClinical, and BexaQuality: four systems around one exam',
        caption: {
          tag: '01',
          lead: 'The four systems, one exam.',
          desc: 'Where each hand-off has to stay in sync.',
        },
      },
      {
        placeholder: 'Screen 02',
        dims: '2800 × 1800',
        aspect: '2800/1800',
        innerLabel: 'Photo shoot for new branded look',
        fullWidth: true,
        src: '/case-studies/bexa/Bexa-04-b.jpg',
        alt: 'Bexa handheld device and charging base in clinical and product photography',
        caption: {
          tag: '02',
          lead: 'People needed to see it.',
          desc: 'I ran a photo shoot for the new brand. Bexa replaces an uncomfortable exam, so it had to look inviting.',
        },
      },
      {
        placeholder: 'Screen 03',
        dims: '1600 × 1200',
        aspect: '1600/1200',
        innerLabel: 'Partner schedule page',
        src: '/case-studies/bexa/Bexa-05.jpg',
        alt: 'Texas Health Resources partner page to schedule a Bexa breast exam',
        caption: {
          tag: '03',
          lead: 'The public face.',
          leadInline: true,
          desc: ' A more feminine, welcoming palette across all of myBexa.',
        },
      },
      {
        placeholder: 'Screen 04',
        dims: '1600 × 1200',
        aspect: '1600/1200',
        innerLabel: 'What is Bexa',
        src: '/case-studies/bexa/Bexa-06.jpg',
        alt: 'What is Bexa marketing section with device, dock, and SureView tablet',
        caption: {
          tag: '04',
          lead: 'What is Bexa.',
          leadInline: true,
          desc: ' Most people don\'t know Bexa yet, so the site shows what an exam looks like.',
        },
      },
    ],
  },

  outcome: {
    chapter: {
      label: 'Outcome',
      subtitle: 'shipped, and still shipping',
    },
    stats: [
      {
        kind: 'count',
        to: 9,
        suffix: 'k+',
        label: 'Exams run on the platform',
      },
      {
        kind: 'count',
        to: 4,
        label: 'Applications designed and shipped',
      },
      {
        kind: 'count',
        to: 1600,
        suffix: '+',
        label: 'Mass locations identified',
      },
    ],
    lead: "All four are live. I'm still building them.",
    paragraphs: ["All four are in use, and I'm still shipping updates as usage shows what needs to change."],
    asideLabel: 'What I learned',
    lessons: [
      {
        title: 'On a regulated device, check the numbers first.',
        text: 'The dashboards looked finished, and the numbers under them were placeholders. Now I check where a number comes from before I design anything around it.',
      },
      {
        title: 'Four tools was the right call.',
        text: "Each group got a tool that fits their job. Next time I'd bring the business team in sooner, so they see why it's four and not one.",
      },
    ],
  },

  // Collage-only media (file in public/case-studies/bexa/, not placed in-page).
  gallery: [
    {
      placeholder: 'Gallery',
      dims: '1196 × 1732',
      aspect: '1196/1732',
      innerLabel: 'Handheld device in use',
      kind: 'video',
      src: '/case-studies/bexa/bexa-device.mp4',
      alt: 'Bexa handheld device screening tissue, with no radiation and no compression',
      caption: {
        tag: 'MOTION',
        lead: 'The device in the room.',
        desc: 'A short look at the handheld exam. It takes a density reading, with no radiation and no compression.',
      },
    },
    {
      placeholder: 'Gallery',
      dims: '2880 × 1260',
      aspect: '2880/1260',
      innerLabel: 'Device, palette, exam room',
      src: '/case-studies/bexa/bexa-animation.jpg',
      alt: 'Bexa SureTouch device, brand palette, and exam-room photography',
      caption: {
        tag: 'BRAND',
        lead: 'Make the exam feel inviting.',
        desc: 'Device, palette, and exam room for the new brand. Bexa replaces an uncomfortable exam, so the look had to feel inviting.',
      },
    },
    {
      placeholder: 'Gallery',
      dims: '1814 × 1745',
      aspect: '1814/1745',
      innerLabel: 'BexaQuality components',
      src: '/case-studies/bexa/bexaQuality.png',
      alt: 'BexaQuality dashboard components: status ranges, gauges, filters, and alerts',
      caption: {
        tag: 'QUALITY',
        lead: 'The device watchdog, in pieces.',
        desc: 'Range states, gauges, and alerts for BexaQuality, so a device that drifts out of range gets flagged before it gives a bad reading.',
      },
    },
  ],

  nextCase: {
    label: 'Parker & Ace',
    note: 'the community vet.',
    to: '/work/parker-ace',
  },
};
