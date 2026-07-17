const fs=require('fs');
const file=process.argv[2];
if(!file) throw new Error('HTML path required');
const s=fs.readFileSync(file,'utf8');
function pass(label,cond){if(!cond)throw new Error('FAIL: '+label);console.log('PASS:',label)}
function count(re,text=s){return (text.match(re)||[]).length}
function block(startNeedle,endNeedle){const a=s.indexOf(startNeedle);if(a<0)return '';const b=s.indexOf(endNeedle,a+startNeedle.length);return b<0?s.slice(a):s.slice(a,b)}
pass('v2.14.54 title and app version',/LifeOS v2\.14\.54/.test(s)&&/const APP_VERSION='2\.14\.54'/.test(s));
pass('one canonical Communication renderer',count(/function\s+renderCommunication\s*\(/g)===1);
pass('one canonical Shadowing renderer',count(/function\s+renderShadowing\s*\(/g)===1&&/function\s+renderShadowing\s*\(\)\s*\{return shadowUnifiedPageHtml\(\)\}/.test(s));
pass('no separate Shadowing sub-tabs',/function\s+shadowViewTabs\s*\(\)\s*\{return ''\}/.test(s)&&!/["']Daily queue["'][\s\S]{0,180}data-shadow-view/.test(s));
const progress=block('function shadowProgressStripHtml','function shadowFilterRowHtml');
pass('compact progress strip has exactly four requested metrics',count(/shadow-progress-box/g,progress)===4&&['Practiced','Familiar','Master','Day Streak'].every(x=>progress.includes(x)));
const filter=block('function shadowFilterRowHtml','function shadowLibraryStatusHtml');
pass('single filter row has text, source, difficulty and mastery',/id="shadowSearch"/.test(filter)&&/id="shadowSource"/.test(filter)&&/id="shadowDifficulty"/.test(filter)&&/id="shadowMastery"/.test(filter));
pass('filter row excludes speaker filter',!/shadowSpeaker|All speakers/i.test(filter));
pass('queue and load-library controls are icon-only',/data-shadow-queue-toggle/.test(filter)&&/data-shadow-connect-root/.test(filter)&&!/>\s*(Daily queue|Load shared library|Load library)\s*</i.test(filter));
const card=block('function shadowDialogCardHtml','function shadowUnifiedPageHtml');
pass('dialog card has exactly four canonical rows',count(/class="shadow-dialog-row/g,card)===4);
pass('subtitle is directly editable without edit button',/contenteditable="true"/.test(card)&&/data-shadow-transcript-edit/.test(card)&&!/data-shadow-edit-transcript/.test(card));
pass('last two rows are collapsible',count(/data-shadow-collapsible/g,card)===2&&/\[data-shadow-collapsible\]\[hidden\]\{display:none!important\}/.test(s));
pass('source player has required controls',/data-shadow-player-bar="source"/.test(card)&&/data-shadow-speed-cycle/.test(s)&&/data-shadow-audio-toggle/.test(s)&&/data-shadow-seek/.test(s)&&/data-shadow-mute-toggle/.test(s)&&/data-shadow-loop-toggle/.test(s)&&/data-shadow-compare/.test(s));
pass('recording row supports record pause resume and stop',/data-shadow-record-toggle/.test(card)&&/data-shadow-record-stop/.test(card)&&/state==='recording'\?'Ⅱ':state==='paused'\?'▶':'●'/.test(s)&&/Pause recording/.test(s)&&/Resume recording/.test(s));
pass('confidence stars are cumulative',/Number\(button\.getAttribute\('data-shadow-rating'\)\)<=shadowUi\.rating/.test(s));
pass('one-open-dialog logic is canonical',/shadowUi\.expandedDialogId&&shadowUi\.expandedDialogId!==id/.test(s)&&/row\.hidden=!active/.test(s));
pass('daily queue is the default filter',/queueOnly:true/.test(s));
pass('transcript corrections use a dedicated synced key',/const SHADOW_CORRECTIONS_KEY='lifeos_shadowing_transcript_corrections_v1'/.test(s)&&/key:\s*["']lifeos_shadowing_transcript_corrections_v1["']/.test(s));
pass('transcript correction survives manifest refresh',/shadowCorrections\(\)/.test(s)&&/saveShadowCorrections/.test(s)&&/function shadowTranscript\(dialog\)/.test(s));
const page=block('function shadowUnifiedPageHtml','function shadowSetAttemptControlsAvailable');
pass('unified page contains no guide-text panel',/shadowProgressStripHtml\(\)/.test(page)&&/shadowFilterRowHtml\(\)/.test(page)&&!/Shared LifeOS folder|Due reviews first|not a practice cap|guide/i.test(page));
pass('Escape stability repair remains present',/if\(!wasActive\)return false/.test(s)&&/if\(state\.section==='ideal-day'\)renderIdealDay\(\)/.test(s));
pass('release note and guide metadata updated',/v2\.14\.54/.test(s)&&/Unified Shadowing practice workspace/.test(s)&&/four-row dialog cards/.test(s));
console.log('LifeOS v2.14.54 unified Shadowing validation passed.');
