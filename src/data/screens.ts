import type { ImageMetadata } from 'astro';

const light = import.meta.glob<ImageMetadata>('../assets/screens/*.png', { eager: true, import: 'default' });
const dark = import.meta.glob<ImageMetadata>('../assets/screens/dark/*.png', { eager: true, import: 'default' });

/** The dark-mode screenshot with the same file name as a light one. The build fails if it is missing. */
export function darkShot(image: ImageMetadata): ImageMetadata {
  const path = Object.keys(light).find((key) => light[key].src === image.src);
  const twin = path && dark[path.replace('/screens/', '/screens/dark/')];
  if (!twin) throw new Error(`No dark screenshot for ${image.src}`);
  return twin;
}
