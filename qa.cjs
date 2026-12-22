const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const storage = new Map();
let quizChoice = null;
const nodes = new Map();
const node = id => {
  if (!nodes.has(id)) nodes.set(id, { innerHTML:'', textContent:'', value:'', focus(){}, setAttribute(){}, classList:{toggle(){},contains(){return false}} });
  return nodes.get(id);
};
const sandbox = {
  console, assert, Date, setQuizAnswer:value=>{quizChoice={value:String(value)}}, setInput:(id,value)=>{node(id).value=value}, setTimeout:()=>1, clearTimeout(){}, confirm:()=>true,
  localStorage:{getItem:k=>storage.get(k) || null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)},
  document:{createElement:()=>({}), head:{appendChild(){},append(){}}, documentElement:{dataset:{}}, getElementById:node, querySelector:selector=>selector.includes("quiz-")?quizChoice:null, addEventListener(){}, activeElement:null},
  location:{hash:'',search:'',pathname:'/',replace(){}}, history:{pushState(){}},
  URL, URLSearchParams, Blob, FormData:class { constructor(data){this.data=data||{}} get(key){return this.data[key]} entries(){return Object.entries(this.data)[Symbol.iterator]()} [Symbol.iterator](){return this.entries()} }, scrollTo(){}, addEventListener(){}, navigator:{}
};
sandbox.window=sandbox;
vm.createContext(sandbox);
for (const file of ['app.js','student.js','community.js','admin.js','curriculum.js','enrollments.js','student-support.js','gamification.js','study-groups.js','referrals.js','inbox.js','onboarding.js','plans.js','login.js','public-topstrip.js']) {
  vm.runInContext(fs.readFileSync(path.join(__dirname,file),'utf8'),sandbox,{filename:file});
}
vm.runInContext(`
register('plans','Meu plano',s=>Plans.render(s));register('admin-plans','Planos e solicitações',s=>Plans.renderAdmin(s));register('inbox','Caixa de entrada',s=>Inbox.render(s));register('admin-priority-inbox','Caixa de entrada prioritária',s=>Inbox.renderAdmin(s));register('study-groups','Grupos de estudo',s=>StudyGroups.render(s));
 register('referrals','Indicações',s=>Referrals.render(s));
 register('admin-referrals','Programa de indicações',s=>Referrals.renderAdmin(s));
 let result=[];
 for (const [id, route] of routes) {
   navigate(id);
   const html=document.getElementById('app').innerHTML;
   if(!html.includes('id="content"') || html.includes('undefined') || html.length<250) throw Error('Tela incompleta: '+id);
   result.push(id);
 }
 for(const [role,menu] of Object.entries(groups)) {
   for(const [group,items] of menu) for(const [id] of items) {
     if(!routes.has(id)) throw Error('Destino ausente '+id);
   }
 }
 save();
 globalThis.result=result;
`,sandbox);
assert(sandbox.result.length>=40);
assert.equal(new Set(sandbox.result).size,sandbox.result.length);
assert(storage.size===1);
console.log('Rotas renderizadas:',sandbox.result.length,sandbox.result.join(', '));

vm.runInContext(`
  studentActions.open('sql',10);
  studentActions.finish();
  assert.equal(state.route,'practice');
  assert.equal(Boolean(state.student.completed['sql:10']),false);
  setQuizAnswer(1); studentActions.answer(0);
  setQuizAnswer(0); studentActions.answer(0);
  setQuizAnswer(1); studentActions.answer(1);
  assert.equal(state.activity.filter(x=>x.event==='practice_complete').length,1);
  assert.equal(state.student.mastered[0],true);
  assert.equal(state.student.mastered[1],true);
  studentActions.returnLesson(); studentActions.finish();
  assert.equal(state.student.completed['sql:10'],true);
  studentActions.undoFinish();assert.equal(Boolean(state.student.completed['sql:10']),false);
  studentActions.finish();
  assert.equal(state.student.completed['sql:10'],true);
  studentActions.discussion('Junções que duplicam linhas','sql',10);
  setInput('ql','Junções que duplicam linhas');setInput('qt','Teste integrado: como contar cada pedido?');setInput('qb','Quero confirmar a soma por chave de pedido.');
  const before=state.questions.length;
  Community.createQuestion();
  const question=state.questions.find(q=>q.title==='Teste integrado: como contar cada pedido?');
  assert(question);assert.equal(question.lessonIndex,10);assert.equal(state.questions.length,before+1);
  Community.createQuestion();assert.equal(state.questions.length,before+1);
  Community.returnLesson(question.id);
  assert.equal(state.student.lesson,10);
  navigate('admin-inbox');ForgeAdmin.assign(question.id);
  ForgeAdmin.respond({preventDefault(){},target:{reply:'Agrupe pela chave antes de agregar.'}},question.id);
  assert.equal(question.status,'Respondida');
  navigate('questions');Community.openQuestion(question.id);
  assert(Community.unreadCount()>=1);
  Community.resolve(question.id);assert.equal(question.status,'Resolvida');
  Community.returnLesson(question.id);assert.equal(state.student.lesson,10);assert.equal(state.route,'lesson');
  assert.equal(state.activity.filter(x=>x.event==='question_create'&&x.questionId===question.id).length,1);
  assert(state.activity.some(x=>x.event==='question_resolve'&&x.questionId===question.id));
  assert(ForgeAdmin.coreMetrics().returned>=1);
  navigate('connections');Community.togglePeer();setInput('pf','Compare dois pedidos com o mesmo valor e agrupe pela chave.');Community.peerReview();Community.peerReview();
  assert.equal(state.activity.filter(x=>x.event==='peer_review').length,1);
  navigate('projects');setInput('project-title','Conferência de pedidos');setInput('project-desc','Regra de receita por chave de pedido.');studentActions.project();
  const project=state.student.projects[0];studentActions.shareProject(project.id);studentActions.shareProject(project.id);
  assert.equal(state.community.posts.filter(x=>x.projectId===project.id).length,1);
  state.search='Junções';navigate('search');
  assert(document.getElementById('app').innerHTML.includes('Junções que duplicam linhas'));
  assert(studentActions.searchContent('Junções').some(x=>x.route==='lesson'));
  save();
  console.log('Core loop integrado: prática, pergunta única, resposta, confirmação, retorno exato, revisão, projeto e busca.');
`,sandbox);

