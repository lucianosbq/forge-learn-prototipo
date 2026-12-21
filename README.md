# Forge Learn • protótipo de AVA e comunidade

Demonstração navegável de uma proposta de experiência digital da LakeForge. A interface é concebida em português do Brasil.

Abra `index.html` em Chrome ou acesse o site do GitHub Pages. Escolha Aluno, Comunidade ou Administração no seletor. Explore os módulos e use dados fictícios. As interações são persistidas localmente no navegador. O botão Reiniciar protótipo restaura esse exemplo.

## Core loop

1. Retomar uma aula de dados.
2. Praticar uma atividade e receber feedback.
3. Encontrar ou criar uma dúvida contextual na turma.
4. Colaborar com colegas ou tutor e confirmar uma solução.
5. Voltar à prática e avançar para o próximo objetivo.

A tutoria acompanha dúvidas únicas e a administração visualiza a evolução agregada. A experiência considera também alunos que preferem fazer a atividade individualmente.

## Ambiente demonstrativo

Aplicação estática com HTML, CSS e JavaScript, fonte Poppins e a marca institucional. Todos os cadastros, mensagens, pagamentos, certificados, integrações e permissões representam situações fictícias. A troca de perfil serve para simular jornadas e não implementa autenticação ou autorização real. A assistência usa exemplos locais. Para uma implantação em produção serão necessários API, persistência, controle de acesso, revisão pedagógica, segurança, privacidade, acessibilidade e operação humana.

## Estrutura

- `app.js` contém a navegação, estado compartilhado, página pública e core loop.
- `student.js` reúne a jornada de aprendizagem.
- `community.js` reúne os espaços e as interações dos participantes.
- `admin.js` reúne as jornadas de operação e gestão.
- `style.css` define a experiência visual e responsiva.

Consulta de referências públicas para a proposta: a documentação do Circle (https://help.circle.so/), Open edX (https://docs.openedx.org/), Moodle (https://docs.moodle.org/), Exercism (https://exercism.org/) e outras experiências educacionais.
