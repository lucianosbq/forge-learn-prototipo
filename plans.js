/* Forge Learn — avaliação de três planos educacionais, sem contratação ou cobrança. */
(() => {
  'use strict';
  const tiers=[
    {id:'essencial',name:'Essencial',cents:5900,subtitle:'Aprenda no seu ritmo',features:['Acesso à grade comum prevista e comunidade','Projetos, exercícios e acompanhamento de progresso','Fórum e suporte acadêmico em grupo','Certificados das atividades elegíveis']},
    {id:'avancado',name:'Avançado',cents:10900,subtitle:'Aprofunde a prática',features:['Todos os recursos do Essencial','Laboratórios e desafios orientados','Plantões coletivos com tutoria','Assistente de IA com franquia ampliada e controle de uso']},
    {id:'mentoria',name:'Mentoria',cents:21900,subtitle:'Evolua com orientação individual',features:['Todos os recursos do Avançado','Uma sessão individual de 25 minutos por ciclo','Revisão de um projeto com orientações práticas','Reserva sujeita à capacidade e agenda aprovada']}
  ];
  const learners={ 'student-marina':'Marina Costa','student-rafael':'Rafael Nunes','student-lia':'Lia Martins' };
  const getLearner=s=>typeof qaMode!=='undefined'&&qaMode&&learners[s.supportPreviewStudent]?s.supportPreviewStudent:'student-marina';
  const day=86400000;
  const money=cents=>(cents/100).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
  const date=at=>new Date(at).toLocaleDateString('pt-BR');
  const tier=id=>tiers.find(x=>x.id===id);
  const rank=id=>tiers.findIndex(x=>x.id===id);
  const statusBadge=text=>'<span class="badge">'+esc(text)+'</span>';

  function account(s=state,learner=getLearner(s)){
    s.planAccounts ??= {};
    const value=s.planAccounts[learner] ||= {plan:'essencial',renewal:true,cycleStart:Date.now(),cycleEnd:Date.now()+30*day,requests:[],history:[]};
    if(!tier(value.plan))value.plan='essencial';
    value.requests ??= [];value.history ??= [];
    if(!Number.isFinite(value.cycleEnd))value.cycleEnd=Date.now()+30*day;
    if(!Number.isFinite(value.cycleStart)||value.cycleStart>=value.cycleEnd)value.cycleStart=value.cycleEnd-30*day;
    return value;
  }
  function quote(a,target,now=Date.now()){
    const days=Math.max(0,Math.min(30,Math.ceil((a.cycleEnd-now)/day)));
    const remaining=Math.max(0,Math.min(1,(a.cycleEnd-now)/(a.cycleEnd-a.cycleStart)));
    const price=tier(target).cents-tier(a.plan).cents;
    return {from:a.plan,target,days,difference:Math.round(Math.max(0,price)*remaining)};
  }
  function persist(message){save();refresh();if(message)toast(message);}
  function log(a,text){a.history.unshift({at:new Date().toISOString(),text});}
  function supportMessage(s,learner,text,author='student'){
    s.supportThreads ||= {};
    const thread=s.supportThreads[learner] ||= {messages:[],unreadAdmin:0,unreadStudent:0};
    thread.messages.push({author,text:text.slice(0,1500),at:new Date().toISOString()});
    const counter=author==='student'?'unreadAdmin':'unreadStudent'; thread[counter]=(thread[counter]||0)+1;
  }
  function request(a,learner,kind,target,reason){
    const existing=a.requests.find(r=>r.status==='Em análise'&&r.kind===kind&&r.target===target);
    if(existing)return null;
    const row={id:'PL-'+String(a.requests.length+1).padStart(3,'0'),kind,target,reason,status:'Em análise',at:new Date().toISOString()};
    a.requests.unshift(row);
    const detail=kind==='downgrade'?'Solicito migrar do plano '+tier(a.plan).name+' para '+tier(target).name+' no próximo ciclo.':'Solicito avaliação de cancelamento imediato/arrependimento e eventual restituição aplicável.';
    supportMessage(state,learner,'[Solicitação '+row.id+' · demonstração] '+detail+(reason?' Motivo informado: '+reason:''));
    log(a,'Solicitação '+row.id+' registrada no suporte.');
    return row;
  }
  function planCard(a,p){
    const current=p.id===a.plan,high=rank(p.id)>rank(a.plan);
    const action=current?statusBadge('Seu plano de teste'):(high?act('Simular upgrade','Plans.choose('+JSON.stringify(p.id)+')','primary'):act('Solicitar migração','Plans.choose('+JSON.stringify(p.id)+')'));
    return '<article class="card plan-card'+(p.id==='avancado'?' plan-highlight':'')+'"><div class="plan-card-head"><h2>'+esc(p.name)+'</h2>'+(p.id==='avancado'?statusBadge('Sugestão para praticantes'):'')+'</div><p class="muted">'+esc(p.subtitle)+'</p><div class="plan-price"><strong>'+money(p.cents)+'</strong><span>/ mês</span></div><small class="muted">Preço mensal proposto, sujeito a aprovação.</small><ul>'+p.features.map(feature=>'<li>'+esc(feature)+'</li>').join('')+'</ul><div class="plan-card-action">'+action+'</div></article>';
  }
  function confirmPanel(a){
    if(!a.dialog)return '';
    const target=a.dialog.target;
    if(a.dialog.kind==='upgrade'&&tier(target)&&rank(target)>rank(a.plan)){
      const q=quote(a,target),current=tier(a.plan),next=tier(target);
      return '<section id="plan-confirm" class="card plan-confirm stack" tabindex="-1"><span class="eyebrow">Confira a simulação</span><h2>Migrar para '+esc(next.name)+'</h2><dl class="plan-summary"><div><dt>Plano atual</dt><dd>'+esc(current.name)+' · '+money(current.cents)+'/mês</dd></div><div><dt>Plano proposto</dt><dd>'+esc(next.name)+' · '+money(next.cents)+'/mês</dd></div><div><dt>Dias restantes aproximados</dt><dd>'+q.days+'</dd></div><div><dt>Diferença proporcional de exemplo</dt><dd>'+money(q.difference)+'</dd></div><div><dt>Próximo ciclo simulado</dt><dd>'+money(next.cents)+'/mês</dd></div></dl><p>Ao confirmar, o plano exibido muda imediatamente. A renovação mantém a preferência anterior. A operação é fictícia e não gera cobrança nem libera serviços ainda inexistentes.</p><div class="actions">'+act('Confirmar upgrade de teste','Plans.confirmUpgrade('+JSON.stringify(target)+')','primary')+act('Voltar','Plans.close()')+'</div></section>';
    }
    if(a.dialog.kind==='downgrade'&&tier(target)&&rank(target)<rank(a.plan))return '<section id="plan-confirm" class="card plan-confirm stack" tabindex="-1"><h2>Solicitar o plano '+esc(tier(target).name)+'</h2><p>Seu plano de teste atual continua enquanto a solicitação é analisada. A proposta é efetivar a alteração a partir do próximo ciclo, sem apagar registros de estudo ou restringir direitos adquiridos.</p><form class="stack" onsubmit="Plans.sendDowngrade(event,'+esc(JSON.stringify(target))+')"><label>Motivo (opcional)<textarea name="reason" rows="3" maxlength="300" placeholder="Se quiser, conte o que motivou a alteração."></textarea></label><div class="actions"><button type="submit" class="btn primary">Enviar solicitação ao suporte</button>'+act('Voltar','Plans.close()')+'</div></form></section>';
    if(a.dialog.kind==='cancel')return '<section id="plan-confirm" class="card plan-confirm stack" tabindex="-1"><h2>Cancelar renovação</h2><p>O exemplo deixa de simular a renovação automática. O acesso do ciclo vigente fica registrado até '+date(a.cycleEnd)+', com histórico, anotações e certificados preservados. Nenhum motivo será exigido.</p><div class="actions">'+act('Confirmar cancelamento de renovação','Plans.cancelRenewal()','primary')+act('Voltar','Plans.close()')+'</div></section>';
    if(a.dialog.kind==='refund')return '<section id="plan-confirm" class="card plan-confirm stack" tabindex="-1"><h2>Cancelamento imediato ou arrependimento</h2><p>Registre um pedido direto, inclusive eventual restituição devida conforme as condições efetivamente contratadas e os direitos legais. A demonstração enviará o pedido à conversa de suporte local e desativará a renovação simulada.</p><form class="stack" onsubmit="Plans.sendRefund(event)"><label>Motivo (opcional)<textarea name="reason" rows="3" maxlength="300"></textarea></label><div class="actions"><button type="submit" class="btn primary">Registrar solicitação de cancelamento</button>'+act('Voltar','Plans.close()')+'</div></form></section>';
    return '';
  }
  function render(s=state){
    const a=account(s),current=tier(a.plan);
    const pending=a.requests.length?'<section class="card stack"><h2>Solicitações ao suporte</h2>'+a.requests.map(row=>'<article class="plan-history-row"><div><strong>'+esc(row.id)+' · '+esc(row.kind==='downgrade'?'Migração para '+tier(row.target).name:'Cancelamento/revisão de restituição')+'</strong><small>'+date(row.at)+'</small></div>'+statusBadge(row.status)+'</article>').join('')+go('support-chat','Abrir conversa de suporte')+'</section>':'';
    const history=a.history.length?'<section class="card stack"><h2>Histórico da assinatura de demonstração</h2>'+a.history.map(x=>'<article class="plan-history-row"><span>'+esc(x.text)+'</span><small>'+date(x.at)+'</small></article>').join('')+'</section>':'';
    return '<div class="plans-page stack"><section class="hero"><span class="eyebrow">Opções em avaliação</span><h1>Seu plano de aprendizagem</h1><p>Compare a proposta de acesso e orientação. Os valores, benefícios e regras ainda dependem de aprovação da LakeForge.</p></section><section class="card plan-current"><div><span class="badge">Assinatura fictícia</span><h2>'+esc(current.name)+'</h2><strong>'+money(current.cents)+' por mês</strong><p>Ciclo simulado até '+date(a.cycleEnd)+' · '+(a.renewal?'Renovação de teste ativa':'Renovação de teste cancelada')+'.</p>'+(a.nextPlan?'<p>Alteração programada na simulação para '+esc(tier(a.nextPlan).name)+' no próximo ciclo.</p>'+(a.renewal?act('Simular virada do ciclo','Plans.nextCycle()'):'<small>Não haverá novo ciclo enquanto a renovação estiver cancelada.</small>'):'')+'</div><div class="actions">'+go('support-chat','Falar com suporte')+(a.renewal?act('Cancelar renovação','Plans.dialog("cancel")'):act('Reativar renovação de teste','Plans.resume()'))+act('Cancelamento imediato ou arrependimento','Plans.dialog("refund")','link')+'</div></section>'+confirmPanel(a)+'<div class="plan-grid">'+tiers.map(p=>planCard(a,p)).join('')+'</div>'+pending+history+'<section class="card stack"><h2>Condições da proposta</h2><p>Plano mensal, valores em reais e sem compromisso anual previsto neste cenário. Para upgrades, uma diferença proporcional ao período restante é mostrada antes da confirmação. Migrações para planos inferiores passam pelo suporte apenas para coordenar o período e os serviços; o aluno pode cancelar a renovação diretamente, sem motivo obrigatório.</p><p>O protótipo não cobra, não contrata, não confirma reembolsos e não modifica o acesso real. As condições efetivas, os limites de tutoria e IA, os prazos, a cobrança, as regras de cancelamento e as políticas de privacidade dependem de revisão antes do lançamento. Direitos previstos na legislação e contratos aplicáveis precisam ser respeitados.</p></section></div>';
  }
  function renderAdmin(s=state){
    const accounts=s.planAccounts||{};
    const rows=Object.entries(accounts).flatMap(([id,a])=>a.requests.map(row=>({id,a,row}))).sort((x,y)=>y.row.at.localeCompare(x.row.at));
    return '<div class="plans-page stack"><section class="card"><h1>Solicitações de planos</h1><p>Operação de demonstração. As solicitações também estão nas conversas de suporte dos alunos. Nenhuma cobrança ou contratação é realizada.</p></section><section class="card stack"><h2>Fila de revisão</h2>'+(rows.length?rows.map(({id,a,row})=>'<article class="plan-admin-row"><div><strong>'+esc(learners[id]||'Aluno')+' · '+esc(row.id)+'</strong><p>'+esc(row.kind==='downgrade'?tier(row.target).name+' no próximo ciclo':'Cancelamento imediato e revisão de direitos')+'</p><small>'+esc(row.reason||'Motivo não informado')+'</small></div>'+statusBadge(row.status)+(row.status==='Em análise'?'<div class="actions">'+act(row.kind==='downgrade'?'Aprovar migração de teste':'Registrar análise de cancelamento','Plans.review('+JSON.stringify(id)+','+JSON.stringify(row.id)+')','primary')+'</div>':'')+'</article>').join(''):'<p class="muted">Nenhuma solicitação nesta sessão.</p>')+'</section>'+go('admin-support','Abrir suporte')+'</div>';
  }
  function focus(){document.getElementById('plan-confirm')?.focus();}
  const api={render,renderAdmin,
    choose(target){const a=account();if(!tier(target)||target===a.plan)return;a.dialog={kind:rank(target)>rank(a.plan)?'upgrade':'downgrade',target};persist();focus();},
    dialog(kind){if(!['cancel','refund'].includes(kind))return;account().dialog={kind};persist();focus();},
    close(){delete account().dialog;persist();},
    confirmUpgrade(target){const a=account();if(a.dialog?.kind!=='upgrade'||a.dialog.target!==target||!tier(target)||rank(target)<=rank(a.plan))return;const q=quote(a,target);a.plan=target;delete a.dialog;if(a.nextPlan)delete a.nextPlan;log(a,'Upgrade simulado para '+tier(target).name+' · diferença demonstrativa '+money(q.difference)+'.');persist('Plano de teste atualizado imediatamente. Nenhuma cobrança realizada.');},
    sendDowngrade(event,target){event.preventDefault();const a=account(),learner=getLearner(state);if(a.dialog?.kind!=='downgrade'||a.dialog.target!==target||!tier(target)||rank(target)>=rank(a.plan))return;const reason=String(new FormData(event.target).get('reason')||'').trim().slice(0,300);const row=request(a,learner,'downgrade',target,reason);delete a.dialog;persist(row?'Solicitação registrada na conversa do suporte.':'Já há uma solicitação em análise.');},
    cancelRenewal(){const a=account();if(a.dialog?.kind!=='cancel')return;a.renewal=false;delete a.dialog;log(a,'Renovação de teste cancelada.');persist('Renovação simulada cancelada.');},
    resume(){const a=account();if(a.renewal)return;a.renewal=true;log(a,'Renovação de teste reativada.');persist('Renovação de teste reativada.');},
    sendRefund(event){event.preventDefault();const a=account(),learner=getLearner(state);if(a.dialog?.kind!=='refund')return;const reason=String(new FormData(event.target).get('reason')||'').trim().slice(0,300);a.renewal=false;const row=request(a,learner,'refund','',reason);delete a.dialog;persist(row?'Cancelamento registrado no suporte, renovação de teste desativada.':'Solicitação de cancelamento já está em análise.');},
    nextCycle(){const a=account();if(!a.renewal||!tier(a.nextPlan))return;const next=tier(a.nextPlan);a.plan=next.id;delete a.nextPlan;a.cycleStart=a.cycleEnd;a.cycleEnd=a.cycleStart+30*day;log(a,'Novo ciclo simulado no plano '+next.name+'.');persist('Migração de teste aplicada. Não houve cobrança.');},
    review(learner,id){if(state.role!=='admin'||!learners[learner])return;const a=account(state,learner),row=a.requests.find(r=>r.id===id&&r.status==='Em análise');if(!row)return;if(row.kind==='downgrade'){if(!tier(row.target)||rank(row.target)>=rank(a.plan)){row.status='Reavaliar alteração';persist('Plano atual mudou desde a solicitação.');return;}a.nextPlan=row.target;row.status='Programada para próximo ciclo';}else{row.status='Análise de direitos registrada';}log(a,'Revisão administrativa de '+row.id+' · '+row.status+'.');supportMessage(state,learner,'[Revisão '+row.id+' · demonstração] '+row.status+'. Nenhuma cobrança ou restituição real foi processada.','agent');persist('Revisão local registrada.');}
  };
  window.Plans=api;
})();



