'use strict';

(() => {
  const scope={group:'SQL A',courseId:'sql',courseTitle:'SQL para análise de dados'};
  const canAccess=s=>!Array.isArray(s.student?.enrolled)||s.student.enrolled.includes(scope.courseId);
  const belongsToScope=g=>g?.group===scope.group&&g?.courseId===scope.courseId;
  const normalize=value=>String(value??'').trim().normalize('NFC').replace(/\s+/g,' ').toLocaleLowerCase('pt-BR');
  const groupsOf=(s=state)=>{
    const community=window.Community.init(s);
    if(!Array.isArray(community.studyGroups))community.studyGroups=[];
    return community.studyGroups;
  };
  const findGroup=(id,s=state)=>canAccess(s)?groupsOf(s).find(g=>String(g.id)===String(id)&&belongsToScope(g)):undefined;
  const isJoined=(id,s=state)=>findGroup(id,s)?.joined===true;
  const eventsOf=(id,s=state)=>window.Community.init(s).events.filter(e=>String(e.studyGroupId)===String(id)&&e.group===scope.group&&e.courseId===scope.courseId);
  const action=(title,method,id,cls='')=>act(title,'StudyGroups.'+method+'('+JSON.stringify(String(id))+')',cls);
  const formatDay=day=>{const parsed=new Date(day+'T12:00:00');return Number.isNaN(parsed.getTime())?day:new Intl.DateTimeFormat('pt-BR',{day:'2-digit',month:'short',year:'numeric'}).format(parsed);};
  function nextId(items,prefix){
    const max=items.reduce((highest,item)=>{
      const id=String(item.id);
      return id.startsWith(prefix)&&/^\d+$/.test(id.slice(prefix.length))?Math.max(highest,Number(id.slice(prefix.length))):highest;
    },0);
    return prefix+(max+1);
  }
  function finish(message){save();refresh();toast(message);}
  function credit(event,key,detail={}){track(event,{...detail,key,group:scope.group,course:scope.courseId,actorRole:state.role});}
  function getField(form,name,max){return String(new FormData(form).get(name)??'').trim().slice(0,max);}
  function isValidDate(day,hour){
    if(!/^\d{4}-\d{2}-\d{2}$/.test(day)||!/^\d{2}:\d{2}$/.test(hour))return false;
    const date=new Date(day+'T00:00:00Z');
    const [h,m]=hour.split(':').map(Number);
    return Number.isFinite(date.getTime())&&h<24&&m<60&&day===date.toISOString().slice(0,10);
  }
  function numberField(form,name,min,max){const value=Number(new FormData(form).get(name));return Number.isInteger(value)&&value>=min&&value<=max?value:null;}
  function heading(){return '<div class="hero sg-heading"><div class="eyebrow">ESTUDO COLABORATIVO</div><h1>Grupos de estudo</h1><p>Encontre pessoas da sua turma, organize uma prática e compare soluções. A colaboração é sempre opcional.</p><div class="sg-scope"><span class="badge">'+esc(scope.group)+'</span><span>'+esc(scope.courseTitle)+'</span></div></div>';}
  function creationForm(){return '<section class="card sg-create"><div><h2>Criar grupo</h2><p class="muted">O grupo pertence à sua turma de SQL. Defina um objetivo específico e um limite de participantes.</p></div><form class="stack" onsubmit="StudyGroups.create(event)"><label class="field">Nome do grupo<input name="name" required maxlength="80" placeholder="Ex.: Laboratório de junções"></label><label class="field">Objetivo<textarea name="description" required maxlength="500" rows="3" placeholder="O que vocês querem praticar?"></textarea></label><label class="field">Limite de participantes<input name="capacity" type="number" min="2" max="30" value="6" required></label><button type="submit" class="btn primary">Criar grupo de estudo</button></form></section>';}
  function meetingForm(g){return '<details class="sg-schedule"><summary>Agendar encontro</summary><form class="stack" onsubmit="StudyGroups.createMeeting(event,'+esc(JSON.stringify(g.id))+')"><label class="field">Título do encontro<input name="title" required maxlength="100" placeholder="Ex.: Revisar consultas da semana"></label><div class="sg-form-row"><label class="field">Data<input name="day" type="date" required></label><label class="field">Horário de Brasília<input name="hour" type="time" required value="19:00"></label></div><label class="field">Objetivo do encontro<textarea name="description" required maxlength="500" rows="3" placeholder="O que a turma vai testar? O que deve preparar?"></textarea></label><label class="field">Vagas<input name="capacity" type="number" min="2" max="'+Number(g.capacity)+'" value="'+Math.min(6,Number(g.capacity))+'" required></label><button type="submit" class="btn primary">Adicionar à agenda</button></form></details>';}
  function meetingCard(e){
    const full=Number(e.attendees)>=Number(e.capacity);
    return '<article class="sg-meeting"><div><div class="eyebrow">'+esc(formatDay(e.day))+' · '+esc(e.hour)+' · Brasília</div><h4>'+esc(e.title)+'</h4><p>'+esc(e.description)+'</p><small class="muted">'+Number(e.attendees||0)+' de '+Number(e.capacity)+' vagas ocupadas</small></div>'+(full&&!e.joined?'<span class="badge">Lotado</span>':action(e.joined?'Cancelar presença':'Confirmar presença','toggleMeeting',e.id,e.joined?'':'primary'))+'</article>';
  }
  function groupCard(g,s){
    const meetings=eventsOf(g.id,s).filter(e=>e.status!=='Cancelado');
    return '<article class="card sg-group"><div class="sg-group-top"><span class="badge">'+esc(g.group)+'</span><span class="badge '+(g.joined?'sg-joined':'')+'">'+(g.joined?'Participando':'Grupo aberto')+'</span></div><h3>'+esc(g.name)+'</h3><p>'+esc(g.description)+'</p><small class="muted">'+(g.joined?1:0)+' de '+Number(g.capacity)+' participantes neste navegador</small><div class="sg-actions">'+action(g.joined?'Sair do grupo':'Participar do grupo',g.joined?'leave':'join',g.id,g.joined?'':'primary')+'</div>'+(g.joined?'<section class="sg-meetings"><div class="sg-meeting-heading"><h4>Encontros do grupo</h4>'+go('events','Ver agenda geral')+'</div>'+(meetings.length?meetings.map(meetingCard).join(''):'<p class="muted">Nenhum encontro agendado. Combine seu primeiro momento de prática.</p>')+meetingForm(g)+'</section>':'')+'</article>';
  }
  const StudyGroups={
    isJoined,
    render(s=state){
      if(!canAccess(s))return heading()+'<section class="card"><h2>Acesso à turma</h2><p>Matricule-se no curso da turma para encontrar seus grupos.</p>'+go('catalog','Ver catálogo','primary')+'</section>';
      const groups=groupsOf(s).filter(belongsToScope).slice().sort((a,b)=>Number(b.joined)-Number(a.joined));
      return heading()+'<div class="sg-board"><section class="sg-list" aria-label="Grupos disponíveis"><div class="sg-list-heading"><h2>Grupos da turma</h2><span class="badge">'+groups.length+' grupo(s)</span></div>'+(groups.length?groups.map(g=>groupCard(g,s)).join(''):'<section class="card sg-empty"><h3>Comece um grupo de estudo</h3><p>Proponha um encontro para revisar uma atividade, testar uma consulta ou discutir um projeto.</p></section>')+'</section>'+creationForm()+'</div>';
    },
    create(event){
      event.preventDefault();if(!canAccess(state))return toast('O grupo exige acesso à turma.');
      const form=event.currentTarget||event.target,name=getField(form,'name',80),description=getField(form,'description',500),capacity=numberField(form,'capacity',2,30);
      if(!name||!description||!capacity)return toast('Informe nome, objetivo e limite válido de participantes.');
      const groups=groupsOf();
      if(groups.some(g=>belongsToScope(g)&&normalize(g.name)===normalize(name)))return toast('Já existe um grupo com esse nome na sua turma.');
      const id=nextId(groups,'sg-');
      groups.push({id,...scope,name,description,capacity,joined:true,createdAt:new Date().toISOString()});
      credit('study_group_create',id,{studyGroupId:id});finish('Grupo criado. Você já participa dele.');
    },
    join(id){const group=findGroup(id);if(!group||group.joined)return;group.joined=true;credit('study_group_join',group.id,{studyGroupId:group.id});finish('Você entrou no grupo de estudo.');},
    leave(id){
      const group=findGroup(id);if(!group?.joined)return;
      group.joined=false;
      for(const meeting of eventsOf(group.id))if(meeting.joined){meeting.joined=false;meeting.attendees=Math.max(0,(Number(meeting.attendees)||0)-1);}
      finish('Você saiu do grupo e cancelou suas inscrições nos encontros dele.');
    },
    createMeeting(event,id){
      event.preventDefault();const group=findGroup(id);if(!group?.joined)return toast('Entre no grupo para agendar um encontro.');
      const form=event.currentTarget||event.target,title=getField(form,'title',100),description=getField(form,'description',500),day=getField(form,'day',10),hour=getField(form,'hour',5),capacity=numberField(form,'capacity',2,Number(group.capacity));
      if(!title||!description||!capacity||!isValidDate(day,hour))return toast('Informe título, objetivo, data, horário e vagas válidos.');
      if(new Date(day+'T'+hour+':00-03:00').getTime()<=Date.now())return toast('Escolha uma data e um horário futuros.');
      const events=window.Community.init(state).events;
      if(eventsOf(group.id).some(e=>e.status!=='Cancelado'&&e.day===day&&e.hour===hour&&normalize(e.title)===normalize(title)))return toast('Este encontro já está na agenda do grupo.');
      const meetingId=nextId(events,'sg-event-');
      events.push({id:meetingId,studyGroupId:group.id,source:'study-group',group:scope.group,courseId:scope.courseId,space:'Grupo de estudo: '+group.name,host:'Organização do grupo',title,description,day,hour,capacity,attendees:0,joined:false,status:'Agendado',createdAt:new Date().toISOString()});
      credit('study_meeting_create',meetingId,{studyGroupId:group.id,meetingId});finish('Encontro adicionado à agenda da comunidade.');
    },
    toggleMeeting(id){
      const event=window.Community.init(state).events.find(e=>String(e.id)===String(id)&&e.studyGroupId);
      if(!event||event.status==='Cancelado'||!isJoined(event.studyGroupId)||event.group!==scope.group||event.courseId!==scope.courseId)return toast('Este encontro não está disponível para você.');
      if(!event.joined&&Number(event.attendees)>=Number(event.capacity))return toast('Este encontro está lotado.');
      event.joined=!event.joined;event.attendees=Math.max(0,(Number(event.attendees)||0)+(event.joined?1:-1));
      if(event.joined)credit('study_meeting_join',event.id,{studyGroupId:event.studyGroupId,meetingId:event.id});
      finish(event.joined?'Sua presença foi confirmada.':'Sua inscrição foi cancelada.');
    }
  };
  window.StudyGroups=StudyGroups;
})();
