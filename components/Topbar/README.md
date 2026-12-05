# Topbar

A barra fina no topo de toda tela (56px). Em apps com sidebar, mostra onde a pessoa está e as ferramentas globais.

**O que o consumidor fornece:** `breadcrumbs` (`[{ label, href }]`), `user` (`{ name, role }`), opcionalmente `actions` (IconButtons), `onToggleSidebar`, `showLogo` (apps sem sidebar), `search` (`false` esconde), `searchPlaceholder`, `onUserClick`.

**Ordem fixa, da esquerda para a direita**
1. Botão de recolher a sidebar (quando há sidebar) **ou** a logo (`showLogo`, apps externos sem sidebar).
2. Breadcrumb: área › página. No máximo 3 partes.
3. Espaço.
4. Busca global (atalho Ctrl K).
5. Ações globais (notificações), `ThemeToggle`, divisória, usuário.

**Regras**
- Nada de título grande na topbar: o título da página fica no `PageHeader`.
- Fundo `surface` e linha `border` embaixo, nunca degradê.
