export const site = {
  name: 'Litenly',
  fullName: 'Litenly: Photo Compressor',
  tagline: 'Lighter files. Simpler life.',
  description:
    'Litenly makes photos, videos and PDFs smaller on your device, on iPhone, iPad and HarmonyOS. Set a size limit, check the result, then save it.',
  bundleId: 'com.qbatch.litenly',
  /** Apple’s standard licence agreement, which the iPhone app links to. It does not cover HarmonyOS. */
  termsUrl: 'https://www.apple.com/legal/internet-services/itunes/dev/stdeula/',
  platform: 'iPhone and iPad (iOS or iPadOS 17 or later) and HarmonyOS',
  /** The App Store listing. No country code, so Apple sends each visitor to their own storefront. */
  appStoreUrl: 'https://apps.apple.com/app/litenly-video-photo-compress/id6839120950',
  appStoreId: '6839120950',
  /** Mirrors `ProRules.paywallEnabled` in the app. `false` hides plans and prices. */
  paywall: false,
};

/** Prefixes a root path with the deploy base, for hosts that serve the site from a subfolder. */
export const withBase = (path: string) => `${import.meta.env.BASE_URL.replace(/\/$/, '')}${path}`;
