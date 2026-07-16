const fs=require('fs'), vm=require('vm');
const file=process.argv[2];
if(!file)throw new Error('HTML path required');
const s=fs.readFileSync(file,'utf8');
function req(label,re){if(!re.test(s))throw new Error('FAIL: '+label);console.log('PASS:',label)}
req('version marker',/LifeOS v2\.14\.52/);
req('single canonical manual handler',/(?:async\s+)?function\s+shadowManualLoadSharedLibrary\s*\(/);
req('direct DOM wiring',/function\s+shadowWireLibraryControls\s*\(\)[\s\S]*button\.onclick=shadowManualLoadSharedLibrary/);
req('manual permission request',/shadowManualLoadSharedLibrary[\s\S]*lifeosSharedRootStatus\(true\)/);
req('manual forced load',/shadowManualLoadSharedLibrary[\s\S]*loadConnectedShadowingLibrary\(false,null,true,true\)/);
req('auto uses canonical loader',/async function shadowEnsureConnectedLibrary\(force=false\)[\s\S]*return loadConnectedShadowingLibrary\(true,null,!!force,false\)/);
const auto=s.slice(s.indexOf('async function shadowEnsureConnectedLibrary'),s.indexOf('async function importShadowingPackage'));
if(/shadowDesktopRootHandle/.test(auto))throw new Error('FAIL: auto loader still depends on obsolete Shadowing-only handle');
console.log('PASS: auto loader has no obsolete Shadowing-only handle gate');
if(/data-shadow-connect-root onclick=/.test(s))throw new Error('FAIL: duplicate inline connect handler remains');
console.log('PASS: no duplicate inline connect handler');
req('stale busy lock timeout',/shadowManualLoadBusy&&now-shadowManualLoadStartedAt<20000/);
req('visible status update before async read',/shadowLibraryState=\{status:'loading'[\s\S]*shadowRenderLibraryStatusOnly\(\)/);
console.log('Shadowing deterministic loader validation passed.');
