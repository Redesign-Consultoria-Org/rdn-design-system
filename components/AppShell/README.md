# AppShell

O esqueleto de todo app interno: sidebar à esquerda, topbar em cima, conteúdo da página centralizado.

**O que o consumidor fornece:** `sidebar` (props do `Sidebar`: `items`, `appName`, `appTag`, `footer`), `topbar` (props do `Topbar`), `children` (a página; pode ser uma função que recebe o id ativo), opcionalmente `activeId`/`onNavigate`, `collapsed`/`onCollapsedChange` ou `defaultCollapsed`.

**Como montar um app**
```jsx
import { AppShell, PageHeader, initTheme } from "@redesign/rdn-apps";
initTheme(); // antes do primeiro render: aplica o tema salvo (escuro na 1ª visita)

<AppShell sidebar={{ items: MENU, appName: "Financeiro" }}
          topbar={{ breadcrumbs, user }}>
  <PageHeader title="Contas a pagar" actions={…} tabs={…} />
  …conteúdo…
</AppShell>
```

**Regras**
- Todo app interno usa o `AppShell`. Apps externos simples (portal do cliente) podem usar só `Topbar` com `showLogo`.
- Conteúdo com largura máxima `content-max` e padding `space-8`.
- A sidebar lembra se está recolhida (guarde `collapsed` no app).
