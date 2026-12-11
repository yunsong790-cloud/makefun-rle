import fs from 'node:fs';

const files = fs.globSync('/input/*');
const raw = files.length ? fs.readFileSync(files[0], 'utf8') : fs.readFileSync(0, 'utf8');
const lines = raw.split('\n');
const t = Number(lines[0]);
const out: string[] = [];
for (let i = 1; i <= t; i++) {
  const s = lines[i] || '';
  let r = '';
  let c = 1;
  for (let j = 1; j <= s.length; j++) {
    if (j < s.length && s[j] === s[j - 1]) c++;
    else if (j) { r += c + s[j - 1]; c = 1; }
  }
  out.push(r);
}
fs.mkdirSync('/output', { recursive: true });
const name = files.length ? files[0].split('/').pop()!.replace(/\.in$/, '.out') : 'out';
fs.writeFileSync('/output/' + name, out.join('\n'));
