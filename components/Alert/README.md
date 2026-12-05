# Alert

Mensagem que fica na página sobre algo que a pessoa precisa saber.

**O que o consumidor fornece:** `tone` (`info`, `success`, `warning`, `danger`), `title`, opcionalmente `children` (detalhe) e `action` (um botão `sm`).

**Regras**
- Ícone na cor do tom; texto em `ink` / `ink-muted`. Fundo `*-soft`.
- Título diz o que aconteceu; o detalhe diz o que fazer.
- Erro técnico nunca aparece cru ("Error 500"): traduza para a pessoa.
