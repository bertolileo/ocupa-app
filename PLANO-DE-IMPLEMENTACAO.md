# Plano de implementação do ocupa.

O ocupa. é um protótipo de guia cultural de Curitiba para uso no celular. A proposta é que um organizador publique um rolê e que o público consiga encontrá-lo, conferir quando e onde ir e fazer check-in. A recomendação é evoluir o HTML existente com **TypeScript, Vite e GitHub Pages**, aproveitando a identidade visual definida pelo grupo.

A primeira entrega assume uma apresentação em **um celular**, alternando entre os papéis de organizador e público. Se o roteiro exigir publicação em um aparelho e consulta em outro, a etapa de sincronização descrita ao final passa a fazer parte da primeira entrega.

## Contexto do projeto

O público já tem cadastro, questionário de interesses, agenda, filtros, detalhes de eventos, check-in, ranking, recompensas, turmas e perfil. O organizador já tem cadastro, rascunho, publicação e gerenciamento. Vários dos acréscimos marcados em rosa no fluxograma já estão implementados. O ponto de partida é conferir os percursos existentes. [Protótipo atual](index.html) · [Fluxograma original e ampliado](<ocupa. — fluxograma do app (original x novo).png>)

### Prioridades identificadas

- **Validade da agenda.** Os eventos de exemplo têm datas fixas. Depois da última ocorrência, a busca perde conteúdo e o check-in fica sem um evento elegível para a demonstração.
- **Busca e rotação no celular.** Na emulação móvel, cada letra digitada recriou o campo de pesquisa, o que pode interromper o uso do teclado. Em paisagem, a tela passou a exibir a moldura de desktop.
- **Persistência das fotos e dos pontos.** Fotos, perfis, eventos e pontos são gravados juntos em `localStorage`. Quando falta espaço, o código tenta remover fotos antigas e pode encerrar a tentativa sem informar a falha. A confirmação de check-in deve depender do sucesso da gravação.
- **Alcance da publicação.** O GitHub Pages entrega a agenda inicial a todos. No protótipo atual, as alterações posteriores de cada organizador ficam no navegador em que foram feitas.

## Pesquisa e decisões técnicas

