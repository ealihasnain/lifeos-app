#!/usr/bin/env node
'use strict';
const fs=require('fs');
const path=require('path');
const file=path.resolve(process.argv[2]||'');
if(!file||!fs.existsSync(file)){console.error('ERROR: HTML not found:',file||'(missing argument)');process.exit(1)}
const s=fs.readFileSync(file,'utf8');
const checks=[
 ['document title',/<title>LifeOS v2\.14\.82<\/title>/],
 ['canonical app version',/const APP_VERSION='2\.14\.82';/],
 ['final release metadata',/id="v2-14-82-release-metadata"/],
 ['mobile Finance sticky offset',/@media\(max-width:860px\)\s*\{\s*body\.finance-section-active \.finance-tabs\s*\{\s*top:calc\(var\(--safety-banner-h, 0px\) \+ 4px\)!important;/s],
 ['desktop Finance nav offset retained',/\.finance-tabs\s*\{[\s\S]{0,500}?position:sticky;[\s\S]{0,250}?top:calc\(var\(--nav-h\) \+ var\(--safety-banner-h, 0px\) \+ 6px\);/],
 ['Journal Print PDF button',/onclick="journalPrintAll\(\)">Print PDF<\/button>/],
 ['Journal Copy button',/onclick="journalCopyAll\(\)">Copy journal<\/button>/],
 ['Journal print implementation',/window\.journalPrintAll=function\(\)/],
 ['Journal copy implementation',/window\.journalCopyAll=async function\(\)/],
 ['all-journal descending sort',/function journalSortedRows\(\)[\s\S]{0,300}?String\(b\.date/],
 ['journal storage key retained',/journalEntries:'lifeos_journal_entries_v1'/],
 ['Professional Database route retained',/professional-db/],
 ['native alarm bridge retained',/LifeOSAlarm/],
 ['PWA manifest retained',/<link rel="manifest" href="\.\/manifest\.webmanifest"/]
];
let failed=0;
for(const [name,re] of checks){if(!re.test(s)){console.error('ERROR:',name);failed++}else console.log('PASS:',name)}
for(const [name,needle] of [['journalPrintAll','window.journalPrintAll='],['journalCopyAll','window.journalCopyAll=']]){
 const count=s.split(needle).length-1;
 if(count!==1){console.error(`ERROR: ${name} appears ${count} times; expected 1.`);failed++}else console.log(`PASS: ${name} has one canonical implementation`)
}
if(failed){console.error(`Release validation failed with ${failed} error(s).`);process.exit(1)}
console.log('LifeOS v2.14.82 release contract validated successfully.');
