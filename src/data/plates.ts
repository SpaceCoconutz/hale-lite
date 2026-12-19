export const plateMeta = {
  meridian: {
    index: '01',
    caption: 'Press mark',
    title: 'Construction drawing of the Meridian press mark',
  },
  kestrel: {
    index: '02',
    caption: 'Elevation',
    title: 'Front elevation of a Kestrel loudspeaker',
  },
  atelier: {
    index: '03',
    caption: 'Court plan',
    title: 'Plan of the Atelier Sol courtyard',
  },
  northline: {
    index: '04',
    caption: 'Timetable',
    title: 'Route diagram for the Northline report',
  },
  field: {
    index: '05',
    caption: 'Label net',
    title: 'Dieline for the Field and Co. label',
  },
  vellum: {
    index: '06',
    caption: 'Galleries',
    title: 'Plan of the five Vellum rooms',
  },
  calder: {
    index: '07',
    caption: 'Column',
    title: 'Column measure for Calder and Finch',
  },
  orchard: {
    index: '08',
    caption: 'Section',
    title: 'Section through the Orchard reading room',
  },
  'meridian-type': {
    index: '09',
    caption: 'Type',
    title: 'Roman and italic specimen for Meridian Press',
  },
  'meridian-color': {
    index: '10',
    caption: 'Color',
    title: 'Paper, ink, and olive for Meridian Press',
  },
  'kestrel-section': {
    index: '11',
    caption: 'Cabinet',
    title: 'Side section of a Kestrel loudspeaker',
  },
  'kestrel-arc': {
    index: '12',
    caption: 'Sound study',
    title: 'Arc diagram of dispersion for Kestrel Audio',
  },
} as const;

export type PlateId = keyof typeof plateMeta;

export const plateOrder = Object.keys(plateMeta) as PlateId[];
