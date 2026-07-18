const fs=require('fs');
const p=process.argv[2];
if(!p||!fs.existsSync(p)){console.error('Usage: node validate-v2.14.67-professional-resume.cjs <html>');process.exit(1)}
const h=fs.readFileSync(p,'utf8'),f=[];
const need=(s,l)=>{if(!h.includes(s))f.push('Missing '+l+': '+s)};
need('LifeOS v2.14.67','version');
need("K.careerResumeConfig='lifeos_career_resume_config_v1'",'resume settings key');
need("['resume_master','Master Resume','Master']",'Master Resume variant');
need("['resume_operations','Operations & Transformation','Operations & Transformation']",'Operations variant');
need('.resume-toolbar{position:relative;top:auto','toolbar normal-flow placement');
need('window.resumePrintExact=function()','exact print function');
need("onclick=\"resumePrintExact()\">Print / PDF",'print action wiring');
need("const clone=paper.cloneNode(true)",'live resume cloning');
need("clone.querySelectorAll('[contenteditable]')",'text-preserving print cleanup');
need('@page{size:A4;margin:0}','A4 print setup');
need('width:210mm!important','A4 clone width');
need('resumePaperHtml','resume renderer');
need('resume-toolbar-actions','toolbar actions');
if(/\.resume-toolbar\{position:sticky/.test(h))f.push('Old sticky resume toolbar remains.');
if(f.length){console.error('Professional resume validation failed:');f.forEach(x=>console.error('- '+x));process.exit(1)}
console.log('Professional resume validation passed.');
console.log('Validated normal-flow toolbar and dedicated live-resume A4 print clone.');
