import type { APIRoute } from 'astro';
import { withBase } from '../data/site';

/**
 * Everything is public. The assistants' crawlers are named as well, so that a later blanket rule
 * cannot shut them out by accident: these are how ChatGPT, Claude, Gemini, Perplexity, Copilot and
 * Meta AI read the site when they answer a question.
 */
const assistants = [
  'OAI-SearchBot', 'ChatGPT-User', 'GPTBot', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User',
  'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'meta-externalagent', 'Bingbot',
];

export const GET: APIRoute = ({ site }) =>
  new Response(
    [
      'User-agent: *', 'Allow: /', '',
      ...assistants.flatMap((agent) => [`User-agent: ${agent}`, 'Allow: /', '']),
      `Sitemap: ${new URL(withBase('/sitemap.xml'), site).href}`, '',
    ].join('\n'),
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
