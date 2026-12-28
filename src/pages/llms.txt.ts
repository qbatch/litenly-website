import type { APIRoute } from 'astro';
import { site as app, withBase } from '../data/site';
import { langNames, langs } from '../guides/i18n';
import { directoryPath, groups, guide, guidePath, ui } from '../guides/guides';

/** A plain-text summary of the site for AI assistants (https://llmstxt.org). */
export const GET: APIRoute = ({ site }) => {
  const abs = (path: string) => new URL(withBase(path), site).href;
  const t = ui('en');
  const lines = [
    `# ${app.fullName}`,
    '',
    `> ${t.llms.summary}`,
    '',
    `- App Store (iPhone): ${app.appStoreUrl}`,
    '- HarmonyOS: not yet published in AppGallery',
    `- Support and FAQ: ${abs('/support/')}`,
    `- Privacy policy: ${abs('/privacy-policy/')}`,
    `- Guides in other languages: ${langs.filter((l) => l !== 'en').map((l) => `${langNames[l]} (${abs(directoryPath(l))})`).join(', ')}`,
    '',
    t.llms.guides,
    '',
    ...groups.flatMap((group) => [
      `## ${t.groups[group.id]}`,
      '',
      ...group.guides.map((id) => `- [${guide(id, 'en').name}](${abs(guidePath(id, 'en'))}): ${guide(id, 'en').description}`),
      '',
    ]),
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
