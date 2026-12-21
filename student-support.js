'use strict';
(() => {
  const defaultStudent='student-marina';
  const students=[{id:defaultStudent,name:'Marina Costa'},{id:'student-rafael',name:'Rafael Nunes'},{id:'student-lia',name:'Lia Martins'}];
  const learnerId=()=>qaMode&&students.some(student=>student.id===state.supportPreviewStudent)?state.supportPreviewStudent:defaultStudent;
  function thread(id){
    if(!students.some(student=>student.id===id))return null;
    state.supportThreads ||= {};
    return state.supportThreads[id] ||= {messages:[],unreadAdmin:0,unreadStudent:0};
  }
  function studentName(id){return id===defaultStudent?(state.student?.profile?.name||students[0].name):students.find(s=>s.id===id)?.name||'Aluno'}
  function adminStudent(){return students.some(student=>student.id===state.supportAdminStudent)?state.supportAdminStudent:defaultStudent}
  function bubbles(record){return record.messages.length?record.messages.map(message=>'<div class="support-thread-message '+(message.author==='student'?'from-student':'from-agent')+'"><div class="support-thread-meta"><strong>'+esc(message.author==='student'?'Aluno':'Equipe de suporte')+'</strong><span>'+esc(new Date(message.at).toLocaleString('pt-BR'))+'</span></div><p>'+esc(message.text)+'</p></div>').join(''):'<p class="muted">Nenhuma mensagem ainda. Envie sua primeira dúvida de suporte.</p>'}
  function form(id,label,action){return '<form class="support-thread-form" onsubmit="event.preventDefault();'+action+'"><label for="'+id+'">'+label+'</label><textarea id="'+id+'" rows="3" maxlength="1500" required placeholder="Escreva sua mensagem"></textarea><button class="btn primary" type="submit">Enviar mensagem</button></form>'}
  window.studentSupport={
    send(){const text=(document.getElementById('support-student-message')?.value||'').trim();if(!text)return toast('Escreva uma mensagem.');const record=thread(learnerId());record.messages.push({author:'student',text:text.slice(0,1500),at:new Date().toISOString()});record.unreadAdmin++;save();refresh();toast('Mensagem enviada ao suporte local.');},
    select(id){if(!thread(id)||state.role!=='admin')return;state.supportAdminStudent=id;thread(id).unreadAdmin=0;save();refresh()},
    respond(){if(state.role!=='admin')return;const text=(document.getElementById('support-admin-message')?.value||'').trim();if(!text)return toast('Escreva uma resposta.');const record=thread(adminStudent());record.messages.push({author:'agent',text:text.slice(0,1500),at:new Date().toISOString()});record.unreadStudent++;save();refresh();toast('Resposta registrada no chat do aluno.');},
    previewAs(id){if(!qaMode||!thread(id))return;state.supportPreviewStudent=id;save();refresh()}
  };
  register('support-chat','Suporte privado',()=>{
    const id=learnerId(),record=thread(id);record.unreadStudent=0;save();
    return '<div class="hero"><p class="eyebrow">ATENDIMENTO AO ALUNO</p><h1>Seu suporte privado</h1><p>Converse com a equipe sobre acesso, estudos, cursos ou uso da plataforma. O histórico permanece nesta conversa.</p></div>'+
      (qaMode?'<section class="card support-qa-selector"><label for="support-preview-student">Simular aluno para homologação</label><select id="support-preview-student" onchange="studentSupport.previewAs(this.value)">'+students.map(s=>'<option value="'+s.id+'" '+(s.id===id?'selected':'')+'>'+esc(studentName(s.id))+'</option>').join('')+'</select></section>':'')+
      '<section class="card support-thread"><div class="row between"><div><h2>Conversa de '+esc(studentName(id))+'</h2><p class="muted">Somente seu atendimento, separado das mensagens entre colegas.</p></div><span class="badge">Histórico local</span></div><div class="support-thread-bubbles" role="log" aria-label="Histórico de atendimento" aria-live="polite">'+bubbles(record)+'</div>'+form('support-student-message','Sua mensagem','studentSupport.send()')+'<p class="muted small">Neste protótipo, as conversas são armazenadas no navegador. A versão real exigirá login, permissões e armazenamento seguro por aluno.</p></section>';
  });
  register('admin-support','Suporte aos alunos',()=>{
    const id=adminStudent(),record=thread(id);record.unreadAdmin=0;save();
    const list=students.map(s=>{const threadRecord=thread(s.id);return '<button class="support-student-item '+(s.id===id?'active':'')+'" type="button" aria-pressed="'+String(s.id===id)+'" onclick="studentSupport.select('+esc(js(s.id))+')"><span><strong>'+esc(studentName(s.id))+'</strong><small>'+threadRecord.messages.length+' mensagens</small></span>'+(threadRecord.unreadAdmin?'<span class="badge">'+threadRecord.unreadAdmin+' novas</span>':'')+'</button>'}).join('');
    return '<div class="hero"><p class="eyebrow">OPERAÇÃO</p><h1>Suporte aos alunos</h1><p>Selecione uma conversa para responder individualmente. Históricos locais por aluno.</p></div><div class="grid student-two support-admin-grid"><section class="card support-student-list"><h2>Conversas</h2>'+list+'</section><section class="card support-thread"><h2>Atendimento de '+esc(studentName(id))+'</h2><div class="support-thread-bubbles" role="log" aria-label="Histórico de atendimento" aria-live="polite">'+bubbles(record)+'</div>'+form('support-admin-message','Responder ao aluno','studentSupport.respond()')+'</section></div>';
  });
})();
