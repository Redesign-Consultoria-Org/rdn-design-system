# Tabs

Divide uma página em visões do mesmo assunto. É o **3º nível** de navegação: o menu tem só 2.

**O que o consumidor fornece:** `items` (`[{ id, label, count?, icon? }]`), `value`/`onChange` ou `defaultValue`.

**Regras**
- De 2 a 6 abas. Rótulos de uma ou duas palavras.
- Aba ativa: texto `ink` + traço de 2px em `accent-text`. Sem fundo colorido.
- `count` só para quantidades que ajudam a decidir (pendências, anexos).
- A troca de aba não recarrega a página nem muda o breadcrumb.
