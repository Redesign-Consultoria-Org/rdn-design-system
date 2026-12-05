# IconButton

Botão quadrado só com ícone, para ações óbvias e repetidas (editar linha, notificações, mais ações).

**O que o consumidor fornece:** `icon` (nome Lucide), `label` (**obrigatório**: vira o texto para leitores de tela e o tooltip), `variant` (`ghost` padrão, `secondary`), `size` (`sm` | `md`).

**Regras**
- Se a ação não é óbvia pelo ícone, use `Button` com texto.
- Em linhas de tabela use `size="sm"`.
