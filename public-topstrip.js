'use strict';
(() => {
  const rotationKey='forge-learn-topstrip-rotation-v1';
  const minute=60000;
  let timer=null,memory=null;
  function sample(pool,count,random){
    const choices=[...pool],picked=[];
    while(picked.length<count){picked.push(choices.splice(Math.floor(random()*choices.length),1)[0]);}
    return picked;
  }
  function snapshot(tracks,previous,now=Date.now(),random=Math.random){
    const counts=Array.from({length:Math.max(1,tracks.length-1)},(_,i)=>Math.min(tracks.length,i+2));
    const available=counts.filter(n=>n!==previous?.tracks?.length);
    const count=sample(available.length?available:counts,1,random)[0];
    const allPortraits=Array.from({length:200},(_,i)=>i);
    const pool=allPortraits.filter(i=>!previous?.portraits?.includes(i));
    return {
      createdAt:now,expiresAt:now+5*minute+Math.floor(random()*25*minute),
      portraits:sample(pool,3,random),tracks:sample(tracks,count,random)
    };
  }
  function valid(value,tracks,now){
    return value&&Number.isFinite(value.createdAt)&&Number.isFinite(value.expiresAt)&&value.createdAt<=now&&value.expiresAt>now&&value.expiresAt-value.createdAt>=5*minute&&value.expiresAt-value.createdAt<=30*minute&&Array.isArray(value.portraits)&&value.portraits.length===3&&new Set(value.portraits).size===3&&value.portraits.every(n=>Number.isInteger(n)&&n>=0&&n<200)&&Array.isArray(value.tracks)&&value.tracks.length>=1&&new Set(value.tracks).size===value.tracks.length&&value.tracks.every(id=>tracks.includes(id));
  }
  function current(now=Date.now(),random=Math.random){
    const tracks=window.ForgeCurriculum.trilhas.map((_,i)=>i);
    let previous=memory;
    try{previous=JSON.parse(persistence.getItem(rotationKey))||memory}catch{}
    if(valid(previous,tracks,now)){memory=previous;return previous;}
    memory=snapshot(tracks,previous,now,random);
    try{persistence.setItem(rotationKey,JSON.stringify(memory))}catch{}
    return memory;
  }
  function portrait(index){
    const group=index>=100?'male':'female',cell=index%100,col=cell%10,row=Math.floor(cell/10);
    return '<i style="background-image:url(assets/enrollment-preview/'+group+'.webp);background-size:1000% 1000%;background-position:'+col*100/9+'% '+row*100/9+'%"></i>';
  }
  function render(){
    clearTimeout(timer);
    const proof=document.querySelector('.public-topstrip-proof');
    const cards=[...(document.querySelectorAll?.('[data-curriculum-track]')||[])];
    if(!proof&&!cards.length)return;
    const selection=current();
    if(proof){
      const avatars=proof.querySelector('.public-topstrip-avatars');
      if(avatars)avatars.innerHTML=selection.portraits.map(portrait).join('');
      const label=proof.querySelector('.public-topstrip-count');
      if(label)label.innerHTML='<strong>'+selection.tracks.length+' percursos em destaque</strong> · '+window.ForgeCurriculum.trilhas.length+' planejados';
    }
    for(const card of cards){
      const highlighted=selection.tracks.includes(Number(card.dataset.curriculumTrack));
      card.classList.toggle('curriculum-track-featured',highlighted);
      const badge=card.querySelector('.curriculum-track-status');
      if(badge)badge.textContent=highlighted?'Em destaque · Em planejamento':'Em planejamento';
    }
    timer=setTimeout(render,Math.max(20,selection.expiresAt-Date.now()+20));
  }
  window.ForgeTopstrip={current,snapshot,render};
  window.addEventListener('storage',event=>{if(event.key===rotationKey)render()});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)render()});
})();