**Agenda cultural.** O conjunto *Eventos PMC* oferece um CSV com atualização declarada como diária. Inclui identificador, título, início e término, horário, recorrência, local, endereço, bairro, regional, tipo e tema. A equipe pode selecionar eventos culturais, conferir os detalhes no Guia Curitiba ou com os produtores e distribuir uma agenda revisada junto com o app. Assim, a apresentação independe da disponibilidade do portal municipal naquele momento. Preço desconhecido e acessibilidade não informada devem aparecer como tais. [Dados Abertos de Curitiba — Eventos PMC](https://dadosabertos.curitiba.pr.gov.br/conjuntodado/detalhe?chave=471e0496-6f97-4c20-a32f-76af61372584) · [Guia Curitiba](https://guia.curitiba.pr.gov.br/)

**Linguagem e publicação.** TypeScript permite definir o formato de eventos, sessões e check-ins e detectar incompatibilidades durante o desenvolvimento. O projeto já tem navegação, estilos e interações próprias, o que favorece a adoção gradual de TypeScript puro. O Vite organiza os módulos e gera os arquivos estáticos para o GitHub Pages. A verificação de tipos precisa rodar explicitamente com `tsc --noEmit` antes do build. [Guia do Vite](https://vite.dev/guide/) · [TypeScript no Vite](https://vite.dev/guide/features.html#typescript) · [Publicação no GitHub Pages](https://vite.dev/guide/static-deploy.html#github-pages)

**Armazenamento e testes.** Para a demonstração em um aparelho, IndexedDB permite guardar dados estruturados e arquivos, incluindo as fotos dos check-ins. O aplicativo precisa tratar falhas de armazenamento. O Playwright pode exercitar os percursos em navegadores com emulação móvel. Câmera, galeria, teclado virtual e rotação também precisam de um ensaio no aparelho real. [Armazenamento no navegador](https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria) · [Emulação móvel com Playwright](https://playwright.dev/docs/emulation)

## Etapas de implementação

### 1. Registrar a referência atual

Versionar o HTML e o fluxograma. Registrar as telas principais e percorrer os dois papéis. Marcar cada função do fluxograma como funcionando, parcial ou ausente.

**Critério de aceite.** Existe uma versão à qual a equipe pode voltar e uma lista de diferenças verificadas. Cores, tipografia, componentes e textos de referência estão identificados.

### 2. Organizar o projeto

Configurar Vite e TypeScript e extrair o CSS existente. Migrar primeiro a agenda, as datas e os filtros para módulos. Depois, migrar as telas que os utilizam. Manter o app executável a cada mudança.

**Critério de aceite.** O projeto abre localmente, passa pela verificação de tipos e gera os arquivos para publicação. Os fluxos existentes continuam acessíveis durante a migração.

### 3. Construir a agenda de Curitiba

Criar um catálogo com identificador estável, título, categoria, local, bairro, regional, datas ou sessões, preço, acessibilidade e fonte. Selecionar eventos culturais do CSV e conferir uma amostra no Guia Curitiba ou com o produtor. Incluir um evento explicitamente fictício para ensaiar o check-in em qualquer data.

**Critério de aceite.** Cada evento real tem origem verificável. Recorrências e dias sem sessão aparecem corretamente. A equipe consegue atualizar a agenda sem editar as telas.

### 4. Fechar o fluxo de descoberta

Atualizar os resultados da busca preservando o campo, o foco e o cursor. Aceitar termos com ou sem acento e combinar o texto com filtros de data, região, gratuidade, categoria e acessibilidade. Usar a data de Curitiba para “hoje” e definir os dias abrangidos por “fim de semana”.

**Critério de aceite.** No celular, uma pessoa busca “musica”, filtra os eventos gratuitos, abre um resultado e volta à mesma lista. Uma combinação sem resultados oferece um caminho claro para limpar os filtros.

### 5. Fechar o fluxo do organizador

Verificar criação, rascunho, edição, publicação, pausa e exclusão. Associar cada evento ao organizador que o criou, validar os campos antes de publicar e manter o identificador após uma edição.

**Critério de aceite.** Um organizador inicia um rascunho, fecha o app, retoma e publica. Ao trocar para público, o evento aparece. Ao pausá-lo, ele sai da busca. Uma segunda conta de organizador só gerencia os próprios eventos.

### 6. Tornar check-in e pontos confiáveis

Testar câmera, galeria, cancelamento da foto, código incorreto e toque duplo. Preservar o código digitado ao escolher uma foto. Gravar check-in, foto e pontos de forma consistente, com confirmação depois da gravação. Preparar a migração dos dados locais existentes.

**Critério de aceite.** Um check-in válido gera pontos uma vez e reaparece após recarregar. Código errado, repetição e falha de gravação dão retorno claro. O saldo continua coerente com o histórico.

### 7. Verificar os demais percursos do fluxograma

Testar questionário, personalização, reserva simulada, ranking, resgate e voucher, turmas, mural, perfil e troca de papel. Verificar contraste, texto ampliado, movimento reduzido e uso em retrato e paisagem.

**Critério de aceite.** Cada percurso pode ser concluído por toque. Um resgate desconta os pontos uma vez e mantém o voucher disponível. Com texto ampliado e teclado aberto, os botões principais continuam alcançáveis.

### 8. Publicar e ensaiar no aparelho

Configurar a publicação no GitHub Pages após verificação de tipos, testes e build. Conferir o caminho do repositório na configuração do Vite. Abrir o endereço público no aparelho da apresentação e testar também pela rede móvel.

**Critério de aceite.** O link abre fora do Wi-Fi de desenvolvimento. O roteiro funciona tanto no primeiro acesso quanto depois de fechar e reabrir o navegador. A equipe tem uma versão testada para apresentar.

## Primeiro marco e roteiro de aceite

Priorizar uma demonstração completa dos dois papéis antes de refinar ranking, animações e recompensas.

1. O organizador publica uma oficina gratuita para hoje, em um bairro de Curitiba.
2. A pessoa troca para o perfil de público e encontra a oficina usando os filtros **hoje** e **de graça**.
3. Abre os detalhes, confere horário e local e faz check-in com foto e código.
4. Fecha o navegador, reabre o ocupa. e encontra o registro e os pontos no perfil.

Automatizar as regras de datas, filtros e pontos e esse percurso no navegador. No ensaio físico, conferir o acesso à câmera e à galeria, a digitação com o teclado aberto e a rotação do aparelho.

## Se a demonstração exigir dois celulares

Tomar essa decisão na etapa 1. O front-end pode continuar no GitHub Pages. Eventos publicados, contas e check-ins passariam para um serviço compartilhado, com permissões por organizador e validação dos pontos no servidor.

**Critério de aceite adicional.** O organizador publica no aparelho A. O público encontra o evento e faz check-in no aparelho B. O organizador vê o resultado em A.
