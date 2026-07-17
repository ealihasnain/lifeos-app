const fs=require('fs');
const file=process.argv[2];
if(!file) throw new Error('HTML path required');
const s=fs.readFileSync(file,'utf8');
function pass(label,cond){if(!cond)throw new Error('FAIL: '+label);console.log('PASS:',label)}
function count(re){return (s.match(re)||[]).length}
pass('v2.14.53 title and app version',/LifeOS v2\.14\.53/.test(s)&&/const APP_VERSION='2\.14\.53'/.test(s));
pass('one canonical Communication renderer',count(/function\s+renderCommunication\s*\(/g)===1);
pass('one canonical Shadowing top renderer',count(/function\s+renderShadowing\s*\(/g)===1);
pass('single Shadowing delegated controller',count(/function\s+ensureShadowUiDelegation\s*\(/g)===1&&/document\.addEventListener\('click',[\s\S]*\[data-shadow-practice-id\][\s\S]*\[data-shadow-play-id\]/.test(s));
pass('Play and Practice use data actions',/data-shadow-play-id=/.test(s)&&/data-shadow-practice-id=/.test(s));
pass('practice, record, rate and save actions are delegated',/target\.matches\('\[data-shadow-practice-id\]'\)/.test(s)&&/target\.matches\('\[data-shadow-record-start\]'\)/.test(s)&&/target\.matches\('\[data-shadow-rating\]'\)/.test(s)&&/target\.matches\('\[data-shadow-save-attempt\]'\)/.test(s));
pass('no Shadowing inline global handlers',!/(?:onclick|onchange|oninput)=["'][^"']*shadow[A-Za-z]/i.test(s));
pass('inline source player and explicit playback fallback',/shadow-inline-source-player/.test(s)&&/Clip is ready\. Press Play in the visible audio control\./.test(s));
pass('practice source loader is present',/async function shadowLoadPracticeMedia\s*\(/.test(s)&&/Original clip ready\./.test(s));
const closeStart=s.indexOf('function closeFullscreenTimer');
const closeEnd=s.indexOf('function minimizeFullscreenTimer',closeStart);
const closeBlock=s.slice(closeStart,closeEnd);
pass('timer close returns false when inactive',/if\(!wasActive\)return false/.test(closeBlock));
pass('timer close only rerenders Ideal Day when currently there',/if\(state\.section==='ideal-day'\)renderIdealDay\(\)/.test(closeBlock));
const bootStart=s.indexOf('function boot()');
const bootEnd=s.indexOf('window.addEventListener',bootStart);
const bootBlock=s.slice(bootStart,bootEnd);
pass('Escape is guarded and closes only active UI',/if\(e\.key!==['"]Escape['"]\|\|e\.defaultPrevented\)return/.test(bootBlock)&&/if\(closeFullscreenTimer\(true\)\)/.test(bootBlock));
pass('Escape handler does not call renderIdealDay directly',!/renderIdealDay\s*\(/.test(bootBlock));
pass('release note and guide updated',/v2\.14\.53[^<]*Shadowing controls and global Escape repair/.test(s)&&/Shadowing controls and playback/.test(s));
console.log('LifeOS v2.14.53 Shadowing controls and Escape validation passed.');
