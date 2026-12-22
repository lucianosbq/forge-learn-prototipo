// Catálogo curricular autoral aprovado para apresentação como proposta, sem oferta comercial.
window.ForgeCurriculum = {
  "titulo": "Forge Learn 2027 — proposta de grade curricular autoral, ainda não produzida",
  "estado": "proposto",
  "horas_catalogo": 360,
  "modulos": [
    {
      "id": "FL-B01",
      "titulo": "Dados que sustentam decisões",
      "horas": 6,
      "nivel": "fundamental",
      "pre_requisitos": [],
      "objetivo": "Identificar decisões, perguntas, medidas e fontes em um processo de negócio.",
      "evidencia": "Mapa de decisão, hipótese e dicionário de três indicadores com fórmula, unidade e responsável.",
      "estado": "proposto"
    },
    {
      "id": "FL-B02",
      "titulo": "Consultas confiáveis com SQL",
      "horas": 12,
      "nivel": "fundamental",
      "pre_requisitos": [
        "FL-B01"
      ],
      "objetivo": "Consultar dados relacionais, agregar e verificar granularidade e junções.",
      "evidencia": "Consultas executáveis, testes de contagem e reconciliação de totais com duplicatas propositais.",
      "estado": "proposto"
    },
    {
      "id": "FL-B03",
      "titulo": "Python para explorar e transformar dados",
      "horas": 12,
      "nivel": "fundamental",
      "pre_requisitos": [
        "FL-B01"
      ],
      "objetivo": "Programar transformações reproduzíveis a partir de arquivos e tabelas.",
      "evidencia": "Script e testes com entradas ausentes, tipos inválidos e saídas esperadas.",
      "estado": "proposto"
    },
    {
      "id": "FL-B04",
      "titulo": "Estatística para decisões",
      "horas": 10,
      "nivel": "fundamental",
      "pre_requisitos": [
        "FL-B01"
      ],
      "objetivo": "Interpretar distribuições, amostras, incerteza, agregações e comparações.",
      "evidencia": "Relatório de análise com intervalo, hipótese, denominadores e limites.",
      "estado": "proposto"
    },
    {
      "id": "FL-B05",
      "titulo": "Reprodutibilidade, Git e colaboração",
      "horas": 8,
      "nivel": "fundamental",
      "pre_requisitos": [
        "FL-B03"
      ],
      "objetivo": "Versionar código, documentar ambiente e reproduzir uma análise em outra máquina.",
      "evidencia": "Repositório sem segredos, README, histórico de versão e teste de execução.",
      "estado": "proposto"
    },
    {
      "id": "FL-B06",
      "titulo": "Dados responsáveis e segurança no dia a dia",
      "horas": 6,
      "nivel": "fundamental",
      "pre_requisitos": [
        "FL-B01"
      ],
      "objetivo": "Classificar dados, minimizar acesso e reconhecer incidentes e riscos de uso.",
      "evidencia": "Inventário, matriz de acesso mínima e cenário de resposta a incidente com dados sintéticos.",
      "estado": "proposto"
    },
    {
      "id": "FL-A01",
      "titulo": "Preparação e diagnóstico de dados",
      "horas": 12,
      "nivel": "intermediario",
      "pre_requisitos": [
        "FL-B02",
        "FL-B03"
      ],
      "objetivo": "Medir qualidade, identificar causas de inconsistência e preparar conjunto analítico.",
      "evidencia": "Pipeline de preparação, relatório antes/depois e validações reproduzíveis.",
      "estado": "proposto"
    },
    {
      "id": "FL-A02",
      "titulo": "Modelagem analítica de métricas",
      "horas": 10,
      "nivel": "intermediario",
      "pre_requisitos": [
        "FL-B02",
        "FL-A01"
      ],
      "objetivo": "Definir fatos, dimensões, chaves e métricas reutilizáveis sem dupla contagem.",
      "evidencia": "Modelo dimensional, dicionário e teste de totais entre níveis.",
      "estado": "proposto"
    },
    {
      "id": "FL-A03",
      "titulo": "Painéis úteis e comunicação de evidência",
      "horas": 12,
      "nivel": "intermediario",
      "pre_requisitos": [
        "FL-A02",
        "FL-B04"
      ],
      "objetivo": "Construir painel acessível a uma decisão e explicar a origem e os limites da métrica.",
      "evidencia": "Painel, teste de filtros e demonstração de uma decisão com justificativa.",
      "estado": "proposto"
    },
    {
      "id": "FL-A04",
      "titulo": "Experimentação e análise de negócio",
      "horas": 12,
      "nivel": "avancado",
      "pre_requisitos": [
        "FL-A03",
        "FL-B04"
      ],
      "objetivo": "Investigar mudanças, comparar grupos equivalentes e avaliar alternativas.",
      "evidencia": "Memorando com hipótese, comparabilidade, análise de sensibilidade e decisão.",
      "estado": "proposto"
    },
    {
      "id": "FL-E01",
      "titulo": "Arquitetura e armazenamento de dados",
      "horas": 10,
      "nivel": "intermediario",
      "pre_requisitos": [
        "FL-B02",
        "FL-B06"
      ],
      "objetivo": "Escolher padrões de armazenamento, modelagem e nuvem em função de requisitos.",
      "evidencia": "Diagrama e registro de decisão com restrições, trade-offs e estimativa de capacidade.",
      "estado": "proposto"
    },
    {
      "id": "FL-E02",
      "titulo": "Ingestão e contratos de dados",
      "horas": 12,
      "nivel": "intermediario",
      "pre_requisitos": [
        "FL-E01",
        "FL-B05"
      ],
      "objetivo": "Implementar ingestão incremental, contratos, idempotência e tratamento de falhas.",
      "evidencia": "Pipeline com contrato, deduplicação, recuperação e teste de reexecução.",
      "estado": "proposto"
    },
    {
      "id": "FL-E03",
      "titulo": "Orquestração e processamento em escala",
      "horas": 14,
      "nivel": "avancado",
      "pre_requisitos": [
        "FL-E02"
      ],
      "objetivo": "Orquestrar dependências, processamento distribuído e recuperação de falhas.",
      "evidencia": "DAG executável em ambiente controlado com backfill e teste de falha.",
      "estado": "proposto"
    },
    {
      "id": "FL-E04",
      "titulo": "Lakehouse, tabelas e publicação confiável",
      "horas": 14,
      "nivel": "avancado",
      "pre_requisitos": [
        "FL-E03",
        "FL-A02"
      ],
      "objetivo": "Organizar camadas, tabelas transacionais, transformação e versionamento.",
      "evidencia": "Lakehouse sintético com camadas, testes, origem rastreável e consulta final.",
      "estado": "proposto"
    },
    {
      "id": "FL-E05",
      "titulo": "Operação de plataforma e DataOps",
      "horas": 12,
      "nivel": "avancado",
      "pre_requisitos": [
        "FL-E04"
      ],
      "objetivo": "Monitorar disponibilidade, latência, qualidade e recuperação de uma plataforma.",
      "evidencia": "Painel de operação, SLO proposto, incidente simulado e procedimento de restauração.",
      "estado": "proposto"
    },
    {
      "id": "FL-G01",
      "titulo": "Qualidade de dados baseada em risco",
      "horas": 10,
      "nivel": "intermediario",
      "pre_requisitos": [
        "FL-A01",
        "FL-B06"
      ],
      "objetivo": "Definir regras de qualidade, severidade, dono, alerta e correção.",
      "evidencia": "Plano de teste com critérios mensuráveis e triagem de problemas em dados sintéticos.",
      "estado": "proposto"
    },
    {
      "id": "FL-G02",
      "titulo": "Catálogo, linhagem e responsabilidades",
      "horas": 10,
      "nivel": "intermediario",
      "pre_requisitos": [
        "FL-G01",
        "FL-E01"
      ],
      "objetivo": "Mapear origem, transformação, consumo, classificação e responsabilidades.",
      "evidencia": "Linhagem de uma métrica, catálogo mínimo e matriz de papéis.",
      "estado": "proposto"
    },
    {
      "id": "FL-G03",
      "titulo": "Governança operacional e auditoria de dados",
      "horas": 12,
      "nivel": "avancado",
      "pre_requisitos": [
        "FL-G02"
      ],
      "objetivo": "Projetar controles, revisão de acesso, evidências e exceções ao longo do ciclo.",
      "evidencia": "Pacote de controles, casos de teste e relatório de auditoria de cenário fictício.",
      "estado": "proposto"
    },
    {
      "id": "FL-M01",
      "titulo": "Modelos preditivos e métricas de erro",
      "horas": 14,
      "nivel": "intermediario",
      "pre_requisitos": [
        "FL-A01",
        "FL-B04",
        "FL-B05"
      ],
      "objetivo": "Criar baseline, treinar modelos e comparar desempenho em validação separada.",
      "evidencia": "Notebook versionado com divisão adequada, modelo de referência e métricas justificadas.",
      "estado": "proposto"
    },
    {
      "id": "FL-M02",
      "titulo": "Validação, viés e robustez",
      "horas": 12,
      "nivel": "avancado",
      "pre_requisitos": [
        "FL-M01",
        "FL-B06"
      ],
      "objetivo": "Identificar vazamento, vieses, deriva e incerteza, avaliar resultados por segmento.",
      "evidencia": "Relatório de validação, análise por grupo e decisão documentada de uso.",
      "estado": "proposto"
    },
    {
      "id": "FL-M03",
      "titulo": "Séries temporais e previsão operacional",
      "horas": 12,
      "nivel": "avancado",
      "pre_requisitos": [
        "FL-M01"
      ],
      "objetivo": "Comparar métodos de previsão com janelas temporais e custos de erro.",
      "evidencia": "Previsão testada retrospectivamente e comparação com baseline ingênuo.",
      "estado": "proposto"
    },
    {
      "id": "FL-M04",
      "titulo": "Entrega e observabilidade de modelos",
      "horas": 14,
      "nivel": "avancado",
      "pre_requisitos": [
        "FL-M02",
        "FL-E02"
      ],
      "objetivo": "Empacotar, monitorar e versionar modelo com caminhos de reversão.",
      "evidencia": "Serviço local, contrato de entrada/saída, teste de desempenho e plano de reversão.",
      "estado": "proposto"
    },
    {
      "id": "FL-I01",
      "titulo": "IA generativa para trabalho com dados",
      "horas": 8,
      "nivel": "intermediario",
      "pre_requisitos": [
        "FL-B01",
        "FL-B06"
      ],
      "objetivo": "Formular tarefas, validar respostas de IA e reconhecer limites e riscos.",
      "evidencia": "Caderno de experimentos com respostas verificadas, erros categorizados e revisão humana.",
      "estado": "proposto"
    },
    {
      "id": "FL-I02",
      "titulo": "Integração de modelos e avaliação de respostas",
      "horas": 12,
      "nivel": "intermediario",
      "pre_requisitos": [
        "FL-I01",
        "FL-B03",
        "FL-B05"
      ],
      "objetivo": "Integrar uma interface de modelo e medir qualidade, segurança, latência e custo.",
      "evidencia": "Aplicação local com conjunto de avaliação e limites de uso; sem dados reais ou chaves publicadas.",
      "estado": "proposto"
    },
    {
      "id": "FL-I03",
      "titulo": "Busca semântica e respostas fundamentadas",
      "horas": 14,
      "nivel": "avancado",
      "pre_requisitos": [
        "FL-I02",
        "FL-E02"
      ],
      "objetivo": "Construir recuperação de informações e respostas com evidências citáveis.",
      "evidencia": "Protótipo de RAG com base sintética, avaliação de recuperação e respostas rastreáveis.",
      "estado": "proposto"
    },
    {
      "id": "FL-I04",
      "titulo": "Agentes, ferramentas e supervisão humana",
      "horas": 14,
      "nivel": "avancado",
      "pre_requisitos": [
        "FL-I03"
      ],
      "objetivo": "Projetar fluxos de agentes com ferramentas limitadas, aprovação, registro e recuperação.",
      "evidencia": "Fluxo testado em sandbox, falhas previstas, limites de acesso e pontos de aprovação.",
      "estado": "proposto"
    },
    {
      "id": "FL-I05",
      "titulo": "IA em operação, confiabilidade e custo",
      "horas": 12,
      "nivel": "avancado",
      "pre_requisitos": [
        "FL-I04",
        "FL-M02"
      ],
      "objetivo": "Medir comportamento, custo por tarefa e riscos, aplicar controles de qualidade e fallback.",
      "evidencia": "Painel de avaliação, orçamento por tarefa e procedimento de degradação controlada.",
      "estado": "proposto"
    },
    {
      "id": "FL-L01",
      "titulo": "Diagnóstico e estratégia de área de dados",
      "horas": 8,
      "nivel": "intermediario",
      "pre_requisitos": [
        "FL-B01",
        "FL-B06"
      ],
      "objetivo": "Mapear capacidades, problemas, decisões, maturidade e prioridades de uma área.",
      "evidencia": "Diagnóstico sintético com mapa de lacunas, hipóteses e critérios de priorização.",
      "estado": "proposto"
    },
    {
      "id": "FL-L02",
      "titulo": "Portfólio, valor e governança de iniciativas",
      "horas": 8,
      "nivel": "intermediario",
      "pre_requisitos": [
        "FL-L01"
      ],
      "objetivo": "Relacionar iniciativas a valor, risco, esforço, dependência e critérios de aceite.",
      "evidencia": "Backlog estratégico, business case e roadmap de entregas com hipóteses explicitadas.",
      "estado": "proposto"
    },
    {
      "id": "FL-L03",
      "titulo": "Liderança de adoção de dados e IA",
      "horas": 8,
      "nivel": "avancado",
      "pre_requisitos": [
        "FL-L02",
        "FL-I01"
      ],
      "objetivo": "Planejar adoção, métricas de uso, mudanças de processo e revisão humana.",
      "evidencia": "Plano de adoção, indicador por coorte, teste piloto e feedback de stakeholders simulados.",
      "estado": "proposto"
    },
    {
      "id": "FL-F01",
      "titulo": "Fundamentos de custos de computação e dados",
      "horas": 8,
      "nivel": "intermediario",
      "pre_requisitos": [
        "FL-B01",
        "FL-E01"
      ],
      "objetivo": "Ler composição de custos, unidades de consumo e alocação em arquiteturas de dados.",
      "evidencia": "Dicionário de custos e rateio de consumo com premissas reproduzíveis.",
      "estado": "proposto"
    },
    {
      "id": "FL-F02",
      "titulo": "Detecção e otimização de custos de plataforma",
      "horas": 12,
      "nivel": "avancado",
      "pre_requisitos": [
        "FL-F01",
        "FL-E02",
        "FL-B04"
      ],
      "objetivo": "Detectar desvios, identificar causa e testar alternativas preservando qualidade.",
      "evidencia": "Análise de custo por unidade, anomalia simulada, teste antes/depois e impacto técnico.",
      "estado": "proposto"
    },
    {
      "id": "FL-F03",
      "titulo": "Orçamento, FinOps e decisão de arquitetura",
      "horas": 10,
      "nivel": "avancado",
      "pre_requisitos": [
        "FL-F02",
        "FL-L02"
      ],
      "objetivo": "Modelar orçamento, cenários de crescimento, compromissos e custo de decisão.",
      "evidencia": "Modelo de unit economics, cenários, metas e proposta de controle para direção.",
      "estado": "proposto"
    }
  ],
  "trilhas": [
    {
      "id": "base",
      "titulo": "Fundação em Dados",
      "descricao": "Entrar na área, interpretar problemas e executar análises simples.",
      "modulos": [
        "FL-B01",
        "FL-B02",
        "FL-B03",
        "FL-B04",
        "FL-B05",
        "FL-B06"
      ],
      "horas": 54,
      "projeto": "Reconciliação de vendas com dados de pedidos e itens sintéticos, código versionado e relatório de causas.",
      "estado": "proposto"
    },
    {
      "id": "analise-bi",
      "titulo": "Analista de Dados e BI",
      "descricao": "Modelar métricas, investigar desvios e entregar decisões explicáveis.",
      "modulos": [
        "FL-B01",
        "FL-B02",
        "FL-B03",
        "FL-A01",
        "FL-A02",
        "FL-B04",
        "FL-A03",
        "FL-A04"
      ],
      "horas": 86,
      "projeto": "Painel e memorial de decisão sobre margem, mix e retenção de uma empresa sintética.",
      "estado": "proposto"
    },
    {
      "id": "engenharia",
      "titulo": "Engenharia de Dados e Lakehouse",
      "descricao": "Construir, testar e operar plataformas que sustentam análises.",
      "modulos": [
        "FL-B01",
        "FL-B02",
        "FL-B03",
        "FL-A01",
        "FL-A02",
        "FL-B06",
        "FL-E01",
        "FL-B05",
        "FL-E02",
        "FL-E03",
        "FL-E04",
        "FL-E05"
      ],
      "horas": 128,
      "projeto": "Plataforma de pedidos com ingestão incremental, camadas, contrato, observabilidade e reexecução testada.",
      "estado": "proposto"
    },
    {
      "id": "ciencia-ml",
      "titulo": "Ciência de Dados e Machine Learning",
      "descricao": "Criar modelos, validar seu uso e levar resultados a um serviço confiável.",
      "modulos": [
        "FL-B01",
        "FL-B02",
        "FL-B03",
        "FL-A01",
        "FL-B06",
        "FL-E01",
        "FL-B05",
        "FL-E02",
        "FL-B04",
        "FL-M01",
        "FL-M02",
        "FL-M03",
        "FL-M04"
      ],
      "horas": 140,
      "projeto": "Modelo de demanda sintética com baseline, backtest, monitoramento e parecer de adoção.",
      "estado": "proposto"
    },
    {
      "id": "ia-agentes",
      "titulo": "IA Aplicada e Engenharia de Agentes",
      "descricao": "Construir sistemas de IA fundamentada e agentes com supervisão.",
      "modulos": [
        "FL-B01",
        "FL-B02",
        "FL-B03",
        "FL-A01",
        "FL-B06",
        "FL-E01",
        "FL-B05",
        "FL-E02",
        "FL-B04",
        "FL-M01",
        "FL-M02",
        "FL-I01",
        "FL-I02",
        "FL-I03",
        "FL-I04",
        "FL-I05"
      ],
      "horas": 174,
      "projeto": "Assistente local que explica desvios de margem com fonte, avaliação, limites de ferramentas e revisão humana.",
      "estado": "proposto"
    },
    {
      "id": "governanca",
      "titulo": "Governança, Segurança e Qualidade",
      "descricao": "Organizar confiança operacional, controles e responsabilidades dos dados.",
      "modulos": [
        "FL-B01",
        "FL-B02",
        "FL-B03",
        "FL-A01",
        "FL-B06",
        "FL-E01",
        "FL-G01",
        "FL-G02",
        "FL-G03"
      ],
      "horas": 90,
      "projeto": "Catálogo, linhagem, regras e auditoria de uma métrica crítica de um ambiente fictício.",
      "estado": "proposto"
    },
    {
      "id": "gestores",
      "titulo": "Liderança e Estratégia de Dados e IA",
      "descricao": "Estruturar programas de dados para líderes e gestores com decisões responsáveis.",
      "modulos": [
        "FL-B01",
        "FL-B06",
        "FL-L01",
        "FL-L02",
        "FL-I01",
        "FL-L03"
      ],
      "horas": 44,
      "projeto": "Plano de 90 dias de uma área fictícia com prioridades, valor esperado, riscos, métricas e piloto justificável.",
      "estado": "proposto"
    },
    {
      "id": "finops",
      "titulo": "FinOps e Eficiência de Plataforma de Dados",
      "descricao": "Relacionar custo de plataforma a consumo, confiabilidade e decisões de arquitetura.",
      "modulos": [
        "FL-B01",
        "FL-B02",
        "FL-B06",
        "FL-E01",
        "FL-B03",
        "FL-B05",
        "FL-E02",
        "FL-F01",
        "FL-B04",
        "FL-F02",
        "FL-L01",
        "FL-L02",
        "FL-F03"
      ],
      "horas": 122,
      "projeto": "Diagnóstico de uma fatura sintética, otimização testada e modelo de orçamento por consumo e cenário.",
      "estado": "proposto"
    }
  ]
};
window.renderCurriculum = function(){
  const data=window.ForgeCurriculum, modules=new Map(data.modulos.map(module=>[module.id,module]));
  const tracks=data.trilhas.map((track,index)=>'<article class="card curriculum-track" data-curriculum-track="'+index+'"><div class="row between"><span class="badge curriculum-track-status">Em planejamento</span><small>'+track.horas+' h estimadas</small></div><h3>'+esc(track.titulo)+'</h3><p>'+esc(track.descricao)+'</p><details><summary>Ver percurso e projeto</summary><p><strong>Projeto de conclusão</strong><br>'+esc(track.projeto)+'</p><ol class="curriculum-modules">'+track.modulos.map(id=>{const module=modules.get(id);return '<li><strong>'+esc(module.titulo)+'</strong> <small>'+module.horas+' h · '+esc(module.nivel)+'</small><details><summary>Objetivo e evidência</summary><p>'+esc(module.objetivo)+'</p><p><b>Entrega</b> '+esc(module.evidencia)+'</p>'+(module.pre_requisitos.length?'<p class="muted"><b>Pré-requisitos</b> '+module.pre_requisitos.map(key=>esc(modules.get(key).titulo)).join(', ')+'</p>':'')+'</details></li>'}).join('')+'</ol></details></article>').join('');
  return '<section class="curriculum-section"><div class="curriculum-heading"><h2>Planejamento curricular 2027</h2><p>Oito percursos, '+data.modulos.length+' módulos de conteúdo único e '+data.horas_catalogo+' horas estimadas. A base é compartilhada entre os percursos. Conteúdo e oferta aguardam revisão técnica e pedagógica.</p></div><div class="grid curriculum-grid">'+tracks+'</div></section>';
};
