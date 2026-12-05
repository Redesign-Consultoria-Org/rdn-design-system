# Sobre este repositório

Este repositório é um **espelho** do Design System RDN-Apps. A fonte oficial é a página do Design System no Claude: <https://claude.ai/artifact/J5yfJHm5MqAwrFvpFg74Ld>. Mudanças de cor, fonte, logo ou componente são feitas lá e depois sincronizadas aqui. Não edite estes arquivos direto: a próxima sincronização sobrescreve.

O manual completo (marca, cor, tipografia, navegação, escrita) está no [README.md](README.md).

## O que tem aqui

| Caminho | O que é |
| --- | --- |
| `README.md` | Manual da marca e regras de uso |
| `tokens.json` | Todos os tokens (cores nos dois temas, tipografia, espaços, cantos, sombras, medidas) |
| `tokens.css` | Os mesmos tokens como variáveis CSS, com as fontes declaradas. Gerado a partir do `tokens.json` |
| `fonts/` | Averta Light (300) e Averta Semi Bold (600) |
| `components/bundle.js` | Os componentes React, expostos em `window.RDN` |
| `components/bundle.css` | Estilos dos componentes |
| `components/index.d.ts` | Tipos e propriedades de cada componente |
| `components/assets.js` | Endereços das logos dentro deste repositório |
| `components/lib/lucide.min.js` | Biblioteca de ícones |
| `components/<Componente>/` | Guia de uso (`README.md`) e exemplo (`preview.html`) de cada componente |
| `assets/Logos/` | Todas as logos oficiais, com os nomes de arquivo usados no manual |
| `design-system.json` | Índice do Design System (uso interno da página) |

## Como um app usa

Na ordem:

1. `tokens.css` e `components/bundle.css`.
2. React 18 e ReactDOM 18.
3. `components/lib/lucide.min.js`.
4. `components/bundle.js`.
5. `components/assets.js` e, antes do primeiro render, `RDN.setAssets(window.RDN_ASSETS)` e `RDN.initTheme()`.

No `bundle.js`, as logos apontam para os endereços da página do Design System. O passo 5 faz os componentes usarem as logos deste repositório. Se o app servir as logos em outro caminho, ajuste os endereços em `assets.js`.

## Atenção

- **Licença da Averta:** os arquivos de fonte estão marcados como "uso em documentos, sem instalação". A licença para uso na web ainda não foi confirmada. Mantenha este repositório **privado** até isso ser resolvido.
- **Exemplos (`preview.html`):** foram feitos para rodar dentro da página do Design System e usam endereços dela. Aqui servem como referência de código.
