# Button

Dispara uma ação. Rótulo com verbo no infinitivo ou substantivo curto ("Salvar", "Nova conta", "Exportar").

**O que o consumidor fornece:** `children` (rótulo), `variant`, opcionalmente `icon` / `iconRight` (nome Lucide), `size`, `loading`, `block`, `href` (vira link), e os atributos de `<button>`.

| variant | quando |
| --- | --- |
| `primary` | A ação principal da tela. **No máximo um por área** (página, card, modal). Fundo `accent`, texto `on-accent`. |
| `secondary` | Ações comuns ao lado da principal. |
| `ghost` | Ações terciárias: Cancelar, Voltar, ações em barras. |
| `danger` | Ação destrutiva e irreversível. Sempre pede confirmação. |

**Tamanhos:** `sm` 28px (tabelas, filtros), `md` 36px (padrão), `lg` 44px (login, portal externo, telas de toque).

**Regras**
- Ordem: primário à direita do grupo; Cancelar (`ghost`) à esquerda dele.
- Ícone só quando ajuda a reconhecer a ação; sempre 16px, na cor do rótulo.
- Nada de degradê em botão. O degradê da marca não é cor de interface.
- `loading` desabilita o botão e troca o ícone por um indicador.
