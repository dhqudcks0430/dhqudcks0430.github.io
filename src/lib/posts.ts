import { getCollection, type CollectionEntry } from 'astro:content';
import { SECTIONS } from '@/lib/site';

export type Section = keyof typeof SECTIONS;
export type Post = CollectionEntry<'writeup'> | CollectionEntry<'opencheck'> | CollectionEntry<'activity'>;

// 초안은 `npm run dev`에서만 보이고 배포에는 빠진다.
const visible = (post: { data: { draft: boolean } }) => import.meta.env.DEV || !post.data.draft;

export const getSection = async (section: Section): Promise<Post[]> => {
  const posts = (await getCollection(section)) as Post[];
  return posts.filter(visible).sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
};

export const getAll = async (): Promise<Post[]> => {
  const lists = await Promise.all((Object.keys(SECTIONS) as Section[]).map(getSection));
  return lists.flat().sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
};

export const hrefOf = (post: Post) => `/${post.collection}/${post.id}/`;

const parts = (date: Date) => ({ y: date.getUTCFullYear(), m: date.getUTCMonth() + 1, d: date.getUTCDate() });
export const yearOf = (date: Date) => parts(date).y;
export const monthDay = (date: Date) => `${parts(date).m}월 ${parts(date).d}일`;
export const fullDate = (date: Date) => `${parts(date).y}년 ${monthDay(date)}`;
export const isoDate = (date: Date) => date.toISOString().slice(0, 10);
