#!/usr/bin/env node
'use strict';
const fs=require('fs');
const path=require('path');
const file=path.resolve(process.argv[2]||'');
if(!file||!fs.existsSync(file)){console.error('ERROR: HTML not found:',file||'(missing argument)');process.exit(1)}
const html=fs.readFileSync(file,'utf8');
const re=/<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
let match,count=0,failed=0;
while((match=re.exec(html))){
  const attrs=match[1]||'';
  if(/\bsrc\s*=/.test(attrs))continue;
  const type=((attrs.match(/\btype\s*=\s*["']([^"']+)["']/i)||[])[1]||'').toLowerCase();
  if(type&& !/(javascript|ecmascript|module)/.test(type))continue;
  const code=match[2]||'';
  if(!code.trim())continue;
  count++;
  try{new Function(code)}catch(error){failed++;console.error(`ERROR: inline script ${count} failed: ${error.message}`)}
}
if(failed){console.error(`Inline validation failed: ${failed} of ${count} scripts.`);process.exit(1)}
console.log(`Validated ${count} executable inline JavaScript blocks successfully.`);
