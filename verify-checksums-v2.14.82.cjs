#!/usr/bin/env node
'use strict';
const fs=require('fs');
const path=require('path');
const crypto=require('crypto');
const root=path.resolve(process.argv[2]||__dirname);
const manifest=path.join(root,'SHA256SUMS.txt');
if(!fs.existsSync(manifest)){console.error('ERROR: checksum manifest missing:',manifest);process.exit(1)}
const lines=fs.readFileSync(manifest,'utf8').split(/\r?\n/).filter(Boolean);
let failed=0;
for(const line of lines){
 const m=line.match(/^([a-f0-9]{64})\s{2}(.+)$/i);
 if(!m){console.error('ERROR: malformed checksum line:',line);failed++;continue}
 const file=path.join(root,m[2].replace(/\//g,path.sep));
 if(!fs.existsSync(file)){console.error('ERROR: missing checksummed file:',m[2]);failed++;continue}
 const actual=crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
 if(actual.toLowerCase()!==m[1].toLowerCase()){console.error('ERROR: checksum mismatch:',m[2]);failed++}else console.log('PASS:',m[2]);
}
if(failed){console.error(`Checksum verification failed with ${failed} error(s).`);process.exit(1)}
console.log(`Verified ${lines.length} package file checksums.`);
