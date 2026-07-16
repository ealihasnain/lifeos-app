const fs = require('fs');
const path = process.argv[2];
if (!path || !fs.existsSync(path)) {
  console.error('ERROR: HTML path missing.');
  process.exit(1);
}
const html = fs.readFileSync(path, 'utf8');
const checks = [
  ['v2.14.51 title', /<title>LifeOS v2\.14\.51<\/title>/],
  ['canonical shared-root status API', /window\.lifeosSharedRootStatus\s*=\s*async function/],
  ['canonical shared-root read API', /window\.lifeosSharedRootReadFile\s*=\s*async function/],
  ['canonical shared-root blob writer', /window\.lifeosSharedRootWriteBlob\s*=\s*async function/],
  ['Android shared read via exported bridge', /nativeStorageCall\("readBase64File"/],
  ['Android shared write via exported bridge', /nativeStorageCall\("writeBase64File"/],
  ['Shadowing shared blob resolver', /async function shadowReadSharedRootBlob\(/],
  ['Shadowing source uses shared-root resolver', /return shadowReadSharedRootBlob\(relative,false\)/],
  ['Shadowing recording uses shared-root writer', /window\.lifeosSharedRootWriteBlob\(relativePath,blob/],
  ['direct Load shared library onclick', /id="shadowConnectLifeOSFolderBtn"[^>]+onclick="return shadowManualLoadSharedLibrary\(event\)"[^>]*>Load shared library<\/button>/],
  ['manual retry handler', /async function shadowManualLoadSharedLibrary\(event\)/],
  ['stale loading force recovery', /loadConnectedShadowingLibrary\(silent=false,rootOverride=null,force=false\)/],
  ['v2.14.51 changelog', /version:'v2\.14\.51'/],
  ['v2.14.51 guide', /Shadowing shared-root loading/],
];
let failed = false;
for (const [label, regex] of checks) {
  if (!regex.test(html)) {
    console.error(`ERROR: Missing ${label}.`);
    failed = true;
  }
}
const shadowStart = html.indexOf('/* v2.14.44 — Communication Shadowing master-folder integration */');
const shadowEnd = html.indexOf('function renderCommunication()', shadowStart);
if (shadowStart < 0 || shadowEnd < 0) {
  console.error('ERROR: Shadowing implementation bounds were not found.');
  failed = true;
} else {
  const shadow = html.slice(shadowStart, shadowEnd);
  const forbidden = [
    "typeof nativeStorageCall!=='function'",
    "nativeStorageCall('readBase64File'",
    "nativeStorageCall('writeBase64File'",
  ];
  for (const token of forbidden) {
    if (shadow.includes(token)) {
      console.error(`ERROR: Shadowing still depends on private native helper: ${token}`);
      failed = true;
    }
  }
}
if (failed) process.exit(1);
console.log('LifeOS v2.14.51 Shadowing shared-root contract validation passed.');
