'use strict';

function initializeSupport(){
  const root=document.getElementById('support-root');
  if(!root)return;
  root.innerHTML=`<div class="support-dock" aria-label="Atalhos de suporte">
    <button class="support-drag" type="button" aria-label="Mover atalhos. Use as setas para movimentar e Home para voltar ao canto inferior direito." title="Arraste para mover os atalhos. Use as setas pelo teclado."><svg viewBox="0 0 18 12" fill="currentColor" aria-hidden="true"><circle cx="4" cy="3" r="1.4"/><circle cx="9" cy="3" r="1.4"/><circle cx="14" cy="3" r="1.4"/><circle cx="4" cy="9" r="1.4"/><circle cx="9" cy="9" r="1.4"/><circle cx="14" cy="9" r="1.4"/></svg></button>
    <button class="support-launch" id="launch-ask" type="button" aria-label="Abrir Forge Ask" aria-controls="support-panel" aria-expanded="false"><span class="ask-orb" aria-hidden="true"><span class="ask-path"></span><span class="ask-path"></span><span class="ask-core">${'<i></i>'.repeat(9)}</span></span><span class="support-caption">Forge Ask</span></button>
    <button class="support-launch" id="launch-whatsapp" type="button" aria-label="Abrir perguntas pelo WhatsApp" aria-controls="support-panel" aria-expanded="false"><span class="whatsapp-orb" aria-hidden="true"><svg viewBox="0 0 28 28"><path d="M14 3a11 11 0 0 0-9.7 16.2L3 25l6-1.6A11 11 0 1 0 14 3Z"/><path d="M10 8c-.6 0-1 .4-1.4 1-.7 1.3-.3 3 1 4.8 1.7 2.5 4.2 4 6.4 4.6 1.4.3 2.5-.2 3.2-1.2l.5-1.2-3.6-1.7-1.3 1.4c-1.8-.9-3.1-2.1-4-3.9l1.1-1.2L10.5 8z"/></svg></span><span class="support-caption">WhatsApp</span></button>
  </div><section class="support-panel" id="support-panel" role="dialog" aria-labelledby="support-title" hidden></section>`;
  const dock=root.querySelector('.support-dock'), handle=root.querySelector('.support-drag'), panel=root.querySelector('.support-panel');
  const askButton=root.querySelector('#launch-ask'), whatsButton=root.querySelector('#launch-whatsapp');
  let active=null, drag=null;
  const clamp=(value,min,max)=>Math.min(Math.max(value,min),Math.max(min,max));
  const limits=()=>({x:Math.max(0,document.documentElement.clientWidth-dock.offsetWidth-12),y:Math.max(0,document.documentElement.clientHeight-dock.offsetHeight-12)});
  const defaultPosition=()=>({x:1,y:1});
  function position(x,y,store=false){
    const max=limits(), left=clamp(x,8,max.x), top=clamp(y,8,max.y);
    dock.style.left=left+'px';dock.style.top=top+'px';dock.style.right='auto';dock.style.bottom='auto';
    if(store){state.supportPosition={x:max.x?left/max.x:1,y:max.y?top/max.y:1};save()}
    if(active)placePanel();
  }
  function restorePosition(){const max=limits(),saved=state.supportPosition||defaultPosition();position(max.x*clamp(Number(saved.x)||0,0,1),max.y*clamp(Number(saved.y)||0,0,1))}
  function placePanel(){
    if(panel.hidden)return;
    const r=dock.getBoundingClientRect(), w=panel.offsetWidth,h=panel.offsetHeight, gap=12;
    const preferred=r.left>document.documentElement.clientWidth/2?r.left-w-gap:r.right+gap;
    panel.style.left=clamp(preferred,12,document.documentElement.clientWidth-w-12)+'px';
    panel.style.top=clamp(r.bottom-h,12,document.documentElement.clientHeight-h-12)+'px';
  }
  function updateContext(){
    const context=panel.querySelector('.support-context');if(!context||!window.studentActions)return;
    const info=studentActions.askContext();context.textContent=info.course+' · '+info.lesson;
  }
  window.updateSupportContext=updateContext;
  function renderChat(){
    updateContext();
    const chat=panel.querySelector('.support-chat');if(!chat)return;
    const history=state.student?.chat||[];
    chat.innerHTML=history.length?history.map(item=>`<article><p class="mine"><strong>Você</strong>${esc(item.q)}</p><p class="reply"><strong>Forge Ask</strong>${esc(item.reply)}<small class="muted" style="display:block;margin-top:6px">${esc(item.topic)}</small></p></article>`).join(''):'<p class="muted">Faça uma pergunta sobre a aula que está estudando.</p>';
    chat.scrollTop=chat.scrollHeight;
  }
  function closePanel(){
    if(!active)return;const previous=active==='ask'?askButton:whatsButton;active=null;panel.hidden=true;panel.innerHTML='';askButton.setAttribute('aria-expanded','false');whatsButton.setAttribute('aria-expanded','false');previous.focus({preventScroll:true});
  }
  function openPanel(mode){
    if(active===mode){closePanel();return}
    active=mode;const isAsk=mode==='ask';
    askButton.setAttribute('aria-expanded',String(isAsk));whatsButton.setAttribute('aria-expanded',String(!isAsk));
    panel.innerHTML=`<div class="support-header"><h2 id="support-title">${isAsk?'Forge Ask':'Perguntas pelo WhatsApp'}</h2><button type="button" aria-label="Fechar janela de suporte">✕</button></div><div class="support-body">${isAsk?`<p class="muted">Assistente de demonstração. As respostas usam exemplos da aula atual.</p><p class="support-context" aria-live="polite"></p><div class="support-chat" role="log" aria-live="polite"></div><form id="support-ask-form"><label for="support-question">Sua pergunta</label><textarea id="support-question" required maxlength="500" placeholder="O que você gostaria de entender?"></textarea><div class="support-actions"><button type="submit" class="btn primary">Enviar pergunta</button><button type="button" id="support-full-ask">Abrir Forge Ask completo</button></div></form>`:`<p>Escreva sua pergunta e abra o WhatsApp para escolher a conversa de destino. Nenhuma mensagem é enviada automaticamente.</p><form id="support-whatsapp-form"><label for="support-question">Sua pergunta</label><textarea id="support-question" required maxlength="500" placeholder="Como podemos ajudar?"></textarea><button type="submit" class="btn primary">Continuar no WhatsApp</button></form>`}</div>`;
    panel.hidden=false;panel.querySelector('.support-header button').addEventListener('click',closePanel);
    const question=panel.querySelector('#support-question');
    if(isAsk){
      renderChat();panel.querySelector('#support-ask-form').addEventListener('submit',event=>{
        event.preventDefault();const text=question.value.trim();if(!text){question.setCustomValidity('Digite uma pergunta.');question.reportValidity();return}studentActions.ask(text);question.value='';renderChat();question.focus({preventScroll:true});placePanel();
      });panel.querySelector('#support-full-ask').addEventListener('click',()=>{closePanel();navigate('ask')});
    }else{
      panel.querySelector('#support-whatsapp-form').addEventListener('submit',event=>{
        event.preventDefault();const text=question.value.trim();if(!text){question.setCustomValidity('Digite uma pergunta.');question.reportValidity();return}
        window.open('https://wa.me/?text='+encodeURIComponent(text),'_blank','noopener,noreferrer');
      });
    }
    question.addEventListener('input',()=>question.setCustomValidity(''));placePanel();question.focus({preventScroll:true});
  }
  askButton.addEventListener('click',()=>openPanel('ask'));whatsButton.addEventListener('click',()=>openPanel('whatsapp'));
  handle.addEventListener('pointerdown',event=>{if(event.button!==0)return;const r=dock.getBoundingClientRect();drag={dx:event.clientX-r.left,dy:event.clientY-r.top,id:event.pointerId};handle.setPointerCapture(event.pointerId);event.preventDefault()});
  handle.addEventListener('pointermove',event=>{if(drag?.id===event.pointerId)position(event.clientX-drag.dx,event.clientY-drag.dy)});
  const endDrag=event=>{if(drag?.id!==event.pointerId)return;const r=dock.getBoundingClientRect();drag=null;position(r.left,r.top,true);handle.focus({preventScroll:true})};
  handle.addEventListener('pointerup',endDrag);handle.addEventListener('pointercancel',endDrag);
  handle.addEventListener('keydown',event=>{const directions={ArrowLeft:[-24,0],ArrowRight:[24,0],ArrowUp:[0,-24],ArrowDown:[0,24]};if(event.key==='Home'){event.preventDefault();const max=limits();position(max.x,max.y,true);return}if(!directions[event.key])return;event.preventDefault();const r=dock.getBoundingClientRect(),[dx,dy]=directions[event.key];position(r.left+dx,r.top+dy,true)});
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&active){event.preventDefault();closePanel()}});
  window.addEventListener('resize',restorePosition);restorePosition();
}
