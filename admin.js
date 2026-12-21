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
  const table = (head,rows) => '<div style="overflow-x:auto"><table class="table"><thead><tr>'+head.map(t=>'<th scope="col">'+esc(t)+'</th>').join('')+'</tr></thead><tbody>'+(rows.map(r=>'<tr>'+r.map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('')||'<tr><td colspan="'+head.length+'">Nenhum registro encontrado. Revise os filtros.</td></tr>')+'</tbody></table></div>';
  const grid = html => '<div class="grid">'+html+'</div>';
  const row = html => '<div class="row">'+html+'</div>';
  const button = (name,action,primary=false) => act(name,'ForgeAdmin.'+action,primary?'primary':'');
  const qs = s => Array.isArray(s.questions)?s.questions:[];
  const visibleQueue = s => qs(s).filter(q=>q.moderation!=='Ocultada');
  const timestamp = value => typeof value==='number'&&Number.isFinite(value)?value:typeof value==='string'?Date.parse(value):NaN;
  const created = (q,s=state) => {
    const event=(s.activity||[]).find(e=>e.event==='question_create'&&String(e.questionId??e.id)===String(q.id));
    return timestamp(q.createdAt??event?.at);
  };
  const currentWait = (q,s=state) => {
    const reopens=(s.activity||[]).filter(e=>e.event==='question_reopen'&&String(e.questionId??e.id)===String(q.id));
    return reopens.length?timestamp(reopens[reopens.length-1].at):created(q,s);
  };
  const hoursWaiting = (q,s=state) => Number.isFinite(currentWait(q,s))?Math.max(0,(Date.now()-currentWait(q,s))/3600000):null;
  const normalized = value => String(value??'').trim().normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const groups = s => data(s).groups.map(g=>g.name);
  const nextId = a => Math.max(0,...a.map(x=>Number(x.id)||0))+1;
  const audit = (what,detail) => {const d=data();d.audit.unshift({date:new Date().toLocaleString('pt-BR'),what,detail});save();};
  const done = (what,detail) => {audit(what,detail);toast(what);refresh();};
  const filters = Object.create(null);
  const textFilter = (id,caption) => '<form class="row" onsubmit="event.preventDefault();ForgeAdmin.filter(\''+id+'\',this.elements[0].value)"><label class="field">'+esc(caption)+'<input value="'+esc(filters[id]||'')+'" type="search"></label><button class="btn" type="submit">Aplicar</button></form>';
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
    const d=s.admin;
    const titles={sql:'SQL para análise de dados',python:'Python para dados',ai:'IA aplicada à análise',bi:'BI para decisões'};
    const specs={sql:{levels:6,lessons:24},python:{levels:3,lessons:4},ai:{levels:3,lessons:4},bi:{levels:3,lessons:4}};
    if(!d.catalogAligned){
      for(const [id,catalogId] of [[1,'sql'],[2,'python'],[3,'ai']]){
        const c=d.courses.find(item=>item.id===id);
        if(!c)continue;
        const previous=c.title;
        c.catalogId=catalogId;c.title=titles[catalogId];
        if(!c.edited)c.availability='Disponível';
        c.levels=specs[catalogId].levels;
        c.lessons=specs[catalogId].lessons+d.lessons.filter(l=>l.course===previous&&l.id>25).length;
        if(previous!==c.title)for(const record of [...d.groups,...d.lessons,...d.certs])if(record.course===previous)record.course=c.title;
      }
      // The ID of a newly-created course in an old session may already be four.
      let bi=d.courses.find(item=>normalized(item.title)===normalized(titles.bi));
      if(!bi){bi={id:nextId(d.courses),title:titles.bi,category:'Negócios',availability:'Disponível',description:'Do indicador confiável ao painel que orienta decisões.',...specs.bi};d.courses.push(bi);}
      bi.catalogId='bi';
      d.catalogAligned=true;
    }
    return d;
  }
  function memberTable(m) {return table(['Pessoa','Turma e acesso','Progresso','Último acesso','Ação'],m.map(x=>[
    '<strong>'+esc(x.name)+'</strong><br><small class="muted">'+esc(x.role)+'</small>',
    esc(x.group)+'<br>'+status(x.status)+'<br>'+esc((x.tags||[]).join(' · ')),
    x.progress===null?'Equipe':'<progress max="100" value="'+Number(x.progress||0)+'"></progress><br>'+esc(x.progress)+'%',
    esc(x.last),
    button(x.status==='Convite pendente'?'Simular ativação':x.status==='Pausado'?'Restaurar acesso':'Pausar acesso','member('+x.id+')')+form('memberTags(event,'+x.id+')',label('Etiquetas separadas por vírgulas','tags',(x.tags||[]).join(', ')),'Atualizar etiquetas')
  ]));}
  Admin.member = id => {const x=data().members.find(x=>x.id===id);if(!x)return;x.status=x.status==='Convite pendente'||x.status==='Pausado'?'Ativo':'Pausado';done('Acesso de exemplo atualizado',x.name+' · '+x.status);};
  Admin.createMember = e => {
    e.preventDefault();const f=new FormData(e.target),d=data();
    const name=String(f.get('name')||'').trim(),group=f.get('group');
    if(!name||!d.groups.some(g=>g.name===group))return toast('Informe nome e turma válidos.');
    if(d.members.some(m=>normalized(m.name)===normalized(name)&&m.group===group))return toast('Já existe uma pessoa com este nome na turma.');
    d.members.push({id:nextId(d.members),name,role:f.get('role'),group,status:'Convite pendente',progress:0,last:'Sem primeiro acesso',tags:[]});
    done('Convite demonstrativo criado',name);
  };
  Admin.memberTags = (e,id) => {
    e.preventDefault();const m=data().members.find(m=>m.id===id);if(!m)return;
    const raw=String(new FormData(e.target).get('tags')||'').split(',').map(x=>x.trim()).filter(Boolean);
    m.tags=raw.filter((tag,i)=>raw.findIndex(t=>normalized(t)===normalized(tag))===i).slice(0,10);
    done('Etiquetas atualizadas',m.name+' · '+m.tags.length);
  };
  Admin.createGroup = e => {e.preventDefault();const f=new FormData(e.target),d=data(),name=String(f.get('name')).trim();if(!name)return toast('Informe um nome válido para a turma.');if(d.groups.some(g=>g.name.toLowerCase()===name.toLowerCase()))return toast('Já existe uma turma com esse nome.');d.groups.push({id:nextId(d.groups),name,type:f.get('type'),course:f.get('course'),owner:f.get('owner'),access:f.get('access'),status:'Em preparação'});done('Turma criada',name);};
  Admin.group = id => {const g=data().groups.find(x=>x.id===id);if(!g)return;g.status=g.status==='Ativa'?'Em preparação':'Ativa';done('Situação da turma atualizada',g.name);};
  Admin.createCourse = e => {e.preventDefault();const f=new FormData(e.target),d=data(),title=String(f.get('title')).trim();if(!title)return toast('Informe um nome válido para o curso.');if(d.courses.some(c=>c.title.toLowerCase()===title.toLowerCase()))return toast('Este curso já existe.');d.courses.push({id:nextId(d.courses),title,category:f.get('category'),levels:0,lessons:0,availability:'Rascunho',description:f.get('description')});done('Curso em rascunho',title);};
   Admin.course = id => {
     const d=data(),x=d.courses.find(x=>x.id===id);if(!x)return;
     if(!x.catalogId&&x.availability!=='Disponível'&&!d.lessons.some(l=>l.course===x.title&&(l.state==='Disponível'||l.published)))return toast('Aprove primeiro uma aula deste curso.');
     x.edited=true;x.availability=x.availability==='Disponível'?'Em preparação':'Disponível';
     done('Visibilidade simulada',x.title+' · '+x.availability);
   };
  Admin.editLesson = id => {data().preview=id;refresh();};
   const lessonSnapshot = x => ({id:x.id,title:x.title,description:x.objective,objective:x.objective,status:'Disponível',version:x.version,format:x.format,body:x.body,originalTitle:x.originalTitle??null,changed:true});
   Admin.getCourseEdits = () => {
     const d=data();
     return d.courses.map(c=>({id:c.id,title:c.title,description:c.description,status:c.availability,category:c.category,catalogId:c.catalogId,existing:Boolean(c.catalogId),changed:Boolean(c.edited||!c.catalogId),lessons:d.lessons.filter(l=>l.course===c.title).map(l=>{
       if(l.published)return {...l.published};
       return {id:l.id,title:l.title,description:l.objective,objective:l.objective,status:l.state,version:l.version,format:l.format,body:l.body,originalTitle:l.originalTitle??null,changed:Boolean(l.edited)};
     })}));
   };
   Admin.createLesson = e => {
     e.preventDefault();const f=new FormData(e.target),d=data(),title=String(f.get('title')||'').trim(),course=f.get('course');
     if(!title||!d.courses.some(c=>c.title===course))return toast('Selecione curso e título válidos.');
     if(d.lessons.some(l=>l.course===course&&normalized(l.title)===normalized(title)))return toast('Já existe aula com esse título neste curso.');
     d.lessons.push({id:nextId(d.lessons),title,course,version:1,state:'Rascunho',format:f.get('format'),owner:f.get('owner'),objective:f.get('objective'),body:f.get('body'),edited:true,originalTitle:null});
     const c=d.courses.find(c=>c.title===course);if(c)c.lessons++;
     done('Aula criada em rascunho',title);
   };
   Admin.saveLesson = (e,id) => {
     e.preventDefault();const f=new FormData(e.target),x=data().lessons.find(x=>x.id===id);if(!x)return;
     const title=String(f.get('title')||'').trim();if(!title)return toast('Informe um título válido para a aula.');
     if(data().lessons.some(l=>l!==x&&l.course===x.course&&normalized(l.title)===normalized(title)))return toast('Existe outra aula com esse título.');
     if(x.edited===undefined&&x.id<=25)x.originalTitle=x.title;
     if(x.state==='Disponível'&&x.edited&&!x.published)x.published=lessonSnapshot(x);
     x.edited=true;x.title=title;x.objective=f.get('objective');x.body=f.get('body');x.format=f.get('format');x.version++;x.state='Revisão pedagógica';data().preview=null;
     done('Nova versão preparada',x.title+' · v'+x.version);
   };
   Admin.reviewLesson = id => {
     const x=data().lessons.find(x=>x.id===id);if(!x)return;
     if(x.edited===undefined&&x.id<=25)x.originalTitle=x.title;
     if(x.state==='Revisão pedagógica'){
       x.state='Disponível';x.edited=true;x.published=lessonSnapshot(x);
     }else{x.state='Revisão pedagógica';}
     done('Estado da aula alterado na demonstração',x.title+' · '+x.state);
   };
   Admin.assign = id => {
     const q=visibleQueue(state).find(x=>Number(x.id)===Number(id));if(!q||q.status==='Resolvida')return;
     q.owner=data().groups.find(g=>g.name===q.group)?.owner||'Tutor de demonstração';
     done('Pergunta assumida',q.title+' · '+q.owner);
   };
   Admin.respond = (e,id) => {
     e.preventDefault();const q=visibleQueue(state).find(x=>Number(x.id)===Number(id)),reply=String(new FormData(e.target).get('reply')||'').trim();
     if(!q||q.status==='Resolvida')return;if(!reply)return toast('Escreva uma resposta antes de salvar.');
     if(q.status==='Respondida'&&q.reply===reply)return toast('Esta resposta já foi registrada.');
     if(q.reply&&q.reply!==reply){
       q.replyHistory ||= [];q.replyHistory.push({owner:q.owner,reply:q.reply});
       q.replyVersion=(Number(q.replyVersion)||0)+1;
     }
     q.replyVersion=Number(q.replyVersion)||1;q.reply=reply;q.status='Respondida';q.respondedAt=Date.now();
     if(typeof track==='function')track('question_reply',{questionId:q.id,lesson:q.lesson,group:q.group,author:q.author,owner:q.owner||'Tutor de demonstração'});
     if(!q.owner)q.owner=data().groups.find(g=>g.name===q.group)?.owner||'Tutor de demonstração';
     if(q.own&&typeof window.Community?.notify==='function')window.Community.notify('Sua dúvida recebeu uma resposta.','questions',q.id);
     done('Resposta registrada',q.title+' · aguardando a confirmação do autor');
   };
  Admin.moderate = (e,kind,id) => {
    e.preventDefault();const list=kind==='question'?qs(state):kind==='chat'?(window.Community?.init?.(state)?.chatReports||[]):(state.community?.posts||[]);
    const x=list.find(r=>Number(r.id)===Number(id));if(!x)return;
    const f=new FormData(e.target),decision=f.get('decision'),reason=String(f.get('reason')||'').trim();
    if(!['Em revisão','Liberada','Ocultada'].includes(decision))return toast('Selecione a decisão.');
    if(!reason)return toast('Registre o motivo para auditoria da decisão.');
    x.moderation=decision;x.moderationHistory ||= [];
    x.moderationHistory.push({decision,reason,at:new Date().toISOString()});
    if(decision!=='Em revisão')x.flag=false;
    done('Moderação revisada',x.title+' · '+decision+' · '+reason);
  };
  function eventList(s=state){s.community ||= {};if(!Array.isArray(s.community.events))s.community.events=[];return s.community.events;}
  Admin.createEvent = e => {
    e.preventDefault();const f=new FormData(e.target),a=eventList(),title=String(f.get('title')||'').trim(),day=f.get('day'),hour=f.get('hour'),capacity=Number(f.get('capacity'));
    if(!title||!day||!hour||!Number.isInteger(capacity)||capacity<1||capacity>500)return toast('Informe título, horário e capacidade entre 1 e 500.');
    if(a.some(x=>normalized(x.title)===normalized(title)&&x.day===day&&x.hour===hour&&x.status!=='Cancelado'))return toast('Já existe encontro com esse título e horário.');
    const target=f.get('space'),group=target==='Todos os membros'?'Todos':target;
    a.push({id:'admin-event-'+Date.now(),title,day,hour,host:f.get('host'),space:target,group,description:f.get('description'),capacity,attendees:0,joined:false,status:'Agendado',format:f.get('format')||'Plantão'});
    done('Encontro criado na agenda local',title);
  };
  Admin.eventState = id => {
    const event=eventList().find(e=>String(e.id)===String(id));if(!event)return;
    if(event.status==='Cancelado')event.status='Agendado';
    else {
      if(!confirm('Cancelar este encontro no protótipo? As inscrições da demonstração permanecem registradas no histórico.'))return;
      event.status='Cancelado';
    }
    done('Situação do encontro atualizada',event.title+' · '+event.status);
  };
  Admin.cert = id => {const x=data().certs.find(x=>x.id===id);if(!x)return;if(x.status==='Emitido (simulação)'){x.status='Revogado na simulação';}else{x.status='Emitido (simulação)';x.issued=today();}done('Certificado demonstrativo atualizado',x.id+' · '+x.status);};
  Admin.automation = id => {const a=data().automations.find(x=>x.id===id);if(!a)return;a.active=!a.active;done('Regra atualizada',a.name);};
  function ruleCandidates(a,s=state) {
    if(a.trigger==='Pergunta aberta') {
      const candidates=visibleQueue(s).filter(q=>q.status==='Aberta');
      const limit=Number(a.hours??(String(a.condition).includes('24 horas')?24:0));
      return {items:candidates.filter(q=>limit===0||hoursWaiting(q,s)!==null&&hoursWaiting(q,s)>=limit),unknown:limit?candidates.filter(q=>hoursWaiting(q,s)===null).length:0};
    }
    if(a.trigger==='Pergunta respondida')return {items:visibleQueue(s).filter(q=>q.status==='Respondida'),unknown:0};
    return {items:data(s).members.filter(m=>m.status!=='Pausado'&&m.last==='Sem primeiro acesso'),unknown:0};
  }
  Admin.simulateRule = id => {
    const a=data().automations.find(x=>x.id===id);if(!a)return;
    const r=ruleCandidates(a);
    data().ruleResult={name:a.name,match:r.items.length,unknown:r.unknown,results:r.items.map(x=>x.title||x.name)};
    done('Simulação da regra concluída',a.name+' · '+r.items.length+' elegíveis · '+r.unknown+' sem data suficiente');
  };
  Admin.createRule = e => {
    e.preventDefault();const f=new FormData(e.target),d=data(),name=String(f.get('name')||'').trim();
    if(!name)return toast('Informe um nome válido para a regra.');
    if(d.automations.some(a=>normalized(a.name)===normalized(name)))return toast('Já existe uma regra com esse nome.');
    const trigger=f.get('trigger'),hours=trigger==='Pergunta aberta'?Math.min(720,Math.max(0,Number(f.get('hours')||0)||0)):0;
    const condition=trigger==='Pergunta aberta'?(hours?hours+'h desde a última abertura':'Qualquer pergunta em aberto'):trigger==='Pergunta respondida'?'Resposta aguardando confirmação':'Sem primeiro acesso';
    d.automations.push({id:nextId(d.automations),name,trigger,condition,hours,action:f.get('action'),active:false});
    done('Regra criada desativada',name);
  };
  Admin.createDraft = e => {e.preventDefault();const d=data(),f=new FormData(e.target),title=String(f.get('title')||'').trim(),body=String(f.get('body')||'').trim();if(!title||!body)return toast('Informe título e texto da comunicação.');d.drafts.push({id:nextId(d.drafts),title,channel:f.get('channel'),audience:f.get('audience'),body,status:'Rascunho'});done('Comunicação preparada',title);};
  Admin.reviewDraft = id => {const x=data().drafts.find(x=>x.id===id);if(!x)return;x.status=x.status==='Em revisão'?'Rascunho':'Em revisão';done('Comunicação encaminhada na demonstração',x.title+' · '+x.status);};
  Admin.createOffer = e => {e.preventDefault();const d=data(),f=new FormData(e.target),name=String(f.get('name')||'').trim(),value=Number(f.get('value'));if(!name||!Number.isFinite(value)||value<0)return toast('Informe nome e valor válido para a oferta.');d.offers.push({id:nextId(d.offers),name,type:f.get('type'),value,group:f.get('group'),status:'Proposta'});done('Oferta demonstrativa criada',name);};
  Admin.payment = id => {
    const x=data().payments.find(x=>x.id===id);if(!x||x.status==='Estornado (simulação)')return;
    x.status=x.status==='Pendente'?'Confirmado':'Estornado (simulação)';
    done('Estado financeiro simulado',x.member+' · '+x.status);
  };
  Admin.coupon = e => {
    e.preventDefault();const d=data(),f=new FormData(e.target),code=String(f.get('code')||'').trim().toUpperCase(),percent=Number(f.get('percent')),offer=String(f.get('offer')||'');
    if(!/^[A-Z0-9_-]{2,24}$/.test(code)||!Number.isFinite(percent)||percent<=0||percent>100||!d.offers.some(o=>o.name===offer&&o.value>0))return toast('Informe código, oferta paga e desconto de 1 a 100%.');
    d.coupons ||= [];if(d.coupons.some(c=>c.code===code))return toast('Código já cadastrado.');
    d.coupons.push({code,percent,offer,active:true});
    done('Cupom demonstrativo criado',code+' · '+percent+'%');
  };
  Admin.toggleCoupon = index => {const c=data().coupons?.[index];if(!c)return;c.active=!c.active;done('Cupom atualizado',c.code);};
  Admin.integration = i => {const x=data().integrations[i];if(!x)return;x.status=x.status==='A avaliar'?'Avaliada em cenário local':'A avaliar';done('Cenário de integração atualizado',x.name);};
  Admin.settings = e => {e.preventDefault();const values=Object.fromEntries(new FormData(e.target));values.name=String(values.name||'').trim();if(!values.name)return toast('Informe um nome válido para o ambiente.');Object.assign(data().settings,values);done('Preferências locais atualizadas','Marca e operação da demonstração');};
  function inboxList(s) {
    let list=visibleQueue(s).filter(q=>matchesGroup(q.group,'inbox-group')&&matchesGroup(q.status,'inbox-state')&&matchesGroup(q.owner||'Sem responsável','inbox-owner'));
    const search=normalized(filters['inbox-search']);
    if(search)list=list.filter(q=>normalized([q.title,q.lesson,q.author,q.body].join(' ')).includes(search));
    return list.slice().sort((a,b)=>{
      const rank=q=>q.flag?0:q.status==='Aberta'&&!q.owner?1:q.status==='Aberta'?2:q.status==='Respondida'?3:4;
      return rank(a)-rank(b)||(hoursWaiting(b,s)??-1)-(hoursWaiting(a,s)??-1);
    });
  }
  function analyticsQueue(s) {
    return visibleQueue(s).filter(q=>matchesGroup(q.group,'analytics'));
  }
  Admin.csvRows = (context='inbox') => {
    const headers=['id','turma','aula','estado','responsável','tempo'];
    const selected=context==='analytics'?analyticsQueue(state):inboxList(state);
    return [headers,...selected.map(q=>[q.id,q.group,q.lesson,q.status,q.owner,q.time])];
  };
  Admin.downloadCSV = (context='inbox') => {
    const cell = value => '"'+String(value??'').replace(/^[-=+@]/,"'$&").replace(/"/g,'""')+'"';
    const lines=Admin.csvRows(context).map(r=>r.map(cell).join(';'));
    const url=URL.createObjectURL(new Blob(['\uFEFF'+lines.join('\r\n')],{type:'text/csv;charset=utf-8'}));
    const a=document.createElement('a');a.href=url;a.download='forge-learn-demonstracao-tutoria.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
    toast('CSV gerado com '+(lines.length-1)+' registros do filtro aplicado.');
  };
  function indicators(s,queue=visibleQueue(s)) {
    const responded=queue.filter(x=>x.status==='Respondida'||x.status==='Resolvida'),resolved=queue.filter(x=>x.status==='Resolvida'),open=queue.filter(x=>x.status==='Aberta');
    const rate=(n,d)=>d?(100*n/d).toLocaleString('pt-BR',{maximumFractionDigits:0})+'%':'Sem observações';
    return {q:queue,responded,resolved,open,rate};
  }
  function measuredActivity(s) {
    const filterGroup=filters.analytics||'Todos',days=Number(filters['analytics-period']||0);
    const cutoff=days?Date.now()-days*86400000:-Infinity;
    const qById=new Map(qs(s).map(q=>[String(q.id),q]));
    return (Array.isArray(s.activity)?s.activity:[]).filter(e=> {
      const time=timestamp(e.at);const group=e.group??qById.get(String(e.questionId??e.id))?.group;
      return Number.isFinite(time)&&time>=cutoff&&(filterGroup==='Todos'||group===filterGroup);
    });
  }
  Admin.coreMetrics = (s=state) => {
    const records=measuredActivity(s),replyTimes=new Map(),returned=new Set(),firstResponse=new Map();
    for(const e of records.slice().sort((a,b)=>timestamp(a.at)-timestamp(b.at))) {
      const id=e.questionId??(e.event.startsWith('question_')?e.id:null);
      if(id==null)continue;
      const key=String(id),at=timestamp(e.at);
      if(e.event==='question_reply') {
        if(!firstResponse.has(key))firstResponse.set(key,at);
        if(!replyTimes.has(key))replyTimes.set(key,at);
      }
      if(e.event==='return_to_lesson'&&replyTimes.has(key)&&at>=replyTimes.get(key))returned.add(key);
    }
    const waits=[];
    for(const [id,time] of firstResponse){const q=qs(s).find(x=>String(x.id)===id),opened=q?created(q,s):NaN;if(Number.isFinite(opened)&&time>=opened)waits.push((time-opened)/60000);}
    waits.sort((a,b)=>a-b);
    const median=waits.length?waits.length%2?waits[(waits.length-1)/2]:(waits[waits.length/2-1]+waits[waits.length/2])/2:null;
    return {records,answered:replyTimes.size,returned:returned.size,waits:waits.length,median};
  };
  function dashboard(s) {
    const d=data(s),m=indicators(s),unassigned=m.open.filter(q=>!q.owner||q.owner==='Sem responsável');
    return '<section class="hero"><div><p class="eyebrow">Operação acadêmica</p><h1>Como está a comunidade hoje?</h1><p>Acompanhe dúvidas em aberto, aulas em revisão e o progresso da turma.</p>'+row(go('admin-inbox','Abrir fila de tutoria','primary')+go('admin-analytics','Acompanhar aprendizagem'))+'</div></section>'+
      grid(metric('Perguntas abertas',m.open.length,'Fila atual nesta sessão')+metric('Aguardando confirmação',m.responded.length-m.resolved.length,'Resposta disponível ao aluno')+metric('Soluções confirmadas',m.resolved.length,m.rate(m.resolved.length,m.responded.length)+' das respondidas')+metric('Alunos no exemplo',d.members.filter(x=>['Aluno','Aluna'].includes(x.role)).length,'Todas as situações de acesso'))+
      grid(card('Prioridades para a equipe',[
        row('<strong>'+unassigned.length+' sem tutor responsável</strong>'+go('admin-inbox','Atribuir perguntas')),
        row('<strong>'+d.lessons.filter(l=>l.state==='Revisão pedagógica').length+' aula(s) em revisão</strong>'+go('admin-content','Revisar conteúdo')),
        row('<strong>'+(m.q.filter(q=>q.flag).length+(s.community?.posts||[]).filter(p=>p.flag).length+(s.community?.chatReports||[]).filter(r=>r.flag).length)+' sinalização(ões) para moderação</strong>'+go('admin-moderation','Rever sinalizações'))
      ].join('')),
      card('Acompanhamento por turma',d.groups.map(g=>'<div class="row"><div><strong>'+esc(g.name)+'</strong><small class="muted" style="display:block">'+esc(g.owner)+'</small></div>'+status(qs(s).filter(q=>q.group===g.name&&q.status==='Aberta').length+' abertas')+'</div>').join(''), 'Perguntas atuais. O estado de resolução pertence ao aluno.'))+
      card('Atividade recente',d.audit.slice(0,5).map(a=>'<div class="row"><div><strong>'+esc(a.what)+'</strong><small class="muted" style="display:block">'+esc(a.detail)+'</small></div><small>'+esc(a.date)+'</small></div>').join(''));
  }
  register('admin-dashboard','Visão geral',dashboard);
  register('admin-members','Alunos e equipe',s=>{const d=data(s),list=d.members.filter(x=>matchesGroup(x.group,'members')&&matchesGroup(x.role,'member-role')&&matchesGroup(x.status,'member-status')&&(!filters['member-tag']||filters['member-tag']==='Todos'||(x.tags||[]).includes(filters['member-tag'])));return card('Pessoas e permissões',grid(filterBox('members','Turma',groups(s))+filterBox('member-role','Papel',['Aluno','Aluna','Tutor','Tutora','Administrador'])+filterBox('member-status','Estado',['Ativo','Ativa','Pausado','Convite pendente'])+filterBox('member-tag','Etiqueta',[...new Set(d.members.flatMap(m=>m.tags||[]))]))+memberTable(list),'Gerencie matrículas e equipe de apoio por turma.')+card('Convidar pessoa',form('createMember(event)',label('Nome fictício','name','','text','required')+options('Papel','role',['Aluno','Aluna','Tutor','Tutora','Administrador'])+options('Turma','group',groups(s)),'Criar convite de demonstração'));});
  register('admin-groups','Turmas e organizações',s=>{const d=data(s);return grid(d.groups.map(g=>card(g.name,status(g.status)+'<p>'+esc(g.type)+'</p><p>'+esc(g.course)+'</p><small class="muted">'+esc(g.owner)+' · '+esc(g.access)+'</small>'+row(button(g.status==='Ativa'?'Pausar entradas':'Ativar turma','group('+g.id+')')+go('admin-members','Ver pessoas')))).join(''))+card('Criar turma',form('createGroup(event)',label('Nome','name','','text','required')+options('Modalidade','type',['Turma aberta','Turma privada','Equipe empresarial fictícia'])+options('Curso','course',d.courses.map(c=>c.title))+options('Responsável','owner',['Diego Lima','Camila Rocha','Tutor de demonstração'])+options('Visibilidade','access',['Por convite','Restrito à equipe','Aberto']),'Criar turma'));});
  register('admin-courses','Catálogo e trilhas',s=>{const d=data(s);return grid(d.courses.map(c=>card(c.title,status(c.availability)+'<p>'+esc(c.description)+'</p><small class="muted">'+c.levels+' módulos · '+c.lessons+' aulas · '+esc(c.category)+'</small>'+row(go('admin-content','Editor de aulas')+button(c.availability==='Disponível'?'Recolher curso':'Simular disponibilidade','course('+c.id+')')))).join(''))+card('Novo curso',form('createCourse(event)',label('Nome','title','','text','required')+options('Área','category',['Análise de dados','Engenharia de dados','Estratégia','IA aplicada'])+field('Objetivo e resumo','description','','required'),'Salvar curso em rascunho'))+(window.renderCurriculum?.()||'');});
  register('admin-content','Editor de conteúdos',s=>{const d=data(s),editing=d.lessons.find(x=>x.id===d.preview);return (editing?card('Editar '+editing.title,'<p>Versão atual '+editing.version+' · '+esc(editing.course)+'</p>'+form('saveLesson(event,'+editing.id+')',label('Título','title',editing.title,'text','required')+label('Objetivo','objective',editing.objective,'text','required')+options('Formato','format',['Texto + exercício','Vídeo + exercício','Texto','Projeto'],editing.format)+field('Conteúdo da aula','body',editing.body,'required'),'Preparar nova versão')+button('Cancelar edição','editLesson(null)')):'')+card('Versões de aulas',table(['Aula','Formato e responsável','Estado','Ações'],d.lessons.map(x=>['<strong>'+esc(x.title)+'</strong><br><small>'+esc(x.course)+' · v'+x.version+'</small>',esc(x.format)+'<br><small>'+esc(x.owner)+'</small>',status(x.state),row(button('Editar','editLesson('+x.id+')')+button(x.state==='Disponível'?'Rever versão':x.state==='Rascunho'?'Enviar para revisão':'Aprovar no exemplo','reviewLesson('+x.id+')'))])),'Prepare versões e revise a experiência antes de disponibilizar.')+card('Nova aula',form('createLesson(event)',label('Título','title','','text','required')+options('Curso','course',d.courses.map(c=>c.title))+options('Formato','format',['Texto + exercício','Vídeo + exercício','Texto','Projeto'])+options('Responsável','owner',['Diego Lima','Camila Rocha'])+label('Objetivo','objective','','text','required')+field('Material','body','','required'),'Criar rascunho'));});
  register('admin-inbox','Central de tutoria',s=>{
    const list=inboxList(s);
    const items=list.map(q=>{
      const wait=hoursWaiting(q,s),sla=q.status==='Aberta'?(wait===null?'Tempo sem registro':wait>=24?'Acima de 24h':Math.floor(wait)+'h em aberto'):q.status;
      return card(q.title,row(status(q.status)+status(q.group||'Turma')+status(sla)+(q.flag?status('Sinalização'):''))+
        '<p class="muted">#'+esc(q.id)+' · '+esc(q.lesson||'Comunidade')+' · '+esc(q.time||'Agora')+'</p><p>'+esc(q.body||'')+'</p><p><strong>'+esc(q.author||'Aluno')+'</strong> · '+esc(q.owner||'Sem responsável')+'</p>'+
        (q.reply?'<blockquote>'+esc(q.reply)+'</blockquote>':'')+row((q.status==='Resolvida'?'':button(q.owner?'Reatribuir responsável':'Assumir pergunta','assign('+Number(q.id)+')'))+
        (q.group==='SQL A'?act('Abrir a mesma pergunta','Community.openQuestion('+Number(q.id)+')'):'<span class="muted">Contexto do aluno restrito à turma SQL A nesta demonstração.</span>'))+
        (q.status==='Resolvida'?'<small>Autor confirmou a solução.</small>':form('respond(event,'+Number(q.id)+')',field('Orientação e próximo passo','reply',q.reply||'','required'),'Salvar resposta simulada')));
    }).join('');
    const owners=[...new Set(visibleQueue(s).map(q=>q.owner||'Sem responsável'))];
    return card('Prioridades da fila',grid(metric('Sem tutor',list.filter(q=>q.status==='Aberta'&&!q.owner).length)+metric('Acima de 24h',list.filter(q=>q.status==='Aberta'&&hoursWaiting(q,s)!==null&&hoursWaiting(q,s)>=24).length)+metric('Aguardando confirmação',list.filter(q=>q.status==='Respondida').length)),'Sinalizações primeiro, abertas sem responsável e demais abertas por tempo conhecido. Conteúdos ocultados permanecem na moderação.')+
      card('Filtrar fila',grid(filterBox('inbox-group','Turma',groups(s))+filterBox('inbox-state','Estado',['Aberta','Respondida','Resolvida'])+filterBox('inbox-owner','Responsável',owners)+textFilter('inbox-search','Pesquisar título, aula ou autor')))+
      (items||empty('Fila sem registros neste filtro','Amplie os critérios para encontrar outras conversas.'))+
      card('Exportar fila filtrada',button('Baixar '+list.length+' registros em CSV','downloadCSV()'),'Inclui identificadores e estados, no mesmo recorte da fila.');
  });
  register('admin-moderation','Moderação da comunidade',s=>{
    const flags=[...qs(s).filter(q=>q.flag||q.moderationHistory?.length||q.moderation==='Ocultada'||q.moderation==='Em revisão').map(q=>({...q,kind:'question'})),...(s.community?.posts||[]).filter(q=>q.flag||q.moderationHistory?.length||q.moderation==='Ocultada'||q.moderation==='Em revisão').map(q=>({...q,kind:'post'})),...(window.Community?.init?.(s)?.chatReports||[]).map(q=>({...q,kind:'chat'}))];
    const list=flags.filter(q=>matchesGroup(q.moderation||'Aguardando revisão','mod-status'));
    return card('Sinalizações e histórico',filterBox('mod-status','Estado',['Aguardando revisão','Em revisão','Liberada','Ocultada'])+
      list.map(q=>'<article class="card stack"><h3>'+esc(q.title)+'</h3>'+status(q.moderation||'Aguardando revisão')+'<p>'+esc(q.body||'')+'</p><small>'+esc(q.kind==='question'?'Pergunta · '+(q.group||'Turma'):q.kind==='chat'?'Conversa sinalizada · demonstração local':'Publicação · '+(q.space||'Comunidade'))+'</small>'+
        form("moderate(event,'"+q.kind+"',"+Number(q.id)+")",options('Decisão','decision',['Em revisão','Liberada','Ocultada'],q.moderation)+field('Motivo interno','reason','','required'),'Registrar decisão')+
        '<details><summary>Histórico de decisões</summary>'+((q.moderationHistory||[]).map(h=>'<p>'+esc(h.decision)+' · '+esc(h.reason)+' · '+esc(h.at)+'</p>').join('')||'<p>Sem decisão registrada.</p>')+'</details></article>').join('')+(list.length?'':'<p class="muted">Nenhum conteúdo neste filtro.</p>'),'Decisões de conteúdo e solução pedagógica possuem registros separados.')+
      card('Política do espaço','<p>Interaja com respeito, preserve dados de clientes, peça autorização para exemplos pessoais e use os canais da turma para apoiar os colegas.</p>'+go('admin-settings','Preferências de moderação'));
  });
  register('admin-events','Eventos e mentorias',s=>card('Agenda compartilhada',eventList(s).map(e=>
    '<article class="card stack"><div class="row"><div><h3>'+esc(e.title)+'</h3><small class="muted">'+esc(e.day)+' · '+esc(e.hour)+' · '+esc(e.host)+'</small></div>'+status(e.status||'Agendado')+'</div><p>'+esc(e.description||'')+'</p>'+
    row(status((e.attendees||0)+' de '+(e.capacity||'—')+' inscrições')+status(e.group||e.space||'Todos')+button(e.status==='Cancelado'?'Reativar no exemplo':'Cancelar no exemplo','eventState('+JSON.stringify(String(e.id))+')'))+'</article>'
    ).join('')||'<p class="muted">Agenda sem encontros neste momento.</p>','Uma agenda é usada por administração e comunidade.')+
    card('Agendar encontro',form('createEvent(event)',label('Título','title','','text','required')+label('Data','day','','date','required')+label('Horário (Brasília)','hour','19:00','time','required')+label('Anfitrião','host','Tutor de demonstração','text','required')+options('Espaço','space',[...groups(s),'Todos os membros'])+options('Formato','format',['Plantão','Mentoria','Oficina','Apresentação de projetos'])+label('Vagas','capacity',20,'number','min="1" max="500" required')+field('Objetivo do encontro','description','','required'),'Criar encontro na agenda local')+go('events','Consultar agenda da comunidade')));
  register('admin-analytics','Aprendizagem e análises',s=>{
    const m=indicators(s,analyticsQueue(s)),core=Admin.coreMetrics(s),records=core.records;
    const by=groups(s).filter(g=>matchesGroup(g,'analytics')).map(group=>{
      const list=m.q.filter(q=>q.group===group),reply=list.filter(q=>q.status==='Respondida'||q.status==='Resolvida'),closed=reply.filter(q=>q.status==='Resolvida');
      return [esc(group),esc(list.length),esc(reply.length),esc(closed.length),esc(m.rate(closed.length,reply.length))];
    });
    const visits=records.filter(e=>e.event==='lesson_view');
    const completions=records.filter(e=>e.event==='practice_complete');
    const returns=records.filter(e=>e.event==='return_to_lesson');
    const peer=records.filter(e=>e.event==='peer_review');
    const answerCount=core.answered,returnedCount=core.returned;
    const peerAuthors=new Map();
    peer.forEach(e=>{const author=e.author??e.reviewer,recipient=e.recipient??e.peer;if(author&&recipient){if(!peerAuthors.has(author))peerAuthors.set(author,new Set());peerAuthors.get(author).add(recipient);}});
    const reciprocals=[...peerAuthors].filter(([a,partners])=>[...partners].some(b=>peerAuthors.get(b)?.has(a))).length;
    return card('Recorte',grid(filterBox('analytics','Turma',groups(s))+filterBox('analytics-period','Janela de atividades',['7','30'],'Toda a sessão')),'A janela controla apenas os eventos datados; a fila apresentada é um retrato atual. Ações sem turma registrada entram no total geral.')+card('Indicadores de aprendizagem',grid(metric('Confirmação de resposta',m.rate(m.resolved.length,m.responded.length),m.resolved.length+' confirmações / '+m.responded.length+' respondidas na fila atual')+
      metric('Retorno após resposta',m.rate(returnedCount,answerCount),returnedCount+' retornos posteriores à resposta / '+answerCount+' perguntas respondidas neste recorte')+
      metric('Tempo até primeira resposta',core.median===null?'Sem observações':Math.round(core.median)+' min',core.waits+' perguntas com origem registrada')+metric('Reciprocidade observada',peerAuthors.size?m.rate(reciprocals,peerAuthors.size):'Sem observações',reciprocals+' participantes da troca / '+peerAuthors.size+' autores de revisão identificados'))+
      '<p class="muted">A fila reúne dados sintéticos e mudanças feitas localmente. Os dois últimos indicadores usam somente ações vinculadas registradas na demonstração.</p>')+
      card('Atividade desta sessão',grid(metric('Visitas a aulas',visits.length,'Interações de navegação')+metric('Tentativas na prática',records.filter(e=>e.event==='feedback_view').length,'Respostas registradas no recorte')+metric('Práticas concluídas',completions.length,'Ciclos de exercício concluídos')+metric('Aulas concluídas',records.filter(e=>e.event==='lesson_complete').length,'Eventos no recorte'))+'<p class="muted">Uma visita à aula é uma interação. A confirmação de solução e a conclusão da prática têm medidas próprias.</p>')+
      card('Comparar turmas',table(['Turma','Perguntas','Respondidas','Confirmadas','Taxa'],by)+button('Exportar fila de exemplo',"downloadCSV('analytics')"))+
      card('Medidas para piloto','<p>Acompanhar em sete dias os alunos que ajudaram colegas e também receberam ajuda. Registrar o tempo entre pergunta e primeira resposta útil, a correção da solução em nova tentativa e as retomadas por turma.</p><p class="muted">Revisões registradas nesta sessão: '+peer.length+'. Retornos registrados: '+returns.length+'. Para medir taxa de retorno, o identificador da pergunta precisa acompanhar o exercício.</p>');
  });
  register('admin-certs','Certificados e critérios',s=>card('Validação acadêmica',table(['Código','Pessoa e curso','Critério','Estado','Ação'],data(s).certs.map(x=>[esc(x.id),esc(x.name)+'<br><small>'+esc(x.course)+'</small>',esc(x.criteria),status(x.status)+'<br>'+esc(x.issued),button(x.status==='Emitido (simulação)'?'Revogar no exemplo':'Simular emissão',"cert('"+x.id+"')")])),'Os códigos e as emissões são demonstrativos.')+card('Critérios de elegibilidade','<p>Verificar conclusão, atividade prática final e cadastro elegível. Oferecer revisão e rastreabilidade do código antes da emissão.</p>'+go('admin-content','Rever aulas e avaliações')));
  register('admin-automation','Automações',s=>{const d=data(s),result=d.ruleResult;return card('Regras da operação',(result?'<p role="status" class="card"><strong>'+esc(result.name)+'</strong><br>'+result.match+' registros elegíveis · '+(result.unknown||0)+' sem data suficiente. '+esc((result.results||[]).join(', '))+'</p>':'')+d.automations.map(x=>'<article class="card stack"><div class="row"><h3>'+esc(x.name)+'</h3>'+status(x.active?'Ativa no exemplo':'Desativada')+'</div><p>'+esc(x.trigger)+' · '+esc(x.condition)+'</p><p class="muted">'+esc(x.action)+'</p>'+row(button(x.active?'Pausar':'Ativar no exemplo','automation('+x.id+')')+button('Simular regra','simulateRule('+x.id+')',true))+'</article>').join(''),'Simule regras de aviso e encaminhamento antes de ativá-las no exemplo.')+card('Nova regra',form('createRule(event)',label('Nome','name','','text','required')+options('Gatilho','trigger',['Pergunta aberta','Pergunta respondida','Matrícula criada'])+label('Horas mínimas em aberto (gatilho de pergunta)','hours',24,'number','min="0" max="720" required')+options('Ação','action',['Sinalizar fila de tutoria','Preparar aviso ao aluno','Preparar orientação de boas-vindas']),'Salvar desativada'));});
  register('admin-marketing','Comunicação e campanhas',s=>{const list=data(s).drafts;return card('Rascunhos de comunicação',list.map(x=>'<article class="card stack">'+row('<h3>'+esc(x.title)+'</h3>'+status(x.status))+'<small class="muted">'+esc(x.channel)+' · '+esc(x.audience)+'</small><p>'+esc(x.body)+'</p>'+button(x.status==='Em revisão'?'Voltar ao rascunho':'Preparar revisão','reviewDraft('+x.id+')')+'</article>').join(''),'Comunique encontros, materiais novos e orientações conforme a inscrição de cada pessoa.')+card('Criar comunicação',form('createDraft(event)',label('Título','title','','text','required')+options('Canal','channel',['Mensagem interna','E-mail','Aviso na comunidade','Notificação'])+options('Público','audience',['Todos os membros',...groups(s)])+field('Mensagem','body','','required'),'Salvar rascunho'));});
  register('admin-payments','Ofertas e pagamentos',s=>{const d=data(s);return card('Ofertas em avaliação',table(['Oferta','Modalidade','Preço de teste','Liberação','Estado'],d.offers.map(x=>[esc(x.name),esc(x.type),money(x.value),esc(x.group),status(x.status)])),'Preços fictícios para explorar o fluxo do produto.')+card('Conciliação simulada',table(['Oferta','Pessoa','Meio','Valor','Estado','Ação'],d.payments.map(x=>[esc(x.offer),esc(x.member),esc(x.method),money(x.gross),status(x.status),x.status==='Estornado (simulação)'?'Encerrado':button(x.status==='Pendente'?'Simular confirmação':'Simular estorno','payment('+x.id+')')])),'Ação restrita ao estado local: pendente, confirmado ou estornado.')+card('Criar proposta de oferta',form('createOffer(event)',label('Nome','name','','text','required')+options('Modalidade','type',['Gratuita','Pagamento único','Assinatura','Por organização'])+label('Preço fictício em reais','value',0,'number','min="0" step=".01" required')+options('Turma','group',groups(s)),'Salvar proposta'))+card('Cupons de teste',table(['Código','Oferta','Desconto','Estado','Ação'],(d.coupons||[]).map((c,i)=>[esc(c.code),esc(c.offer),esc(c.percent)+'%',status(c.active?'Ativo':'Inativo'),button(c.active?'Desativar':'Ativar','toggleCoupon('+i+')')]))+form('coupon(event)',label('Código','code','','text','required maxlength="24"')+options('Oferta paga','offer',d.offers.filter(o=>o.value>0).map(o=>o.name))+label('Desconto %','percent',10,'number','min="1" max="100" required'),'Criar cupom local'),'Apenas intenção de preço e acesso. Não processa cobrança.');});
  register('admin-integrations','Integrações e serviços',s=>card('Conectores em avaliação',grid(data(s).integrations.map((x,i)=>card(x.name,status(x.status)+'<p>'+esc(x.scope)+'</p><small class="muted">'+esc(x.type)+'</small>'+button(x.status==='A avaliar'?'Simular avaliação':'Reabrir avaliação','integration('+i+')'))).join('')),'A demonstração permite organizar avaliações de conexão e finalidade. As integrações reais exigem provisionamento e avaliação própria.')+card('Configuração técnica', '<p>Mapear eventos e permissões mínimas, testar revogação, repetição de eventos, restauração e continuidade. Usar credenciais de ambiente de teste no projeto de engenharia.</p>'));
  register('admin-settings','Configurações e identidade',s=>{const x=data(s).settings;return card('Preferências da plataforma',form('settings(event)',label('Nome do ambiente','name',x.name,'text','required')+options('Fuso horário','timezone',['America/Sao_Paulo','America/Manaus','UTC'],x.timezone)+options('Idioma','locale',['Português do Brasil','English','Español'],x.locale)+options('Descoberta de espaços','discovery',['Somente membros da comunidade','Por turma','Público'],x.discovery)+options('Notificações','notifications',['Resumo semanal','Resumo diário','Somente essenciais'],x.notifications)+options('Publicação de conteúdo','approval',['Revisão obrigatória','Revisão por responsável'],x.approval)+options('Acervo do Forge Ask','assistant',['Aulas e glossário','Aulas, glossário e perguntas autorizadas','Apenas aulas'],x.assistant)+options('Retenção de eventos de demonstração','retention',['90 dias (proposta)','180 dias (proposta)','A definir'],x.retention),'Salvar preferências locais'))+card('Papéis da plataforma','<p>Aluno · Tutor · Moderador · Editor de conteúdo · Administrador.</p><p>Uma turma pode ter uma equipe de apoio própria. Configure o acesso por finalidade no ambiente de engenharia.</p>'+go('admin-members','Abrir gestão de pessoas'));});
  register('admin-audit','Histórico de operações',s=>card('Atividade administrativa local',table(['Data','Operação','Detalhe'],data(s).audit.map(x=>[esc(x.date),esc(x.what),esc(x.detail)])),'Registros de interações simuladas realizadas nesta sessão.')); 
})();

