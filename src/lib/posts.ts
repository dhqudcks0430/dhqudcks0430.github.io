import { getCollection, type CollectionEntry } from 'astro:content';
import { KINDS, SECTIONS } from '@/lib/site';

export type Section = keyof typeof SECTIONS;
export type Post = CollectionEntry<'system'> | CollectionEntry<'web'> | CollectionEntry<'project'>;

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

/** 프로젝트 글을 작은 갈래별로 묶는다. 글이 없는 갈래도 남긴다. */
export const byKind = (posts: Post[]) =>
  Object.entries(KINDS).map(([key, label]) => ({
    key,
    label,
    posts: posts.filter((post) => post.collection === 'project' && post.data.kind === key)
  }));

export const hrefOf = (post: Post) => `/${post.collection}/${post.id}/`;

const parts = (date: Date) => ({ y: date.getUTCFullYear(), m: date.getUTCMonth() + 1, d: date.getUTCDate() });
export const yearOf = (date: Date) => parts(date).y;
export const monthDay = (date: Date) => `${parts(date).m}월 ${parts(date).d}일`;
export const fullDate = (date: Date) => `${parts(date).y}년 ${monthDay(date)}`;
export const isoDate = (date: Date) => date.toISOString().slice(0, 10);
