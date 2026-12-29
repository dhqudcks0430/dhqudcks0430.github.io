import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import rehypeSlug from 'rehype-slug';
import remarkGfm from 'remark-gfm';

const repoName = process.env.GITHUB_REPOSITORY?.split('/')[1] ?? '';
const repoOwner = process.env.GITHUB_REPOSITORY?.split('/')[0] ?? '';
const isUserPagesSite = repoName.endsWith('.github.io');

const base = process.env.BASE_PATH ?? (repoName && !isUserPagesSite ? `/${repoName}` : '/');
const site =
  process.env.SITE_URL ??
  (repoOwner && repoName
    ? `https://${repoOwner}.github.io${isUserPagesSite ? '' : `/${repoName}`}`
    : 'https://example.github.io');

export default defineConfig({
  output: 'static',
  devToolbar: { enabled: false },
  site,
  base,
  // 예전 주소로 들어온 사람을 새 목록으로 보낸다.
  redirects: {
    '/archive': '/',
    '/categories': '/',
    '/tags': '/',
    '/contact': '/about/',
    '/dreamhack/system-hacking': '/system/',
    '/pwnable-kr': '/system/',
    '/writeup': '/system/',
    '/activity': '/project/',
    '/opencheck': '/project/',
    '/opencheck/opencheck-dev-log': '/project/opencheck-dev-log/'
  },
  integrations: [mdx(), sitemap()],
  markdown: {
    syntaxHighlight: 'shiki',
    shikiConfig: {
      theme: 'github-dark'
    },
    remarkPlugins: [remarkGfm],
    rehypePlugins: [rehypeSlug, [rehypeAutolinkHeadings, { behavior: 'wrap' }]]
  }
});
