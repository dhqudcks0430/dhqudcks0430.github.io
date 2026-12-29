// npm run new -- <writeup|opencheck|activity> <영문-주소> "제목"
import fs from 'node:fs/promises';

const [section, slug, title] = process.argv.slice(2);
const sections = ['writeup', 'opencheck', 'activity'];

if (!sections.includes(section) || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug ?? '') || !title) {
  console.error('사용법: npm run new -- <writeup|opencheck|activity> <영문-주소> "제목"');
  console.error('예:     npm run new -- writeup dreamhack-cookie "Dreamhack cookie 풀이"');
  process.exit(1);
}

const now = new Date();
const date = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
const template = await fs.readFile(new URL(`../templates/${section}.mdx`, import.meta.url), 'utf8');
const target = new URL(`../src/content/${section}/${slug}.mdx`, import.meta.url);

await fs.mkdir(new URL('.', target), { recursive: true });
try {
  await fs.writeFile(target, template.replace('__TITLE__', () => JSON.stringify(title)).replace('__DATE__', date), { flag: 'wx' });
} catch (error) {
  if (error.code !== 'EEXIST') throw error;
  console.error(`이미 있는 글입니다: src/content/${section}/${slug}.mdx`);
  process.exit(1);
}
console.log(`만들었습니다: src/content/${section}/${slug}.mdx`);
