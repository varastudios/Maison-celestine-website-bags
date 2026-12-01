export interface HandbagProduct {
  id: string;
  name: string;
  subtitle: string;
  collection: string;
  price: number;
  image: string;
  alt: string;
  shortDescription: string;
  fullDescription: string;
  dimensions: string;
  strapDrop: string;
  lining: string;
  hardwareLabel: string;
  availability: string;
  paletteSwatches: { label: string; hex: string }[];
  modelConfig: {
    patternType:
      | 'butter-gingham'
      | 'espresso-polka'
      | 'sky-plaid'
      | 'navy-tartan'
      | 'ivory-polka';
    collarStyle: 'asymmetric-flap' | 'straight-band';
    collarColor: string;
    collarPattern?: 'sky-plaid' | 'navy-tartan';
    strapType: 'pattern' | 'solid';
    strapColor: string;
    hardwareType: 'twin-buttons' | 'o-ring' | 'single-button' | 'belt-buckle';
    hardwareColor: string;
    metalColor: string;
    hasLaceTrim: boolean;
    pleatCount: number;
  };
}

export const HANDBAGS: HandbagProduct[] = [
  {
    id: 'margaux-butter-gingham',
    name: 'The Margaux Gingham',
    subtitle: 'Butter Check & Espresso Lace Collar',
    collection: 'Heritage Pleat Series',
    price: 148,
    image: '/assets/aistudio/69e23ca94c39f82cb76e327805c1ccf5_cf0a989b.jpg',
    alt: 'The Margaux butter yellow and cream gingham pleated shoulder bag with dark espresso collar flap, white lace trim, and twin cream buttons',
    shortDescription:
      'Sunlit butter-yellow gingham gathered into deep tailored pleats beneath an asymmetrical espresso collar edged in fine cotton lace.',
    fullDescription:
      'Crafted for sunlit promenades and afternoon tea, The Margaux balances nostalgic butter-yellow woven gingham against a structured dark-roast espresso collar flap. Delicate scalloped cotton lace traces the asymmetrical lapel, fastened with twin mother-of-pearl style four-hole buttons.',
    dimensions: '29 cm W × 17 cm H × 9 cm D',
    strapDrop: '26 cm shoulder drop',
    lining: 'Sky-blue brushed cotton twill with interior slip pocket',
    hardwareLabel: 'Twin cream buttons & antique brass D-rings',
    availability: 'In Stock — Ready to Ship',
    paletteSwatches: [
      { label: 'Butter Check', hex: '#E5CF97' },
      { label: 'Espresso Collar', hex: '#2B1B17' },
      { label: 'Chantilly Lace', hex: '#FAF8F5' },
    ],
    modelConfig: {
      patternType: 'butter-gingham',
      collarStyle: 'asymmetric-flap',
      collarColor: '#2B1B17',
      strapType: 'pattern',
      strapColor: '#E5CF97',
      hardwareType: 'twin-buttons',
      hardwareColor: '#F3EBD3',
      metalColor: '#B89B72',
      hasLaceTrim: true,
      pleatCount: 11,
    },
  },
  {
    id: 'colette-blush-polka',
    name: 'The Colette Polka',
    subtitle: 'Cream Dot & Pastel Blush Ring Collar',
    collection: 'Salon Coquette Series',
    price: 156,
    image: '/assets/aistudio/85481a8933e993c328a1b1eb68f17f3e_0635bc75.jpg',
    alt: 'The Colette cream and espresso polka-dot pleated shoulder bag with pastel blush pink collar band and dark walnut O-ring buckle',
    shortDescription:
      'Espresso polka dots scattered across billowing cream cotton, crowned by a soft rose-blush collar and sculpted dark wood O-ring.',
    fullDescription:
      'Playful yet poised, The Colette pairs vintage espresso-brown polka dots on heavy cream cotton poplin with a luminous pastel blush-pink collar band. A hand-turned dark walnut O-ring anchors the front pleat drape for effortless day-to-evening elegance.',
    dimensions: '31 cm W × 18 cm H × 10 cm D',
    strapDrop: '27 cm shoulder drop',
    lining: 'Ivory sateen lining with zipped keepsake pocket',
    hardwareLabel: 'Sculpted dark walnut O-ring & silver clasps',
    availability: 'In Stock — Ready to Ship',
    paletteSwatches: [
      { label: 'Blush Collar', hex: '#EAD2E1' },
      { label: 'Cream Poplin', hex: '#F6F4EF' },
      { label: 'Espresso Dot', hex: '#3D231A' },
    ],
    modelConfig: {
      patternType: 'espresso-polka',
      collarStyle: 'straight-band',
      collarColor: '#E8CDE0',
      strapType: 'solid',
      strapColor: '#E8CDE0',
      hardwareType: 'o-ring',
      hardwareColor: '#3B231A',
      metalColor: '#C5C9CE',
      hasLaceTrim: false,
      pleatCount: 10,
    },
  },
  {
    id: 'celeste-sky-plaid',
    name: 'The Céleste Sky Plaid',
    subtitle: 'Signature Baby Blue & Cocoa Tartan',
    collection: 'Maison Signature Series',
    price: 164,
    image: '/assets/aistudio/6ad53998e13ff59ce905bfcbf6806032_09d1a0a8.jpg',
    alt: 'The Céleste baby blue, cream, and espresso brown plaid pleated shoulder bag with tortoiseshell O-ring buckle',
    shortDescription:
      'Our namesake baby-blue and cocoa check woven into lush cloud pleats with a marbled tortoiseshell O-ring centerpiece.',
    fullDescription:
      'The signature silhouette of Maison Célestine. Woven yarn-dyed sky blue, warm cream, and deep cocoa threads form a crisp miniature check across both the tailored collar band and generous lower pleats, finished with an organic tortoiseshell resin O-ring.',
    dimensions: '30 cm W × 17.5 cm H × 9.5 cm D',
    strapDrop: '25 cm shoulder drop',
    lining: 'Aubergine maroon jacquard cotton with brass zip pocket',
    hardwareLabel: 'Marbled tortoiseshell O-ring & gunmetal D-rings',
    availability: 'Signature Edition — Limited Run',
    paletteSwatches: [
      { label: 'Atelier Sky', hex: '#94C4D8' },
      { label: 'Warm Cream', hex: '#F3EFE6' },
      { label: 'Cocoa Check', hex: '#2E1E19' },
    ],
    modelConfig: {
      patternType: 'sky-plaid',
      collarStyle: 'straight-band',
      collarColor: '#94C4D8',
      collarPattern: 'sky-plaid',
      strapType: 'pattern',
      strapColor: '#94C4D8',
      hardwareType: 'o-ring',
      hardwareColor: '#4A2C21',
      metalColor: '#8B9098',
      hasLaceTrim: false,
      pleatCount: 12,
    },
  },
  {
    id: 'juliette-navy-tartan',
    name: 'The Juliette Tartan',
    subtitle: 'Midnight Navy Check & Carved Walnut Button',
    collection: 'Heritage Pleat Series',
    price: 152,
    image: '/assets/aistudio/3d3b47968d617202896fd188b7459e40_df25b79a.jpg',
    alt: 'The Juliette deep navy and cream tartan plaid pleated shoulder bag with large carved walnut button accent',
    shortDescription:
      'Tailored midnight-navy and ivory tartan pleated into a soft crescent pouch, adorned with an oversized turned walnut button.',
    fullDescription:
      'Inspired by conservatory libraries and autumn afternoons, The Juliette translates classic navy-and-cream tartan wool-touch cotton into an architectural crescent shoulder bag. A single oversized carved walnut button brings warm organic contrast to the collar.',
    dimensions: '30 cm W × 18 cm H × 9.5 cm D',
    strapDrop: '26 cm shoulder drop',
    lining: 'Soft sky-blue striped cotton with card slot',
    hardwareLabel: 'Carved walnut statement button & antique bronze rings',
    availability: 'In Stock — Ready to Ship',
    paletteSwatches: [
      { label: 'Midnight Navy', hex: '#1F2A3E' },
      { label: 'Ivory Grid', hex: '#EAE5D9' },
      { label: 'Carved Walnut', hex: '#6E472B' },
    ],
    modelConfig: {
      patternType: 'navy-tartan',
      collarStyle: 'straight-band',
      collarColor: '#1F2A3E',
      collarPattern: 'navy-tartan',
      strapType: 'pattern',
      strapColor: '#1F2A3E',
      hardwareType: 'single-button',
      hardwareColor: '#6A4024',
      metalColor: '#9E7D54',
      hasLaceTrim: false,
      pleatCount: 11,
    },
  },
  {
    id: 'odette-ivory-buckle',
    name: 'The Odette Belted Polka',
    subtitle: 'Porcelain Dot & Espresso Belted Collar',
    collection: 'Salon Coquette Series',
    price: 168,
    image: '/assets/aistudio/89f921259baa00bf0434557c0701ee84_7cac6222.jpg',
    alt: 'The Odette crisp white polka-dot pleated shoulder bag with dark chocolate belted collar, silver buckle, and brass lobster clasps',
    shortDescription:
      'Crisp porcelain cotton dotted in noir, belted beneath a dark chocolate collar with a miniature silver buckle and brass clasps.',
    fullDescription:
      'Refined geometry meets soft femininity. The Odette gathers crisp porcelain-white polka-dot cotton into a luminous cloud body, cinched cleanly by a rich dark-chocolate collar band featuring a working miniature silver pin buckle and antique brass swivel clasps.',
    dimensions: '31 cm W × 17 cm H × 10 cm D',
    strapDrop: '28 cm detachable ribbon strap',
    lining: 'Deep aubergine cotton faille with interior mirror pocket',
    hardwareLabel: 'Brushed silver belt buckle & antique brass clasps',
    availability: 'In Stock — Ready to Ship',
    paletteSwatches: [
      { label: 'Porcelain White', hex: '#F7F8FA' },
      { label: 'Dark Chocolate', hex: '#2D201B' },
      { label: 'Brushed Silver', hex: '#C4C8CE' },
    ],
    modelConfig: {
      patternType: 'ivory-polka',
      collarStyle: 'straight-band',
      collarColor: '#2D201B',
      strapType: 'solid',
      strapColor: '#2D201B',
      hardwareType: 'belt-buckle',
      hardwareColor: '#C8CDD4',
      metalColor: '#B59867',
      hasLaceTrim: false,
      pleatCount: 9,
    },
  },
];
