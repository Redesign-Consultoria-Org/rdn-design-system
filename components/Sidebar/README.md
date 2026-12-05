# Sidebar

O menu principal de todo app interno: à esquerda, recolhível, com no máximo **2 níveis**.

**O que o consumidor fornece:** `items` (lista), `activeId`, `onNavigate(id, item)`, `collapsed`, opcionalmente `appName` e `appTag` (nome do app ao lado da logo) e `footer`.

Formato de `items`:
```js
[
  { section: "Operação" },                       // cabeçalho de seção
  { id: "painel", label: "Painel", icon: "chart-no-axes-column" },   // nível 1, leva a uma página
  { id: "financeiro", label: "Financeiro", icon: "wallet", children: [  // nível 1, abre grupo
      { id: "pagar", label: "Contas a pagar", badge: 12 },            // nível 2
  ] }
]
```

**Regras de navegação**
- **Nível 1** (com ícone): áreas do app. De 4 a 9 itens; mais que isso, agrupe em seções.
- **Nível 2** (sem ícone): páginas dentro da área. Abrem em sanfona, com uma linha-guia à esquerda.
- **Não existe nível 3 no menu.** Divisões dentro de uma página são `Tabs` no `PageHeader`.
- Um item com filhos **não** é página: clicar só abre/fecha o grupo.
- Item ativo: fundo `accent-soft`, texto e ícone `accent-text`. O grupo do item ativo fica aberto e o rótulo do pai em `ink`.
- **Recolhida** (64px): só ícones. Passar o mouse num item mostra o nome; num grupo, mostra um flyout com as páginas do nível 2.
- O topo da sidebar mostra sempre a logo (lockup aberta, símbolo recolhida), alinhado à altura da topbar (`topbar-height`).
- Seções em `overline` MAIÚSCULAS, `ink-subtle`.
- Badges só com números (pendências), nunca "Novo".
