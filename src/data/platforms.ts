import type { ImageMetadata } from 'astro';
import { site } from './site';

/**
 * Everything that differs between the two apps and is needed in more than one place.
 * Set `storeUrl` for HarmonyOS once the AppGallery listing is public; the buttons follow.
 */
export const platforms = [
  { id: 'ios', label: 'iOS', device: 'iPhone', requirement: 'iOS 17 or later', storeUrl: site.appStoreUrl as string, storeLabel: 'Download on the App Store', pending: '' },
  { id: 'harmony', label: 'HarmonyOS', device: 'HarmonyOS phone or tablet', requirement: 'HarmonyOS phones and tablets', storeUrl: '', storeLabel: 'Get it on AppGallery', pending: 'HarmonyOS: not yet on AppGallery' },
] as const;

export type PlatformId = (typeof platforms)[number]['id'];
export type Shot = { src: ImageMetadata; alt: string };
