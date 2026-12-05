# PageHeader

O topo de toda página: título, descrição curta, ações da página e, se houver, as abas.

**O que o consumidor fornece:** `title`, opcionalmente `description` (uma frase), `actions` (botões; o primário por último), `tabs` (um `Tabs`).

**Regras**
- O `title` repete o nome do item do menu, igual (ex.: menu "Contas a pagar" → título "Contas a pagar").
- Descrição: uma frase, sem ponto de exclamação.
- Ações: no máximo 1 `primary` + 2 `secondary`. O resto vai num menu "Mais ações".
