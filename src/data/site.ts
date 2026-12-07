export const site = {
  name: 'Litenly',
  fullName: 'Litenly: Photo Compressor',
  tagline: 'Lighter files. Simpler life.',
  description:
    'Litenly is an iPhone app that makes photos, videos and PDFs smaller on your device. Set a size limit, check the result, and decide what happens to your original.',
  bundleId: 'com.qbatch.litenly',
  /** Apple’s standard licence agreement, which the app also links to. */
  termsUrl: 'https://www.apple.com/legal/internet-services/itunes/dev/stdeula/',
  platform: 'iPhone, iOS 17 or later',
  /** The App Store listing. No country code, so Apple sends each visitor to their own storefront. */
  appStoreUrl: 'https://apps.apple.com/app/litenly-video-photo-compress/id6839120950',
  appStoreId: '6839120950',
};

/** Prefixes a root path with the deploy base, for hosts that serve the site from a subfolder. */
export const withBase = (path: string) => `${import.meta.env.BASE_URL.replace(/\/$/, '')}${path}`;

export const navLinks = [
  { href: withBase('/'), label: 'Home' },
  { href: withBase('/#pro'), label: 'Pricing' },
  { href: withBase('/support'), label: 'Support' },
  { href: withBase('/privacy-policy'), label: 'Privacy Policy' },
];
