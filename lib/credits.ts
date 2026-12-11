export interface PhotoCredit {
  file: string;
  id: string;
  photographer: string;
  description: string;
}

/**
 * Every photograph in public/assets/img, with the Pexels page it came from.
 * These are stand-in photographs for a demonstration store, not photographs of the sample garments.
 */
export const photoCredits: PhotoCredit[] = [
  {
    file: 'hero.jpg',
    id: '26100318',
    photographer: 'Andrea Musto',
    description: 'Model in a stone trench coat against a pale studio wall',
  },
  {
    file: 'trench-coat.jpg',
    id: '26100314',
    photographer: 'Andrea Musto',
    description: 'Model standing in a stone double-breasted trench coat',
  },
  {
    file: 'sherpa-coat.jpg',
    id: '28969183',
    photographer: 'Pedro Furtado',
    description: 'Model in an oat bouclé coat against a grey ground',
  },
  {
    file: 'knit-sweater.jpg',
    id: '39526257',
    photographer: 'Vika Glitter',
    description: 'Model seated in an off-shoulder knit in warm light',
  },
  {
    file: 'slip-dress.jpg',
    id: '28452456',
    photographer: 'Mâide Arslan',
    description: 'Model in a slip dress and coat beside a plaster wall',
  },
  {
    file: 'linen-dress.jpg',
    id: '15233095',
    photographer: 'Pexels contributor',
    description: 'Model in a pale linen dress',
  },
  {
    file: 'trousers.jpg',
    id: '15221657',
    photographer: 'Александр Слесарев',
    description: 'Model in a white shirt and dark trousers',
  },
  {
    file: 'suit.jpg',
    id: '31240957',
    photographer: 'Sara Kazemi',
    description: 'Model walking in a sand-coloured suit',
  },
  {
    file: 'cardigan.jpg',
    id: '20868117',
    photographer: 'Laura Chouette',
    description: 'Model in a long cardigan over a matching knit',
  },
  {
    file: 'back-view.jpg',
    id: '30373577',
    photographer: 'Inesa Peregania',
    description: 'Back view of a model in a tailored outfit',
  },
  {
    file: 'rail.jpg',
    id: '18144397',
    photographer: 'Alina Komarevska',
    description: 'Knitwear on wooden hangers against a white wall',
  },
  {
    file: 'detail-rail.jpg',
    id: '31733950',
    photographer: 'Luk Sauvage',
    description: 'Coats hanging close together on a rail',
  },
  {
    file: 'detail-knit.jpg',
    id: '35993315',
    photographer: 'Nati',
    description: 'Close view of a cream knitted cloth',
  },
  {
    file: 'detail-wool.jpg',
    id: '15546844',
    photographer: 'cnrdmroglu',
    description: 'Close view of wool fibres',
  },
  {
    file: 'detail-sewing.jpg',
    id: '15059778',
    photographer: 'Collab Media',
    description: 'Hands guiding fabric under a sewing machine',
  },
  {
    file: 'studio-desk.jpg',
    id: '37471948',
    photographer: 'Yuliya Duzhaya',
    description: 'A studio table with a pattern, swatches and a hand drawing',
  },
  {
    file: 'studio-room.jpg',
    id: '36731326',
    photographer: 'Vitaly Gariev',
    description: 'A designer working at a table in a bright studio',
  },
];
