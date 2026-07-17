const fs=require('fs');
const file=process.argv[2];
if(!file)throw new Error('HTML path required');
const html=fs.readFileSync(file,'utf8');
function fail(msg){throw new Error('FAIL: '+msg)}
if(!html.includes('<style id="v2-14-59-communication-palette-style">'))fail('canonical Communication palette style block missing');
const stripped=html.replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,'').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'');
if(/\.communication-wrap\.v21392\s+\.comm-(?:stage-card|script-editor|term)/.test(stripped))fail('Communication CSS escaped outside style/script blocks');
if(/<\/style>\s*\.communication-wrap\.v21392/.test(html))fail('raw Communication selector follows a closed style block');
console.log('PASS: Communication stylesheet boundary and style-tag balance');
