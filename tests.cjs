const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');let code=fs.readFileSync('dist/app.js','utf8');code=code.slice(0,code.indexOf("document.querySelectorAll('nav button').forEach(b=>b.onclick"));const context={localStorage:{getItem:()=>null},document:{querySelector:s=>({value:s==='#from'?'2026-01-01':'2026-12-31'})}};vm.createContext(context);vm.runInContext(code,context);vm.runInContext(`
const sample={id:'1',department:'Test',hire_date:'2025-01-01',exit_date:'',scheduled_days:'200',absent_days:'10',engagement:'4',enps:'10',training_hours:'20',performance:'4'};
if(validate([sample]).errors.length)throw Error('Valid row rejected');
if(validate([sample,sample]).errors.length!==1)throw Error('Duplicate missed');
if(!validate([{...sample,engagement:''}]).errors.length)throw Error('Missing value missed');
if(!validate([{...sample,hire_date:'2026-02-30'}]).errors.length)throw Error('Invalid date missed');
if(!validate([{...sample,absent_days:'201'}]).errors.length)throw Error('Invalid absence missed');
let m=metrics(validate([sample]).out);if(m.absence!==5||m.head!==1||m.enps!==100||m.training!==20||m.turnover!==0)throw Error('KPI mismatch');
if(metrics([]).absence!==null)throw Error('Empty population');
let text=csv([{...sample,department:'Sales, "Europe"'}]);let parsed=parseCSV(text);if(parsed[0].department!=='Sales, "Europe"')throw Error('CSV round trip');
`,context);console.log('Passed: valid records, duplicates, missing values, dates, coherence, KPI formulas, empty population, CSV round trip.');
