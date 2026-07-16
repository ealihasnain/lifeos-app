const fs = require('fs');
const path = process.argv[2];
if (!path) { console.error('Usage: node validate_inline_scripts file.html'); process.exit(1); }
const html = fs.readFileSync(path, 'utf8');
const scripts = [];
const re = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
let m, index = 0;
while ((m = re.exec(html))) {
  const attrs = m[1] || '';
  const code = m[2] || '';
  if (/\bsrc\s*=/i.test(attrs)) continue;
  const typeMatch = attrs.match(/\btype\s*=\s*["']?([^"'\s>]+)/i);
  if (typeMatch) {
    const type = typeMatch[1].toLowerCase();
    if (!['text/javascript','application/javascript','module'].includes(type)) continue;
  }
  if (!code.trim()) continue;
  scripts.push({index: ++index, attrs, code});
}
const vm = require('vm');
let ok = 0;
for (const s of scripts) {
  try {
    new vm.Script(s.code, {filename: `inline-script-${s.index}.js`});
    ok++;
  } catch (e) {
    console.error(`Inline script ${s.index} failed syntax validation.`);
    console.error(e && e.stack || e);
    process.exit(1);
  }
}
console.log(`Validated ${ok} executable inline JavaScript blocks successfully.`);
