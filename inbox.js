/* Forge Learn — projeção de atividades em uma caixa unificada. Sem cópia das fontes de conteúdo. */
(() => {
  'use strict';
  const roles={student:'aluno',admin:'administracao'};
  const statusList=['Em aberto','Resolvidas','Arquivadas','Todas'];
  const norm=value=>String(value??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
  const titleCase=value=>String(value||'').replace(/^./,v=>v.toUpperCase());
  const since=value=>{const time=typeof value==='number'?value:Date.parse(value);return Number.isFinite(time)?Math.max(0,(Date.now()-time)/3600000):null;};

  function preferences(s,admin){
    s.inboxViews ??= {};
    const key=admin?roles.admin:roles.student;
    return s.inboxViews[key] ||= {filter:'Em aberto',channel:'Todas',search:'',selected:null,marks:{}};
  }
  function eventFor(s,q){return (s.activity||[]).filter(event=>String(event.questionId)===String(q.id)&&['question_create','question_reopen','question_reply'].includes(event.event)).slice(-1)[0];}
  function item(key,channel,title,detail,action,options={}){
    return {key,channel,title:String(title||'Atividade'),detail:String(detail||''),action,score:options.score??1,reason:options.reason||'Atividade informativa',version:String(options.version??'1'),sourceStatus:options.status||'Em aberto',time:options.time||''};
  }
  function makeItems(s,admin=false){
    const c=window.Community?.init?.(s)||s.community||{},questions=s.questions||[],items=[];
    const own=questions.filter(q=>q.own&&q.group==='SQL A'&&q.moderation!=='Ocultada');
    const eligibleQuestions=admin?questions.filter(q=>q.moderation!=='Ocultada'):own;
    for(const q of eligibleQuestions){
      if(admin&&q.flag&&q.moderation==='Em revisão')continue;
      const event=eventFor(s,q),hours=since(q.respondedAt||event?.at||q.createdAt),danger=admin&&q.status==='Aberta'&&hours!==null&&hours>=24;
      const status=q.status==='Resolvida'?'Resolvidas':'Em aberto';
      const score=danger?5:admin?q.status==='Aberta'?4:q.status==='Respondida'?2:1:q.status==='Respondida'?4:q.status==='Aberta'?2:1;
      const detail=admin?[q.group,q.author,q.lesson,q.owner||'Sem responsável',q.status].filter(Boolean).join(' · '):[q.lesson,q.status,q.reply||q.body].filter(Boolean).join(' · ');
      items.push(item('question:'+q.id,'Perguntas',q.title,detail,{kind:admin?'adminQuestion':'question',id:q.id},{score,reason:danger?'Pergunta aberta há pelo menos 24h':q.status==='Respondida'&&!admin?'Resposta aguardando sua confirmação':q.status==='Aberta'&&admin?'Pergunta aguarda atendimento':'Acompanhar situação da dúvida',version:[q.status,q.replyVersion||0,event?.at].join('|'),status,time:q.time}));
    }
    if(admin){
      const reports=[...questions.filter(q=>q.flag||q.moderationHistory?.length).map(q=>({kind:'question',value:q})),...(c.posts||[]).filter(p=>p.flag||p.moderationHistory?.length).map(p=>({kind:'post',value:p})),...(c.chatReports||[]).filter(report=>typeof report==='object').map(value=>({kind:'chat',value}))];
      reports.forEach(({kind,value})=>{
        const open=value.flag||value.moderation==='Em revisão';
        items.push(item('report:'+kind+':'+value.id,'Moderação',value.title||'Denúncia de conversa',[kind==='chat'?'Conversa denunciada':'Conteúdo sinalizado',value.moderation||'Em revisão',open?'Acesse a origem para avaliar':'Decisão registrada'].join(' · '),{kind:'route',route:'admin-moderation'},{score:open?5:1,reason:open?'Denúncia exige análise humana':'Decisão de moderação registrada',version:[value.moderation,value.flag,value.moderationHistory?.length||0].join('|'),status:open?'Em aberto':'Resolvidas',time:value.time}));
      });
      for(const member of s.admin?.members||[]){if(member.status!=='Convite pendente')continue;items.push(item('invite:'+member.id,'Solicitações','Convite pendente de '+member.name,[member.group,member.role,member.status].join(' · '),{kind:'adminMembers'},{score:3,reason:'Convite de acesso aguarda acompanhamento',version:member.status}));}
      for(const index of Object.keys(s.supportThreads||{})){
        const thread=s.supportThreads[index],last=thread.messages?.slice(-1)[0];if(!last)continue;
        const waiting=last.author==='student';const name=index==='student-marina'?(s.student?.profile?.name||'Marina Costa'):index==='student-rafael'?'Rafael Nunes':index==='student-lia'?'Lia Martins':'Aluno';
        items.push(item('support:'+index,'Suporte','Atendimento de '+name,[thread.messages.length+' mensagens',waiting?'Aguardando equipe':'Resposta enviada',last.text].join(' · '),{kind:'adminSupport',id:index},{score:waiting?4:1,reason:waiting?'Aluno aguarda resposta da equipe':'Última mensagem da equipe',version:thread.messages.length+':'+last.at,status:waiting?'Em aberto':'Resolvidas',time:last.at}));
      }
      return items;
    }
    const ownIds=new Set(own.map(q=>String(q.id)));
    for(const n of c.notifications||[]){
      if(n.questionId&&ownIds.has(String(n.questionId)))continue;
      if(n.questionId&&!questions.some(q=>q.id===n.questionId&&q.group==='SQL A'&&q.moderation!=='Ocultada'))continue;
      items.push(item('notice:'+n.id,'Notificações',n.text,[n.category||'Aviso',n.read?'Lida':'Nova'].join(' · '),{kind:'notification',id:n.id},{score:n.read?1:3,reason:n.read?'Aviso lido':'Aviso ainda não lido',version:n.version||n.id,status:n.archived?'Arquivadas':n.read?'Resolvidas':'Em aberto',time:n.time}));
    }
    for(const p of c.posts||[]){
      if(p.author!=='Você'||p.moderation==='Ocultada'||(p.space==='sql'&&!(c.joined||[]).includes('sql')))continue;
      const comments=(p.comments||[]).filter(comment=>comment.author!=='Você');if(!comments.length)continue;
      const last=comments.slice(-1)[0];
      items.push(item('comments:'+p.id,'Comentários',p.title,comments.length+' comentário(s) de colegas · '+last.author+': '+last.text,{kind:'post',id:p.id},{score:3,reason:'Comentário de colega em sua publicação',version:comments.length,time:p.time}));
    }
    if(c.dmEnabled!==false){for(const [id,messages] of Object.entries(c.messages||{})){
      if((c.blocked||[]).includes(id)||!(c.connections||[]).includes(id)||(c.chatReports||[]).some(report=>report.memberId===id&&report.moderation==='Ocultada'))continue;
      const incoming=messages.filter(message=>message.author!=='Você');if(!incoming.length)continue;
      const last=incoming.slice(-1)[0];
      items.push(item('message:'+id,'Mensagens','Conversa com '+last.author,last.text,{kind:'message',id},{score:3,reason:'Mensagem de colega',version:messages.length,status:messages.slice(-1)[0]?.author==='Você'?'Resolvidas':'Em aberto',time:last.time}));
    }}
    for(const id of c.pending||[]){if((c.blocked||[]).includes(id))continue;items.push(item('connection:'+id,'Solicitações','Solicitação de conexão',titleCase(id)+' · aguardando aceite demonstrativo',{kind:'route',route:'connections'},{score:2,reason:'Conexão aguarda aceite',version:'pendente'}));}
    const learner=typeof qaMode!=='undefined'&&qaMode&&['student-marina','student-rafael','student-lia'].includes(s.supportPreviewStudent)?s.supportPreviewStudent:'student-marina';
    const thread=s.supportThreads?.[learner],last=thread?.messages?.slice(-1)[0];
    if(last)items.push(item('support:'+learner,'Suporte','Seu suporte privado',[thread.messages.length+' mensagens',last.author==='agent'?'Resposta da equipe':'Aguardando equipe'].join(' · '),{kind:'route',route:'support-chat'},{score:last.author==='agent'?4:2,reason:last.author==='agent'?'Resposta do suporte disponível':'Atendimento em andamento',version:thread.messages.length+':'+last.at,status:'Em aberto',time:last.at}));
    const askCount=s.student?.chat?.length||0;
    if(askCount)items.push(item('ask:private','Forge Ask','Histórico privado do Forge Ask',askCount+' interação(ões) disponíveis exclusivamente no assistente do estudante',{kind:'route',route:'ask'},{score:1,reason:'Conteúdo de apoio ao estudo',version:askCount,status:'Resolvidas'}));
    return items;
  }

  function present(s,admin){const view=preferences(s,admin);return makeItems(s,admin).map(entry=>{
    const mark=view.marks[entry.key];return {...entry,status:mark?.version===entry.version?mark.status:entry.sourceStatus};
  }).sort((a,b)=>b.score-a.score||String(a.key).localeCompare(String(b.key),'pt-BR',{numeric:true}));}
  function labelPriority(entry){return entry.score>=4?'Alta':entry.score>=2?'Normal':'Baixa';}
  function badge(entry){return '<span class="inbox-priority inbox-p'+labelPriority(entry).toLowerCase()+'">'+labelPriority(entry)+'</span>';}
  function actItem(label,method,key,cls=''){return act(label,'Inbox.'+method+'('+JSON.stringify(key)+')',cls);}
  function selectControl(id,label,values,selected,method){return '<label for="'+id+'">'+label+'<select id="'+id+'" onchange="Inbox.'+method+'(this.value)">'+values.map(value=>'<option'+(value===selected?' selected':'')+'>'+esc(value)+'</option>').join('')+'</select></label>';}
  function render(s=state,admin=false){
    const view=preferences(s,admin),all=present(s,admin),channels=['Todas',...new Set(all.map(entry=>entry.channel))],needle=norm(view.search);
    if(!channels.includes(view.channel))view.channel='Todas';
    const visible=all.filter(entry=>(view.filter==='Todas'||entry.status===view.filter)&&(view.channel==='Todas'||entry.channel===view.channel)&&(!needle||norm(entry.title+' '+entry.detail+' '+entry.channel).includes(needle)));
    let selected=visible.find(entry=>entry.key===view.selected)||visible[0];
    const counts=statusList.slice(0,3).map(status=>'<button class="inbox-tab'+(status===view.filter?' active':'')+'" aria-pressed="'+(status===view.filter)+'" onclick="Inbox.setStatus('+esc(JSON.stringify(status))+')">'+esc(status)+' <span>'+all.filter(entry=>entry.status===status).length+'</span></button>').join('');
    const tabs=counts+'<button type="button" class="inbox-tab'+(view.filter==='Todas'?' active':'')+'" aria-pressed="'+(view.filter==='Todas')+'" onclick="Inbox.setStatus(\'Todas\')">Todas <span>'+all.length+'</span></button>';
    const list=visible.length?visible.map(entry=>'<button type="button" class="inbox-list-item'+(entry.key===selected?.key?' active':'')+'" aria-pressed="'+(entry.key===selected?.key)+'" onclick="Inbox.select('+esc(JSON.stringify(entry.key))+')"><span class="inbox-list-top"><small>'+esc(entry.channel)+'</small>'+badge(entry)+'</span><strong>'+esc(entry.title)+'</strong><span class="inbox-snippet">'+esc(entry.detail)+'</span><small>'+esc(entry.status)+'</small></button>').join(''):'<p class="muted inbox-empty">Nenhuma atividade neste filtro.</p>';
    const detail=selected?'<div class="inbox-detail-top"><span class="badge">'+esc(selected.channel)+'</span>'+badge(selected)+'</div><h2>'+esc(selected.title)+'</h2><p class="inbox-detail-body">'+esc(selected.detail)+'</p><div class="inbox-meta"><strong>'+esc(selected.status)+'</strong><small>'+esc(selected.reason)+'</small></div>'+ (selected.time?'<small class="muted">Origem: '+esc(selected.time)+'</small>':'')+'<div class="inbox-actions">'+actItem('Abrir na origem','open',selected.key,'primary')+(selected.status==='Em aberto'?actItem('Marcar resolvida na caixa','resolve',selected.key)+actItem('Arquivar na caixa','archive',selected.key):actItem('Restaurar à caixa','restore',selected.key))+'</div><small class="muted">A organização desta caixa é local. As decisões de tutoria, moderação e suporte continuam na tela de origem.</small>':'<div class="inbox-empty"><h2>Selecione uma atividade</h2><p class="muted">A caixa reúne as suas tarefas e os avisos das áreas existentes.</p></div>';
    return '<div class="inbox-page stack"><header class="card inbox-header"><h1>'+ (admin?'Caixa de entrada da equipe':'Sua caixa de entrada')+'</h1><p>'+ (admin?'Priorize dúvidas, atendimentos, solicitações e moderação com a origem de cada item.':'Veja respostas, mensagens, comentários e avisos no mesmo lugar.')+'</p><div class="inbox-tabs">'+tabs+'</div><div class="inbox-filters"><form class="inbox-search" onsubmit="event.preventDefault();Inbox.search(this.elements[0].value)"><label for="inbox-search">Buscar na caixa<input id="inbox-search" type="search" value="'+esc(view.search)+'" placeholder="Tema ou atividade"></label><button type="submit">Buscar</button></form>'+selectControl('inbox-channel','Origem',channels,view.channel,'setChannel')+'</div></header><div class="inbox-grid"><section class="card inbox-list" aria-label="Atividades"><div class="inbox-list-header"><h2>'+visible.length+' atividade(s)</h2><small>Prioridade e identificação</small></div>'+list+'</section><section class="card inbox-detail" aria-label="Detalhe da atividade">'+detail+'</section></div></div>';
  }

  const isAdmin=()=>state.route==='admin-priority-inbox';
  const get=()=>preferences(state,isAdmin());
  function update(){save();refresh();}
  function current(key){return present(state,isAdmin()).find(entry=>entry.key===key);}
  function mark(key,status){const entry=current(key);if(!entry)return;get().marks[key]={version:entry.version,status};update();toast(status==='Resolvidas'?'Atividade marcada como resolvida nesta caixa.':'Atividade arquivada nesta caixa.');}
  window.Inbox={render:s=>render(s,false),renderAdmin:s=>render(s,true),
    select(key){get().selected=key;update();},setStatus(value){if(statusList.includes(value)){get().filter=value;update();}},setChannel(value){get().channel=value;update();},search(value){get().search=String(value||'').trim();update();},
    resolve(key){mark(key,'Resolvidas');},archive(key){mark(key,'Arquivadas');},restore(key){const entry=current(key);if(!entry)return;get().marks[key]={version:entry.version,status:'Em aberto'};get().filter='Em aberto';get().selected=key;update();toast('Atividade restaurada à caixa.');},
    open(key){const entry=current(key);if(!entry)return;const action=entry.action;
      switch(action.kind){
        case 'question':Community.openQuestion(action.id);break;
        case 'post':Community.openPost(action.id);break;
        case 'notification':Community.openNotification(action.id);break;
        case 'message':Community.chatOpen(action.id);break;
        case 'adminQuestion':navigate('admin-inbox');if(window.ForgeAdmin){['inbox-group','inbox-state','inbox-owner'].forEach(id=>ForgeAdmin.filter(id,'Todos'));ForgeAdmin.filter('inbox-search',entry.title);}break;
        case 'adminMembers':navigate('admin-members');if(window.ForgeAdmin)ForgeAdmin.filter('member-status','Convite pendente');break;
        case 'adminSupport':navigate('admin-support');window.studentSupport?.select?.(action.id);break;
        default:navigate(action.route);
      }
    }
  };
})();
