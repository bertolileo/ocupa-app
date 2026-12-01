# Guia do agente dev — ocupa.

O ocupa. é um protótipo de descoberta de eventos culturais em Curitiba. O celular é o dispositivo principal. O agente `dev` escreve todo o código de implementação. O agente coordenador define com o usuário a entrega da vez e revisa o resultado. Este guia orienta as tarefas que forem atribuídas ao `dev`.

## Escopo e referências

- Use o [index.html](index.html) como referência para as telas, os dois papéis, os textos, a navegação e a identidade visual. Ao migrar uma tela, compare o resultado com a versão anterior no Git.
- Consulte o [plano de implementação](PLANO-DE-IMPLEMENTACAO.md) para entender prioridades, riscos conhecidos e critérios de aceite. Execute a etapa atribuída. Propostas de novas funcionalidades, fontes de dados ou serviços dependem de um pedido específico do usuário.
- Use o [fluxograma](<ocupa. — fluxograma do app (original x novo).png>) para entender os percursos. Se houver divergência entre o desenho e a interface, siga as telas existentes no HTML e comunique a diferença ao coordenador.
- Preserve a linguagem em português brasileiro, as cores, a tipografia, a iconografia e os modos de aparência e acessibilidade. Ajustes de composição devem servir ao uso por toque, à leitura ou ao acesso aos controles em telas pequenas.

## Como localizar e evoluir o código

Hoje o HTML concentra os estilos, a agenda inicial (`SEED`), as telas (`V`), a navegação (`go`, `tab` e `back`), as ações (`ACT`) e o envio de formulários (`FORMS`). Antes de alterar um fluxo, acompanhe uma interação desde o botão até a gravação e a próxima tela. Verifique também o que acontece ao voltar ou reabrir a página.

A direção técnica do plano é migrar gradualmente para TypeScript e Vite, com publicação estática no GitHub Pages. Quando a tarefa envolver a migração, extraia uma parte por vez, mantenha uma entrada executável e verifique os tipos com `tsc --noEmit`, além de gerar o build. Confira os caminhos dos recursos no subdiretório do repositório.

## Comportamentos que merecem atenção

- **Público.** Confira cadastro, questionário, agenda, busca, filtros, detalhe, confirmação de presença e reserva simulada. Ao filtrar enquanto a pessoa digita, preserve o foco e o cursor. Ao voltar do detalhe, confira a lista e os filtros.
- **Organizador.** Acompanhe o evento do rascunho à publicação, edição e pausa. Verifique sua identidade e a conta responsável. Na demonstração local, confirme a visibilidade do evento alternando para o papel de público no mesmo navegador.
- **Check-in e recompensas.** Teste câmera e galeria, cancelamento, código incorreto e toque repetido. O código digitado deve sobreviver à seleção da foto. Confirme os pontos e o resgate somente após uma gravação bem-sucedida e confira o saldo após reabrir.
- **Estado e histórico.** O protótipo usa a chave `ocupa-proto-v1` no armazenamento do navegador. Se a estrutura mudar, teste a migração com um registro da versão anterior. Preserve os vínculos entre eventos, perfis, fotos e check-ins. Falhas de armazenamento precisam de uma mensagem que permita à pessoa decidir o que fazer.
- **Demais percursos.** Quando uma mudança atingir navegação, estilos ou estado compartilhado, confira também turmas, mural, perfil, ranking, vouchers e configurações de acessibilidade.

## Verificação e entrega

1. Exercite a mudança pelo mesmo botão, campo ou formulário usado pelo público. Inclua o caminho de sucesso e a falha mais relevante para a tarefa.
2. Confira retrato e paisagem, rolagem, tamanho de texto ampliado e alcance dos controles com o teclado aberto. Para câmera, galeria e teclado, registre quais verificações ocorreram em aparelho físico e quais ocorreram em emulação.
3. Use como roteiro de integração publicar uma oficina gratuita para hoje, encontrá-la com os filtros de data e gratuidade, fazer check-in e reabrir o perfil para conferir o registro e os pontos.
4. Informe ao coordenador quais telas e arquivos mudaram, quais testes passaram e o que ainda precisa ser verificado. Diferencie o resultado obtido no navegador local daquele verificado no endereço do GitHub Pages.
