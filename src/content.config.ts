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

const writeup = (folder: string) =>
  defineCollection({ loader: from(folder), schema: z.object({ ...common, platform: text(), url: link() }) });

export const collections = {
  system: writeup('system'),
  web: writeup('web'),
  project: defineCollection({
    loader: from('project'),
    schema: z.object({
      ...common,
      kind: z.enum(['gapyear', 'opensource', 'hackathon']),
      event: text(),
      period: text(),
      role: text(),
      result: text(),
      url: link()
    })
  })
};
