const fs = require('fs');
const path = process.argv[2];
if (!path || !fs.existsSync(path)) {
  console.error('Usage: node validate-v2.14.56-professional-resume.cjs <html>');
  process.exit(1);
}
const html = fs.readFileSync(path, 'utf8');
const failures = [];
const requireText = (needle, label) => { if (!html.includes(needle)) failures.push(`Missing ${label}: ${needle}`); };
requireText('LifeOS v2.14.56', 'version');
requireText("K.careerResumeConfig='lifeos_career_resume_config_v1'", 'resume settings key');
requireText("id:'careerResumeConfig'", 'storage manifest registration');
requireText("['resume_master','Master Resume','Master']", 'Master Resume variant');
requireText("['resume_sales','Sales & Commercial','Sales & Commercial']", 'Sales variant');
requireText("['resume_operations','Operations & Transformation','Operations & Transformation']", 'Operations variant');
requireText("['resume_planning','Planning, Deployment & Strategy','Planning, Deployment & Strategy']", 'Planning variant');
requireText("layout:'single'", 'single-column default');
requireText("variant.layout==='two'", 'two-column support');
requireText('resume-two-column', 'two-column layout CSS');
requireText('resume-toolbar-actions', 'four-control toolbar');
requireText("Resume variants", 'variant drawer action');
requireText("Search professional database", 'search drawer action');
requireText("title=\"Export\"", 'export drawer action');
requireText('resumeTextExport', 'resume text export');
requireText('resumeSearchDataset', 'cross-database search');
requireText("title:'Professional Database resume canvas'", 'User Guide update');
requireText("version:'v2.14.56'", 'Change Log entry');
requireText('openCareerOpportunityModal', 'canonical opportunity editor');
if (html.includes('openOpportunityModal')) failures.push('Obsolete openOpportunityModal reference remains.');

const matches = [...html.matchAll(/window\.renderCareerDatabase\s*=\s*function\s*\(\)\s*\{/g)];
if (!matches.length) failures.push('No renderCareerDatabase implementation found.');
else {
  const start = matches[matches.length - 1].index;
  const endMarker = "if(typeof state!=='undefined'&&state.section==='professional-db')";
  const end = html.indexOf(endMarker, start);
  const finalRenderer = html.slice(start, end > start ? end : start + 5000);
  if (!finalRenderer.includes('resume-shell')) failures.push('Final Career renderer does not render the resume shell.');
  if (!finalRenderer.includes('resumePaperHtml')) failures.push('Final Career renderer does not render the resume paper.');
  if (/career-tabs|careerTabHtml|career-kpi|career-hero/.test(finalRenderer)) failures.push('Final Career renderer still renders legacy tab/dashboard UI.');
}

const toolbarFn = html.match(/function resumeToolbarHtml\(variant\)\{([\s\S]*?)\n\}/);
if (!toolbarFn) failures.push('resumeToolbarHtml not found.');
else {
  const count = (toolbarFn[1].match(/resume-icon-btn/g) || []).length;
  if (count !== 4) failures.push(`Expected exactly 4 permanent toolbar controls, found ${count}.`);
}

const sections = ['summary','skills','experience','projects','education','awards','development'];
for (const s of sections) {
  if (!html.includes(`'${s}'`)) failures.push(`Section marker missing: ${s}`);
}

if (failures.length) {
  console.error('Professional resume validation failed:');
  failures.forEach(x => console.error('- ' + x));
  process.exit(1);
}
console.log('Professional resume validation passed.');
console.log('Validated named variants, layouts, one-page renderer, toolbar, drawers, export, guide/changelog, and canonical editors.');
