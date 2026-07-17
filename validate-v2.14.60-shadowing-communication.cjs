const fs=require('fs');const s=fs.readFileSync('index.html','utf8');function ok(x,m){if(!x)throw new Error(m)}
ok(s.includes('.shadow-list{position:relative;z-index:1;display:block'),'Shadow list is not block flow');
ok(s.includes("if(key==='new')return attempts===0"),'New mastery logic missing');
ok(s.includes("if(key==='practiced')return attempts>0"),'Practiced mastery logic missing');
ok(s.includes("if(key==='practicing')return attempts>0&&level==='practicing'"),'Practicing mastery logic missing');
ok(s.includes("best===Number(star[1])"),'Exact-star mastery logic missing');
ok(!s.includes('>Dashboard</button><button class=\"comm-subtab'),'Dashboard tab still present in canonical Communication renderer');
ok(s.includes("st.submodule==='dashboard'"),'Legacy dashboard redirect missing');
ok(s.includes('.communication-wrap.v21392 .comm-icon-btn.primary{background:var(--green)!important'),'Record & Review palette normalization missing');
console.log('v2.14.60 Shadowing and Communication checks passed.');