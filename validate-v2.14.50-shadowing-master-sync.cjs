const fs=require('fs');
const path=process.argv[2];
if(!path||!fs.existsSync(path)){console.error('ERROR: HTML missing');process.exit(1)}
const s=fs.readFileSync(path,'utf8');
const required=[
  'LifeOS v2.14.50',
  'shadowConnectDesktopFolderAndLoad',
  'lifeosBindDesktopRootFolderHandle',
  'lifeosGetDesktopRootFolderHandle',
  'shadowConnectLifeOSFolderBtn',
  'data-shadow-connect-root',
  'lifeos_shadowing_desktop_root_v1',
  "showDirectoryPicker({mode:'readwrite',id:'lifeos-root'})",
  'Shadowing/manifest.json',
  'shadowing_recordings',
  'shadowMirrorAttemptStorage',
  'lifeos_shadowing_attempts_v1',
  'lifeos_shadowing_settings_v1',
  'window.shadowConnectDesktopFolderAndLoad=shadowConnectDesktopFolderAndLoad'
];
for(const x of required){if(!s.includes(x)){console.error('ERROR: Missing Shadowing/master-sync contract:',x);process.exit(1)}}
const canonical=(s.match(/function renderCommunication\s*\(/g)||[]).length;
if(canonical!==1){console.error('ERROR: Expected one canonical renderCommunication, found',canonical);process.exit(1)}
const connectorButtons=(s.match(/data-shadow-connect-root/g)||[]).length;
if(connectorButtons<3){console.error('ERROR: Expected canonical connector marker in handler, Retry and Library button. Found',connectorButtons);process.exit(1)}
const privateLeakPatterns=[
  /typeof loadHandle===['"]function['"]/, /typeof storeHandle===['"]function['"]/, /typeof handlePermission===['"]function['"]/
];
for(const re of privateLeakPatterns){if(re.test(s)){console.error('ERROR: Shadowing still depends on a private master-sync helper:',re);process.exit(1)}}
if(!/id:\s*['"]shadowingAttempts['"][\s\S]*?key:\s*['"]lifeos_shadowing_attempts_v1['"]/.test(s)){
  console.error('ERROR: Shadowing attempts are not included in MASTER_EXTRA_STORES');process.exit(1);
}
if(!/id:\s*['"]shadowingSettings['"][\s\S]*?key:\s*['"]lifeos_shadowing_settings_v1['"]/.test(s)){
  console.error('ERROR: Shadowing settings are not included in MASTER_EXTRA_STORES');process.exit(1);
}

const connectMatch=s.match(/async function shadowConnectDesktopFolderAndLoad\(\)\{([\s\S]*?)\n\}/);
if(!connectMatch){console.error('ERROR: Connector function body missing');process.exit(1)}
const connectBody=connectMatch[1];
const firstAwait=(connectBody.match(/await\s+([^;\n]+)/)||[])[1]||'';
if(!firstAwait.includes('window.showDirectoryPicker')){
  console.error('ERROR: showDirectoryPicker is not the first awaited connector operation:',firstAwait);process.exit(1);
}
if(/openSafetyModal|createLifeOSExportImportFolder/.test(connectBody)){
  console.error('ERROR: Shadowing connector still routes through Backup & restore');process.exit(1);
}
if(/id="shadowConnectLifeOSFolderBtn"[^>]*onclick=/.test(s)){
  console.error('ERROR: Canonical Shadowing button still has an inline onclick fallback');process.exit(1);
}

console.log('LifeOS v2.14.50 shared-root, Shadowing and master-sync contract OK');
