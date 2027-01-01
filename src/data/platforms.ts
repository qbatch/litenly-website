import type { ImageMetadata } from 'astro';
import { site } from './site';

/**
 * Everything that differs between the two apps and is needed in more than one place.
 * Set `storeUrl` for HarmonyOS once the AppGallery listing is public; the buttons follow.
 */
export const platforms = [
  { id: 'ios', slug: 'ios', label: 'iOS', device: 'iPhone', requirement: 'iOS or iPadOS 17 or later', storeUrl: site.appStoreUrl as string, storeLabel: 'Download on the App Store', pending: '' },
  { id: 'harmony', slug: 'harmonyos', label: 'HarmonyOS', device: 'HarmonyOS phone or tablet', requirement: 'HarmonyOS phones and tablets', storeUrl: '', storeLabel: 'Get it on AppGallery', pending: 'HarmonyOS: not yet on AppGallery' },
] as const;

export type PlatformId = (typeof platforms)[number]['id'];
export type Shot = { src: ImageMetadata; alt: string };

/**
 * Each app also has its own pages, which never mention the other platform: an app store reviews
 * the links inside an app. Without `os` every helper here describes the combined pages.
 */
export const pagePaths = (os?: PlatformId) => {
  const slug = platforms.find((p) => p.id === os)?.slug;
  const under = (path: string) => (slug ? `${path}${slug}/` : path);
  return {
    home: slug ? `/${slug}/` : '/',
    support: under('/support/'),
    privacy: under('/privacy-policy/'),
    // No combined terms page: the two apps are licensed differently.
    terms: slug ? `/terms/${slug}/` : undefined,
  };
};

export const forPlatform = (os?: PlatformId) => ({
  /** Whether content for `platform` belongs on this page. */
  show: (platform: PlatformId) => !os || os === platform,
  /** The wording for this page: combined, iPhone-only or HarmonyOS-only. */
  pick: <T>(both: T, ios: T, harmony: T): T => (os === 'ios' ? ios : os === 'harmony' ? harmony : both),
});
