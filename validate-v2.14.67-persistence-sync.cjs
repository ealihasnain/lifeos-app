'use strict';
const fs=require('fs');
const file=process.argv[2];
if(!file||!fs.existsSync(file)){console.error('Usage: node validate-v2.14.67-persistence-sync.cjs <html>');process.exit(1)}
const h=fs.readFileSync(file,'utf8');
const failures=[];
function need(re,label){if(!(re instanceof RegExp?re.test(h):h.includes(re)))failures.push(label)}
function forbid(re,label){if(re instanceof RegExp?re.test(h):h.includes(re))failures.push(label)}
need(/<title>LifeOS v2\.14\.67<\/title>/,'title is not v2.14.67');
need("const APP_VERSION='2.14.67';",'APP_VERSION is not 2.14.67');
need("uiPreferences:'lifeos_ui_preferences_v1'",'synchronized UI preference key missing');
need("pinnedTaskFilter:'lifeos_pinned_task_filter_v2'",'pinned filter key missing from K');
need("planProjectCollapse:'lifeos_plan_project_collapse_state_v1'",'plan collapse key missing from K');
need(/function planDurableSetLog\([^)]*\)[\s\S]{0,500}lifeosFlushPendingWrites/,'Plan durable log flush missing');
need(/planDurableSetLog\(date,logId,patch\)/,'Plan parent progress does not use durable write');
need(/window\.lifeosPlanPersistenceDiagnostics/,'Plan persistence diagnostics missing');
need(/function lifeosWriteUiPreferencesNow\(/,'UI preference writer missing');
need(/function lifeosHydrateUiPreferences\(/,'UI preference hydration missing');
need(/lifeosPersistIdealDayFilters\(kind==='text'\?360:120\)/,'Ideal Day filter handlers are not persisted');
need(/lifeosPersistLearningFilters/,'Learning filter persistence missing');
need(/STORE\.setItem\(PINNED_FILTER_STORAGE/,'Pinned filter bypasses canonical STORE');
need(/const raw=STORE\.getItem\(STORE_KEY\)/,'Plan collapse reader bypasses canonical STORE');
need(/STORE\.setItem\(STORE_KEY/,'Plan collapse writer bypasses canonical STORE');
need(/dirtyKeyTimes/,'per-store dirty timestamps missing');
need(/storeMeta/,'master store metadata missing');
need(/automaticSameLineageMerge:\s*true/,'automatic same-lineage merge metadata missing');
need(/concurrentLocalWriteProtection:\s*true/,'concurrent local-write protection metadata missing');
need(/currentHashes\[entry\.id\] !== localSnapshotHashes\[entry\.id\][\s\S]{0,800}masterMergeStoreValues\(currentBeforeApply\[entry\.id\]/,'concurrent edits are not merged before follow-up write');
need(/scheduleMasterWrite\("concurrent-local-change",\s*140\)/,'concurrent follow-up write missing');
need(/masterMergeStoreValues\(localData\[id\], remoteData\[id\], id, mergeOptions\)/,'automatic overlapping-store merge missing');
need(/mergeMasterTasks\(meta\.taskBase \|\| \[\], localData\.tasks, remoteData\.tasks, mergeOptions\)/,'automatic task merge missing');
for(const key of ['lifeos_ui_preferences_v1','lifeos_pinned_task_filter_v2','lifeos_plan_project_collapse_state_v1','lifeos_finance_tax_slabs_v1','lifeos_shadowing_dialogs_v1','lifeos_shadowing_progress_v1']) need(key,'master manifest coverage missing: '+key);
need(/window\.lifeosMasterSyncDiagnostics/,'master-sync diagnostics missing');
need(/dirty:\s*concurrentDirtyKeys\.length > 0/,'verified writes do not establish an immediate baseline');
forbid(/Automatic write stopped; choose which copy to keep\./,'old same-lineage manual conflict path still present');
forbid(/"lifeos_pinned_task_filter_v2",\s*\n\s*"lifeos_plan_project_collapse_state_v1"/,'pinned/collapse preferences remain excluded from master sync');
if(failures.length){console.error('LifeOS v2.14.67 persistence/sync validation failed:');failures.forEach(x=>console.error('- '+x));process.exit(1)}
console.log('PASS: durable Plan progress, synchronized filters/preferences, automatic same-master reconciliation, concurrent-edit protection and expanded master coverage.');
