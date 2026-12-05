# Logo

A marca Redesign, obrigatória em toda tela de todo app (interno ou externo).

**Variantes** (`variant`):
- `lockup` (padrão): símbolo + assinatura REDESIGN. Usar no cabeçalho da sidebar (24px), na topbar de apps sem sidebar (26px) e no login (34px).
- `symbol`: só o símbolo. Sidebar recolhida (26px) e favicon.
- `wordmark`: só a assinatura. Rodapés e documentos.
- `full`: logo completa com o símbolo preenchido em branco. **Só sobre fundo escuro** (telas de abertura, apresentações).

**O que o consumidor fornece:** `height` em px (a largura segue a proporção). A assinatura troca sozinha entre branca (tema escuro) e grafite (tema claro).

**Regras**
- Nunca recolorir, esticar, girar, aplicar sombra ou contorno.
- Área de respiro mínima: a altura do círculo do símbolo, em todos os lados.
- Tamanho mínimo: 20px de altura para o lockup, 16px para o símbolo.
- Nunca sobre o degradê nem sobre fotos sem uma área lisa por trás.
- Fora desta página, aponte os arquivos com `RDN.setAssets({ symbol, wordmarkLight, wordmarkDark, full })`.

**Versões oficiais** (arquivos do marketing em **Assets › Logos**; use cada um exatamente como enviado, com a palavra REDESIGN completa, sem recortar, recolorir ou reduzir):
- `Logo Redesign Horizontal - Gradiente.png`: símbolo em degradê + REDESIGN branco. Fundo escuro.
- `Redesign - horizontal Aro rosa-02.png`: símbolo rosa + REDESIGN branco. Fundo escuro.
- `Logo Redesign -  Horizontal Negativo Aro Rosa.png`: símbolo rosa + REDESIGN preto. Fundo claro.

**Submarcas** (`Submarcas Redesign.png`: RDN Labs, RDN Suricatos, RDN Oficina e RDN Women, juntas e lado a lado):
- Assinatura complementar: **não substitui** a logo Redesign. Assina a página, abaixo da logo Redesign.
- Uso nas capas dos apps, ou seja, na tela de login / entrada (o `LoginScreen` já aplica): sempre centralizada e na parte inferior da página, a 15px da borda de baixo.
- Fundo escuro: a imagem vai direto sobre o fundo; o arquivo já está pronto para ele.
- Fundo claro: a imagem vai sobre uma tarja preta pura (#000000) de largura total, com 15px acima e abaixo da imagem, também centralizada na parte inferior.
- Apps de uma submarca seguem a mesma regra.

**Outros usos**
- Favicon: `redesign-favicon.png`.
- Ícone de atalho (área de trabalho, celular), prévia de link compartilhado, relatórios em PDF e e-mails automáticos: `redesign-logo-original.png`.

**Pendente**
- Qual versão oficial usar em cada tema no menu lateral, na barra do topo, no login e nas páginas de erro: a definir pelo Marketing. Até lá, o componente usa o lockup atual (assinatura branca no escuro, grafite no claro).
- Menu lateral recolhido: a definir pelo Marketing. Até lá, o símbolo atual.
