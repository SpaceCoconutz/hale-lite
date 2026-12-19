import type { PlateId } from './plates';

export const disciplines = ['Identity', 'Digital', 'Editorial', 'Architecture'] as const;

export type Discipline = (typeof disciplines)[number];

export interface Spec {
  label: string;
  value: string;
}

export interface Metric {
  value: string;
  label: string;
}

export interface Section {
  heading: string;
  paragraphs: string[];
}

export type Visual =
  | { kind: 'plate'; id: PlateId }
  | { kind: 'specimen'; kicker: string; value: string; note: string };

export interface Project {
  slug: string;
  title: string;
  client: string;
  year: string;
  discipline: Discipline;
  location: string;
  summary: string;
  excerpt: string;
  layout: 'monograph' | 'split';
  plate: PlateId;
  featured?: boolean;
  pullQuote?: string;
  specs: Spec[];
  sections: Section[];
  visuals: Visual[];
  metrics: Metric[];
  deliverables: string[];
}

export const projects = [
  {
    slug: 'meridian-press',
    title: 'Meridian Press',
    client: 'Meridian Press',
    year: '2025',
    discipline: 'Editorial',
    location: 'London',
    summary: 'A press mark and a reading room for an independent publisher.',
    excerpt:
      'Meridian had forty titles and still looked like a shop. We drew a press mark from the proportion of their first pamphlet, and a site that puts the essay above the cart.',
    layout: 'monograph',
    plate: 'meridian',
    featured: true,
    pullQuote: 'The text is the page. The book is a fact at the margin.',
    specs: [
      { label: 'Client', value: 'Meridian Press' },
      { label: 'Year', value: '2025' },
      { label: 'Discipline', value: 'Editorial' },
      { label: 'Sector', value: 'Independent publishing' },
      { label: 'Location', value: 'London' },
      { label: 'Duration', value: '14 weeks' },
      { label: 'Role', value: 'Identity, editorial system, website' },
    ],
    sections: [
      {
        heading: 'A shop that hid the essay',
        paragraphs: [
          'Meridian publishes long essays in small editions. The website did the opposite of the books. Covers were reduced to thumbnails, and the text — the reason the press exists — began under a grid of recommendations.',
          'The shop template was not a moral failure. It was the wrong sequence. A reader who had come for an essay met a storefront. We inverted the order and kept the selling, only at the side, where a fact belongs.',
        ],
      },
      {
        heading: 'The mark, from a pamphlet',
        paragraphs: [
          'The first pamphlet is 128 by 196 millimeters, close to two by three. The press mark is drawn inside that proportion: an M of four strokes, the valley marked by a single square. The construction lines stay in the specimen, so the next person can redraw it without guessing.',
          'We did not add a quill, a skyline, or a second color. The olive square is the only figure. At cover size it is the period after the name.',
        ],
      },
      {
        heading: 'Reading room',
        paragraphs: [
          'The site is one column. The measure was set before the typeface was chosen. Price, format, and the means of buying sit in the margin. The essay is the page. We are not interested in how long someone stays. We are interested in whether they can read.',
        ],
      },
    ],
    visuals: [
      { kind: 'plate', id: 'meridian' },
      { kind: 'plate', id: 'meridian-type' },
      { kind: 'plate', id: 'meridian-color' },
    ],
    metrics: [
      { value: '14 weeks', label: 'Length of the engagement' },
      { value: '128 pp.', label: 'Specimen, printed with the new system' },
      { value: '2', label: 'Series carried by the same rules' },
      { value: '1', label: 'Press mark, used on spine, site, and stamp' },
    ],
    deliverables: [
      'Press mark and wordmark',
      'Series locks for two lists',
      'Cover grid and title page',
      '128-page type specimen',
      'Website design and handover notes',
    ],
  },
  {
    slug: 'kestrel-audio',
    title: 'Kestrel Audio',
    client: 'Kestrel Audio',
    year: '2025',
    discipline: 'Digital',
    location: 'Copenhagen',
    summary: 'Loudspeakers described as elevations, not as a grid of features.',
    excerpt:
      'Kestrel builds loudspeakers in short runs. The old site photographed them on gradients and listed features in pills. We replaced the catalog with drawings: front, section, detail.',
    layout: 'split',
    plate: 'kestrel',
    featured: true,
    pullQuote: 'A product can be described the way a building is: front, section, detail.',
    specs: [
      { label: 'Client', value: 'Kestrel Audio' },
      { label: 'Year', value: '2025' },
      { label: 'Discipline', value: 'Digital' },
      { label: 'Sector', value: 'Audio instruments' },
      { label: 'Location', value: 'Copenhagen' },
      { label: 'Duration', value: '11 weeks' },
      { label: 'Role', value: 'Art direction and website design' },
    ],
    sections: [
      {
        heading: 'Features, in pills',
        paragraphs: [
          'The previous site treated a cabinet as a consumer gadget. A hero photograph, a row of badges, a comparison table that made three quiet objects look like a software plan. Nothing on the page had the weight of the thing in the room.',
          'Kestrel’s speakers are heavy, specific, and few. The page had to admit that. We removed the badges and wrote the specifications as a table a person could read aloud in the showroom.',
        ],
      },
      {
        heading: 'Front, section, detail',
        paragraphs: [
          'Each product is a plate. A front elevation gives the proportion. A section shows the volume and the driver. A third drawing is a study of dispersion, the arcs of the sound, not a stock waveform. The drawings and the site use the same line weight.',
          'Photography stays, but it is no longer the argument. It confirms the drawing. The dimension on the elevation is a real dimension, not a decoration.',
        ],
      },
      {
        heading: 'The same grid in the room',
        paragraphs: [
          'The listening bar in Copenhagen uses the same index: a number, a name, a single fact. The website is not a campaign for the room. The room and the site are two printings of one sheet. Eleven weeks, six drawings, three products, one grid.',
        ],
      },
    ],
    visuals: [
      { kind: 'plate', id: 'kestrel' },
      { kind: 'plate', id: 'kestrel-section' },
      { kind: 'plate', id: 'kestrel-arc' },
    ],
    metrics: [
      { value: '11 weeks', label: 'Length of the engagement' },
      { value: '6', label: 'Elevations and sections drawn' },
      { value: '3', label: 'Products described on the same grid' },
      { value: '1', label: 'Grid, used in the room and on the site' },
    ],
    deliverables: [
      'Art direction for three products',
      'Elevation, section, and dispersion drawings',
      'Specification tables',
      'Website design',
      'Showroom index, matching the site',
    ],
  },
  {
    slug: 'atelier-sol',
    title: 'Atelier Sol',
    client: 'Atelier Sol',
    year: '2024',
    discipline: 'Architecture',
    location: 'Arles',
    summary: 'A visit book and a stamp for a courtyard workshop.',
    excerpt:
      'We did not design the building. We designed how a courtyard workshop is named, found, and recorded — a stamp for the tiles, and a plan you can visit with.',
    layout: 'monograph',
    plate: 'atelier',
    featured: true,
    specs: [
      { label: 'Client', value: 'Atelier Sol' },
      { label: 'Year', value: '2024' },
      { label: 'Discipline', value: 'Architecture' },
      { label: 'Sector', value: 'Workshop and house' },
      { label: 'Location', value: 'Arles' },
      { label: 'Duration', value: '9 weeks' },
      { label: 'Role', value: 'Environmental graphics and book' },
    ],
    sections: [
      {
        heading: 'Not the architects',
        paragraphs: [
          'Atelier Sol is a ceramic workshop arranged around a court. The building is by others. Our work begins where a visitor needs a name for the door, a way through the rooms, and a record to take home.',
          'The mark is a stamp, cut to be pressed into clay and printed on a card. It is a square court with one opening. It does not illustrate a pot.',
        ],
      },
      {
        heading: 'A plan you can visit with',
        paragraphs: [
          'The visit book is 48 pages. The key plate is the plan at 1:200, with the court filled and the tree drawn as a surveyor would draw it. Room names are an index, not a set of icons. North is marked because the light in the court is the point of the afternoon visit.',
        ],
      },
    ],
    visuals: [
      { kind: 'plate', id: 'atelier' },
      {
        kind: 'specimen',
        kicker: 'Record',
        value: '1:200',
        note: 'Plan scale in the visit book. The court is the only filled figure.',
      },
    ],
    metrics: [
      { value: '9 weeks', label: 'Length of the engagement' },
      { value: '1:200', label: 'Scale of the plan in the book' },
      { value: '48 pp.', label: 'Visit book, with the stamped mark' },
      { value: '1', label: 'Tile stamp, also used on the card' },
    ],
    deliverables: [
      'Stamp and wordmark',
      'Room index and door inscriptions',
      'Plan drawing for the book',
      '48-page visit book',
    ],
  },
  {
    slug: 'northline',
    title: 'Northline',
    client: 'Northline Cooperative',
    year: '2024',
    discipline: 'Editorial',
    location: 'Zurich',
    summary: 'An annual report organized like a timetable.',
    excerpt:
      'A rail cooperative needed a yearly account that did not behave like a brochure. We set the report as a timetable: routes as rules, figures as departures.',
    layout: 'split',
    plate: 'northline',
    featured: true,
    specs: [
      { label: 'Client', value: 'Northline Cooperative' },
      { label: 'Year', value: '2024' },
      { label: 'Discipline', value: 'Editorial' },
      { label: 'Sector', value: 'Transport' },
      { label: 'Location', value: 'Zurich' },
      { label: 'Duration', value: '10 weeks' },
      { label: 'Role', value: 'Editorial design' },
    ],
    sections: [
      {
        heading: 'A report that behaved like a brochure',
        paragraphs: [
          'The previous year was a sequence of full-bleed photographs and a paragraph of gratitude. The numbers were in an appendix nobody opened. The cooperative runs trains. The document did not.',
        ],
      },
      {
        heading: 'Routes, not charts',
        paragraphs: [
          'We set eight routes as horizontal rules and one line of travel in olive, the only figure that moves. Stations are ticks. A figure in the accounts is placed like a departure time: small, mono, aligned. There is no pie chart.',
          'The report is 64 pages, uncoated, thread-sewn. The grid is coarse enough to survive a photocopy, which is how several member workshops still share it.',
        ],
      },
    ],
    visuals: [
      { kind: 'plate', id: 'northline' },
      {
        kind: 'specimen',
        kicker: 'Format',
        value: '64 pp.',
        note: 'Uncoated and thread-sewn. The timetable grid is the organizing drawing.',
      },
    ],
    metrics: [
      { value: '10 weeks', label: 'Length of the engagement' },
      { value: '64 pp.', label: 'Annual report' },
      { value: '8', label: 'Routes carried in the system' },
      { value: '1', label: 'Timetable grid, used for figures and maps' },
    ],
    deliverables: [
      'Report structure and grid',
      'Route diagram',
      'Table styles for the accounts',
      'Print-ready 64-page document',
    ],
  },
  {
    slug: 'field-and-co',
    title: 'Field & Co.',
    client: 'Field & Co.',
    year: '2023',
    discipline: 'Identity',
    location: 'Lyon',
    summary: 'One label structure for jars, tins, and paper.',
    excerpt:
      'A provisions company asked for a pastoral illustration. We declined it. The label is a net: one panel structure, a circular seal, and the weight set in mono.',
    layout: 'monograph',
    plate: 'field',
    featured: true,
    specs: [
      { label: 'Client', value: 'Field & Co.' },
      { label: 'Year', value: '2023' },
      { label: 'Discipline', value: 'Identity' },
      { label: 'Sector', value: 'Provisions' },
      { label: 'Location', value: 'Lyon' },
      { label: 'Duration', value: '12 weeks' },
      { label: 'Role', value: 'Identity and packaging' },
    ],
    sections: [
      {
        heading: 'The illustration we refused',
        paragraphs: [
          'The first brief asked for a field, a hand, and a sprig. Those drawings date, and they say nothing about what is in the jar. We asked what a label has to do at arm’s length: name the thing, name the weight, and sit on three different containers without being redrawn.',
        ],
      },
      {
        heading: 'One net',
        paragraphs: [
          'The dieline is a cross. Center panel for the name, set in the serif. Flaps for origin, contents, and the legal line. The seal is a circle, not a leaf. The weight — 500 g, 200 g, a sheet of paper around a bar — is always in the mono, always in the same corner.',
          'Three containers, one net. When a fourth product arrived the next spring, the team set it without us. That was the point of the system.',
        ],
      },
    ],
    visuals: [
      { kind: 'plate', id: 'field' },
      {
        kind: 'specimen',
        kicker: 'Panel',
        value: '500 g',
        note: 'The weight is always mono, always in the same corner of the net.',
      },
    ],
    metrics: [
      { value: '12 weeks', label: 'Length of the engagement' },
      { value: '3', label: 'Containers on one dieline' },
      { value: '1', label: 'Seal, a circle and nothing else' },
      { value: '2', label: 'Type styles on a label' },
    ],
    deliverables: [
      'Wordmark and seal',
      'Label dieline',
      'Rules for jars, tins, and paper bands',
      'A one-page use sheet',
    ],
  },
  {
    slug: 'vellum-rooms',
    title: 'Vellum Rooms',
    client: 'Vellum Rooms',
    year: '2024',
    discipline: 'Digital',
    location: 'Vienna',
    summary: 'Five gallery essays, navigated by the plan of the wing.',
    excerpt:
      'A museum wing of five rooms needed a site for the season’s essays. The navigation is the plan. One room is the page. There is no ambient video.',
    layout: 'split',
    plate: 'vellum',
    specs: [
      { label: 'Client', value: 'Vellum Rooms' },
      { label: 'Year', value: '2024' },
      { label: 'Discipline', value: 'Digital' },
      { label: 'Sector', value: 'Museum' },
      { label: 'Location', value: 'Vienna' },
      { label: 'Duration', value: '8 weeks' },
      { label: 'Role', value: 'Site design' },
    ],
    sections: [
      {
        heading: 'Five rooms, one wing',
        paragraphs: [
          'The wing is a sequence, not a lobby. Visitors already have a paper plan at the door. The site had been a slideshow of installation views with the essays in a drawer. We made the plan the menu.',
        ],
      },
      {
        heading: 'The plan is the navigation',
        paragraphs: [
          'Five rooms, numbered 01 to 05. One of them is filled, so you can tell where you are. A door is a gap in the wall, on the drawing and in the interface. Each room holds one essay, set to the same measure as the journal. Captions sit under the works, not on them.',
          'We declined the ambient film. A room does not need a soundtrack to be believed. Eight weeks. Five essays. The plan is still the way you move.',
        ],
      },
    ],
    visuals: [
      { kind: 'plate', id: 'vellum' },
      {
        kind: 'specimen',
        kicker: 'Rooms',
        value: '01–05',
        note: 'The plan is the navigation. The filled room is the one you are in.',
      },
    ],
    metrics: [
      { value: '8 weeks', label: 'Length of the engagement' },
      { value: '5', label: 'Rooms, each with one essay' },
      { value: '1', label: 'Plan, used as the menu' },
      { value: '0', label: 'Ambient video' },
    ],
    deliverables: [
      'Site structure from the plan',
      'Reading layout for five essays',
      'Caption styles',
      'Handover for the museum’s editors',
    ],
  },
  {
    slug: 'calder-finch',
    title: 'Calder & Finch',
    client: 'Calder & Finch',
    year: '2023',
    discipline: 'Identity',
    location: 'Basel',
    summary: 'A letterhead system with no scales and a fixed measure.',
    excerpt:
      'A chambers asked for a mark with scales. We set the column first — 68 characters — and let the letterhead be a page, not an emblem.',
    layout: 'monograph',
    plate: 'calder',
    specs: [
      { label: 'Client', value: 'Calder & Finch' },
      { label: 'Year', value: '2023' },
      { label: 'Discipline', value: 'Identity' },
      { label: 'Sector', value: 'Law' },
      { label: 'Location', value: 'Basel' },
      { label: 'Duration', value: '7 weeks' },
      { label: 'Role', value: 'Identity and correspondence' },
    ],
    sections: [
      {
        heading: 'No scales',
        paragraphs: [
          'The obvious symbol was declined in the first meeting, and written down so it would not return in week four. A legal practice does not need to announce that it is a legal practice. It needs a page that can hold a serious letter.',
        ],
      },
      {
        heading: 'The column first',
        paragraphs: [
          'We set the measure at 68 characters and did not move it. The wordmark sits on the margin, with a rule and a folio. Partner names are an index, not a lockup. Correspondence, invoices, and a short note on the door all use the same column.',
          'Seven weeks. The system is quiet enough that the letters are about the client’s matter, which is the only reputation that counts.',
        ],
      },
    ],
    visuals: [
      { kind: 'plate', id: 'calder' },
      {
        kind: 'specimen',
        kicker: 'Measure',
        value: '68 ch',
        note: 'The column was set before the mark. The letter is the identity.',
      },
    ],
    metrics: [
      { value: '7 weeks', label: 'Length of the engagement' },
      { value: '68', label: 'Characters in the measure' },
      { value: '1', label: 'Rule weight across every sheet' },
      { value: '4', label: 'Document types on the same column' },
    ],
    deliverables: [
      'Wordmark and margin rule',
      'Letterhead, continuation, and invoice',
      'Door inscription',
      'One-page use sheet',
    ],
  },
  {
    slug: 'orchard-civic',
    title: 'Orchard Civic',
    client: 'Orchard Civic',
    year: '2022',
    discipline: 'Architecture',
    location: 'Ghent',
    summary: 'Wayfinding and an opening book for a library extension.',
    excerpt:
      'A library extension needed signs and a book for the opening. The key drawing is a section: floor to clerestory, 3.2 meters, and an index instead of icons.',
    layout: 'split',
    plate: 'orchard',
    specs: [
      { label: 'Client', value: 'Orchard Civic' },
      { label: 'Year', value: '2022' },
      { label: 'Discipline', value: 'Architecture' },
      { label: 'Sector', value: 'Civic library' },
      { label: 'Location', value: 'Ghent' },
      { label: 'Duration', value: '16 weeks' },
      { label: 'Role', value: 'Wayfinding and opening book' },
    ],
    sections: [
      {
        heading: 'Signs for a library',
        paragraphs: [
          'Bureau Mare designed the extension. We designed how it is read. The reading room is a clerestory volume over a lower stack. The section — not a logo — is the figure of the project, and it opens the book.',
        ],
      },
      {
        heading: 'Index, not icons',
        paragraphs: [
          'Rooms are numbered the way a contents page is numbered. 01 Reading room. 02 Stack. 03 Court. The type is the same mono as the folio in the book, cut large enough to read from the door without shouting down the room.',
          'Fourteen signs. A 32-page book for the opening, with the donors set as an index, not a wall of crests. The height that matters is 3.2 meters, floor to clerestory, which sets both the section and the longest line of type on the end wall.',
        ],
      },
    ],
    visuals: [
      { kind: 'plate', id: 'orchard' },
      {
        kind: 'specimen',
        kicker: 'Height',
        value: '3.2 m',
        note: 'Floor to clerestory. The section is the figure of the project.',
      },
    ],
    metrics: [
      { value: '16 weeks', label: 'Length of the engagement' },
      { value: '3.2 m', label: 'Floor to clerestory, the key dimension' },
      { value: '32 pp.', label: 'Book for the opening' },
      { value: '14', label: 'Signs in the index' },
    ],
    deliverables: [
      'Section drawing for the book',
      'Room index and sign schedule',
      'End-wall inscription',
      '32-page opening book',
    ],
  },
] satisfies Project[];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getNeighbors(slug: string): { prev: Project; next: Project; index: number } {
  const index = projects.findIndex((project) => project.slug === slug);
  const safe = index < 0 ? 0 : index;
  const prev = projects[(safe - 1 + projects.length) % projects.length];
  const next = projects[(safe + 1) % projects.length];
  if (!prev || !next) {
    throw new Error('The project archive is empty.');
  }
  return { prev, next, index: safe + 1 };
}
