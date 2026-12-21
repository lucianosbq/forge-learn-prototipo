/* Demonstração administrativa da Forge Learn. Dados e alterações ficam no navegador. */
(() => {
  const Admin = window.ForgeAdmin = {};
  const today = () => new Date().toLocaleDateString("pt-BR");
  const money = value => Number(value || 0).toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
  const status = text => '<span class="badge">'+esc(text)+'</span>';
  const label = (caption,name,value='',type='text',extra='') =>
    '<label class="field">'+esc(caption)+'<input name="'+name+'" type="'+type+'" value="'+esc(value)+'" '+extra+'></label>';
  const options = (caption,name,values,selected='') => '<label class="field">'+esc(caption)+'<select name="'+name+'">'+values.map(v=>'<option '+(String(v)===String(selected)?'selected':'')+'>'+esc(v)+'</option>').join('')+'</select></label>';
  const field = (caption,name,value='',extra='') => '<label class="field">'+esc(caption)+'<textarea name="'+name+'" rows="4" '+extra+'>'+esc(value)+'</textarea></label>';
  const form = (action,body,button) => '<form class="stack" onsubmit="ForgeAdmin.'+action+';return false">'+body+'<button class="btn primary" type="submit">'+esc(button)+'</button></form>';
  const empty = (heading,text) => '<div class="card"><h3>'+esc(heading)+'</h3><p class="muted">'+esc(text)+'</p></div>';
  const card = (heading,body,description='') => '<section class="card stack"><h2>'+esc(heading)+'</h2>'+ (description?'<p class="muted">'+esc(description)+'</p>':'')+body+'</section>';
  const metric = (name,value,sub='') => '<article class="card metric"><p class="muted">'+esc(name)+'</p><strong style="font-size:2rem">'+esc(value)+'</strong><small class="muted">'+esc(sub)+'</small></article>';
  const table = (head,rows) => '<div style="overflow-x:auto"><table class="table"><thead><tr>'+head.map(t=>'<th scope="col">'+esc(t)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
  const grid = html => '<div class="grid">'+html+'</div>';
  const row = html => '<div class="row">'+html+'</div>';
  const button = (name,action,primary=false) => act(name,'ForgeAdmin.'+action,primary?'primary':'');
  const qs = s => Array.isArray(s.questions)?s.questions:[];
  const groups = s => data(s).groups.map(g=>g.name);
  const nextId = a => Math.max(0,...a.map(x=>Number(x.id)||0))+1;
  const audit = (what,detail) => {const d=data();d.audit.unshift({date:new Date().toLocaleString('pt-BR'),what,detail});save();};
  const done = (what,detail) => {audit(what,detail);toast(what);refresh();};
  const filters = Object.create(null);
  const filter = (id,value) => {filters[id]=value;refresh();};
  Admin.filter=filter;
  function filterBox(id, caption, vals, initial='Todos') {
    const current=filters[id]||initial;
    return '<label class="field">'+esc(caption)+'<select onchange="ForgeAdmin.filter(\''+id+'\',this.value)">'+[initial,...vals.filter(v=>v!==initial)].map(v=>'<option '+(v===current?'selected':'')+'>'+esc(v)+'</option>').join('')+'</select></label>';
  }
  function matchesGroup(g, key) {return !filters[key]||filters[key]==='Todos'||g===filters[key];}
  function data(s=state) {
    if (!s.admin) s.admin={
      members:[
        {id:1,name:'Marina Costa',role:'Aluna',group:'SQL A',status:'Ativa',progress:38,last:'Hoje'},
        {id:2,name:'Lucas Nunes',role:'Aluno',group:'SQL A',status:'Ativo',progress:67,last:'Hoje'},
        {id:3,name:'Bianca Alves',role:'Aluna',group:'SQL B',status:'Ativa',progress:16,last:'Ontem'},
        {id:4,name:'Diego Lima',role:'Tutor',group:'SQL A',status:'Ativo',progress:null,last:'Hoje'},
        {id:5,name:'Camila Rocha',role:'Tutora',group:'SQL B',status:'Ativa',progress:null,last:'Hoje'},
        {id:6,name:'Rafael Duarte',role:'Aluno',group:'SQL B',status:'Convite pendente',progress:0,last:'Sem primeiro acesso'}
      ],
      groups:[
        {id:1,name:'SQL A',type:'Turma aberta',course:'SQL para análise de dados',owner:'Diego Lima',access:'Por convite',status:'Ativa'},
        {id:2,name:'SQL B',type:'Turma aberta',course:'SQL para análise de dados',owner:'Camila Rocha',access:'Por convite',status:'Ativa'},
        {id:3,name:'Equipe Horizonte',type:'Equipe empresarial fictícia',course:'Fundamentos de dados e IA',owner:'Camila Rocha',access:'Restrito à equipe',status:'Em preparação'}
      ],
      courses:[
        {id:1,title:'SQL para análise de dados',category:'Análise de dados',levels:6,lessons:24,availability:'Disponível',description:'Do esquema à consulta analítica com exercícios e revisão.'},
        {id:2,title:'Python para dados',category:'Engenharia de dados',levels:5,lessons:20,availability:'Em preparação',description:'Automatize transformações e valide as saídas.'},
        {id:3,title:'Fundamentos de dados e IA',category:'Estratégia',levels:4,lessons:12,availability:'Em preparação',description:'Indicadores, arquitetura, governança e adoção.'}
      ],
      lessons:[
        {id:11,title:'Junções que duplicam linhas',course:'SQL para análise de dados',version:1,state:'Revisão pedagógica',format:'Texto + exercício',owner:'Diego Lima',objective:'Investigar duplicidades quando uma junção produz mais de uma linha por pedido.',body:'Pedidos 01 e 02 somam R$ 200. Após a junção, o valor agregado chega a R$ 320. Compare o nível de granularidade para identificar a diferença.'},
        {id:1,title:'Tabelas e tipos de dados',course:'SQL para análise de dados',version:1,state:'Disponível',format:'Texto + exercício',owner:'Diego Lima',objective:'Distinguir tipo de dado e chave identificadora.',body:'Explore o esquema da base de pedidos.'},
        {id:25,title:'Primeira transformação',course:'Python para dados',version:1,state:'Rascunho',format:'Texto',owner:'Camila Rocha',objective:'Transformar uma lista de registros.',body:'A demonstração inicial apresenta uma coleção pequena de registros.'}
      ],
      certs:[
        {id:'FL-DEMO-102',name:'Lucas Nunes',course:'SQL para análise de dados',criteria:'Aulas e atividade final',status:'Elegibilidade em revisão',issued:'—'},
        {id:'FL-DEMO-101',name:'Marina Costa',course:'Fundamentos de dados e IA',criteria:'Atividades e revisão final',status:'Emitido (simulação)',issued:'18/12'}
      ],
      automations:[
        {id:1,name:'Dúvida sem resposta há 24 horas',trigger:'Pergunta aberta',condition:'24 horas sem primeira resposta',action:'Sinalizar fila de tutoria',active:true},
        {id:2,name:'Retorno depois da resposta',trigger:'Pergunta respondida',condition:'Resposta disponível',action:'Preparar aviso ao aluno',active:true},
        {id:3,name:'Primeira aula pendente',trigger:'Matrícula criada',condition:'Sem visita à aula',action:'Preparar orientação de boas-vindas',active:false}
      ],
      drafts:[
        {id:1,title:'Boas-vindas à turma SQL A',channel:'Mensagem interna',audience:'SQL A',body:'Comece pela primeira atividade. Quando surgir uma dúvida, você pode conversar com sua turma.',status:'Rascunho'},
        {id:2,title:'Próximo plantão de SQL',channel:'E-mail',audience:'SQL A',body:'Vamos revisar junções e a granularidade dos dados juntos.',status:'Rascunho'}
      ],
      offers:[
        {id:1,name:'Aula de amostra',type:'Gratuita',value:0,group:'SQL A',status:'Visível'},
        {id:2,name:'Trilha SQL',type:'Pagamento único',value:299,group:'SQL A',status:'Proposta'},
        {id:3,name:'Equipe Horizonte',type:'Por organização',value:0,group:'Equipe Horizonte',status:'Sob consulta'}
      ],
      payments:[
        {id:1,offer:'Trilha SQL',method:'Pix demonstrativo',gross:299,status:'Pendente',member:'Marina Costa'},
        {id:2,offer:'Trilha SQL',method:'Cartão demonstrativo',gross:299,status:'Confirmado',member:'Lucas Nunes'}
      ],
      integrations:[
        {name:'Identidade e login unificado',scope:'Vínculo único com a organização',type:'OIDC / SSO',status:'A avaliar'},
        {name:'Cobrança brasileira',scope:'Venda, cancelamento, conciliação e acesso',type:'Gateway',status:'A avaliar'},
        {name:'CRM e matrículas',scope:'Eventos de matrícula autorizados',type:'Webhook',status:'A avaliar'},
        {name:'Dados analíticos',scope:'Eventos pseudonimizados autorizados',type:'Exportação',status:'A avaliar'},
        {name:'Aulas ao vivo',scope:'Agenda, presença e gravação',type:'Vídeo',status:'A avaliar'},
        {name:'Forge Ask',scope:'Acervo autorizado por curso e turma',type:'Assistente',status:'A avaliar'}
      ],
      settings:{name:'Forge Learn',timezone:'America/Sao_Paulo',locale:'Português do Brasil',discovery:'Somente membros da comunidade',notifications:'Resumo semanal',approval:'Revisão obrigatória',assistant:'Aulas e glossário',retention:'90 dias (proposta)'},
      audit:[{date:'21/12/2026 09:00',what:'Demonstração iniciada',detail:'Dados sintéticos de exemplo e interações locais.'}],
      preview:null
    };
    return s.admin;
  }
  function memberTable(m) {return table(['Pessoa','Turma e acesso','Progresso','Último acesso','Ação'],m.map(x=>[
    '<strong>'+esc(x.name)+'</strong><br><small class="muted">'+esc(x.role)+'</small>',
    esc(x.group)+'<br>'+status(x.status),
    x.progress===null?'Equipe':'<progress max="100" value="'+Number(x.progress||0)+'"></progress><br>'+esc(x.progress)+'%',
    esc(x.last),
    button(x.status==='Convite pendente'?'Simular ativação':x.status==='Pausado'?'Restaurar acesso':'Pausar acesso','member('+x.id+')')
  ]));}
  Admin.member = id => {const x=data().members.find(x=>x.id===id);if(!x)return;x.status=x.status==='Convite pendente'||x.status==='Pausado'?'Ativo':'Pausado';done('Acesso de exemplo atualizado',x.name+' · '+x.status);};
  Admin.createMember = e => {e.preventDefault();const f=new FormData(e.target),d=data();const name=String(f.get('name')).trim();if(!name)return;d.members.push({id:nextId(d.members),name,role:f.get('role'),group:f.get('group'),status:'Convite pendente',progress:0,last:'Sem primeiro acesso'});done('Convite demonstrativo criado',name);};
  Admin.createGroup = e => {e.preventDefault();const f=new FormData(e.target),d=data(),name=String(f.get('name')).trim();if(!name)return;if(d.groups.some(g=>g.name.toLowerCase()===name.toLowerCase()))return toast('Já existe uma turma com esse nome.');d.groups.push({id:nextId(d.groups),name,type:f.get('type'),course:f.get('course'),owner:f.get('owner'),access:f.get('access'),status:'Em preparação'});done('Turma criada',name);};
  Admin.group = id => {const g=data().groups.find(x=>x.id===id);if(!g)return;g.status=g.status==='Ativa'?'Em preparação':'Ativa';done('Situação da turma atualizada',g.name);};
  Admin.createCourse = e => {e.preventDefault();const f=new FormData(e.target),d=data(),title=String(f.get('title')).trim();if(!title)return;if(d.courses.some(c=>c.title.toLowerCase()===title.toLowerCase()))return toast('Este curso já existe.');d.courses.push({id:nextId(d.courses),title,category:f.get('category'),levels:0,lessons:0,availability:'Rascunho',description:f.get('description')});done('Curso em rascunho',title);};
  Admin.course = id => {const x=data().courses.find(x=>x.id===id);if(!x)return;x.availability=x.availability==='Disponível'?'Em preparação':'Disponível';done('Visibilidade simulada',x.title+' · '+x.availability);};
  Admin.editLesson = id => {data().preview=id;refresh();};
  Admin.createLesson = e => {e.preventDefault();const f=new FormData(e.target),d=data(),title=String(f.get('title')).trim(),course=f.get('course');if(!title)return;d.lessons.push({id:nextId(d.lessons),title,course,version:1,state:'Rascunho',format:f.get('format'),owner:f.get('owner'),objective:f.get('objective'),body:f.get('body')});const c=d.courses.find(c=>c.title===course);if(c)c.lessons++;done('Aula criada em rascunho',title);};
  Admin.saveLesson = (e,id) => {e.preventDefault();const f=new FormData(e.target),x=data().lessons.find(x=>x.id===id);if(!x)return;const title=String(f.get('title')).trim();if(!title)return;x.title=title;x.objective=f.get('objective');x.body=f.get('body');x.format=f.get('format');x.version++;x.state='Revisão pedagógica';data().preview=null;done('Nova versão preparada',x.title+' · v'+x.version);};
  Admin.reviewLesson = id => {const x=data().lessons.find(x=>x.id===id);if(!x)return;x.state=x.state==='Disponível'?'Revisão pedagógica':'Disponível';done('Estado da aula alterado na demonstração',x.title);};
  Admin.assign = id => {const q=qs(state).find(x=>Number(x.id)===Number(id));if(!q)return;q.owner='Tutor de demonstração';done('Pergunta assumida',q.title);};
  Admin.respond = (e,id) => {e.preventDefault();const q=qs(state).find(x=>Number(x.id)===Number(id)),reply=String(new FormData(e.target).get('reply')||'').trim();if(!q||!reply)return;q.reply=reply;q.status='Respondida';q.respondedAt=Date.now();if(typeof track==='function')track('question_reply',{questionId:q.id,lesson:q.lesson,group:q.group});if(!q.owner)q.owner='Tutor de demonstração';if(q.own && typeof window.Community?.notify==='function')window.Community.notify('Sua dúvida recebeu uma resposta.','questions',q.id);done('Resposta registrada',q.title+' · aguardando a confirmação do autor');};
  Admin.moderate = (kind,id,moderation) => {
    const list=kind==='question'?qs(state):(state.community?.posts||[]);
    const x=list.find(r=>Number(r.id)===Number(id));if(!x)return;x.moderation=moderation;if(moderation!=='Em revisão')x.flag=false;done('Moderação revisada',x.title+' · '+moderation);
  };
  function eventList(s=state){s.community ||= {};if(!Array.isArray(s.community.events))s.community.events=[];return s.community.events;}
  Admin.createEvent = e => {e.preventDefault();const f=new FormData(e.target),a=eventList(),title=String(f.get('title')).trim();if(!title)return;const day=f.get('day'),hour=f.get('hour');a.push({id:nextId(a),title,day,hour,host:f.get('host'),space:f.get('space'),description:f.get('description'),capacity:Number(f.get('capacity')),attendees:0,joined:false});done('Encontro criado na agenda local',title);};
  Admin.cert = id => {const x=data().certs.find(x=>x.id===id);if(!x)return;if(x.status==='Emitido (simulação)'){x.status='Revogado na simulação';}else{x.status='Emitido (simulação)';x.issued=today();}done('Certificado demonstrativo atualizado',x.id+' · '+x.status);};
  Admin.automation = id => {const a=data().automations.find(x=>x.id===id);if(!a)return;a.active=!a.active;done('Regra atualizada',a.name);};
  Admin.simulateRule = id => {
    const a=data().automations.find(x=>x.id===id);if(!a)return;
    let n=a.trigger==='Pergunta aberta'?qs(state).filter(q=>q.status==='Aberta').length:a.trigger==='Pergunta respondida'?qs(state).filter(q=>q.status==='Respondida').length:data().members.filter(m=>m.last==='Sem primeiro acesso').length;
    data().ruleResult={name:a.name,match:n};done('Simulação da regra concluída',a.name+' · '+n+' candidatos no cenário local. Elegibilidade temporal requer data de origem.');
  };
  Admin.createRule = e => {e.preventDefault();const f=new FormData(e.target),d=data();d.automations.push({id:nextId(d.automations),name:f.get('name'),trigger:f.get('trigger'),condition:f.get('condition'),action:f.get('action'),active:false});done('Regra criada desativada',String(f.get('name')));};
  Admin.createDraft = e => {e.preventDefault();const d=data(),f=new FormData(e.target);d.drafts.push({id:nextId(d.drafts),title:f.get('title'),channel:f.get('channel'),audience:f.get('audience'),body:f.get('body'),status:'Rascunho'});done('Comunicação preparada',String(f.get('title')));};
  Admin.reviewDraft = id => {const x=data().drafts.find(x=>x.id===id);if(!x)return;x.status=x.status==='Em revisão'?'Rascunho':'Em revisão';done('Comunicação encaminhada na demonstração',x.title+' · '+x.status);};
  Admin.createOffer = e => {e.preventDefault();const d=data(),f=new FormData(e.target);d.offers.push({id:nextId(d.offers),name:f.get('name'),type:f.get('type'),value:Number(f.get('value')),group:f.get('group'),status:'Proposta'});done('Oferta demonstrativa criada',String(f.get('name')));};
  Admin.payment = id => {const x=data().payments.find(x=>x.id===id);if(!x)return;x.status=x.status==='Pendente'?'Confirmado':x.status==='Confirmado'?'Estornado (simulação)':'Pendente';done('Estado financeiro simulado',x.member+' · '+x.status);};
  Admin.integration = i => {const x=data().integrations[i];if(!x)return;x.status=x.status==='A avaliar'?'Avaliada em cenário local':'A avaliar';done('Cenário de integração atualizado',x.name);};
  Admin.settings = e => {e.preventDefault();Object.assign(data().settings,Object.fromEntries(new FormData(e.target)));done('Preferências locais atualizadas','Marca e operação da demonstração');};
  Admin.downloadCSV = () => {
    const headers=['id','turma','aula','estado','responsável','tempo'];
    const cell = value => '"'+String(value??'').replace(/^[-=+@]/,"'$&").replace(/"/g,'""')+'"';
    const lines=[headers,...qs(state).map(q=>[q.id,q.group,q.lesson,q.status,q.owner,q.time])].map(r=>r.map(cell).join(';'));
    const url=URL.createObjectURL(new Blob(['\uFEFF'+lines.join('\r\n')],{type:'text/csv;charset=utf-8'}));
    const a=document.createElement('a');a.href=url;a.download='forge-learn-demonstracao-tutoria.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
    toast('CSV gerado com os dados locais de exemplo.');
  };
  function indicators(s) {
    const q=qs(s),responded=q.filter(x=>x.status==='Respondida'||x.status==='Resolvida'),resolved=q.filter(x=>x.status==='Resolvida'),open=q.filter(x=>x.status==='Aberta');
    const rate=(n,d)=>d?(100*n/d).toLocaleString('pt-BR',{maximumFractionDigits:0})+'%':'Sem observações';
    return {q,responded,resolved,open,rate,ret:responded.filter(x=>x.returnedAt||x.returned||x.status==='Resolvida')};
  }
  function dashboard(s) {
    const d=data(s),m=indicators(s),unassigned=m.open.filter(q=>!q.owner||q.owner==='Sem responsável');
    return '<section class="hero"><div><p class="eyebrow">Operação acadêmica</p><h1>Como está a comunidade hoje?</h1><p>Veja quem precisa de apoio, o que está pronto para revisão e onde o aprendizado pode avançar.</p>'+row(go('admin-inbox','Abrir fila de tutoria','primary')+go('admin-analytics','Acompanhar aprendizagem'))+'</div></section>'+
      grid(metric('Perguntas abertas',m.open.length,'Fila atual nesta sessão')+metric('Aguardando confirmação',m.responded.length-m.resolved.length,'Resposta disponível ao aluno')+metric('Soluções confirmadas',m.resolved.length,m.rate(m.resolved.length,m.responded.length)+' das respondidas')+metric('Alunos no exemplo',d.members.filter(x=>['Aluno','Aluna'].includes(x.role)).length,'Todas as situações de acesso'))+
      grid(card('Prioridades para a equipe',[
        row('<strong>'+unassigned.length+' sem tutor responsável</strong>'+go('admin-inbox','Atribuir perguntas')),
        row('<strong>'+d.lessons.filter(l=>l.state==='Revisão pedagógica').length+' aula(s) em revisão</strong>'+go('admin-content','Revisar conteúdo')),
        row('<strong>'+m.q.filter(q=>q.flag).length+' pergunta(s) sinalizada(s)</strong>'+go('admin-moderation','Rever sinalizações'))
      ].join('')),
      card('Acompanhamento por turma',d.groups.map(g=>'<div class="row"><div><strong>'+esc(g.name)+'</strong><small class="muted" style="display:block">'+esc(g.owner)+'</small></div>'+status(qs(s).filter(q=>q.group===g.name&&q.status==='Aberta').length+' abertas')+'</div>').join(''), 'Perguntas atuais. O estado de resolução pertence ao aluno.'))+
      card('Atividade recente',d.audit.slice(0,5).map(a=>'<div class="row"><div><strong>'+esc(a.what)+'</strong><small class="muted" style="display:block">'+esc(a.detail)+'</small></div><small>'+esc(a.date)+'</small></div>').join(''));
  }
  register('admin-dashboard','Visão geral',dashboard);
  register('admin-members','Alunos e equipe',s=>{const d=data(s),list=d.members.filter(x=>matchesGroup(x.group,'members'));return card('Pessoas e permissões',filterBox('members','Turma',groups(s))+memberTable(list),'Gerencie matrículas e equipe de apoio por turma.')+card('Convidar pessoa',form('createMember(event)',label('Nome fictício','name','','text','required')+options('Papel','role',['Aluno','Aluna','Tutor','Tutora','Administrador'])+options('Turma','group',groups(s)),'Criar convite de demonstração'));});
  register('admin-groups','Turmas e organizações',s=>{const d=data(s);return grid(d.groups.map(g=>card(g.name,status(g.status)+'<p>'+esc(g.type)+'</p><p>'+esc(g.course)+'</p><small class="muted">'+esc(g.owner)+' · '+esc(g.access)+'</small>'+row(button(g.status==='Ativa'?'Pausar entradas':'Ativar turma','group('+g.id+')')+go('admin-members','Ver pessoas')))).join(''))+card('Criar turma',form('createGroup(event)',label('Nome','name','','text','required')+options('Modalidade','type',['Turma aberta','Turma privada','Equipe empresarial fictícia'])+options('Curso','course',d.courses.map(c=>c.title))+options('Responsável','owner',['Diego Lima','Camila Rocha','Tutor de demonstração'])+options('Visibilidade','access',['Por convite','Restrito à equipe','Aberto']),'Criar turma'));});
  register('admin-courses','Catálogo e trilhas',s=>{const d=data(s);return grid(d.courses.map(c=>card(c.title,status(c.availability)+'<p>'+esc(c.description)+'</p><small class="muted">'+c.levels+' módulos · '+c.lessons+' aulas · '+esc(c.category)+'</small>'+row(go('admin-content','Editor de aulas')+button(c.availability==='Disponível'?'Recolher curso':'Simular disponibilidade','course('+c.id+')')))).join(''))+card('Novo curso',form('createCourse(event)',label('Nome','title','','text','required')+options('Área','category',['Análise de dados','Engenharia de dados','Estratégia','IA aplicada'])+field('Objetivo e resumo','description','','required'),'Salvar curso em rascunho'));});
  register('admin-content','Editor de conteúdos',s=>{const d=data(s),editing=d.lessons.find(x=>x.id===d.preview);return (editing?card('Editar '+editing.title,'<p>Versão atual '+editing.version+' · '+esc(editing.course)+'</p>'+form('saveLesson(event,'+editing.id+')',label('Título','title',editing.title,'text','required')+label('Objetivo','objective',editing.objective,'text','required')+options('Formato','format',['Texto + exercício','Vídeo + exercício','Texto','Projeto'],editing.format)+field('Conteúdo da aula','body',editing.body,'required'),'Preparar nova versão')+button('Cancelar edição','editLesson(null)')):'')+card('Versões de aulas',table(['Aula','Formato e responsável','Estado','Ações'],d.lessons.map(x=>['<strong>'+esc(x.title)+'</strong><br><small>'+esc(x.course)+' · v'+x.version+'</small>',esc(x.format)+'<br><small>'+esc(x.owner)+'</small>',status(x.state),row(button('Editar','editLesson('+x.id+')')+button(x.state==='Disponível'?'Rever versão':'Aprovar no exemplo','reviewLesson('+x.id+')'))])),'Prepare versões e revise a experiência antes de disponibilizar.')+card('Nova aula',form('createLesson(event)',label('Título','title','','text','required')+options('Curso','course',d.courses.map(c=>c.title))+options('Formato','format',['Texto + exercício','Vídeo + exercício','Texto','Projeto'])+options('Responsável','owner',['Diego Lima','Camila Rocha'])+label('Objetivo','objective','','text','required')+field('Material','body','','required'),'Criar rascunho'));});
  register('admin-inbox','Central de tutoria',s=>{let list=qs(s).filter(q=>matchesGroup(q.group,'inbox-group')&&(!filters['inbox-state']||filters['inbox-state']==='Todos'||q.status===filters['inbox-state']));const items=list.map(q=>card(q.title,row(status(q.status)+status(q.group||'Turma'))+'<p class="muted">#'+esc(q.id)+' · '+esc(q.lesson||'Comunidade')+' · '+esc(q.time||'Agora')+'</p><p>'+esc(q.body||'')+'</p><p><strong>'+esc(q.author||'Aluno')+'</strong> · '+esc(q.owner||'Sem responsável')+'</p>'+ (q.reply?'<blockquote>'+esc(q.reply)+'</blockquote>':'')+row(button('Assumir pergunta','assign('+Number(q.id)+')')+(q.group==='SQL A'?act('Abrir a mesma pergunta', 'Community.openQuestion('+Number(q.id)+')'):'<span class="muted">Contexto do aluno restrito à turma SQL A nesta demonstração.</span>'))+(q.status==='Resolvida'?'<small>Autor confirmou a solução.</small>':form('respond(event,'+Number(q.id)+')',field('Orientação e próximo passo','reply',q.reply||'','required'),'Salvar resposta simulada')))).join('');return grid(filterBox('inbox-group','Turma',groups(s))+filterBox('inbox-state','Estado',['Aberta','Respondida','Resolvida']))+(items||empty('Fila sem pendências neste filtro','Amplie os critérios para encontrar outras conversas.'))+card('Exportar indicadores',button('Baixar fila de exemplo em CSV','downloadCSV()'),'O arquivo contém identificador da pergunta, turma, aula e estado.');});
  register('admin-moderation','Moderação da comunidade',s=>{const flags=[...qs(s).filter(q=>q.flag||q.moderation==='Ocultada'||q.moderation==='Em revisão').map(q=>({...q,kind:'question'})),...(s.community?.posts||[]).filter(q=>q.flag||q.moderation==='Ocultada'||q.moderation==='Em revisão').map(q=>({...q,kind:'post'}))];return card('Sinalizações',flags.map(q=>'<article class="card stack"><h3>'+esc(q.title)+'</h3>'+status(q.moderation||'Aguardando revisão')+'<p>'+esc(q.body||'')+'</p><small>'+esc(q.kind==='question'?'Pergunta · '+(q.group||'Turma'):'Publicação · '+(q.space||'Comunidade'))+'</small>'+row(button('Revisar','moderate(\''+q.kind+'\','+Number(q.id)+',\'Em revisão\')')+button('Liberar','moderate(\''+q.kind+'\','+Number(q.id)+',\'Liberada\')')+button('Ocultar','moderate(\''+q.kind+'\','+Number(q.id)+',\'Ocultada\')'))+'</article>').join('')||'<p class="muted">Nenhum conteúdo sinalizado neste momento.</p>','A decisão fica registrada. A confirmação de aprendizagem permanece no histórico da pergunta.')+card('Política do espaço', '<p>Interaja com respeito, preserve dados de clientes, peça autorização para exemplos pessoais e use os canais da turma para apoiar os colegas.</p>'+go('admin-settings','Preferências de moderação'));});
  register('admin-events','Eventos e mentorias',s=>card('Agenda',eventList(s).map(e=>'<div class="row"><div><strong>'+esc(e.title)+'</strong><small class="muted" style="display:block">'+esc(e.day)+' · '+esc(e.hour)+' · '+esc(e.host)+'</small></div>'+status((e.attendees||0)+' de '+(e.capacity||'—'))+'</div>').join('')||'<p class="muted">Agenda sem encontros neste momento.</p>', 'Plantões, mentorias e oficinas com inscrição na comunidade.')+card('Agendar encontro',form('createEvent(event)',label('Título','title','','text','required')+label('Data','day','','date','required')+label('Horário (Brasília)','hour','19:00','time','required')+label('Anfitrião','host','Tutor de demonstração','text','required')+options('Espaço','space',[...groups(s),'Todos os membros'])+label('Vagas','capacity',20,'number','min="1" max="500" required')+field('Objetivo do encontro','description','','required'),'Criar encontro na agenda local')+go('events','Consultar agenda da comunidade')));
  register('admin-analytics','Aprendizagem e análises',s=>{
    const m=indicators(s),records=Array.isArray(s.activity)?s.activity:[];
    const by=groups(s).filter(g=>matchesGroup(g,'analytics')).map(group=>{
      const list=m.q.filter(q=>q.group===group),reply=list.filter(q=>q.status==='Respondida'||q.status==='Resolvida'),closed=reply.filter(q=>q.status==='Resolvida');
      return [esc(group),esc(list.length),esc(reply.length),esc(closed.length),esc(m.rate(closed.length,reply.length))];
    });
    const student=s.student||{};
    const visits=records.filter(e=>e.event==='lesson_view');
    const completions=records.filter(e=>e.event==='practice_complete');
    const returns=records.filter(e=>e.event==='return_to_lesson');
    const peer=records.filter(e=>e.event==='peer_review');
    const attempted=typeof student.attempts==='number'?student.attempts:Array.isArray(student.attempts)?student.attempts.length:Object.keys(student.attempts||{}).length;
    const lessonCompletions=Array.isArray(student.completed)?student.completed.length:Object.values(student.completed||{}).filter(Boolean).length;
    const replies=records.filter(e=>e.event==='question_reply');
    const answerIds=new Set(replies.map(e=>String(e.questionId??e.id)).filter(x=>x!=='undefined'));
    const returnedIds=new Set(returns.map(e=>String(e.questionId??e.id)).filter(id=>answerIds.has(id)));
    const peerAuthors=new Map();
    peer.forEach(e=>{const author=e.author??e.reviewer,recipient=e.recipient??e.peer;if(author&&recipient){if(!peerAuthors.has(author))peerAuthors.set(author,new Set());peerAuthors.get(author).add(recipient);}});
    const reciprocals=[...peerAuthors].filter(([a,partners])=>[...partners].some(b=>peerAuthors.get(b)?.has(a))).length;
    return card('Indicadores de aprendizagem',grid(metric('Confirmação de resposta',m.rate(m.resolved.length,m.responded.length),m.resolved.length+' confirmações / '+m.responded.length+' respondidas na fila atual')+
      metric('Retorno após resposta',m.rate(returnedIds.size,answerIds.size),returnedIds.size+' retornos vinculados / '+answerIds.size+' perguntas respondidas nesta sessão')+
      metric('Reciprocidade observada',peerAuthors.size?m.rate(reciprocals,peerAuthors.size):'Sem observações',reciprocals+' participantes da troca / '+peerAuthors.size+' autores de revisão identificados'))+
      '<p class="muted">A fila reúne dados sintéticos e mudanças feitas localmente. Os dois últimos indicadores usam somente ações vinculadas registradas na demonstração.</p>')+
      card('Atividade desta sessão',grid(metric('Visitas a aulas',visits.length,'Interações de navegação')+metric('Tentativas na prática',attempted,'Respostas registradas')+metric('Práticas concluídas',completions.length,'Ciclos de exercício concluídos')+metric('Aulas concluídas',lessonCompletions,'Registro do aluno'))+'<p class="muted">Uma visita à aula é uma interação. A confirmação de solução e a conclusão da prática têm medidas próprias.</p>')+
      card('Comparar turmas',filterBox('analytics','Turma',groups(s))+table(['Turma','Perguntas','Respondidas','Confirmadas','Taxa'],by)+button('Exportar fila de exemplo','downloadCSV()'))+
      card('Medidas para piloto','<p>Acompanhar em sete dias os alunos que ajudaram colegas e também receberam ajuda. Registrar o tempo entre pergunta e primeira resposta útil, a correção da solução em nova tentativa e as retomadas por turma.</p><p class="muted">Revisões registradas nesta sessão: '+peer.length+'. Retornos registrados: '+returns.length+'. Para medir taxa de retorno, o identificador da pergunta precisa acompanhar o exercício.</p>');
  });
  register('admin-certs','Certificados e critérios',s=>card('Validação acadêmica',table(['Código','Pessoa e curso','Critério','Estado','Ação'],data(s).certs.map(x=>[esc(x.id),esc(x.name)+'<br><small>'+esc(x.course)+'</small>',esc(x.criteria),status(x.status)+'<br>'+esc(x.issued),button(x.status==='Emitido (simulação)'?'Revogar no exemplo':'Simular emissão',"cert('"+x.id+"')")])),'Os códigos e as emissões são demonstrativos.')+card('Critérios de elegibilidade','<p>Verificar conclusão, atividade prática final e cadastro elegível. Oferecer revisão e rastreabilidade do código antes da emissão.</p>'+go('admin-content','Rever aulas e avaliações')));
  register('admin-automation','Automações',s=>{const d=data(s),result=d.ruleResult;return card('Regras da operação',(result?'<p role="status" class="card"><strong>'+esc(result.name)+'</strong><br>'+result.match+' registros candidatos no cenário local. Valide condições de data e autorização antes do uso real.</p>':'')+d.automations.map(x=>'<article class="card stack"><div class="row"><h3>'+esc(x.name)+'</h3>'+status(x.active?'Ativa no exemplo':'Desativada')+'</div><p>'+esc(x.trigger)+' · '+esc(x.condition)+'</p><p class="muted">'+esc(x.action)+'</p>'+row(button(x.active?'Pausar':'Ativar no exemplo','automation('+x.id+')')+button('Simular regra','simulateRule('+x.id+')',true))+'</article>').join(''),'Busque reduzir trabalho repetitivo preservando decisões da equipe.')+card('Nova regra',form('createRule(event)',label('Nome','name','','text','required')+options('Gatilho','trigger',['Pergunta aberta','Pergunta respondida','Matrícula criada'])+label('Condição','condition','','text','required')+options('Ação','action',['Sinalizar fila de tutoria','Preparar aviso ao aluno','Preparar orientação de boas-vindas']),'Salvar desativada'));});
  register('admin-marketing','Comunicação e campanhas',s=>{const list=data(s).drafts;return card('Rascunhos de comunicação',list.map(x=>'<article class="card stack">'+row('<h3>'+esc(x.title)+'</h3>'+status(x.status))+'<small class="muted">'+esc(x.channel)+' · '+esc(x.audience)+'</small><p>'+esc(x.body)+'</p>'+button(x.status==='Em revisão'?'Voltar ao rascunho':'Preparar revisão','reviewDraft('+x.id+')')+'</article>').join(''),'Comunique encontros, materiais novos e orientações conforme a inscrição de cada pessoa.')+card('Criar comunicação',form('createDraft(event)',label('Título','title','','text','required')+options('Canal','channel',['Mensagem interna','E-mail','Aviso na comunidade','Notificação'])+options('Público','audience',['Todos os membros',...groups(s)])+field('Mensagem','body','','required'),'Salvar rascunho'));});
  register('admin-payments','Ofertas e pagamentos',s=>{const d=data(s);return card('Ofertas em avaliação',table(['Oferta','Modalidade','Preço de teste','Liberação','Estado'],d.offers.map(x=>[esc(x.name),esc(x.type),money(x.value),esc(x.group),status(x.status)])),'Preços fictícios para explorar o fluxo do produto.')+card('Conciliação simulada',table(['Oferta','Pessoa','Meio','Valor','Estado','Ação'],d.payments.map(x=>[esc(x.offer),esc(x.member),esc(x.method),money(x.gross),status(x.status),button('Simular próxima situação','payment('+x.id+')')])),'Ação restrita ao estado local: pendente, confirmado ou estornado.')+card('Criar proposta de oferta',form('createOffer(event)',label('Nome','name','','text','required')+options('Modalidade','type',['Gratuita','Pagamento único','Assinatura','Por organização'])+label('Preço fictício em reais','value',0,'number','min="0" step=".01" required')+options('Turma','group',groups(s)),'Salvar proposta'));});
  register('admin-integrations','Integrações e serviços',s=>card('Conectores em avaliação',grid(data(s).integrations.map((x,i)=>card(x.name,status(x.status)+'<p>'+esc(x.scope)+'</p><small class="muted">'+esc(x.type)+'</small>'+button(x.status==='A avaliar'?'Simular avaliação':'Reabrir avaliação','integration('+i+')'))).join('')),'A demonstração permite organizar avaliações de conexão e finalidade. As integrações reais exigem provisionamento e avaliação própria.')+card('Configuração técnica', '<p>Mapear eventos e permissões mínimas, testar revogação, repetição de eventos, restauração e continuidade. Usar credenciais de ambiente de teste no projeto de engenharia.</p>'));
  register('admin-settings','Configurações e identidade',s=>{const x=data(s).settings;return card('Preferências da plataforma',form('settings(event)',label('Nome do ambiente','name',x.name,'text','required')+options('Fuso horário','timezone',['America/Sao_Paulo','America/Manaus','UTC'],x.timezone)+options('Idioma','locale',['Português do Brasil','English','Español'],x.locale)+options('Descoberta de espaços','discovery',['Somente membros da comunidade','Por turma','Público'],x.discovery)+options('Notificações','notifications',['Resumo semanal','Resumo diário','Somente essenciais'],x.notifications)+options('Publicação de conteúdo','approval',['Revisão obrigatória','Revisão por responsável'],x.approval)+options('Acervo do Forge Ask','assistant',['Aulas e glossário','Aulas, glossário e perguntas autorizadas','Apenas aulas'],x.assistant)+options('Retenção de eventos de demonstração','retention',['90 dias (proposta)','180 dias (proposta)','A definir'],x.retention),'Salvar preferências locais'))+card('Papéis da plataforma','<p>Aluno · Tutor · Moderador · Editor de conteúdo · Administrador.</p><p>Uma turma pode ter uma equipe de apoio própria. Configure o acesso por finalidade no ambiente de engenharia.</p>'+go('admin-members','Abrir gestão de pessoas'));});
  register('admin-audit','Histórico de operações',s=>card('Atividade administrativa local',table(['Data','Operação','Detalhe'],data(s).audit.map(x=>[esc(x.date),esc(x.what),esc(x.detail)])),'Registros de interações simuladas realizadas nesta sessão.')); 
})();

