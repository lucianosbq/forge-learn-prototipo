/* Forge Learn — proposta de indicações. Dados fictícios e persistência na sessão do protótipo. */
(() => {
  'use strict';
  const defaults={credits:100,windowDays:30,maxPerCycle:5,revision:1};
  const statuses=['Registrada','Em análise','Elegível na simulação','Invalidada'];
  const fmt=n=>Number(n).toLocaleString('pt-BR');
  const date=value=>new Date(value).toLocaleDateString('pt-BR',{day:'2-digit',month:'short',year:'numeric'});

  function data(s=state) {
    s.referrals ??= {};
    const model=s.referrals;
    model.config={...defaults,...model.config};
    model.records ??= [];
    model.enrolled ??= false;
    model.filter ??= 'Todas';
    model.adminFilter ??= 'Todas';
    return model;
  }

  function code() {
    return 'FL-'+Math.random().toString(36).slice(2,10).toUpperCase().padEnd(8,'0');
  }
  function link(model) {
    const origin=typeof location.origin==='string'&&/^https?:/.test(location.origin)?location.origin:'https://lucianosbq.github.io';
    const path=typeof location.pathname==='string'&&location.pathname!=='/'?location.pathname:'/forge-learn-prototipo/';
    const params=new URLSearchParams();
    if(new URLSearchParams(location.search||'').get('qa')==='1')params.set('qa','1');
    params.set('ref',model.code);
    return origin+path+'?'+params.toString()+'#welcome';
  }
  function persist(message) {save();refresh();if(message)toast(message);}
  function selectFilter(id,label,selected,action) {
    return '<label for="'+id+'">'+label+'<select id="'+id+'" onchange="Referrals.'+action+'(this.value)">'+['Todas',...statuses].map(value=>'<option'+(selected===value?' selected':'')+'>'+esc(value)+'</option>').join('')+'</select></label>';
  }
  function eligible(records) {return records.filter(row=>row.status==='Elegível na simulação');}
  function credits(records) {return eligible(records).reduce((sum,row)=>sum+row.credits,0);}
  function metric(label,value,detail) {return '<article class="card ref-metric"><small>'+esc(label)+'</small><strong>'+esc(value)+'</strong><p>'+esc(detail)+'</p></article>';}
  function tag(status) {return '<span class="ref-status'+(status==='Elegível na simulação'?' ref-ok':status==='Invalidada'?' ref-invalid':'')+'">'+esc(status)+'</span>';}
  function list(model,admin=false) {
    const filter=admin?model.adminFilter:model.filter;
    const records=model.records.filter(row=>filter==='Todas'||row.status===filter);
    if(!records.length)return '<p class="muted ref-empty">Nenhuma indicação para este filtro.</p>';
    return '<div class="ref-records">'+records.map(row=>'<article class="ref-record"><div><strong>Indicação '+esc(row.id)+'</strong><small>'+esc(date(row.created))+' · Cenário v'+esc(row.revision)+'</small></div>'+tag(row.status)+'<div><strong>'+fmt(row.credits)+' créditos</strong><small>Valor simulado em caso de elegibilidade</small></div>'+(admin?'<div class="ref-actions">'+(row.status==='Registrada'?act('Iniciar análise','Referrals.review('+JSON.stringify(row.id)+',"Em análise")'):row.status==='Em análise'?act('Marcar elegível','Referrals.review('+JSON.stringify(row.id)+',"Elegível na simulação")','primary'):'')+(['Registrada','Em análise','Elegível na simulação'].includes(row.status)?act('Invalidar','Referrals.review('+JSON.stringify(row.id)+',"Invalidada")'):'')+'</div>':'')+'</article>').join('')+'</div>';
  }

  function render(s=state) {
    const model=data(s),config=model.config,records=model.records;
    const notice='<p class="ref-lead">Compartilhe a proposta de aprendizagem com pessoas que podem se beneficiar dela. Acompanhe os estados de indicação neste exemplo.</p>';
    const benefits='<section class="card ref-benefit"><h2>Incentivo em avaliação</h2><div class="ref-benefit-number"><strong>'+fmt(config.credits)+'</strong><span>créditos de aprendizagem por indicação elegível</span></div><p>Janela proposta de '+fmt(config.windowDays)+' dias e limite de '+fmt(config.maxPerCycle)+' indicações elegíveis por ciclo de demonstração. A natureza, a quantidade e as regras dos créditos precisariam de aprovação e validação antes de qualquer lançamento.</p>'+tag('Proposta pendente')+'</section>';
    const personal=model.enrolled?'<section class="card stack"><h2>Seu link de demonstração</h2><p>O código é anônimo e pertence a esta sessão local. O protótipo não associa inscrições de outros navegadores.</p><label for="ref-link">Link pessoal de teste</label><div class="ref-link"><input id="ref-link" value="'+esc(link(model))+'" readonly>'+act('Copiar link','Referrals.copy()','primary')+'</div><small>Código: '+esc(model.code)+'</small><div class="ref-actions">'+act('Registrar indicação fictícia','Referrals.simulate()')+go('welcome','Ver página de apresentação','link')+'</div></section>':'<section class="card stack"><h2>Participe da demonstração</h2><p>Gere um link pessoal de exemplo e explore as etapas de acompanhamento.</p><form class="stack" onsubmit="Referrals.enroll(event)"><label class="ref-check"><input type="checkbox" name="accepted" required>Li as condições da demonstração e quero experimentar o percurso de indicação.</label><button type="submit" class="btn primary">Gerar meu link de teste</button></form></section>';
    const incoming=model.incomingCode?'<div class="notice"><strong>Link de convite reconhecido nesta sessão.</strong> Código '+esc(model.incomingCode)+'. Nenhuma matrícula ou atribuição real foi efetuada.</div>':'';
    return '<div class="ref-page stack">'+incoming+'<section class="hero ref-hero"><div><span class="eyebrow">Aprender juntos</span><h1>Convide quem quer aprender</h1>'+notice+'<span class="badge">Programa em proposta</span></div><div class="ref-illustration" aria-hidden="true"><span>01</span><i></i><span>02</span><i></i><span>03</span><small>Compartilhar · Qualificar · Acompanhar</small></div></section><div class="ref-grid">'+metric('Indicações registradas',fmt(records.length),'Registros fictícios')+metric('Em análise',fmt(records.filter(row=>row.status==='Em análise').length),'Aguardam validação')+metric('Créditos potenciais',fmt(credits(records)),'Simulação, sem saldo real')+'</div><div class="ref-two">'+personal+benefits+'</div><section class="card stack"><div class="ref-heading"><h2>Acompanhe suas indicações</h2>'+selectFilter('ref-filter','Estado',model.filter,'setFilter')+'</div>'+list(model)+'</section><section class="card stack"><h2>Condições propostas</h2><ol class="ref-rules"><li>Compartilhe o link somente com pessoas interessadas; evite mensagens em massa e informe se houver possível benefício.</li><li>Uma indicação elegível seria associada a uma matrícula qualificada no período aprovado. Uma matrícula só poderia ser atribuída a um código.</li><li>Autorreferências, duplicatas, fraude, cancelamentos e estornos deveriam impedir ou reverter a elegibilidade.</li><li>Créditos de aprendizagem dependeriam das regras aprovadas. Esta demonstração não gera saldo, comissão, cupom, pagamento ou cobrança.</li><li>Os dados, o uso de links e a retenção precisariam de avaliação antes de ativar o programa real.</li></ol><p class="muted">O aceite acima autoriza somente o uso local do exemplo e não equivale a adesão a um programa comercial.</p></section></div>';
  }

  function renderAdmin(s=state) {
    const model=data(s),c=model.config;
    return '<div class="ref-page stack"><section class="card ref-heading"><div><h1>Programa de indicações</h1><p class="muted">Configuração de cenário, revisão e trilha de indicações demonstrativas.</p></div>'+tag('Pendente aprovação')+'</section><div class="ref-grid">'+metric('Registros',fmt(model.records.length),'Indicações fictícias')+metric('Elegíveis',fmt(eligible(model.records).length),'Resultado simulado')+metric('Créditos potenciais',fmt(credits(model.records)),'Nenhum crédito é concedido')+'</div><div class="ref-two"><section class="card stack"><h2>Parâmetros da proposta</h2><form class="stack" onsubmit="Referrals.configure(event)"><label>Créditos por indicação elegível<input name="credits" type="number" min="1" max="10000" step="1" required value="'+c.credits+'"></label><label>Janela de elegibilidade proposta, em dias<input name="windowDays" type="number" min="1" max="365" step="1" required value="'+c.windowDays+'"></label><label>Máximo de indicações elegíveis por ciclo local<input name="maxPerCycle" type="number" min="1" max="100" step="1" required value="'+c.maxPerCycle+'"></label><button class="btn primary" type="submit">Salvar cenário</button></form><small>Versão '+c.revision+' · Novas indicações preservam os parâmetros vigentes no registro.</small></section><section class="card stack"><h2>Critérios de análise</h2><p>Na operação futura, confirmar a origem, consentimento, matrícula qualificada, janela, cancelamentos e duplicidade antes de validar qualquer benefício.</p><p>Uma alteração de status aqui representa a simulação do processo decisório. Sem repasse financeiro ou ativação comercial.</p>'+go('referrals','Ver experiência do aluno')+'</section></div><section class="card stack"><div class="ref-heading"><h2>Fila de revisão</h2>'+selectFilter('ref-admin-filter','Estado',model.adminFilter,'setAdminFilter')+'</div>'+list(model,true)+'</section></div>';
  }

  const api={render,renderAdmin,
    initialize(){
      const incoming=(new URLSearchParams(location.search||'').get('ref')||'').toUpperCase();
      if(!/^FL-[A-Z0-9]{8}$/.test(incoming))return;
      const model=data();
      if(incoming===model.code||model.incomingCode===incoming)return;
      model.incomingCode=incoming;save();
    },
    enroll(event){
      event.preventDefault();
      const form=new FormData(event.target);
      if(!form.get('accepted')){toast('Confirme que leu as condições da demonstração.');return;}
      const model=data();
      if(model.enrolled)return;
      model.enrolled=true;model.code ||= code();model.acceptedAt=new Date().toISOString();
      persist('Link de demonstração gerado.');
    },
    async copy(){
      const input=document.getElementById('ref-link');
      if(!input)return;
      try{await navigator.clipboard.writeText(input.value);toast('Link copiado.');}
      catch{input.focus();input.select();toast('Link selecionado. Use Copiar para compartilhá-lo.');}
    },
    simulate(){
      const model=data(),c=model.config;
      if(!model.enrolled){toast('Gere o link antes de registrar uma indicação fictícia.');return;}
      const id=String(Math.max(0,...model.records.map(row=>Number(row.id)||0))+1).padStart(3,'0');
      const at=new Date().toISOString();
      model.records.unshift({id,status:'Registrada',created:at,updated:at,revision:c.revision,credits:c.credits,windowDays:c.windowDays,maxPerCycle:c.maxPerCycle});
      model.filter='Todas';persist('Indicação fictícia registrada para análise.');
    },
    setFilter(value){if(['Todas',...statuses].includes(value)){data().filter=value;persist();}},
    setAdminFilter(value){if(['Todas',...statuses].includes(value)){data().adminFilter=value;persist();}},
    configure(event){
      event.preventDefault();
      const form=new FormData(event.target),model=data();
      const credits=Number(form.get('credits')),windowDays=Number(form.get('windowDays')),maxPerCycle=Number(form.get('maxPerCycle'));
      if(![[credits,10000],[windowDays,365],[maxPerCycle,100]].every(([value,limit])=>Number.isInteger(value)&&value>=1&&value<=limit)){toast('Informe valores inteiros dentro dos limites da proposta.');return;}
      model.config={credits,windowDays,maxPerCycle,revision:model.config.revision+1};
      persist('Cenário salvo. Os registros anteriores preservam seus parâmetros.');
    },
    review(id,status){
      const model=data(),row=model.records.find(record=>record.id===id);
      if(!row)return;
      const allowed={'Registrada':['Em análise','Invalidada'],'Em análise':['Elegível na simulação','Invalidada'],'Elegível na simulação':['Invalidada'],'Invalidada':[]};
      if(!allowed[row.status]?.includes(status))return;
      if(status==='Elegível na simulação'&&eligible(model.records).length>=row.maxPerCycle){toast('Limite de elegibilidade deste cenário atingido. Invalidar um registro libera a capacidade simulada.');return;}
      row.status=status;row.updated=new Date().toISOString();
      persist(status==='Invalidada'?'Indicação invalidada na simulação.':'Estado da indicação atualizado.');
    }
  };
  window.Referrals=api;
})();