const qaStore = new Map();
const isolated = {
 ...sandbox, window:null,
 location:{hash:'',search:'?qa=1',pathname:'/',replace(){}},
 sessionStorage:{getItem:k=>qaStore.get(k)||null,setItem:(k,v)=>qaStore.set(k,v),removeItem:k=>qaStore.delete(k)}
};
isolated.window=isolated;
vm.createContext(isolated);
vm.runInContext(fs.readFileSync(path.join(__dirname,'app.js'),'utf8'),isolated,{filename:'app.js'});
const original = storage.get('forge-learn-prototipo-v2');
vm.runInContext("state.activity.push({event:'qa_isolated'});save()",isolated);
assert.equal(storage.get('forge-learn-prototipo-v2'),original);
assert(qaStore.get('forge-learn-prototipo-v2').includes('qa_isolated'));
console.log('Dados da homologação isolados na sessão desta aba.');

vm.runInContext(`
 const modules=ForgeCurriculum.modulos, tracks=ForgeCurriculum.trilhas;
 assert.equal(modules.length,33);assert.equal(tracks.length,8);
 assert.equal(new Set(modules.map(m=>m.id)).size,33);
 assert.equal(modules.reduce((total,m)=>total+m.horas,0),360);
 const byModule=new Map(modules.map(m=>[m.id,m]));
 for(const track of tracks){let seen=new Set();let hours=0;for(const id of track.modulos){const m=byModule.get(id);assert(m);assert(!seen.has(id));assert(m.pre_requisitos.every(p=>seen.has(p)));seen.add(id);hours+=m.horas}assert.equal(hours,track.horas)}
 assert.equal(verifiedEnrollmentEvents({events:[]}).length,0);
 assert.equal(verifiedEnrollmentEvents({events:[{id:'test',displayName:'QA',course:'SQL',registeredAt:'2025-01-01',status:'confirmed',verified:true,publicConsent:false}]}).length,0);
 assert.equal(enrollmentInterval(()=>0),5000);assert.equal(enrollmentInterval(()=>0.99999999),30000);
 console.log('Currículo: 33 módulos, 8 percursos, 360h únicas; feed público vazio e intervalo 5 a 30 segundos verificados.');
`,sandbox);

vm.runInContext(`
 state.role='community';
 const xpBefore=state.gamification.ledger.length;
 track('post_create',{key:'qa-credit-unique',subject:'Teste'});
 track('post_create',{key:'qa-credit-unique',subject:'Teste'});
 assert.equal(state.gamification.ledger.length,xpBefore+1);
 assert.equal(state.gamification.ledger.at(-1).points,8);
 state.role='admin';track('post_create',{key:'qa-admin-credit'});
 assert.equal(state.gamification.ledger.length,xpBefore+1);
 state.role='community';navigate('leaderboard');
 assert(document.getElementById('app').innerHTML.includes('Ranking da comunidade'));
 state.sidebarCollapsed=true;refresh();assert(document.getElementById('app').innerHTML.includes('sidebar-collapsed'));
 console.log('XP idempotente, atividade administrativa excluída, ranking e menu retrátil verificados.');
`,sandbox);

vm.runInContext(`const previewRows=enrollmentPreviewRecords();assert.equal(previewRows.length,200);assert.equal(new Set(previewRows.map(r=>r.id)).size,200);assert.equal(new Set(previewRows.map(r=>r.name)).size,200);console.log('Prévia de matrículas: 200 nomes e IDs ilustrativos únicos.');`,sandbox);

vm.runInContext(`
 const testNow=Date.now(), first=ForgeTopstrip.current(testNow,()=>0.1);
 assert.equal(first.portraits.length,3);
 assert(first.expiresAt-testNow>=300000&&first.expiresAt-testNow<=1800000);
 assert.deepEqual(ForgeTopstrip.current(testNow+1000,()=>0.9),first);
 const rotated=ForgeTopstrip.current(first.expiresAt+1,()=>0.9);
 assert.notEqual(rotated.tracks.length,first.tracks.length);
 assert(rotated.portraits.every(id=>!first.portraits.includes(id)));
 assert.equal(new Set(rotated.tracks).size,rotated.tracks.length);
 assert(rotated.tracks.every(id=>id>=0&&id<ForgeCurriculum.trilhas.length));
 console.log('Faixa pública: mesma seleção entre recargas, rotação após 5–30 min e destaque de percursos existentes verificados.');
`,sandbox);
