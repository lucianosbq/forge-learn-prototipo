'use strict';

function enrollmentInterval(random=Math.random){return 15000+Math.floor(random()*75001)}
function verifiedEnrollmentEvents(payload,now=Date.now()){
  const rows=Array.isArray(payload?.events)?payload.events:[],seen=new Set(),out=[];
  for(const event of rows){
    const date=Date.parse(event?.registeredAt);
    if(!event||event.status!=='confirmed'||event.verified!==true||event.publicConsent!==true||typeof event.id!=='string'||!event.id.trim()||seen.has(event.id)||!Number.isFinite(date)||date>now)continue;
    const name=typeof event.displayName==='string'?event.displayName.trim().slice(0,80):'',course=typeof event.course==='string'?event.course.trim().slice(0,120):'';
    if(!name||!course)continue;
    const photo=typeof event.photoUrl==='string'&&/^assets\/enrollments\/[a-zA-Z0-9_.-]+\.(?:webp|png|jpe?g)$/i.test(event.photoUrl)?event.photoUrl:'';
    seen.add(event.id);out.push({id:event.id,name,course,photo,registeredAt:event.registeredAt});
    if(out.length===200)break;
  }
  return out;
}
function createEnrollmentTicker(events,options={}){
  const pending=[...events];let timer=null,hideTimer=null,notice=null,running=false;
  const active=()=>!document.hidden&&options.isActive?.()!==false;
  function dismiss(){if(!notice)return;const el=notice;notice=null;el.classList.remove('visible');setTimeout(()=>el.remove(),450);clearTimeout(hideTimer)}
  function show(event){
    dismiss();const el=document.createElement('aside');el.className='enrollment-notice'+(options.preview?' enrollment-preview':'');el.setAttribute('role','status');el.setAttribute('aria-live','polite');
    const avatar=document.createElement('div');avatar.className='enrollment-avatar';avatar.setAttribute('aria-hidden','true');
    if(event.sprite&&(options.internal===true||options.preview===true)){avatar.style.backgroundImage='url('+event.sprite.url+')';avatar.style.backgroundSize=event.sprite.size;avatar.style.backgroundPosition=event.sprite.position}
    else if(event.photo){const img=document.createElement('img');img.src=event.photo;img.alt='';img.onerror=()=>{img.remove();avatar.textContent=event.name.split(/\s+/).slice(0,2).map(word=>word[0]).join('')};avatar.appendChild(img)}
    else avatar.textContent=event.name.split(/\s+/).slice(0,2).map(word=>word[0]).join('');
    const copy=document.createElement('div');copy.className='enrollment-copy';const name=document.createElement('strong');name.textContent=event.name;
    const tick=document.createElement('span');tick.className='enrollment-tick';tick.textContent='✓';tick.setAttribute('aria-hidden','true');name.appendChild(tick);
    const content=document.createElement('p');content.textContent=(options.preview?'Exemplo de matrícula em ':'Matriculou-se em ')+event.course;
    const detail=document.createElement('small');detail.textContent=options.preview?'Perfil e evento ilustrativos':options.internal===true?'Matrícula no cenário apresentado':new Date(event.registeredAt).toLocaleDateString('pt-BR');
    copy.append(name,content,detail);const close=document.createElement('button');close.type='button';close.className='enrollment-close';close.setAttribute('aria-label','Fechar aviso de matrícula');close.textContent='×';close.addEventListener('click',dismiss);
    el.append(avatar,copy,close);document.body.appendChild(el);notice=el;requestAnimationFrame(()=>requestAnimationFrame(()=>el.classList.add('visible')));
    const scheduleHide=()=>{clearTimeout(hideTimer);hideTimer=setTimeout(dismiss,7000)};
    el.addEventListener('pointerenter',()=>clearTimeout(hideTimer));el.addEventListener('pointerleave',scheduleHide);el.addEventListener('focusin',()=>clearTimeout(hideTimer));el.addEventListener('focusout',scheduleHide);scheduleHide();options.onShow?.(event);
  }
  function schedule(delay=enrollmentInterval()){
    clearTimeout(timer);if(!running||!pending.length||!active())return;
    timer=setTimeout(()=>{if(!running||!active())return;schedule();const index=Math.floor(Math.random()*pending.length);if(pending.length)show(pending.splice(index,1)[0]);if(!pending.length)clearTimeout(timer)},delay);
  }
  return {start(first){if(running)return;running=true;schedule(first)},stop(){running=false;clearTimeout(timer);dismiss()},resume(){if(running)schedule()},remaining:()=>pending.length};
}
function enrollmentPreviewRecords(){
  const groups=[['female',['Ana','Mariana','Camila','Beatriz','Juliana','Larissa','Patrícia','Fernanda','Sofia','Gabriela','Isabela','Natália','Letícia','Daniela','Renata','Luiza','Carolina','Bruna','Helena','Aline']],['male',['Rafael','Lucas','André','Thiago','Gabriel','Felipe','Diego','Pedro','Mateus','Bruno','Eduardo','Henrique','Gustavo','João','Carlos','Daniel','Rodrigo','Leonardo','Marcos','Victor']]];
  const family=['Costa','Ribeiro','Martins','Oliveira','Almeida'];
  const courses=['SQL para análise de dados','Python e automação','BI e visualização','Engenharia de Dados e Lakehouse','IA Aplicada e Engenharia de Agentes','Governança, Segurança e Qualidade','Ciência de Dados e Machine Learning','Fundação em Dados'];
  return groups.flatMap(([group,names])=>Array.from({length:100},(_,i)=>({
    id:'preview-'+group+'-'+i,name:names[i%20]+' '+family[Math.floor(i/20)],course:courses[Math.floor(Math.random()*courses.length)],
    sprite:{url:'assets/enrollment-preview/'+group+'.webp',size:'1000% 1000%',position:(i%10)*100/9+'% '+Math.floor(i/10)*100/9+'%'}
  })));
}
function initializePublicEnrollments(){
  let ticker=null,loaded=false,loading=false,previewTicker=null,previewRunning=false,sound=false,audio=null;
  let previewEnabled=new URLSearchParams(location.search).get('preview')==='matriculas';
  const isPublic=()=>['welcome','business','about'].includes(state.route);
  const isPreview=()=>previewEnabled&&state.route==='welcome';
  function tick(){
    if(!sound||!audio||audio.state!=='running')return;
    const source=audio.createOscillator(),gain=audio.createGain(),now=audio.currentTime;
    source.type='sine';source.frequency.setValueAtTime(740,now);source.frequency.exponentialRampToValueAtTime(330,now+.035);
    gain.gain.setValueAtTime(.025,now);gain.gain.exponentialRampToValueAtTime(.001,now+.07);
    source.connect(gain);gain.connect(audio.destination);source.start(now);source.stop(now+.08);
  }
  function controls(){
    const banner=document.querySelector('.demo-banner');if(!banner||state.route!=='welcome')return;
    let panel=banner.querySelector('.enrollment-preview-controls');
    if(!panel){panel=document.createElement('div');panel.className='enrollment-preview-controls';banner.append(panel);}
    panel.innerHTML='<button type="button" class="enrollment-preview-toggle" aria-pressed="'+previewEnabled+'">'+(previewEnabled?'Encerrar prévia de matrículas':'Ver prévia de matrículas')+'</button>'+(previewEnabled?'<span>Perfis ilustrativos · aviso a cada 15–90 s</span><button type="button" class="enrollment-preview-sound" aria-pressed="'+sound+'">'+(sound?'Som ligado':'Ativar som')+'</button>':'');
    panel.querySelector('.enrollment-preview-toggle').addEventListener('click',()=>{previewEnabled=!previewEnabled;update();});
    panel.querySelector('.enrollment-preview-sound')?.addEventListener('click',async()=>{
      sound=!sound;
      if(sound){try{audio||=new AudioContext();await audio.resume();tick()}catch{sound=false}}
      controls();
    });
  }
  async function update(){
    controls();
    if(isPreview()){
      ticker?.stop();
      if(!previewRunning){previewTicker=createEnrollmentTicker(enrollmentPreviewRecords(),{preview:true,isActive:isPreview,onShow:tick});previewRunning=true;previewTicker.start(1100)}
      return;
    }
    if(previewRunning){previewTicker?.stop();previewRunning=false}
    if(!isPublic()){ticker?.stop();return}
    if(loaded){ticker?.start();return}
    if(loading)return;
    loading=true;
    try{
      const response=await fetch('data/public-enrollments.json',{cache:'no-store'});if(!response.ok)return;
      const events=verifiedEnrollmentEvents(await response.json());loaded=true;
      if(events.length){ticker=createEnrollmentTicker(events,{isActive:()=>isPublic()&&!isPreview()});if(isPublic()&&!isPreview())ticker.start()}
    }catch{ /* Real enrollment notices remain unavailable when the source cannot be read. */ }
    finally{loading=false}
  }
  window.updatePublicEnrollments=update;
  document.addEventListener('visibilitychange',()=>{if(document.hidden)return;if(isPreview())previewTicker?.resume();else if(isPublic())ticker?.resume()});
  update();
}
