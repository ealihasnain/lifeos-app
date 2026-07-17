const fs=require('fs');
const file=process.argv[2];
if(!file) throw new Error('HTML path required');
const s=fs.readFileSync(file,'utf8');
function pass(label,cond){if(!cond)throw new Error('FAIL: '+label);console.log('PASS:',label)}
function count(re){return (s.match(re)||[]).length}
pass('v2.14.57 title and app version',/LifeOS v2\.14\.57/.test(s)&&/const APP_VERSION='2\.14\.57'/.test(s));
pass('one canonical Communication renderer',count(/function\s+renderCommunication\s*\(/g)===1);
pass('one canonical Shadowing renderer',count(/function\s+renderShadowing\s*\(/g)===1);
pass('filter state stored in synchronized settings',/function shadowFilterState\(\)/.test(s)&&/settings\.filters=Object\.assign/.test(s)&&/saveShadowSettings\(settings\)/.test(s));
pass('queue state persisted',/shadowSaveFilterState\(\{queueOnly:shadowUi\.queueOnly\}\)/.test(s));
pass('text/source/difficulty/mastery captured',/text:document\.getElementById\('shadowSearch'\)/.test(s)&&/source:document\.getElementById\('shadowSource'\)/.test(s)&&/difficulty:document\.getElementById\('shadowDifficulty'\)/.test(s)&&/mastery:document\.getElementById\('shadowMastery'\)/.test(s));
pass('requested mastery options exist',['New','Practiced','Practicing','1 star','2 stars','3 stars','4 stars','5 stars'].every(x=>s.includes('>'+x+'<')));
pass('mastery semantics include new practiced practicing and exact stars',/filter==='new'/.test(s)&&/filter==='practiced'/.test(s)&&/filter==='practicing'/.test(s)&&/\^star-\[1-5\]\$/.test(s)&&/bestRating/.test(s));
pass('sticky upper workspace and lower-only scroll',/class="shadow-sticky-head"/.test(s)&&/\.shadow-wrap\{display:grid;grid-template-rows:auto minmax\(0,1fr\)/.test(s)&&/\.shadow-list\{[^}]*overflow-y:auto/.test(s));
pass('mobile progress text centered',/\.shadow-progress-box strong,\.shadow-progress-box span\{width:100%;text-align:center\}/.test(s));
pass('mobile two-row filter layout retained',/grid-template-areas:"search search search search queue load" "source source difficulty difficulty mastery mastery"/.test(s));
pass('Communication active palette is app-aligned',/\.comm-subtab\.active\{background:linear-gradient\(135deg,#276445,#3a7a52\)/.test(s)&&!/\.comm-subtab\.active\{background:linear-gradient\(135deg,#255d95,#3476b9\)/.test(s));
pass('Guide and changelog updated',/Shadowing filters, sticky workspace and Communication visual alignment/.test(s)&&/Shadowing remembers Text, Source, Difficulty, Mastery and Daily Queue filters/.test(s));
pass('Escape stability repair retained',/if\(!wasActive\)return false/.test(s));
console.log('LifeOS v2.14.57 Shadowing filter/sticky regression validation passed.');
