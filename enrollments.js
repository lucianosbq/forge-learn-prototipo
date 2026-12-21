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
    dismiss();const el=document.createElement('aside');el.className='enrollment-notice';el.setAttribute('role','status');el.setAttribute('aria-live','polite');
    const avatar=document.createElement('div');avatar.className='enrollment-avatar';avatar.setAttribute('aria-hidden','true');
    if(event.sprite&&options.internal===true){avatar.style.backgroundImage='url('+event.sprite.url+')';avatar.style.backgroundSize=event.sprite.size;avatar.style.backgroundPosition=event.sprite.position}
    else if(event.photo){const img=document.createElement('img');img.src=event.photo;img.alt='';img.onerror=()=>{img.remove();avatar.textContent=event.name.split(/\s+/).slice(0,2).map(word=>word[0]).join('')};avatar.appendChild(img)}
    else avatar.textContent=event.name.split(/\s+/).slice(0,2).map(word=>word[0]).join('');
    const copy=document.createElement('div');copy.className='enrollment-copy';const name=document.createElement('strong');name.textContent=event.name;
    const tick=document.createElement('span');tick.className='enrollment-tick';tick.textContent='✓';tick.setAttribute('aria-hidden','true');name.appendChild(tick);
    const content=document.createElement('p');content.textContent='Matriculou-se em '+event.course;
    const detail=document.createElement('small');detail.textContent=options.internal===true?'Matrícula no cenário apresentado':new Date(event.registeredAt).toLocaleDateString('pt-BR');
    copy.append(name,content,detail);const close=document.createElement('button');close.type='button';close.className='enrollment-close';close.setAttribute('aria-label','Fechar aviso de matrícula');close.textContent='×';close.addEventListener('click',dismiss);
    el.append(avatar,copy,close);document.body.appendChild(el);notice=el;requestAnimationFrame(()=>el.classList.add('visible'));
    const scheduleHide=()=>{clearTimeout(hideTimer);hideTimer=setTimeout(dismiss,7000)};
    el.addEventListener('pointerenter',()=>clearTimeout(hideTimer));el.addEventListener('pointerleave',scheduleHide);el.addEventListener('focusin',()=>clearTimeout(hideTimer));el.addEventListener('focusout',scheduleHide);scheduleHide();options.onShow?.(event);
  }
  function schedule(delay=enrollmentInterval()){
    clearTimeout(timer);if(!running||!pending.length||!active())return;
    timer=setTimeout(()=>{if(!running||!active())return;schedule();const index=Math.floor(Math.random()*pending.length);if(pending.length)show(pending.splice(index,1)[0]);if(!pending.length)clearTimeout(timer)},delay);
  }
  return {start(first){if(running)return;running=true;schedule(first)},stop(){running=false;clearTimeout(timer);dismiss()},resume(){if(running)schedule()},remaining:()=>pending.length};
}
function initializePublicEnrollments(){
  let ticker=null,loaded=false,loading=false;
  const isPublic=()=>['welcome','business','about'].includes(state.route);
  async function update(){
    if(!isPublic()){ticker?.stop();return}
    if(loaded){ticker?.start();return}
    if(loading)return;loading=true;
    try{const response=await fetch('data/public-enrollments.json',{cache:'no-store'});if(!response.ok)return;const events=verifiedEnrollmentEvents(await response.json());loaded=true;if(events.length){ticker=createEnrollmentTicker(events,{isActive:isPublic});if(isPublic())ticker.start()}}
    catch{ /* The site continues without enrollment announcements while the source is unavailable. */ }
    finally{loading=false}
  }
  window.updatePublicEnrollments=update;
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&isPublic())ticker?.resume()});
  update();
}
