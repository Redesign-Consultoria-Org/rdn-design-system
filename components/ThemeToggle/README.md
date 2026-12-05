# ThemeToggle

Botão que alterna o app entre tema escuro e claro. É o único ajuste visual disponível ao usuário final.

**O que o consumidor fornece:** nada. Opcional: `onChange(theme)`.

**Comportamento**
- O app **sempre abre no escuro** na primeira visita. Chame `RDN.initTheme()` antes de renderizar: ele lê a escolha salva (`localStorage` chave `rdn-theme`) e aplica `data-theme` no `<html>`.
- O ícone mostra o tema de destino: sol no escuro (vai para claro), lua no claro.
- Fica sempre na topbar, à esquerda do usuário. Não duplicar em outro lugar.
