'use strict';

(() => {
  const clean=v=>String(v??'').trim();
  const recorded=(s,...types)=>(s.activity||[]).some(e=>e.actorRole!=='admin'&&types.includes(e.event));
  const profile=s=>s.student?.profile||{};
  const changedProfile=s=>{
    const p=profile(s);
    return [['name','Marina Costa'],['bio','Analista de dados em formação'],['availability','Noites e fins de semana']].some(([field,original])=>clean(p[field])&&clean(p[field])!==original);
  };
  const changedGoal=s=>clean(profile(s).goal)&&clean(profile(s).goal)!=='Conferir indicadores com confiança';
  const lessonsCompleted=s=>Object.values(s.student?.completed||{}).some(Boolean);
  const steps=[
    {id:'profile',title:'Confirme seus dados e preferências',description:'Revise o nome de exibição, sua disponibilidade e as escolhas de privacidade.',optional:true,label:'Editar meu perfil',action:'Onboarding.openProfile("name")',done:s=>!!s.onboarding?.profileSaved||changedProfile(s)},
    {id:'goal',title:'Defina um objetivo de aprendizagem',description:'Escolha uma habilidade que deseja desenvolver e registre uma meta.',optional:true,label:'Definir objetivo',action:'Onboarding.openProfile("goal")',done:s=>!!clean(profile(s).goal)&&(!!s.onboarding?.goalSaved||changedGoal(s))},
    {id:'space',title:'Conheça um espaço da comunidade',description:'Abra o espaço da sua turma ou um assunto de interesse.',optional:true,label:'Explorar espaços',route:'spaces',done:s=>recorded(s,'space_open','space_join')||(s.community?.joined||[]).some(id=>!['sql','boas-vindas'].includes(id))},
    {id:'connections',title:'Encontre um colega de aprendizagem',description:'Escolha alguém com quem compartilhar práticas, caso queira.',optional:true,label:'Conhecer membros',route:'members',done:s=>recorded(s,'connection_request','connection_accept','peer_review')||(s.community?.connections||[]).some(id=>id!=='lia')||!!(s.community?.pending||[]).length},
    {id:'chat',title:'Experimente uma conversa individual',description:'Envie uma mensagem a um colega quando houver algo útil a compartilhar.',optional:true,label:'Abrir mensagens',route:'messages',done:s=>recorded(s,'peer_message')||Object.values(s.community?.messages||{}).some(thread=>Array.isArray(thread)&&thread.some(m=>m.author==='Você'))},
    {id:'study-group',title:'Conheça os grupos de estudo',description:'Crie um grupo ou participe de uma prática em conjunto.',optional:true,label:'Explorar grupos',route:'study-groups',done:s=>recorded(s,'study_group_create','study_group_join')||(s.community?.studyGroups||[]).some(g=>g.joined)},
    {id:'lesson',title:'Abra sua primeira aula',description:'Escolha um conteúdo e comece a aprender no seu ritmo.',optional:false,label:'Começar uma aula',action:'Onboarding.firstLesson()',done:s=>recorded(s,'lesson_view','lesson_complete')||lessonsCompleted(s)},
    {id:'practice',title:'Faça a primeira tentativa de prática',description:'Responda um exercício e use o feedback para conferir sua solução.',optional:false,label:'Praticar agora',route:'practice',done:s=>recorded(s,'practice_attempt','feedback_view','practice_complete')||Number(s.student?.attempts||0)>0},
    {id:'question',title:'Registre a primeira dúvida da turma',description:'Se precisar de ajuda, compartilhe uma pergunta contextual e teste a orientação.',optional:true,label:'Fazer uma pergunta',action:'Onboarding.openQuestion()',done:s=>recorded(s,'question_create')}
  ];
  const findStep=id=>steps.find(step=>step.id===id);
  const ensure=()=>{
    if(!state.onboarding||typeof state.onboarding!=='object'||Array.isArray(state.onboarding))state.onboarding={};
    if(!Array.isArray(state.onboarding.skipped))state.onboarding.skipped=[];
    return state.onboarding;
  };
  function statuses(s){
    const skipped=Array.isArray(s.onboarding?.skipped)?s.onboarding.skipped:[];
    return steps.map(step=>({...step,status:step.done(s)?'done':step.optional&&skipped.includes(step.id)?'skipped':'pending'}));
  }
  function summary(s){
    const items=statuses(s),done=items.filter(step=>step.status==='done').length,skipped=items.filter(step=>step.status==='skipped').length;
    return {items,done,skipped,remaining:items.length-done-skipped,total:items.length,percent:Math.round((done+skipped)*100/items.length)};
  }
  const icon=status=>status==='done'?'✓':status==='skipped'?'–':'○';
  const statusLabel=status=>status==='done'?'Concluída':status==='skipped'?'Pulada':'Pendente';
  const primary=step=>step.action?act(step.label,step.action,'primary'):go(step.route,step.label,'primary');
  const progress=m=>'<div class="onboarding-progress-label"><span>'+m.done+' de '+m.total+' concluídas'+(m.skipped?' · '+m.skipped+(m.skipped===1?' opcional pulada':' opcionais puladas'):'')+'</span><strong>'+m.percent+'%</strong></div><progress max="'+m.total+'" value="'+(m.done+m.skipped)+'" aria-label="Etapas concluídas ou puladas"></progress><small class="muted">O progresso conta conclusões e etapas opcionais que você escolheu pular.</small>';
  function row(step){
    const key=JSON.stringify(step.id),option=step.optional?'Opcional':'Etapa de aprendizagem';
    return '<article class="onboarding-step onboarding-'+step.status+'"><span class="onboarding-step-mark" aria-hidden="true">'+icon(step.status)+'</span><div class="onboarding-step-copy"><h3>'+esc(step.title)+'</h3><p>'+esc(step.description)+'</p><div class="onboarding-step-tags"><span class="badge">'+option+'</span><span class="onboarding-state">'+statusLabel(step.status)+'</span></div></div><div class="onboarding-step-actions">'+(step.status==='pending'?primary(step)+(step.optional?act('Pular etapa','Onboarding.skip('+key+')'):''):step.status==='skipped'?act('Retomar etapa','Onboarding.restore('+key+')'):act('Revisitar','Onboarding.revisit('+key+')','link'))+'</div></article>';
  }
  function focusAfterRoute(route,selector){navigate(route);const field=document.querySelector(selector);if(field?.focus){field.focus({preventScroll:true});field.scrollIntoView?.({block:'center'})}}
  window.Onboarding={
    widget(s=state){
      const m=summary(s),next=m.items.find(step=>step.status==='pending'&&!step.optional)||m.items.find(step=>step.status==='pending');
      return '<section class="card onboarding-widget" aria-label="Primeiros passos"><div class="onboarding-widget-heading"><div><div class="eyebrow">SUA JORNADA</div><h2>Primeiros passos</h2></div><span class="badge">'+m.done+'/'+m.total+' concluídas</span></div>'+progress(m)+(next?'<div class="onboarding-next"><div><small class="muted">Próximo passo sugerido</small><strong>'+esc(next.title)+'</strong></div>'+primary(next)+'</div>':'<p class="onboarding-done-note">Checklist concluído. Continue sua aprendizagem quando quiser.</p>')+go('student-onboarding','Ver todos os primeiros passos','secondary')+'</section>';
    },
    render(s=state){const m=summary(s);return '<div class="hero onboarding-hero"><div class="eyebrow">COMECE DO SEU JEITO</div><h1>Primeiros passos</h1><p>Aprenda no seu ritmo. Conheça os recursos, pratique e interaja quando isso ajudar seus objetivos.</p></div><section class="card onboarding-overview"><h2>Sua jornada inicial</h2>'+progress(m)+(m.remaining===0?'<p>Você tratou todas as etapas. As opcionais continuam disponíveis.</p>':'')+'</section><section class="onboarding-list" aria-label="Checklist de primeiros passos">'+m.items.map(row).join('')+'</section>';},
    recordProfileSaved(p){const data=ensure();data.profileSaved=!!clean(p?.name);data.goalSaved=!!clean(p?.goal);save();},
    skip(id){const step=findStep(id);if(!step?.optional||step.done(state))return;const data=ensure();if(!data.skipped.includes(id))data.skipped.push(id);save();refresh();toast('Etapa opcional pulada. Você pode retomá-la a qualquer momento.');},
    restore(id){const step=findStep(id);if(!step?.optional)return;const data=ensure();data.skipped=data.skipped.filter(item=>item!==id);save();refresh();toast('Etapa disponível novamente.');},
    openProfile(field){const allowed=field==='goal'?'goal':'name';focusAfterRoute('profile','#student-profile [name="'+allowed+'"]');},
    firstLesson(){if(window.studentActions?.canOpenLesson?.('sql',0)&&window.studentActions?.open)window.studentActions.open('sql',0);else navigate('catalog');},
    openQuestion(){focusAfterRoute('questions','#qt');},
    revisit(id){const step=findStep(id);if(!step)return;if(step.route)return navigate(step.route);if(id==='profile'||id==='goal')return this.openProfile(id==='goal'?'goal':'name');if(id==='lesson')return this.firstLesson();if(id==='question')return this.openQuestion();}
  };
  register('student-onboarding','Primeiros passos',s=>window.Onboarding.render(s));
})();
