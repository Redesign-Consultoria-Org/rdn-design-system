O padrão visual oficial que orienta todos os aplicativos Redesign, internos e externos. Estabelece diretrizes de identidade, composição e consistência visual, garantindo uma experiência alinhada à marca em todas as interfaces.

## Princípios

1. **A marca assina, não grita.** A interface é neutra. O roxo marca a ação principal e onde a pessoa está. O degradê roxo → rosa → laranja aparece só em um ou dois detalhes por app.
2. **Dois temas com o mesmo cuidado.** Todo app funciona em `dark` e em `light`. Abre no escuro; a pessoa troca com o `ThemeToggle` e a escolha fica salva. É o único ajuste visual em tempo real.
3. **Precisão antes de efeito.** Bordas de 1px, cantos de 6–8px, quase nenhuma sombra, movimento curto. Nada de vidro, brilho, neon ou ilustração decorativa.
4. **Uma decisão por vez.** No máximo um botão `primary` por área; no máximo 2 níveis de menu.

## Marca

- A logo Redesign aparece em **todas as telas**: no topo da `Sidebar` (apps internos), na `Topbar` com `showLogo` (apps externos sem menu lateral) e no `LoginScreen`. Use sempre o componente `Logo`; nunca coloque a imagem solta.
- `Logo variant="lockup"` (símbolo + assinatura) é o padrão. `symbol` só na sidebar recolhida e no favicon. `full` (símbolo preenchido) só sobre fundo escuro.
- Não recolorir, esticar, girar ou aplicar efeito na logo. Respiro mínimo = altura do círculo do símbolo.
- As versões e os nomes dos arquivos estão em **Assets › Logos**. Para trocar uma logo, suba o arquivo novo **com o mesmo nome**.

## Cor

**Cores institucionais (Brand): representam a identidade visual.** Iguais nos dois temas: `brand-roxo` #8400cd, `brand-lilas` #a151f1, `brand-rosa` #e30294, `brand-rosinha` #ff3dbb, `brand-laranja` #fe6d00, `brand-laranjinha` #ffa765.

