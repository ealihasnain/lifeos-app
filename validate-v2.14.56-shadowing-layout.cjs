const fs=require('fs');
const file=process.argv[2];
if(!file) throw new Error('HTML path required');
const s=fs.readFileSync(file,'utf8');
function pass(label,cond){if(!cond)throw new Error('FAIL: '+label);console.log('PASS:',label)}
function count(re,text=s){return (text.match(re)||[]).length}
function block(startNeedle,endNeedle){const a=s.indexOf(startNeedle);if(a<0)return '';const b=s.indexOf(endNeedle,a+startNeedle.length);return b<0?s.slice(a):s.slice(a,b)}
pass('v2.14.56 title and app version',/LifeOS v2\.14\.56/.test(s)&&/const APP_VERSION='2\.14\.56'/.test(s));
pass('one canonical Communication renderer',count(/function\s+renderCommunication\s*\(/g)===1);
pass('one canonical Shadowing renderer',count(/function\s+renderShadowing\s*\(/g)===1&&/function\s+renderShadowing\s*\(\)\s*\{return shadowUnifiedPageHtml\(\)\}/.test(s));
pass('no separate Shadowing sub-tabs',/function\s+shadowViewTabs\s*\(\)\s*\{return ''\}/.test(s)&&!/["']Daily queue["'][\s\S]{0,180}data-shadow-view/.test(s));
const progress=block('function shadowProgressStripHtml','function shadowFilterRowHtml');
pass('compact progress strip keeps four metrics',count(/shadow-progress-box/g,progress)===4&&['Practiced','Familiar','Master','Day Streak'].every(x=>progress.includes(x)));
const filter=block('function shadowFilterRowHtml','function shadowLibraryStatusHtml');
pass('filter row keeps text, source, difficulty and mastery',/id="shadowSearch"/.test(filter)&&/id="shadowSource"/.test(filter)&&/id="shadowDifficulty"/.test(filter)&&/id="shadowMastery"/.test(filter));
pass('queue and load controls remain icon only',/data-shadow-queue-toggle/.test(filter)&&/data-shadow-connect-root/.test(filter)&&!/>\s*(Daily queue|Load shared library|Load library)\s*</i.test(filter));
pass('mobile filter uses two deterministic rows',/grid-template-columns:repeat\(6,minmax\(0,1fr\)\)/.test(s)&&/grid-template-areas:"search search search search queue load" "source source difficulty difficulty mastery mastery"/.test(s));
pass('mobile filter has no horizontal strip',/\.shadow-filter-row\{display:grid;grid-template-columns:repeat\(6,minmax\(0,1fr\)\)[^}]*overflow:visible/.test(s));
pass('dropdown layer escapes dialog clipping',/box\.closest\('\.shadow-filter-row'\)&&menu/.test(s)&&/menu\.style\.position='fixed'/.test(s)&&/shadow-filter-row:has\(\.lifeos-selectbox\.open\)\{z-index:5000\}/.test(s));
pass('Shadowing entry scroll resets to top',/function shadowResetEntryScroll\(\)/.test(s)&&/if\(sub==='shadowing'&&changed\)shadowResetEntryScroll\(\)/.test(s));
const card=block('function shadowDialogCardHtml','function shadowUnifiedPageHtml');
pass('dialog card remains four rows',count(/class="shadow-dialog-row/g,card)===4);
pass('transcript remains editable',/contenteditable="true"/.test(card)&&/data-shadow-transcript-edit/.test(card));
pass('player and practice controls preserved',/data-shadow-audio-toggle/.test(s)&&/data-shadow-record-toggle/.test(s)&&/data-shadow-save-attempt/.test(s));
pass('daily queue remains default',/queueOnly:true/.test(s));
pass('Escape stability repair remains present',/if\(!wasActive\)return false/.test(s)&&/if\(state\.section==='ideal-day'\)renderIdealDay\(\)/.test(s));
pass('release note and guide updated',/v2\.14\.55/.test(s)&&/Shadowing mobile filter layout and dropdown layering/.test(s)&&/Shadowing mobile controls/.test(s));
console.log('LifeOS v2.14.56 Shadowing regression validation passed.');
