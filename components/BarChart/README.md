# BarChart

Barras verticais para comparar valores por período ou categoria.

**O que o consumidor fornece:** `labels` (eixo X), `series` (`[{ name, data }]`, até 6), opcionalmente `height`, `format` (eixo Y), `formatValue` (tooltip), `label` (descrição para leitores de tela).

**Regras de cor em gráficos**
- Séries usam `data-1` … `data-6`, nessa ordem. São as cores Redesign ajustadas para 3:1 em cada tema.
- Até 3 séries é o ideal. Mais que 6: agrupe em "Outros" (`data-6`, neutro).
- Sem degradê, sem 3D, sem sombra. Grade em `border`, rótulos em `ink-subtle`.
- Legenda acima do gráfico quando há mais de uma série.