**Cores de interface (Theme): definem fundos, superfícies, textos e divisórias.**
- Fundo da página `bg`; menu, topbar, cards, tabelas e campos em `surface`; o que flutua (menus, flyout, modais) em `surface-raised`.
- Áreas de marca no escuro (capa, painel de login, vitrine de logos e submarcas): `surface-deep-purple` (#0b001a no escuro, branco no claro).
- Texto principal `ink`, secundário `ink-muted`, dicas e placeholders `ink-subtle`. Todos com ≥4.5:1 sobre `bg`, `surface` e `surface-raised` nos dois temas.
- Ação principal: fundo `accent` com texto `on-accent`. Item ativo do menu, aba ativa e links: `accent-text` (sobre `accent-soft` quando há fundo).
- Divisórias `border`; contorno de campos `border-control` (3:1).
- Foco: contorno sólido `focus-ring` de 2px com 2px de afastamento em todo elemento focável; campos ganham também o halo `shadow-focus`.

**Status** — separados da marca, sempre com palavra ou ícone junto:
`success` (pago, concluído), `warning` (atenção, vence hoje), `danger` (erro, atrasado), `info` (aviso neutro), cada um com seu fundo `*-soft`. Rosa e laranja Redesign **nunca** significam erro ou alerta.

**Gráficos**: séries em `data-1` … `data-6`, nessa ordem (cores da marca ajustadas para 3:1 em cada tema; `data-6` é neutro para "Outros").

**Degradê da marca**: `linear-gradient(90deg, brand-roxo, brand-rosa 55%, brand-laranja)`, disponível como a classe `rdn-gradient-line` (linha de 2px). Usar só no topo do painel de login e, se preciso, como um fio de destaque. Nunca em botões, cards, fundos de página, textos ou ícones.

## Tipografia

- Fonte institucional: **Averta**, em dois pesos. **Averta Light** (`weight-text`, 300) para todo texto: corpo, menu, campos, células de tabela, dicas. **Averta Semi Bold** (`weight-title`, 600) para títulos, números de KPI, botões, cabeçalhos de tabela e rótulos em MAIÚSCULAS. São só esses dois pesos, Light 300 e Semi Bold 600: nunca use 400, 500, 700 ou 800, nem negrito simulado pelo navegador.
- Códigos e IDs: `mono` (JetBrains Mono).
- Escala: `display` (login, uma vez por tela), `h1` (título da página), `h2` (seção), `h3` (card), `body` (padrão, 14px), `small` (menu, tabelas, campos), `caption` (metadados), `overline` (seções do menu, rótulo de KPI, em MAIÚSCULAS), `kpi` (números grandes), `mono`.
- Valores em reais em tabelas e listas: use o componente `Money` (`<Money value={4820.5} />` → R$ 4.820,50). Ele alinha os algarismos sem alargar o espaço depois do "R$" (a Averta alarga esse espaço quando os números ficam tabulares).
- Em KPIs o número é proporcional (mais bonito em tamanho grande); em tabelas, tabular (`rdn-num`).
- Sem itálico na interface.

## Espaço, cantos e profundidade

- Grade de 4px: `space-1` 4 · `space-2` 8 · `space-3` 12 · `space-4` 16 · `space-5` 20 · `space-6` 24 · `space-8` 32 · `space-12` 48.
- Padding de card `space-5`; gap entre cards `space-6`; entre campos `space-4`; conteúdo da página com `space-8` nas laterais e largura máxima `content-max`.
- Cantos: `radius-sm` 4 (checkbox, badge), `radius-md` 6 (botões, campos, menu), `radius-lg` 8 (cards, tabelas, popovers), `radius-xl` 12 (modais, login). Nada mais redondo, exceto `radius-full` em avatar e switch.
- Profundidade por borda, não por sombra: `shadow-popover` só no que flutua. Cards não têm sombra.
- Alturas de controle: `control-sm` 28 (tabelas, filtros), `control-md` 36 (padrão), `control-lg` 44 (login, portal externo, toque).
- Movimento: `duration-fast` (120ms) em hover e foco, `duration-base` (200ms) em abrir/recolher. Sem animações de entrada, sem bounce.

## Navegação: menus e submenus

Todo app interno usa o `AppShell`: `Sidebar` à esquerda, `Topbar` em cima, conteúdo centralizado.

- **Sidebar** (`sidebar-width` 248px; recolhida `sidebar-collapsed` 64px):
  - **Nível 1**, com ícone: as áreas do app (4 a 9 itens), agrupadas por seções em `overline`.
  - **Nível 2**, sem ícone: as páginas de uma área. Abrem em sanfona, com linha-guia à esquerda. Um item que tem filhos não é página: só abre e fecha.
  - **Não existe nível 3 no menu.** Divisões dentro de uma página viram `Tabs` no `PageHeader`.
  - Item ativo: `accent-soft` + `accent-text`; o grupo dele fica aberto.
  - Recolhida: só ícones; passar o mouse mostra o nome (nível 1) ou um flyout com as páginas (grupo).
- **Topbar** (`topbar-height` 56px), da esquerda para a direita: recolher menu · breadcrumb (área › página) · busca (Ctrl K) · ações globais · `ThemeToggle` · usuário.
- **PageHeader**: o título repete exatamente o nome do item do menu; ações da página à direita, com o `primary` por último.
- Apps externos simples (portal do cliente) podem dispensar a sidebar: `Topbar showLogo` + conteúdo.

## Iconografia

- **Lucide**, uma família só, traço `strokeWidth` 1.5, nunca preenchido.
- **Sempre monocromático**: o ícone herda a cor do texto ao lado (`currentColor`). Proibido ícone colorido, com duas cores, com degradê ou dentro de círculo colorido.
- Tamanhos: 16 (botões, campos, tabelas, badges), 20 (menu, topbar), 24 (destaques, estados vazios).
- Use o componente `Icon` (`name="wallet"`) ou, em React, `lucide-react` com `<Icon as={Wallet} />`. Sem emojis na interface.

## Escrita

- Português do Brasil, frases curtas, tratamento por "você" (ou sem pronome). Sem ponto de exclamação.
- Botões com verbo ou substantivo curto: "Salvar", "Nova conta", "Exportar". Nada de "Clique aqui".
- Títulos e rótulos com só a primeira letra maiúscula: "Contas a pagar", não "Contas A Pagar".
- Erros dizem o que fazer: "CNPJ incompleto: faltam dígitos." Nunca mostre erro técnico cru.
- Formatos: `R$ 1.234,56` · `8,2%` · `28/11/2026` · `14:30`.

## Como os apps usam

- Antes do primeiro render, chame `RDN.initTheme()` (aplica o tema salvo; escuro na primeira visita).
- Carregue `tokens.css` e `components/bundle.css`; os componentes leem tudo de variáveis CSS (`var(--token)`), nunca de valores fixos.
- Nenhum app redefine cores, fontes ou espaçamentos por conta própria. Precisa de algo novo? Peça a inclusão aqui.

## Ajustes pelo marketing

Os ajustes acontecem durante a construção, não nos apps finais. Abra a página **Manual de ajustes** (componente `Ajustes`): altere cores e medidas, confira ao vivo nos dois temas e no painel de contraste, e clique em **Baixar .md**. O arquivo lista cada ajuste (antes, depois, onde aparece) e traz o trecho para o time de desenvolvimento aplicar no `tokens.json` do Git. Imagens não passam pelo arquivo: envie a nova com o mesmo nome da atual.
