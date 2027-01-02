const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const html=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
const code=html.match(/<script id="core">([\s\S]*?)<\/script>/)[1];
const ctx=vm.createContext({crypto:require('node:crypto').webcrypto});
const C=vm.runInContext(code+'\nKadrCore',ctx);
test('demo has valid characters and three scenes',()=>{const d=C.demo();assert.equal(d.scenes.length,3);assert.equal(d.characters.length,2);assert.equal(C.normalize(d).scenes.length,3)});
test('prompt includes character reference, duration, exact dialogue and audio policy',()=>{const d=C.demo(),p=C.prompt(d,d.scenes[1]);assert.match(p,/@image_1/);assert.match(p,/@image_2/);assert.match(p,/15 seconds/);assert.match(p,/Belgeler yanında mı\?/);assert.match(p,/no music/);assert.match(p,/FACE \/ IDENTITY LOCK/)});
test('first complete scene passes checks',()=>{const d=C.demo();assert.ok(C.checks(d,d.scenes[0]).every(x=>x.ok))});
test('matching adjacent states pass; mismatched state generates warning',()=>{const d=C.demo();assert.equal(C.checks(d,d.scenes[1]).find(x=>x.code==='match').ok,true);d.scenes[1].start='Wrong position';assert.equal(C.checks(d,d.scenes[1]).find(x=>x.code==='match').ok,false)});
test('incomplete scenes flag action, camera and states',()=>{const d=C.demo();const bad=C.checks(d,d.scenes[2]).filter(x=>!x.ok).map(x=>x.code);assert.ok(bad.includes('action'));assert.ok(bad.includes('camera'));assert.ok(bad.includes('state'))});
test('malformed imports and duplicate IDs are rejected',()=>{assert.throws(()=>C.normalize({}));const d=C.demo();d.characters.push({...d.characters[0]});assert.throws(()=>C.normalize(d),/Duplicate/)});
test('import normalizes invalid cast and duration',()=>{const d=C.demo();d.scenes[0].cast=['c1','c1','missing'];d.scenes[0].duration=9999;const n=C.normalize(d);assert.equal(n.scenes[0].cast.join(','),'c1');assert.equal(n.scenes[0].duration,600)});
test('prompt pack contains all scenes',()=>{const d=C.demo();const p=C.pack(d);assert.match(p,/Scene 1/);assert.match(p,/Scene 3/);assert.match(p,/MIDNIGHT COURIER/)});
test('legacy project migrates into workspace without losing scene or character content',()=>{const old=C.demo();delete old.issues;for(const k of ['promptProfile','creditMode','creditRate','creditAttempts','creditBalance'])delete old.project[k];const w=C.makeWorkspace(old);assert.equal(w.schemaVersion,2);assert.equal(w.projects[0].data.project.name,old.project.name);assert.equal(w.projects[0].data.scenes[1].dialogue,old.scenes[1].dialogue);assert.equal(w.projects[0].data.characters[0].identity,old.characters[0].identity);assert.equal(w.projects[0].data.scenes[0].dialogueState,'auto');assert.equal(w.projects[0].data.issues.length,0)});
test('workspace roundtrip keeps distinct projects and active selection',()=>{const a=C.makeWorkspace(C.demo()),b=C.makeWorkspace(C.blank());a.projects.push(b.projects[0]);a.activeId=b.activeId;const n=C.normalizeWorkspace(JSON.parse(JSON.stringify(a)));assert.equal(n.projects.length,2);assert.equal(n.activeId,b.activeId);assert.equal(n.projects[0].data.scenes.length,3);assert.equal(n.projects[1].data.scenes.length,0);assert.throws(()=>C.normalizeWorkspace({...a,projects:[a.projects[0],a.projects[0]]}),/Invalid/)});
test('issue log and resolution history survive project export/import',()=>{const d=C.demo(),i=C.newIssue(d.scenes[0].id);i.title='Lighting';i.correction='Match previous lighting';i.status='resolved';i.history.push({at:i.created,event:'resolved',note:i.correction});d.issues.push(i);const n=C.normalize(JSON.parse(JSON.stringify(d)));assert.equal(n.issues[0].sceneId,d.scenes[0].id);assert.equal(n.issues[0].status,'resolved');assert.equal(n.issues[0].history[1].note,i.correction)});
test('per-generation and per-second credit estimates use duration and attempts',()=>{const d=C.demo();Object.assign(d.project,{creditMode:'generation',creditRate:'180',creditAttempts:'2',creditBalance:'2000'});assert.equal(C.estimate(d).total,1080);assert.equal(C.estimate(d).remaining,920);Object.assign(d.project,{creditMode:'second',creditRate:'4'});assert.equal(C.estimate(d).total,360);assert.equal(C.estimate(d).rows[0].credits,120);d.project.creditBalance='';assert.equal(C.estimate(d).remaining,null)});
test('model selection and explicit prompt profiles preserve exact dialogue',()=>{const d=C.demo();for(const [name,profile] of [['Seedance 2.5','seedance'],['Kling','kling'],['Happy Wan','happywan'],['Other','generic']]){d.project.model=name;assert.equal(C.profileFor(d.project),profile);assert.match(C.prompt(d,d.scenes[1]),new RegExp('MODEL PROMPT PROFILE: '+profile.toUpperCase()));assert.match(C.prompt(d,d.scenes[1]),/Belgeler yanında mı\?/)}d.project.promptProfile='kling';assert.equal(C.profileFor(d.project),'kling')});
test('pending dialog warns instead of treating it as a silent scene',()=>{const d=C.demo(),s=d.scenes[0];s.dialogueState='pending';assert.match(C.prompt(d,s),/APPROVED DIALOGUE PENDING/);assert.ok(C.checks(d,s).some(x=>x.code==='dialogue'&&!x.ok));s.dialogueState='none';assert.match(C.prompt(d,s),/No spoken dialogue/);assert.ok(!C.checks(d,s).some(x=>x.code==='dialogue'));});
test('Russian interface translates every existing UI key, including dynamic messages',()=>{
 const source=html.slice(html.indexOf('const translations='),html.indexOf('const $=id=>'));
 const ctx=vm.createContext({localStorage:{getItem:()=> 'ru'}});
 const result=vm.runInContext(source+'\n({translations,russian,lang,locale:locale(),labels:Object.keys(translations).map(k=>[k,t(k)])})',ctx);
 assert.equal(result.lang,'ru');assert.equal(result.locale,'ru-RU');
 for(const [key,label] of result.labels){assert.ok(result.russian[key]||result.translations[key][2], 'Missing Russian: '+key);assert.ok(/[А-Яа-яЁё]/.test(label)||['fps'].includes(key), 'Not Russian: '+key)}
 assert.match(html,/<option value="ru">RU<\/option>/);
});
test('language selection restores Uzbek, English and Russian and defaults safely',()=>{
 const source=html.slice(html.indexOf('const translations='),html.indexOf('const $=id=>'));
 for(const [saved,code,expected] of [['uz','uz','Sahnalar'],['en','en','Scenes'],['ru','ru','Сцены'],['unknown','uz','Sahnalar'],[null,'uz','Sahnalar']]){
  const r=vm.runInNewContext(source+'\n({lang,label:t("scenes")})',{localStorage:{getItem:()=>saved}});assert.equal(r.lang,code);assert.equal(r.label,expected);
 }
});
