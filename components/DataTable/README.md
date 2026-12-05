# DataTable

Lista de registros com ordenação, seleção e ações por linha. A tela mais comum dos apps.

**O que o consumidor fornece:** `rows` (objetos), `columns` (`[{ key, label, align?, width?, sortable?, muted?, render?(valor, linha) }]`), opcionalmente `rowKey` (padrão `id`), `selectable`, `onSelectionChange(ids)`, `onRowClick(linha)`, `defaultSort`, `empty` (texto do estado vazio), `footer` (paginação).

**Regras**
- Coloque a tabela dentro de `<Card flush>`.
- Cabeçalho em `overline`, `ink-subtle`, fixo ao rolar.
- Números e moeda: `align: "right"`. Para reais, renderize com `Money` (`render: v => <Money value={v} />`): algarismos alinhados e formato `R$ 1.234,56`.
- Códigos e IDs em `mono`.
- Status sempre como `Badge` (com palavra).
- Ações da linha: um `IconButton` "…" na última coluna. Ações em massa aparecem quando há seleção.
- Linhas de 44px (densidade única); sem listras alternadas, só a linha `border` entre elas.
