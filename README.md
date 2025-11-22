Botanica.LabDigital: Plataforma de Diagnóstico Botânico

Sobre o Projeto
É uma plataforma digital desenvolvida para ser um guia rápido de diagnóstico e cuidados com plantas.
O objetivo é oferecer soluções imediatas e claras para problemas comuns (pragas, doenças, estresses ambientais), empoderando o usuário com informações acessíveis.
O projeto demonstra o domínio em "Front-End Development" utilizando JavaScript para criar uma funcionalidade de busca performática e uma arquitetura de conteúdo bem definida.

Arquitetura de Conteúdo e Estrutura de Arquivos
A estrutura do projeto foi concebida para criar uma experiência de navegação interna completa, ao invés de depender de links externos.

Decisão de Múltiplos Arquivos HTML:
Autonomia do Conteúdo:Em vez de direcionar o usuário para o Google (como em alguns desafios de imersão), cada artigo, diagnóstico ou guia detalhado (ex: ataquepulgoes.html, replanti.html) foi criado como um arquivo HTML dedicado.

Controle e Consistência:Isso permite um **controle total** sobre a formatação e o conteúdo, mantendo a identidade visual do **Botanica.LabDigital** em todas as páginas de informação detalhada.

Estrutura de Roteamento: O index.html atua como a página de*search principal, e os cards de resultado linkam para as páginas de conteúdo interno através do campo link no data.json.


Tecnologias Utilizadas
O projeto é uma aplicação puramente Front-End, utilizando:

HTML5: Estrutura de conteúdo e navegação.
CSS3: Estilização, design e responsividade.
JavaScript (Vanilla): Lógica de busca, manipulação do DOM e otimização de dados.
JSON: Fonte de dados estruturada (`data.json`) para o catálogo de diagnóstico.

Funcionalidades Chave

1.Sistema de Busca Otimizado:
A busca é processada pelo JavaScript, que filtra o conteúdo do data.json utilizando o array keywords.
Este método garante que a busca seja abrangente e encontre resultados mesmo quando o usuário pesquisa por sintomas, sinônimos ou causas (ex: "encharcado", "melada", "trocar vaso").
A busca é otimizada com tratamento de *strings* (*case-insensitive* e remoção de espaços).

2.Carregamento e Performance JS Logic:
O conteúdo é carregado de forma assíncrona fetch a partir do data.json.
 É implementada uma lógica de cache para garantir que o arquivo JSON seja carregado apenas na primeira interação, melhorando a performance em buscas subsequentes.

3.UI/UX e Feedback:
 Resultados exibidos dinamicamente em cards claros.
 Feedback claro e amigável em caso de busca sem resultados ("Nenhum broto encontrado para sua busca").


Como Rodar o Projeto Localmente

1.  Clone o Repositório:
    bash
    git clone [COLE O LINK DO SEU REPOSITÓRIO AQUI]
    
2.  Navegue até a Pasta:
    bash
    cd Botanica.LabDigital
    
3.  Abra no Navegador:
    Abra o arquivo index.html diretamente em seu navegador.
    Recomendação: Para garantir que o carregamento assíncrono fetch funcione corretamente, utilize uma extensão de servidor local (ex: Live Server do VS Code).


Desenvolvedora
Natalia keterly/NataliaKeterly 
https://www.linkedin.com/in/nat%C3%A1lia-k%C3%A9terly-510b9b235/
