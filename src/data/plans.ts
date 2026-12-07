// Free limits mirror `ProRules.swift` and `ProComparison.swift` in the app. Change them together.
// Prices are the US App Store listing's, read on 7 December 2026. Update them when they change in App Store Connect.
const pro = ['Unlimited PDF jobs', 'Videos of any length and resolution', 'Smart Gallery without limits', 'Advanced photo, PDF and video settings'];

export const pricing: { name: string; price: string; unit: string; note: string; badge?: string; action: string; points: string[] }[] = [
  {
    name: 'Free', price: '$0', unit: '', note: 'No account needed', action: 'Download free',
    points: ['Unlimited photo compression', 'Single videos up to 2 minutes', '3 PDF jobs in any 7 days', 'Smart Gallery: 20 photos and 3 videos'],
  },
  { name: 'Pro Monthly', price: '$3.99', unit: 'per month', note: 'Billed monthly', action: 'Get Monthly', points: pro },
  { name: 'Pro Yearly', price: '$32.99', unit: 'per year', note: 'About $2.75 a month. Save 31% against Monthly.', badge: 'Best value', action: 'Get Yearly', points: pro },
  { name: 'Pro Lifetime', price: '$49.99', unit: 'once', note: 'One payment, no subscription', action: 'Get Lifetime', points: pro },
];

/** `true` is included, `false` is not, and text is a limit. */
export type Cell = boolean | string;

export const comparison: { title: string; rows: [string, Cell, Cell][] }[] = [
  {
    title: 'Limits',
    rows: [
      ['PDF jobs, including Images to PDF', '3 in 7 days', 'Unlimited'],
      ['Single videos', 'Unlimited', 'Unlimited'],
      ['Single video length', 'Up to 2 min', 'Any'],
      ['Video resolution', 'Up to 1080p', 'Any'],
      ['Smart Gallery photos', '20 in total', 'Unlimited'],
      ['Smart Gallery videos', '3 in total', 'Unlimited'],
      ['Smart Gallery video length', 'Up to 1 min', 'Any'],
    ],
  },
  {
    title: 'Advanced settings',
    rows: [
      ['Convert other formats to HEIC', false, true],
      ['Save a photo as PDF', false, true],
      ['Keep photo metadata', false, true],
      ['Custom size and crop', false, true],
      ['HEIC pages and page ranges', false, true],
      ['Paper and picture sizes, transparency', false, true],
      ['H.264, sound bitrate and video resolution', false, true],
    ],
  },
  {
    title: 'Free for everyone',
    rows: [
      ['Photo compression', true, true],
      ['JPEG, PNG or the photo’s own format', true, true],
      ['Remove location and metadata', true, true],
      ['Ready-made crops and resize to fit', true, true],
      ['Save, share, History and deletion review', true, true],
    ],
  },
];
