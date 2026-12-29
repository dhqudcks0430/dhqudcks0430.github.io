import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// 틀에서 비워 둔 항목(null)은 없는 것으로 본다.
const blank = <T extends z.ZodTypeAny>(schema: T) => z.preprocess((value) => value ?? undefined, schema.optional());
const text = () => blank(z.string());
const link = () => blank(z.string().url());

// 필수는 title, date 둘뿐. 나머지는 있을 때만 적는다.
const common = {
  title: z.string(),
  date: z.coerce.date(),
  description: text(),
  updated: blank(z.coerce.date()),
  draft: z.boolean().default(false),
  /** 글 목록에서 설명 아래에 색 글씨로 붙는 한 줄. 나중에 다시 읽고 든 생각을 적는다. */
  note: text()
};

const from = (folder: string) => glob({ pattern: '**/*.{md,mdx}', base: `./src/content/${folder}` });

export const collections = {
  writeup: defineCollection({
    loader: from('writeup'),
    schema: z.object({
      ...common,
      field: z.enum(['system', 'web', 'reversing', 'crypto', 'etc']),
      platform: text(),
      url: link()
    })
  }),
  opencheck: defineCollection({ loader: from('opencheck'), schema: z.object(common) }),
  activity: defineCollection({
    loader: from('activity'),
    schema: z.object({
      ...common,
      event: z.string(),
      period: text(),
      role: text(),
      result: text(),
      url: link()
    })
  })
};
