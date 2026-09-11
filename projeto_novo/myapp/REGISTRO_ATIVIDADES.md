# Registro das atividades de fixação

Cada atividade foi salva separadamente e validada com `npx.cmd expo export --platform web --output-dir dist`.

## Atividade 1 — Alterar o identificador

- Mudança: o parâmetro `id` enviado por `HomeScreen` passou de `123` para `2026`.
- Resultado: exportação concluída sem erros; a tela de detalhes recebe e exibe `2026`.

## Atividade 2 — Enviar mais um parâmetro

- Mudança: `HomeScreen` passou a enviar `nome: "Caderno"`; `DetailsScreen` extrai `id` e `nome` de `route.params` e mostra ambos.
- Resultado: exportação concluída sem erros; o bundle contém `id: 2026`, `nome: "Caderno"` e os dois campos da tela.

## Atividade 3 — Criar uma terceira tela

- Mudança: criado `AboutScreen.js`, registrada a rota `About` com o título `Sobre` e adicionado o botão correspondente em `HomeScreen`.
- Resultado: exportação concluída sem erros e a nova rota foi incluída no bundle.

## Atividade 4 — Personalizar o cabeçalho

- Mudança: o native stack usa fundo azul-escuro (`#123B6D`) e texto/ícones brancos (`#FFFFFF`).
- Resultado: exportação concluída sem erros; as opções globais do cabeçalho foram incluídas no bundle com contraste elevado.

## Atividade 5 — Evitar parâmetro vazio

- Mudança: quando `id` é `undefined`, `DetailsScreen` mostra `Identificador não informado`. Um botão em `HomeScreen` abre `Details` sem parâmetros para reproduzir o teste.
- Resultado: exportação concluída sem erros; o fluxo sem parâmetros e a mensagem alternativa estão presentes no bundle.
