import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getAll, hrefOf } from '@/lib/posts';
import { SITE } from '@/lib/site';

export const GET = async (context: APIContext) =>
  rss({
    title: SITE.title,
    description: SITE.description,
    site: context.site!,
    items: (await getAll()).map((post) => ({
      title: post.data.title,
      description: post.data.description ?? '',
      pubDate: post.data.date,
      link: hrefOf(post)
    }))
  });
