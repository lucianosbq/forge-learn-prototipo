/* Forge Learn • aprendizagem. Dados e ações simulados no navegador. */
(() => {
  'use strict';
  const lessonsSQL = [
    ['Fundamentos','Tabelas, linhas e colunas','Uma tabela tem uma granularidade definida. Cada linha deve representar um fato identificável.','Exemplo: a tabela pedidos tem uma linha por pedido, a tabela itens tem uma linha por item.'],
    ['Fundamentos','Banco de dados relacional','Identifique quais tabelas são relacionadas e qual chave liga cada par.','Um pedido pode possuir vários itens; a chave do pedido identifica essa relação.'],
    ['Fundamentos','SELECT e colunas','Selecione as colunas necessárias e confira os nomes dos campos.','SELECT id, valor FROM pedidos'],
    ['Fundamentos','Filtros com WHERE','O filtro reduz a população analisada antes das agregações.','SELECT * FROM pedidos WHERE valor > 100'],
    ['Consultas','Ordenação e limites','Ordene resultados por critérios relevantes e use um limite em estudos exploratórios.','SELECT * FROM pedidos ORDER BY valor DESC LIMIT 10'],
    ['Consultas','Tipos de dados','Observe os tipos dos campos antes de comparar datas, valores e textos.','SELECT CAST(valor AS DECIMAL(10,2)) FROM pedidos'],
    ['Consultas','Valores ausentes','NULL representa informação ausente e exige tratamento explícito.','SELECT COALESCE(valor,0) FROM pedidos'],
    ['Consultas','Funções de texto','Padronize os valores usados como categorias e chaves conforme a regra de negócio.','SELECT UPPER(TRIM(categoria)) FROM itens'],
    ['Junções','Chaves e relacionamentos','Teste se a chave é única em cada tabela. Isso revela a cardinalidade provável.','SELECT id, COUNT(*) FROM pedidos GROUP BY id HAVING COUNT(*) > 1'],
    ['Junções','INNER JOIN e LEFT JOIN','INNER JOIN exige correspondência. LEFT JOIN preserva registros da tabela à esquerda.','SELECT p.id,i.item FROM pedidos p LEFT JOIN itens i ON p.id=i.pedido'],
    ['Junções','Junções que duplicam linhas','Uma junção entre granularidades diferentes pode multiplicar valores. Conte as linhas antes e depois do JOIN.','SELECT p.id,p.valor,i.item FROM pedidos p JOIN itens i ON p.id=i.pedido'],
    ['Junções','Validação depois do JOIN','Compare quantidade de registros, chaves distintas e a soma com a tabela de origem.','SELECT COUNT(*),COUNT(DISTINCT id) FROM pedidos'],
    ['Agregações','COUNT, SUM e AVG','Escolha a medida compatível com a pergunta e com a granularidade.','SELECT COUNT(*) AS pedidos,SUM(valor) AS receita FROM pedidos'],
    ['Agregações','GROUP BY','Agrupe categorias para obter métricas por segmento.','SELECT categoria,COUNT(*) FROM itens GROUP BY categoria'],
    ['Agregações','HAVING','Filtre grupos após calcular as agregações.','SELECT categoria,COUNT(*) FROM itens GROUP BY categoria HAVING COUNT(*) > 1'],
    ['Agregações','Agregue antes da junção','Consolide os itens no nível do pedido antes de combinar métricas de tabelas diferentes.','WITH resumo AS (SELECT pedido,COUNT(*) AS itens FROM itens GROUP BY pedido) SELECT p.id,p.valor,r.itens FROM pedidos p JOIN resumo r ON p.id=r.pedido'],
    ['Análises','Condições com CASE','Classifique registros com critérios conhecidos e rótulos explícitos.','SELECT CASE WHEN valor >= 100 THEN \'Maior\' ELSE \'Menor\' END FROM pedidos'],
    ['Análises','Datas e períodos','Defina o início e o fim de cada recorte temporal.','SELECT * FROM pedidos WHERE data >= \'2026-12-01\' AND data < \'2027-01-01\''],
    ['Análises','Subconsultas','Isole uma pergunta intermediária para compor a consulta final.','SELECT * FROM pedidos WHERE valor > (SELECT AVG(valor) FROM pedidos)'],
    ['Análises','CTEs para legibilidade','Nomeie etapas de uma consulta com WITH e teste-as individualmente.','WITH receita AS (SELECT SUM(valor) AS total FROM pedidos) SELECT total FROM receita'],
    ['Projeto','Critérios de qualidade','Defina verificações de unicidade, completude e consistência para os dados.','SELECT COUNT(*) FROM pedidos WHERE id IS NULL'],
    ['Projeto','Exploração de indicadores','Declare denominador, filtro e período para tornar o indicador reproduzível.','SELECT COUNT(*), SUM(valor) FROM pedidos'],
    ['Projeto','Comunique a descoberta','Explique a diferença entre o total observado e o valor de referência.','Anote a hipótese, a evidência e o próximo teste.'],
    ['Projeto','Desafio final de SQL','Valide a receita por pedido e documente por que a junção era necessária.','Combine consulta, caso de teste e conclusão no portfólio.']
  ];
  const courses = [
    {id:'sql',name:'SQL para análise de dados',category:'Dados',level:'Iniciante',description:'Explore tabelas, junções e indicadores com casos reais de negócio simulados.',time:'8 h',tag:'SQL',lessons:lessonsSQL},
    {id:'python',name:'Python para dados',category:'Dados',level:'Iniciante',description:'Organize dados, trate valores ausentes e automatize análises.',time:'2 h',tag:'PY',lessons:[
      ['Fundamentos','Listas e dicionários','Use listas para coleções e dicionários para identificar atributos.','pedidos = [{"id": 1, "valor": 120}]'],
      ['Fundamentos','Transformação de registros','Transforme cada elemento preservando a chave e a granularidade.','total = sum(p["valor"] for p in pedidos)'],
      ['Análise','Valores ausentes','Defina como tratar ausência de dados antes de calcular totais.','validos = [p for p in pedidos if p["valor"] is not None]'],
      ['Projeto','Automatize uma conferência','Crie uma função para comparar a soma calculada com a esperada.','assert sum(p["valor"] for p in pedidos) == total']
    ]},
    {id:'bi',name:'BI para decisões',category:'Negócios',level:'Intermediário',description:'Do indicador confiável ao painel que orienta decisões.',time:'2 h',tag:'BI',lessons:[
      ['Fundamentos','Pergunta de negócio','Escreva a decisão que a métrica deve permitir.','Qual categoria precisa de reposição na próxima semana?'],
      ['Fundamentos','Definição do indicador','Nomeie medida, unidade, denominador e período.','Receita mensal = SUM(valor), por mês de venda.'],
      ['Análise','Visualizações e comparações','Use gráficos com eixos legíveis e valor inicial coerente.','Compare receita e meta por período usando barras.'],
      ['Projeto','Apresente uma recomendação','Relacione a descoberta à ação sugerida e ao responsável.','Informe o resultado, a causa a investigar e o próximo teste.']
    ]},
    {id:'ai',name:'IA aplicada à análise',category:'IA',level:'Intermediário',description:'Construa perguntas, teste respostas e avalie os limites das ferramentas de IA.',time:'2 h',tag:'IA',lessons:[
      ['Fundamentos','Contexto para uma pergunta','Explique a tarefa, os nomes dos campos e o resultado esperado.','Quais colunas e filtros preciso para calcular receita mensal?'],
      ['Fundamentos','Verificação de respostas','Compare resultados apresentados com consultas reproduzíveis.','Teste a resposta em dois pedidos de igual valor.'],
      ['Análise','Privacidade no trabalho','Use dados fictícios ou autorizados e remova identificadores desnecessários.','Crie dois pedidos fictícios para a análise.'],
      ['Projeto','Avaliação de um fluxo','Documente casos acertados, falhas e erros não detectados.','Teste um caso que a regra costuma confundir.']
    ]}
  ];
  const courseDetails={
    sql:{audience:'Analistas e pessoas que validam indicadores',prerequisite:'Não exige experiência anterior com SQL',outcomes:['Interpretar tabelas e relacionamentos','Construir consultas e testar regras de negócio','Documentar indicadores confiáveis']},
    python:{audience:'Pessoas que desejam automatizar rotinas de dados',prerequisite:'Familiaridade básica com lógica',outcomes:['Manipular dados com Python','Validar transformações','Automatizar conferências']},
    bi:{audience:'Analistas e profissionais de negócio',prerequisite:'Conhecimento básico de indicadores',outcomes:['Definir métricas com contexto','Construir comparações','Apresentar uma recomendação']},
    ai:{audience:'Profissionais que exploram IA aplicada a dados',prerequisite:'Conhecimento básico de análise',outcomes:['Formular perguntas contextualizadas','Validar respostas de IA','Proteger informações sensíveis']}
  };
  const baseCourses = courses.map(c=>({...c,lessons:c.lessons.map(l=>[...l])}));
  // Seções e títulos do catálogo permanecem estáveis para os IDs já usados por aulas e notas.
  function syncCatalog() {
    const records=window.ForgeAdmin?.getCourseEdits?.();
    if(!Array.isArray(records)) return;
    const result=baseCourses.map(c=>({...c,lessons:c.lessons.map(l=>[...l])}));
    const norm=v=>String(v||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
    const ids={1:'sql',2:'python',3:'ai'};
    for(const entry of records) {
      let course=result.find(c=>norm(c.name)===norm(entry.originalTitle||entry.title));
      if(!course&&entry.existing) course=result.find(c=>c.id===(entry.catalogId||ids[entry.id]));
      const previouslyEnrolled=(state.student?.enrolled||[]).includes('admin-'+entry.id);
      const published=(entry.lessons||[]).filter(l=>/publicad[ao]|disponível|disponivel/i.test(l.status));
      if(!course&&!entry.existing&&published.length&&(previouslyEnrolled||/abert|publicad|disponivel|disponível|ativ|liberad/i.test(entry.status))) {
        course={id:'admin-'+entry.id,name:entry.title,description:entry.description,category:entry.category||'Dados',level:'Iniciante',time:'Flexível',tag:'Curso',lessons:[]};
        result.push(course);
      }
      if(!course)continue;
      if(entry.changed) {
        course.name=entry.title||course.name;course.description=entry.description||course.description;
        course.access=entry.status||'Disponível';
      }
      for(const l of published) {
        if(!l.changed&&entry.existing)continue;
        const item=['Conteúdo publicado',l.title,l.description||l.objective||'',l.body||l.objective||''];
        let index=course.lessons.findIndex(row=>norm(row[1])===norm(l.originalTitle||l.title));
        if(index<0&&((course.id==='sql'&&Number(l.id)===1)||(course.id==='python'&&Number(l.id)===25)))index=0;
        if(index<0&&course.id==='sql'&&Number(l.id)===11)index=10;
        if(index>=0)course.lessons[index]=[course.lessons[index][0],...item.slice(1)];
        else if(!course.lessons.some(row=>norm(row[1])===norm(l.title)))course.lessons.push(item);
      }
    }
    courses.splice(0,courses.length,...result);
  }
  const definitions = [
    ['JOIN','Combina linhas de duas tabelas conforme uma condição. Se houver várias correspondências, a linha de origem pode aparecer várias vezes.','sql',10],
    ['Granularidade','O nível de detalhe representado por cada linha de uma tabela.','sql',0],
    ['Cardinalidade','Número de correspondências entre as chaves de duas tabelas.','sql',8],
    ['Agregação','Reduz várias linhas a uma medida, preservando o nível de agrupamento adequado.','sql',15],
    ['NULL','Indica que um valor está ausente ou é desconhecido.','sql',6],
    ['CTE','Expressão de tabela comum. Nomeia um conjunto de resultados temporário dentro de uma consulta.','sql',19],
    ['Indicador','Medida que representa uma pergunta de negócio com unidade, recorte e regra definidos.','bi',1],
    ['Validação','Processo de verificar uma hipótese ou resultado usando evidência independente.','ai',1]
  ];
  const practiceQuestions = [
    {title:'Qual é o total correto de vendas?',body:'Dois pedidos têm valores de R$ 120 e R$ 80. O primeiro possui dois itens e o segundo possui um item. Após o JOIN, aparecem três linhas: 120, 120 e 80.',options:['R$ 200','R$ 320','R$ 120'],correct:0,reason:'Cada venda deve entrar uma única vez pelo código do pedido. R$ 120 + R$ 80 = R$ 200.',hint:'Conte os pedidos distintos pelo identificador, não pelo número de linhas depois da junção.'},
    {title:'E se os pedidos tiverem valores iguais?',body:'Dois pedidos distintos possuem R$ 120 cada. O primeiro tem dois itens, o segundo tem um. Qual estratégia preserva as duas vendas?',options:['Somar os valores distintos','Agrupar pelo identificador do pedido e somar seu valor uma vez','Somar todas as linhas após o JOIN'],correct:1,reason:'Os dois códigos representam duas vendas legítimas. O total correto é R$ 240. SUM(DISTINCT valor) devolveria apenas R$ 120.',hint:'Diferentes pedidos podem ter o mesmo preço. Identifique cada venda pelo código.'}
  ];
  const empty = '<p class="muted">Nenhum item neste momento.</p>';
  const passed=(x,i)=>x.mastered[i]===true;
  const masteryCount=x=>practiceQuestions.filter((_,i)=>passed(x,i)).length;
  const passedAll=x=>masteryCount(x)===practiceQuestions.length;
  function thumbnail(c) {
    const key={sql:'sql',python:'python',bi:'bi',ai:'ai'}[c.id];
    return '<div class="student-course-art art-'+esc(key||'custom')+'"><span>'+esc(c.tag)+'</span><i></i><i></i><i></i>'+ (key?'<img src="assets/thumb-'+key+'.webp" width="640" height="360" alt="Ilustração da trilha '+esc(c.name)+'" loading="lazy" onerror="this.remove()">':'') + '</div>';
  }
  function lessonCover(c,index){
    const lesson=c.lessons[index], module=lesson?.[0]||'';
    const modules={'Fundamentos':'foundation','Consultas':'queries','Junções':'sql','Agregações':'aggregate','Análises':'analysis','Projeto':'project'};
    const key=c.id==='sql'?(modules[module]||'sql'):({python:'python',bi:'bi',ai:'ai'}[c.id]||'');
    return '<span class="lesson-thumb" aria-hidden="true">'+(key?'<img src="assets/thumb-'+key+'.webp" width="320" height="180" alt="" loading="lazy" onerror="this.remove()">':'')+'<b>'+String(index+1).padStart(2,'0')+'</b></span>';
  }
  function lessonTile(x,c,lesson,index){
    const status=x.completed[c.id+':'+index]?'Concluída':x.visited[c.id]===index?'Última visita':'Disponível';
    return '<div class="lesson-tile">'+lessonCover(c,index)+'<div><small class="muted">'+esc(lesson[0])+' · Aula '+(index+1)+'</small><strong>'+esc(lesson[1])+'</strong><small>'+status+'</small></div>'+call('Abrir','open',[c.id,index])+'</div>';
  }
  function lessonVisual(c,index){
    return '<div class="lesson-heading-cover">'+lessonCover(c,index)+'<div><small>Material de estudo</small><strong>'+esc(c.lessons[index][0])+'</strong><p>Leia, pratique e discuta o resultado.</p></div></div>';
  }
  function topicQuestions(c,lessonIndex) {
    return (state.questions||[]).filter(q=>{
      if(q.group!=='SQL A'||q.moderation==='Ocultada')return false;
      const link=window.studentActions?.resolveLesson?.(q.lesson,q.courseId,q.lessonIndex);
      return link?.courseId===c.id&&link.lessonIndex===lessonIndex;
    });
  }
  function materialsFor(c,id) {return materials.filter(m=>m.id==='guide'||c.id==='sql').filter(m=>id===undefined||m.id===id);}
  function contextual(c,i) {
    const items=topicQuestions(c,i);
    return '<h3>Discussões vinculadas a esta aula</h3>'+ (items.length?items.slice(0,3).map(q=>row(q.title,q.status,act('Abrir discussão','Community.openQuestion('+JSON.stringify(q.id)+')'))).join(''):'<p class="muted">Ainda não há dúvidas para esta aula.</p>');
  }
  const metric = (value,label) => '<div class="card metric"><strong>'+esc(value)+'</strong><small>'+esc(label)+'</small></div>';
  function student(s=state) {
    syncCatalog();
    s.student ??= {};
    const x=s.student;
    const defaults={activeCourse:x.course||'sql',course:'sql',lesson:10,visited:{sql:10},completed:{},enrolled:['sql'],notes:[],projects:[],answers:{},attempts:0,chat:[],profile:{name:'Marina Costa',bio:'Analista de dados em formação',goal:'Conferir indicadores com confiança',availability:'Noites e fins de semana',publicProfile:true,notifications:true,digest:true},filter:'Todos',search:'',term:'',noteDraft:'',portfolioFilter:'Todos',streak:0,activities:[],resources:[],mastered:{},attemptHistory:[],noteDrafts:{},enrollmentFilter:'Todos'};
    for (const [key,value] of Object.entries(defaults)) if(x[key]===undefined) x[key]=value;
    window.Community?.init?.(s);
    if(s.community){x.profile.publicProfile=s.community.directoryVisible;x.profile.notifications=s.community.preferences.Perguntas;x.profile.digest=s.community.preferences.Resumo;}
    // Migração: preservar a aprovação e as conclusões nas sessões da versão anterior.
    practiceQuestions.forEach((q,i)=>{if(x.answers[i]===q.correct||x.completed['sql:10'])x.mastered[i]=true;});
    return x;
  }
  const byId = id => courses.find(c=>c.id===id)||courses[0];
  function resolveLesson(title,courseId,index) {
    syncCatalog();
    const normalize=value=>String(value||'').trim().normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
    const needle=normalize(title);
    if(!needle)return null;
    const match=(c,i)=>normalize(c.lessons[i]?.[1])===needle||normalize(baseCourses.find(item=>item.id===c.id)?.lessons[i]?.[1])===needle;
    const preferred=courses.find(c=>c.id===courseId);
    if(preferred&&Number.isInteger(index)&&preferred.lessons[index]&&match(preferred,index))return {courseId:preferred.id,lessonIndex:index};
    const matches=courses.flatMap(c=>c.lessons.flatMap((_,i)=>match(c,i)?[{courseId:c.id,lessonIndex:i}]:[]));
    return matches.length===1?matches[0]:null;
  }
  const current = x => byId(x.course);
  const isAccessible=c=>!c.access||/abert|publicad|disponivel|disponível|ativ|liberad/i.test(c.access);
  const completed = (x,c) => c.lessons.filter((_,i)=>x.completed[c.id+':'+i]).length;
  const progress = (x,c) => c.lessons.length?Math.round(completed(x,c)/c.lessons.length*100):0;
  const bar = (percent,label='Progresso') => '<progress class="student-progress" value="'+percent+'" max="100" aria-label="'+esc(label)+'"></progress>';
  const action = (name,args=[]) => 'studentActions.'+name+'('+args.map(v=>JSON.stringify(v)).join(',')+')';
  const call = (label,name,args=[],cls='') => act(label,action(name,args),cls);
  // Data-controlled identifiers passed in inline handlers are encoded to prevent HTML injection.
  function row(title,subtitle,extra='') {return '<div class="row student-list"><div><strong>'+esc(title)+'</strong><div class="muted">'+esc(subtitle)+'</div></div>'+extra+'</div>'}
  function mark(x,title){x.activities.unshift({title,date:new Date().toISOString()});if(x.activities.length>40)x.activities.pop();}
  function changeCourse(id,index) {
    const x=student(),c=byId(id);
    if(!isAccessible(c)){x.course=c.id;save();navigate('course');toast('Curso aguarda a disponibilização pela equipe.');return;}
    x.course=c.id;x.activeCourse=c.id;
    const chosen=index ?? x.visited[c.id] ?? 0;
    x.lesson=Math.max(0,Math.min(c.lessons.length-1,chosen));
    x.visited[c.id]=x.lesson;
    if(!x.enrolled.includes(c.id)){x.enrolled.push(c.id);track('course_enroll',{key:c.id,subject:c.name});}
    mark(x,'Aula visitada: '+c.lessons[x.lesson][1]);
    track('lesson_view',{course:c.id,lesson:c.lessons[x.lesson][1]});
    save();navigate('lesson');
  }
  function courseCard(x,c){
    return '<article class="card student-course">'+thumbnail(c)+'<div class="student-course-body"><div class="row"><span class="badge">'+esc(c.level)+'</span><small>'+esc(c.time)+' · '+c.lessons.length+' aulas</small></div><h3>'+esc(c.name)+'</h3><p>'+esc(c.description)+'</p>'+bar(progress(x,c),c.name)+'<div class="row"><small>'+completed(x,c)+' de '+c.lessons.length+' concluídas</small>'+call('Ver curso','course',[c.id])+'</div></div></article>';
  }
  // Public entry points with validated internal course/lesson identifiers.
  window.studentActions={
    resolveLesson,
    askContext(){const x=student(),c=current(x);return {course:c.name,lesson:c.lessons[x.lesson][1]};},
    canOpenLesson(id,index){syncCatalog();const c=courses.find(item=>item.id===id);return Boolean(c&&c.lessons[index]&&isAccessible(c));},
    course(id){const x=student();x.course=byId(id).id;x.lesson=x.visited[x.course]??0;save();navigate('course');},
    open(id,index){changeCourse(id,index);},
    enroll(id){changeCourse(id);toast('Curso aberto. Sua última aula ficará disponível em Meu aprendizado.');},
    finish(){const x=student(),c=current(x),key=c.id+':'+x.lesson;if(c.id==='sql'&&x.lesson===10&&!passedAll(x)){navigate('practice');toast('Resolva os dois desafios antes de concluir esta aula.');return;}if(!x.completed[key]){x.completed[key]=true;mark(x,'Aula concluída: '+c.lessons[x.lesson][1]);track('lesson_complete',{course:c.id,lesson:c.lessons[x.lesson][1]});save();toast('Aula concluída. Seu progresso foi atualizado.');}refresh();},
    answer(index){const x=student(),q=practiceQuestions[index];if(!q)return;const chosen=document.querySelector('input[name="quiz-'+index+'"]:checked');if(!chosen||!q.options[Number(chosen.value)]){toast('Selecione uma resposta para conferir.');return;}const before=passedAll(x);x.answers[index]=Number(chosen.value);x.attempts++;const correct=x.answers[index]===q.correct;if(correct)x.mastered[index]=true;x.attemptHistory.unshift({challenge:index+1,answer:q.options[x.answers[index]],correct,date:new Date().toISOString()});if(x.attemptHistory.length>50)x.attemptHistory.pop();mark(x,correct?'Prática resolvida':'Prática revisada');track('feedback_view',{course:'sql',lesson:lessonsSQL[10][1],challenge:index+1,correct});if(!before&&passedAll(x)){track('practice_complete',{course:'sql',lesson:lessonsSQL[10][1]});}save();refresh();},
    undoFinish(){const x=student(),c=current(x),key=c.id+':'+x.lesson;if(!x.completed[key])return;delete x.completed[key];mark(x,'Aula reaberta: '+c.lessons[x.lesson][1]);track('lesson_reopened',{course:c.id,lesson:c.lessons[x.lesson][1]});save();refresh();toast('Aula reaberta para revisão.');},
    draftNote(value){const x=student();x.noteDrafts[x.course+':'+x.lesson]=String(value).slice(0,2000);save();},
    practice(){const x=student();x.course='sql';x.lesson=10;x.visited.sql=10;save();navigate('practice');},
    returnLesson(){track('return_to_lesson',{course:'sql',lesson:lessonsSQL[10][1]});changeCourse('sql',10);},
    note(){const el=document.getElementById('student-note-input'),value=el?.value.trim();if(!value){toast('Escreva sua anotação antes de guardar.');return;}const x=student(),c=current(x);x.notes.unshift({id:Date.now(),course:c.id,lesson:x.lesson,text:value,date:new Date().toISOString()});track('note_save',{key:c.id+':'+x.lesson});delete x.noteDrafts[c.id+':'+x.lesson];save();toast('Anotação pessoal guardada neste navegador.');refresh();},
    deleteNote(id){const x=student();x.notes=x.notes.filter(n=>n.id!==id);save();refresh();toast('Anotação removida.');},
    filter(){const x=student();x.search=document.getElementById('course-search')?.value||'';x.filter=document.getElementById('course-filter')?.value||'Todos';x.enrollmentFilter=document.getElementById('course-enrollment-filter')?.value||'Todos';save();refresh();},
    glossary(){const x=student();x.term=document.getElementById('glossary-search')?.value||'';save();refresh();},
    project(){const title=document.getElementById('project-title')?.value.trim(),desc=document.getElementById('project-desc')?.value.trim();if(!title||!desc){toast('Inclua um título e uma descrição da sua solução.');return;}const x=student();x.projects.unshift({id:Date.now(),title,desc,date:new Date().toISOString(),status:'Rascunho'});track('project_created',{key:title.toLowerCase().trim(),subject:title});mark(x,'Projeto registrado: '+title);save();refresh();toast('Projeto registrado no seu portfólio local.');},
    shareProject(id){const x=student(),p=x.projects.find(a=>a.id===id);if(!p||p.status==='Em revisão na comunidade')return;if(!window.Community?.shareProject?.(p.title,p.desc,p.id)){toast('Não foi possível compartilhar o projeto. Tente novamente.');return;}p.status='Em revisão na comunidade';mark(x,'Projeto compartilhado para revisão');track('project_shared',{projectId:p.id});save();navigate('community-feed');toast('Projeto compartilhado no espaço Projetos.');},
    download(id){const x=student();const resource=materials.find(r=>r.id===id);if(!resource)return;const uri=URL.createObjectURL(new Blob([resource.body],{type:resource.mime||'text/plain;charset=utf-8'})),a=document.createElement('a');a.href=uri;a.download=resource.filename;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(uri),1000);if(!x.resources.includes(id)){x.resources.push(id);track('resource_download',{key:id});}save();toast('Material disponível para download.');refresh();},
    certificate(id){const x=student(),c=byId(id);if(completed(x,c)!==c.lessons.length){toast('Conclua todas as aulas para gerar o modelo.');return;}const filename='forge-learn-certificado-demo-'+c.id+'.txt';const title='FORGE LEARN · CERTIFICADO DEMONSTRATIVO\n'+x.profile.name+' concluiu a trilha simulada '+c.name+'.\nCódigo local: DEMO-'+c.id.toUpperCase()+'-'+c.lessons.length+'\nEste arquivo ilustra a experiência de emissão.';const a=document.createElement('a');const u=URL.createObjectURL(new Blob([title],{type:'text/plain;charset=utf-8'}));a.href=u;a.download=filename;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1000);track('certificate',{key:c.id,subject:c.name});toast('Modelo demonstrativo gerado.');},
    ask(preset){const q=preset||document.getElementById('ask-input')?.value.trim();if(!q){toast('Digite uma pergunta para continuar.');return;}const x=student(),c=current(x),lesson=c.lessons[x.lesson],qLower=q.toLowerCase();let reply='Nesta atividade, procure a granularidade de cada tabela e a chave que identifica a venda. Comece com a explicação da aula e valide dois casos diferentes.';if(c.id!=='sql'||x.lesson!==10)reply=lesson[2]+' Exemplo de referência: '+lesson[3];else if(qLower.includes('resum'))reply='A junção pode multiplicar registros quando um pedido possui mais de um item. Compare a granularidade, conte as linhas e valide o total pela chave do pedido.';else if(qLower.includes('exempl'))reply='Um pedido de R$ 120 tem dois itens e outro de R$ 80 tem um. A soma após o JOIN chega a R$ 320, mas a venda correta é R$ 200.';else if(qLower.includes('test'))reply='1. Qual o total se os dois pedidos custam R$ 120? 2. Por que DISTINCT valor falha? 3. Qual coluna identifica cada pedido? Experimente no laboratório.';x.chat.push({q,reply,topic:lesson[1]});track('ask_interaction',{key:c.id+':'+x.lesson+':'+q.toLowerCase().trim(),subject:lesson[1]});save();refresh();},
    clearAsk(){student().chat=[];save();refresh();toast('Conversa local limpa.');},
    profile(){const x=student(),form=document.getElementById('student-profile');if(!form||!form.reportValidity())return;const data=new FormData(form),name=String(data.get('name')||'').trim();if(!name){toast('Informe um nome de exibição válido.');form.elements.namedItem('name')?.focus();return;}x.profile={name,bio:String(data.get('bio')).trim(),goal:String(data.get('goal')).trim(),availability:String(data.get('availability')).trim(),publicProfile:data.has('publicProfile'),notifications:data.has('notifications'),digest:data.has('digest')};window.Onboarding?.recordProfileSaved(x.profile);window.Community?.setLearningPreferences?.(x.profile);save();refresh();toast('Preferências guardadas neste navegador.');}
  };

  window.studentActions.searchContent=function(query){
    const normalize=v=>String(v??'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
    const needle=normalize(query).trim();
    if(!needle)return [];
    syncCatalog();
    const hits=[];
    for(const course of courses){
      if(!isAccessible(course))continue;
      if(normalize(course.name+' '+course.description).includes(needle))hits.push({title:course.name,detail:'Curso · '+course.level,route:'course',action:'studentActions.course('+JSON.stringify(course.id)+')'});
      course.lessons.forEach((lesson,index)=>{if(normalize(lesson.slice(0,3).join(' ')).includes(needle))hits.push({title:lesson[1],detail:course.name+' · Aula '+(index+1),route:'lesson',action:'studentActions.open('+JSON.stringify(course.id)+','+index+')'});});
    }
    return hits;
  };
  register('student-home','Meu aprendizado',s=>{
    const x=student(s),c=byId(x.activeCourse),i=x.visited[c.id]??x.lesson,lesson=c.lessons[i]||c.lessons[0],count=x.enrolled.reduce((total,id)=>total+completed(x,byId(id)),0);
    return '<div class="student-welcome hero"><div><span class="eyebrow">Seu espaço de aprendizagem</span><h1>Olá, '+esc(x.profile.name.split(' ')[0])+'!</h1><p>Continue suas aulas, resolva exercícios ou converse com a turma.</p><div class="row">'+call('Retomar estudo','open',[c.id,i],'primary')+go('catalog','Explorar cursos')+'</div></div><div class="student-hero-visual"><img src="assets/thumb-'+esc(['sql','python','bi','ai'].includes(c.id)?c.id:'project')+'.webp" width="640" height="360" alt="" decoding="async"></div></div>'+
      '<div class="grid student-metrics">'+metric(x.enrolled.length,'Cursos em aprendizado')+metric(count,'Aulas concluídas')+metric(masteryCount(x)+' de 2','Desafios resolvidos')+metric(x.projects.length,'Projetos no portfólio')+'</div>'+
      '<div class="grid student-two"><section class="card stack"><span class="eyebrow">Próxima atividade</span><h2>'+esc(lesson[1])+'</h2><p>'+esc(c.name)+' · Aula '+(i+1)+' de '+c.lessons.length+'</p>'+bar(progress(x,c),c.name)+'<small>'+completed(x,c)+' aulas concluídas · A última visita está registrada.</small>'+call('Continuar aula','open',[c.id,i],'primary')+'</section><section class="card stack"><h2>Aprender em comunidade</h2><p>Tire dúvidas com a turma ou revise a solução de um colega antes de voltar aos exercícios.</p>'+go('questions','Abrir minhas dúvidas')+go('connections','Conhecer colegas')+go('events','Ver próximos encontros')+'</section></div>'+
      '<section class="card"><div class="row"><h2>Seus cursos</h2>'+go('catalog','Ver catálogo')+'</div><div class="grid student-courses">'+x.enrolled.map(id=>courseCard(x,byId(id))).join('')+'</div></section>'+
      loop();
  });
  register('catalog','Catálogo de cursos',s=>{
    const x=student(s),q=x.search.toLowerCase(),shown=courses.filter(c=>isAccessible(c)&&(x.filter==='Todos'||x.filter===c.category)&&(x.enrollmentFilter==='Todos'||(x.enrollmentFilter==='Inscrito'&&x.enrolled.includes(c.id))||(x.enrollmentFilter==='Disponível'&&!x.enrolled.includes(c.id)))&&([c.name,c.description,c.level].join(' ').toLowerCase().includes(q)));
    return '<div class="card"><p>Consulte os cursos por área e situação da matrícula. Os cursos desta demonstração utilizam conteúdos e dados fictícios.</p><form class="row student-filters" onsubmit="event.preventDefault();studentActions.filter()"><label>Buscar curso<input id="course-search" type="search" value="'+esc(x.search)+'" placeholder="SQL, BI, Python..."></label><label>Área<select id="course-filter">'+[...new Set(['Todos',...courses.map(c=>c.category)])].map(v=>'<option'+(x.filter===v?' selected':'')+'>'+v+'</option>').join('')+'</select></label><label>Matrícula<select id="course-enrollment-filter">'+['Todos','Inscrito','Disponível'].map(v=>'<option'+(x.enrollmentFilter===v?' selected':'')+'>'+v+'</option>').join('')+'</select></label><button type="submit" class="btn primary">Filtrar</button></form></div><div class="grid student-courses">'+(shown.map(c=>courseCard(x,c)).join('')||'<div class="card"><p>Nenhum curso corresponde à busca. Revise os filtros.</p></div>')+'</div>'+(window.renderCurriculum?.()||'');
  });
  register('course','Detalhes do curso',s=>{
    const x=student(s),c=current(x),groups=[...new Set(c.lessons.map(l=>l[0]))],details=courseDetails[c.id]||{audience:'Participantes do curso',prerequisite:'Consulte a ementa',outcomes:[c.description]};
    if(!isAccessible(c))return '<div class="card stack"><h1>'+esc(c.name)+'</h1><p>O curso está em revisão pela equipe. Suas atividades registradas ficam disponíveis para quando o acesso for liberado.</p>'+go('catalog','Explorar cursos disponíveis','primary')+'</div>';
    return '<div class="hero student-course-head"><div><span class="badge">'+esc(c.level)+'</span><h1>'+esc(c.name)+'</h1><p>'+esc(c.description)+'</p><div class="row">'+call(x.enrolled.includes(c.id)?'Continuar curso':'Iniciar curso','enroll',[c.id],'primary')+go('catalog','Voltar ao catálogo')+'</div></div><div class="card">'+thumbnail(c)+'<strong>'+c.lessons.length+' aulas · '+esc(c.time)+'</strong>'+bar(progress(x,c),'Progresso no curso')+'<small>'+completed(x,c)+' aulas concluídas</small></div></div><div class="grid student-two"><article class="card"><h2>Trilha de aprendizagem</h2>'+groups.map(g=>'<details open><summary>'+esc(g)+'</summary>'+c.lessons.map((l,i)=>l[0]===g?lessonTile(x,c,l,i):'').join('')+'</details>').join('')+'</article><aside class="card stack"><h2>Para quem é este curso?</h2><p>'+esc(details.audience)+'</p><p><strong>Pré-requisito:</strong> '+esc(details.prerequisite)+'</p><h3>O que você vai aprender</h3><ul>'+details.outcomes.map(outcome=>'<li>'+esc(outcome)+'</li>').join('')+'</ul><h3>Como você vai aprender</h3><p>Explore conceitos e pratique com exemplos. Guarde observações e compartilhe suas dúvidas no ponto em que encontrar dificuldade.</p>'+go('practice','Experimentar laboratório SQL')+go('glossary','Dicionário técnico')+go('projects','Construir portfólio')+'</aside></div>';
  });
  register('lesson','Aula',s=>{
    const x=student(s),c=current(x),l=c.lessons[x.lesson],isJoin=c.id==='sql'&&x.lesson===10,done=!!x.completed[c.id+':'+x.lesson],groups=[...new Set(c.lessons.map(t=>t[0]))];
    if(!isAccessible(c))return '<div class="card stack"><h1>Curso em revisão</h1><p>O acesso à aula será restaurado quando a equipe liberar a trilha.</p>'+go('catalog','Explorar catálogo','primary')+'</div>';
    const joinDiagram='<div class="student-diagram"><table><caption>Pedidos</caption><thead><tr><th>id</th><th>valor</th></tr></thead><tbody><tr><td>01</td><td>R$ 120</td></tr><tr><td>02</td><td>R$ 80</td></tr></tbody></table><span aria-hidden="true">→</span><table><caption>Itens</caption><thead><tr><th>pedido</th><th>item</th></tr></thead><tbody><tr><td>01</td><td>A</td></tr><tr><td>01</td><td>B</td></tr><tr><td>02</td><td>C</td></tr></tbody></table></div><div class="student-result"><span>Depois do JOIN</span><strong>R$ 320</strong><span>Uma soma simples de três linhas</span></div>';
    return '<div class="grid student-lesson"><article class="stack"><section class="card"><div class="row"><span class="badge">Aula '+(x.lesson+1)+' de '+c.lessons.length+'</span>'+call('Ver trilha','course',[c.id])+'</div><h1>'+esc(l[1])+'</h1>'+lessonVisual(c,x.lesson)+'<p>'+esc(l[2])+'</p><div class="student-note-callout small muted">Material disponível em texto. Vídeo e legenda podem ser acrescentados quando estiverem disponíveis.</div><pre class="student-code"><code>'+esc(l[3])+'</code></pre>'+(isJoin?joinDiagram+'<p>O pedido 01 aparece em dois itens. Para calcular a receita, confira o identificador de cada pedido antes de somar.</p>'+go('practice','Experimentar dois casos','primary'):'<p>Reproduza o exemplo e compare o resultado esperado com o obtido.</p>')+
      '</section><section class="card stack"><h2>Da aula à comunidade</h2><p>Tire dúvidas sobre esta aula com a turma ou a tutoria e volte ao exercício.</p><div class="row">'+(isJoin?go('practice','Praticar e conferir feedback'):'')+call('Perguntar neste trecho','discussion',[l[1]])+go('ask','Perguntar ao Forge Ask')+go('glossary','Consultar glossário')+'</div>'+contextual(c,x.lesson)+'</section>'+
      '<section class="card"><h2>Minhas anotações</h2><p class="muted">Suas anotações ficam neste navegador.</p><form onsubmit="event.preventDefault();studentActions.note()"><label for="student-note-input">O que vale lembrar desta aula?</label><textarea id="student-note-input" maxlength="2000" rows="3" placeholder="Registre suas observações..." oninput="studentActions.draftNote(this.value)">'+esc(x.noteDrafts[c.id+':'+x.lesson]||'')+'</textarea><button class="btn primary" type="submit">Guardar nota</button></form><div class="stack">'+x.notes.filter(n=>n.course===c.id&&n.lesson===x.lesson).map(n=>row(n.text,'Nota da aula',call('Remover','deleteNote',[n.id]))).join('')+'</div>'+go('notes','Ver todas as notas')+'</section>'+
      '<section class="card"><div class="row">'+(done?'<span class="badge">Aula concluída</span>'+call('Marcar como não concluída','undoFinish'):call('Marcar aula como concluída','finish',[],'primary'))+(x.lesson+1<c.lessons.length?call('Próxima aula','open',[c.id,x.lesson+1]):go('certificates','Ver certificado'))+'</div></section></article><aside class="stack"><section class="card"><h2>Conteúdo do curso</h2>'+bar(progress(x,c),c.name)+'<p>'+completed(x,c)+' de '+c.lessons.length+' aulas concluídas</p>'+groups.map(g=>'<details'+(l[0]===g?' open':'')+'><summary>'+esc(g)+'</summary>'+c.lessons.map((item,i)=>item[0]===g?'<div class="student-side-lesson'+(i===x.lesson?' selected':'')+'">'+call((x.completed[c.id+':'+i]?'✓ ':'')+(i+1)+'. '+item[1],'open',[c.id,i])+'</div>':'').join('')+'</details>').join('')+'</section><section class="card"><h3>Materiais do curso</h3>'+materialsFor(c).map(m=>row(m.name,m.filename,call('Baixar','download',[m.id]))).join('')+go('downloads','Todos os materiais')+'</section></aside></div>';
  });
  studentActions.discussion = (title,courseId,index) => {
    if(courseId!==undefined){const x=student();x.course=byId(courseId).id;x.lesson=index;save();}
    if(window.Community?.newQuestion) window.Community.newQuestion(title);
    else navigate('questions');
  };
  register('practice','Laboratório de prática',s=>{
    const x=student(s),solved=passedAll(x);
    return '<section class="hero"><div><span class="eyebrow">Laboratório SQL · Granularidade</span><h1>Por que a mesma venda aparece duas vezes?</h1><p>Analise dois cenários e confira sua regra antes de concluir a aula.</p></div><div class="card"><strong>'+masteryCount(x)+' de 2 resolvidos</strong>'+bar(masteryCount(x)*50,'Desafios resolvidos')+'</div></section><div class="grid student-two">'+practiceQuestions.map((q,i)=>'<section class="card stack"><span class="badge">Desafio '+(i+1)+'</span><h2>'+esc(q.title)+'</h2><p>'+esc(q.body)+'</p><form onsubmit="event.preventDefault();studentActions.answer('+i+')"><fieldset><legend>Selecione sua resposta</legend>'+q.options.map((option,k)=>'<label class="student-radio"><input type="radio" name="quiz-'+i+'" value="'+k+'"'+(x.answers[i]===k?' checked':'')+'>'+esc(option)+'</label>').join('')+'</fieldset><button class="btn primary" type="submit">Conferir resposta</button></form><details><summary>Preciso de uma pista</summary><p>'+esc(q.hint)+'</p></details>'+(x.answers[i]!==undefined?'<div role="status" class="student-feedback '+(x.answers[i]===q.correct?'ok':'retry')+'"><strong>'+(x.answers[i]===q.correct?'Boa análise!':'Revise sua tentativa')+'</strong><p>'+esc(x.answers[i]===q.correct?q.reason:q.hint)+'</p></div>':'')+'</section>').join('')+'</div><section class="card"><h2>Resultado da avaliação · '+masteryCount(x)*50+'%</h2><p>Critério de aprovação desta prática: 100%. Novas tentativas são livres e preservam as competências demonstradas.</p><details><summary>Histórico de tentativas ('+x.attemptHistory.length+')</summary>'+(x.attemptHistory.map(a=>row('Desafio '+a.challenge+' — '+a.answer,a.correct?'Correta':'Revisar')).join('')||empty)+'</details><h2>'+(solved?'Dois desafios resolvidos. Compartilhe sua solução!':'Continue explorando este caso')+'</h2><div class="row">'+call('Conversar com colegas','discussion',['Junções que duplicam linhas','sql',10])+go('projects','Registrar no portfólio')+(solved?call('Voltar e concluir a aula','returnLesson',[],'primary'):call('Voltar à explicação','returnLesson'))+'</div></section>';
  });
  register('glossary','Glossário de dados e IA',s=>{
    const x=student(s),q=x.term.toLowerCase(),items=definitions.filter(d=>d.slice(0,2).join(' ').toLowerCase().includes(q));
    return '<section class="card"><form class="row" onsubmit="event.preventDefault();studentActions.glossary()"><label for="glossary-search">Encontre um conceito<input id="glossary-search" type="search" value="'+esc(x.term)+'" placeholder="JOIN, granularidade..."></label><button class="btn primary">Pesquisar</button></form></section><section class="card"><h2>Termos e definições</h2>'+(items.map(d=>'<article class="student-list"><h3>'+esc(d[0])+'</h3><p>'+esc(d[1])+'</p>'+call('Aprender na aula','open',[d[2],d[3]])+'</article>').join('')||'<p>Nenhum termo encontrado.</p>')+'</section>';
  });
  register('notes','Minhas anotações',s=>{
    const x=student(s);
    return '<section class="card"><p>Suas notas ficam ligadas à aula. Elas são guardadas localmente e podem ajudar na revisão.</p>'+call('Anotar na aula atual','open',[x.course,x.lesson],'primary')+'</section><section class="card stack">'+(x.notes.length?x.notes.map(n=>'<article class="student-list"><div class="badge">'+esc(byId(n.course).lessons[n.lesson][1])+'</div><p>'+esc(n.text)+'</p><div class="row">'+call('Retomar aula','open',[n.course,n.lesson])+call('Remover nota','deleteNote',[n.id])+'</div></article>').join(''):'<h2>Nenhuma anotação ainda</h2><p>Guarde uma observação de qualquer aula para começar seu caderno de aprendizagem.</p>')+'</section>';
  });
  register('projects','Projetos e portfólio',s=>{
    const x=student(s);
    return '<div class="grid student-two"><section class="card stack"><h2>Construa seu portfólio</h2><p>Descreva a pergunta, a solução encontrada e como você validou o resultado. Use informações fictícias, e escolha se deseja compartilhar com os colegas.</p><form onsubmit="event.preventDefault();studentActions.project()"><label>Título<input required id="project-title" maxlength="100" placeholder="Ex.: Conferência de receita após JOIN"></label><label>Hipótese, solução e evidências<textarea required id="project-desc" rows="4" maxlength="2000" placeholder="Como avancei neste desafio?"></textarea></label><button class="btn primary">Registrar projeto</button></form></section><section class="card"><h2>Seus projetos</h2>'+(x.projects.map(p=>'<article class="student-list"><div class="badge">'+esc(p.status)+'</div><h3>'+esc(p.title)+'</h3><p>'+esc(p.desc)+'</p><div class="row">'+(p.status==='Rascunho'||p.status==='Pronto para revisão'?call('Compartilhar para revisão','shareProject',[p.id]):go('community-feed','Abrir comunidade'))+'</div></article>').join('')||'<p class="muted">Registre seu primeiro projeto.</p>')+'</section></div>';
  });
  register('progress','Progresso e competências',s=>{
    const x=student(s),total=x.enrolled.reduce((n,id)=>n+completed(x,byId(id)),0),all=x.enrolled.reduce((n,id)=>n+byId(id).lessons.length,0);
    return '<div class="grid student-metrics">'+metric(total+'/'+all,'Aulas concluídas')+metric(x.attempts,'Tentativas de prática')+metric(x.notes.length,'Anotações guardadas')+metric(x.projects.length,'Projetos registrados')+'</div><section class="card"><h2>Progresso por curso</h2>'+x.enrolled.map(id=>{const c=byId(id);return '<article class="student-list"><div class="row"><strong>'+esc(c.name)+'</strong>'+call('Continuar','enroll',[c.id])+'</div>'+bar(progress(x,c),c.name)+'<small>'+completed(x,c)+' de '+c.lessons.length+' aulas concluídas</small></article>'}).join('')+'</section><div class="grid student-two"><section class="card"><h2>Competências praticadas</h2>'+row('Validar totais após JOIN',passedAll(x)?'Dois cenários resolvidos':'Em desenvolvimento',go('practice','Praticar'))+'</section><section class="card"><h2>Histórico recente</h2>'+((x.activities.length?x.activities.slice(0,8).map(a=>row(a.title,new Date(a.date).toLocaleDateString('pt-BR'))).join(''):empty))+'</section></div>';
  });
  register('certificates','Certificados',s=>{
    const x=student(s);return '<section class="card"><span class="badge">Emissão demonstrativa</span><p>Veja os requisitos dos cursos e simule a emissão do documento após concluir todas as aulas. O código local identifica o modelo de demonstração.</p></section><div class="grid student-two">'+x.enrolled.map(id=>{const c=byId(id),ready=completed(x,c)===c.lessons.length;return '<article class="card stack"><div class="student-cert-mark" aria-hidden="true">✦</div><h2>'+esc(c.name)+'</h2><span class="badge">'+(ready?'Elegível':'Em andamento')+'</span>'+bar(progress(x,c),c.name)+'<p>'+completed(x,c)+' de '+c.lessons.length+' aulas concluídas.</p>'+(ready?call('Baixar modelo demonstrativo','certificate',[id],'primary'):call('Continuar curso','enroll',[id],'primary'))+'</article>'}).join('')+'</div>';
  });
  register('calendar','Agenda de aprendizagem',()=>'<section class="hero"><div><h1>Organize seu próximo encontro</h1><p>Os encontros, plantões, grupos de estudo e mentorias ficam organizados em uma agenda integrada à comunidade.</p>'+go('events','Abrir agenda de encontros','primary')+'</div><div class="card"><h2>Prepare sua participação</h2><p>Retome atividades anteriores e leve sua dúvida contextualizada.</p>'+go('questions','Revisar dúvidas da turma')+'</div></section>');
  const materials=[
    {id:'orders',name:'Pedidos de exemplo',desc:'Três registros sintéticos de valor para praticar granularidade.',filename:'pedidos.csv',mime:'text/csv;charset=utf-8',body:'id;valor\n01;120\n02;80\n03;120\n'},
    {id:'items',name:'Itens de pedido',desc:'Chaves e itens para experimentar junções.',filename:'itens.csv',mime:'text/csv;charset=utf-8',body:'pedido;item\n01;A\n01;B\n02;C\n03;D\n'},
    {id:'check',name:'Roteiro de validação SQL',desc:'Checklist para conferir chaves, linha duplicada e agregação.',filename:'roteiro-sql.txt',body:'1. Defina a granularidade.\n2. Conte as chaves distintas.\n3. Compare contagens antes e depois do JOIN.\n4. Valide dois casos: valores diferentes e valores iguais.\n5. Documente a consulta.'},
    {id:'guide',name:'Plano de estudo',desc:'Modelo para praticar, registrar dúvidas e revisar aprendizados.',filename:'plano-estudo.txt',body:'Objetivo:\nConceito praticado:\nTentativa:\nDúvida:\nFeedback recebido:\nPróximo teste:\n'}
  ];
  register('downloads','Materiais de apoio',s=>{
    const x=student(s);return '<section class="card"><p>Arquivos de estudo disponíveis nesta demonstração. Abra os exemplos de dados em seu editor ou programa de análise.</p></section><div class="grid student-two">'+materials.map(a=>'<article class="card stack"><h2>'+esc(a.name)+'</h2><p>'+esc(a.desc)+'</p><small>'+esc(a.filename)+(x.resources.includes(a.id)?' · Download realizado':'')+'</small>'+call('Baixar arquivo','download',[a.id],'primary')+'</article>').join('')+'</div>';
  });
  register('ask','Forge Ask',s=>{
    const x=student(s),c=current(x),l=c.lessons[x.lesson];
    return '<div class="grid student-two"><section class="card stack"><div class="badge">Assistente demonstrativo</div><h2>Vamos resolver uma dúvida?</h2><p>Contexto atual — '+esc(l[1])+'. Respostas de exemplo baseadas na aula selecionada.</p><div class="row">'+call('Resumir aula','ask',['Resuma a aula'])+call('Ver exemplo','ask',['Dê um exemplo'])+call('Testar conhecimento','ask',['Me teste'])+'</div><div class="student-chat" aria-live="polite">'+(x.chat.length?x.chat.map(a=>'<article><p class="student-chat-user"><strong>Você</strong><br>'+esc(a.q)+'</p><p class="student-chat-answer"><strong>Forge Ask</strong><br>'+esc(a.reply)+'<small>'+esc(a.topic)+'</small></p></article>').join(''):'<p class="muted">Escolha uma sugestão ou escreva uma pergunta sobre o conteúdo.</p>')+'</div><form onsubmit="event.preventDefault();studentActions.ask()"><label for="ask-input">Sua pergunta</label><textarea id="ask-input" maxlength="500" rows="3" placeholder="Qual chave devo usar nesta consulta?"></textarea><div class="row"><button class="btn primary">Enviar pergunta</button>'+call('Limpar conversa','clearAsk')+'</div></form></section><aside class="card stack"><h2>Aprenda com revisão humana</h2><p>Confira as respostas de exemplo nos exercícios da aula ou converse com a turma.</p>'+go('practice','Validar no laboratório')+call('Perguntar à turma','discussion',[l[1]])+call('Retomar aula','open',[c.id,x.lesson])+'</aside></div>';
  });
  register('profile','Meu perfil',s=>{
    const x=student(s),p=x.profile;
    return '<div class="grid student-two"><section class="card stack"><h2>Dados e preferências de aprendizagem</h2><form id="student-profile" onsubmit="event.preventDefault();studentActions.profile()"><label>Nome de exibição<input name="name" value="'+esc(p.name)+'" required maxlength="80"></label><label>Sobre você<textarea name="bio" maxlength="240" rows="2">'+esc(p.bio)+'</textarea></label><label>Objetivo de estudo<input name="goal" value="'+esc(p.goal)+'" maxlength="120"></label><label>Disponibilidade<input name="availability" value="'+esc(p.availability)+'" maxlength="80"></label><h3>Comunidade e notificações</h3><label class="student-radio"><input type="checkbox" name="publicProfile"'+(p.publicProfile?' checked':'')+'>Exibir perfil profissional aos colegas</label><label class="student-radio"><input type="checkbox" name="notifications"'+(p.notifications?' checked':'')+'>Avisar sobre respostas às minhas dúvidas</label><label class="student-radio"><input type="checkbox" name="digest"'+(p.digest?' checked':'')+'>Receber resumo de atividades</label><button class="btn primary" type="submit">Guardar preferências</button></form></section><aside class="card stack"><div class="student-cert-mark">'+esc(p.name.slice(0,1))+'</div><h2>'+esc(p.name)+'</h2><p>'+esc(p.bio)+'</p>'+row('Objetivo',p.goal)+row('Disponibilidade',p.availability)+row('Visibilidade',p.publicProfile?'Perfil público no cenário simulado':'Perfil reservado')+go('connections','Encontrar colegas')+'</aside><section id="account-plan" class="card stack account-plan" tabindex="-1"><h2>Meu plano</h2><span class="badge">Acesso demonstrativo</span><p>Seu acesso local inclui '+x.enrolled.length+' curso(s) matriculado(s) nesta simulação. Planos comerciais, pagamentos e renovação ainda não estão conectados.</p><div class="row">'+go('catalog','Explorar cursos')+go('progress','Ver progresso')+'</div></section></div>';
  });
  const style=document.createElement('style');
  style.textContent=`
    .student-welcome,.student-course-head{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:1.5rem;align-items:center}
    .student-welcome{position:relative;overflow:hidden;background:#0b1e2d;color:#fff;padding:clamp(1.4rem,3vw,3rem);border-radius:20px}
    .student-welcome h1{color:inherit;margin:.7rem 0;font-size:clamp(1.9rem,3vw,2.8rem)}
    .student-welcome p{color:#d1e0ea;max-width:55ch}.student-welcome .eyebrow{color:#6fb8e6}
    .student-hero-visual{position:relative;min-width:0;aspect-ratio:16/9;border-radius:14px;overflow:hidden;border:1px solid #294c62;box-shadow:0 12px 32px #030b1266}
    .student-hero-visual img{width:100%;height:100%;object-fit:cover;display:block}
    .student-course{padding:0!important;overflow:hidden;min-width:0}
    .student-course-art{height:110px;display:flex;position:relative;overflow:hidden;padding:1rem;align-items:center;background:#0b1e2d;color:white}
    .student-course-art span{font-size:2.8rem;position:relative;z-index:1;font-weight:700;letter-spacing:-.05em}
    .student-course-art i{position:absolute;display:block;right:1.25rem;width:5.4rem;height:.6rem;background:#6fb8e6;border-radius:.2rem;opacity:.65;transform:rotate(-19deg)}
    .student-course-art i:nth-of-type(1){top:25px;right:1rem}.student-course-art i:nth-of-type(2){top:52px;right:-.5rem;background:#e8833a}.student-course-art i:nth-of-type(3){top:77px;right:3.6rem}
    .art-python{background:#205176}.art-bi{background:#174059}.art-ai{background:#244957}
    .student-course-body{padding:1rem}.student-courses{grid-template-columns:repeat(auto-fit,minmax(min(245px,100%),1fr))!important}
    .student-courses h3{font-size:1.1rem}.student-courses p{font-size:.88rem;min-height:3.2rem}
    .student-metrics{grid-template-columns:repeat(auto-fit,minmax(min(145px,100%),1fr))!important}
    .student-metrics .metric{min-width:0}.student-metrics .metric strong{font-size:clamp(1.4rem,3vw,2.25rem);display:block}
    .student-course-art{position:relative;overflow:hidden}.student-course-art img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:2;border-radius:inherit}.student-course-head .student-course-art{margin-bottom:12px}.student-metrics .metric small{display:block}.student-two{grid-template-columns:repeat(2,minmax(0,1fr))!important;align-items:start}
    .student-lesson{grid-template-columns:minmax(0,2fr) minmax(260px,1fr)!important;align-items:start}
    .student-lesson aside{min-width:0}.student-loop{grid-template-columns:repeat(auto-fit,minmax(125px,1fr))!important}
    .student-loop button{width:100%}.student-progress{height:.45rem;width:100%;accent-color:#2a76a9;display:block;margin:.5rem 0;border:none;border-radius:8px;overflow:hidden}
    .student-progress::-webkit-progress-bar{background:#dfe9ef;border-radius:8px}.student-progress::-webkit-progress-value{background:#2a76a9;border-radius:8px}
    .student-list{padding:.8rem 0;border-bottom:1px solid #d5dfe799;white-space:normal;overflow-wrap:anywhere}
    .student-list:last-child{border-bottom:0}.student-list>div:first-child{min-width:0}.student-filters label{flex:1;min-width:135px}
    .student-side-lesson button{width:100%;text-align:left;white-space:normal;justify-content:start;max-width:100%;font-size:.78rem}
    .student-side-lesson{margin:.35rem 0}.student-side-lesson.selected{border-inline-start:4px solid #e8833a;padding-inline-start:.3rem}
    .student-code{background:#0b1e2d;color:#e0edf5;padding:1rem;border-radius:12px;white-space:pre-wrap;overflow-wrap:anywhere;font:500 .82rem/1.6 Consolas,monospace}
    .student-diagram{display:grid;grid-template-columns:1fr auto 1fr;gap:1rem;align-items:center;margin:1rem 0}
    .student-diagram table{width:100%;border-collapse:collapse}.student-diagram table caption{font-weight:600;text-align:left;padding:.5rem 0}
    .student-diagram td,.student-diagram th{text-align:left;padding:.45rem;border:1px solid #a4bdcd78;white-space:nowrap}
    .student-diagram>span{font-weight:bold;color:#e8833a;font-size:1.7rem}
    .student-result{display:grid;gap:.25rem;padding:1rem;border:1px solid #e8833a;background:#e8833a12;border-radius:10px}
    .student-result strong{font-size:1.8rem}.student-note-callout{border-inline-start:3px solid #6fb8e6;padding-inline-start:.7rem}
    .student-radio{display:flex!important;gap:.5rem;align-items:center;margin:.45rem 0;padding:.55rem .65rem;border:1px solid #a4bdcd78;border-radius:10px;cursor:pointer}
    .student-radio input{width:auto!important;min-width:16px;accent-color:#2a76a9;margin:0}
    .student-feedback{padding:.8rem;border-radius:10px;border-inline-start:4px solid #e8833a;background:#e8833a14}.student-feedback.ok{border-color:#2a76a9;background:#6fb8e619}
    .student-cert-mark{display:grid;place-items:center;background:#0b1e2d;color:#e8833a;width:3rem;height:3rem;border-radius:12px;font-size:1.4rem;font-weight:700}
    .student-chat-user,.student-chat-answer{padding:.75rem;border-radius:10px;margin:.3rem 0;overflow-wrap:anywhere}
    .student-chat-user{background:#6fb8e617}.student-chat-answer{border:1px solid #6fb8e672}.student-chat-answer small{display:block;margin-top:.4rem}
    .student-chat{max-height:370px;overflow:auto}fieldset{min-inline-size:0;border:0;padding:.25rem 0}
    .student-lesson form textarea,.student-two form textarea{width:100%;margin:.35rem 0;min-height:75px}
    .student-lesson form label,.student-two form label,.student-filters label{display:block;margin:.5rem 0}
    .student-lesson details summary,.student-two details summary{cursor:pointer;padding:.65rem 0;font-weight:600}
    @media(max-width:850px){.student-lesson{grid-template-columns:1fr!important}.student-welcome,.student-course-head{grid-template-columns:1fr}.student-hero-visual{max-width:480px;width:100%;justify-self:start}}
    @media(max-width:640px){.student-two{grid-template-columns:1fr!important}.student-diagram{gap:.35rem}.student-diagram td,.student-diagram th{font-size:.72rem;padding:.26rem}}
  `;
  document.head.appendChild(style);
})();
