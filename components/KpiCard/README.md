# KpiCard

Um número que importa, com variação e tendência. A linha de abertura de todo dashboard.

**O que o consumidor fornece:** `label`, `value` (já formatado: "R$ 284.930"), opcionalmente `delta` ("+8,2%"), `trend` (`up`/`down`/`flat`; deduzido do sinal), `hint` (contra o quê), `icon`, `spark` (array de números).

**Regras**
- De 3 a 4 KPIs por linha, todos com a mesma estrutura.
- Valor em `kpi` com algarismos tabulares. Formato brasileiro: `R$ 1.234,56`, `8,2%`.
- `trend` diz a direção, não se é bom: quando subir é ruim (ex.: atrasos), passe `trend` explícito e escolha a frase do `hint` com cuidado.
- Sparkline em `data-1`, linha fina, sem eixo.
