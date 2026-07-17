const fs=require('fs');const p=process.argv[2];if(!p)throw new Error('HTML path required');const s=fs.readFileSync(p,'utf8');
const checks=[
 ['four facts tabs',"const CAREER_FACT_TABS=['Sales','Operations','Planning & Support','Custom']"],
 ['facts store','lifeos_career_facts_ui_v1'],
 ['tag count menu','career-fact-tag-menu'],
 ['title-only muted cards','career-fact-card.untagged'],
 ['quick add','careerQuickAddSave'],
 ['inline edit','careerInlineFactSave'],
 ['link drawer','careerSaveFactLinks'],
 ['shadow filters force all','if(hasFilter)shadowUi.queueOnly=false'],
 ['desktop filter alignment','margin-left:314px!important'],
 ['release metadata','v2.14.60']
];let bad=[];for(const [n,x] of checks)if(!s.includes(x))bad.push(n);if(bad.length){console.error('FAILED: '+bad.join(', '));process.exit(1)}console.log('Professional facts / filter alignment validation passed.');