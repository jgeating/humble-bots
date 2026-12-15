// npm run new -- "Post title"   -> src/content/blog/YYYY-MM-DD-post-title.md (draft)
import { writeFileSync, existsSync } from 'node:fs';
const title = process.argv.slice(2).join(' ').trim();
if (!title) { console.error('usage: npm run new -- "Post title"'); process.exit(1); }
const date = new Date().toISOString().slice(0, 10);
const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const file = `src/content/blog/${date}-${slug}.md`;
if (existsSync(file)) { console.error(`${file} exists`); process.exit(1); }
writeFileSync(file, `---\ntitle: "${title.replace(/"/g, '\\"')}"\ndescription: ""\ndate: ${date}\ntags: []\ndraft: true\n---\n\n`);
console.log(file);
