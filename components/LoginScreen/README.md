# LoginScreen

A tela de entrada padrão de todo app, interno ou externo.

**O que o consumidor fornece:** `appName`, `onSubmit({ email, password })`, opcionalmente `title`, `description`, `headline`, `subline` (texto do painel da marca), `error`, `loading`, `sso` + `onSso` (botão de login corporativo), `forgotHref`, `submarcas` (padrão `true`).

**Regras**
- Painel esquerdo: logo, uma frase, o símbolo grande e discreto ao fundo, e uma linha fina com o degradê da marca no topo: é o **único** lugar dos apps com degradê.
- Formulário à direita, centralizado, campos `lg` (44px).
- Em telas estreitas o painel da marca some; a logo fica no topo do formulário.
- Mensagem de erro genérica ("E-mail ou senha incorretos."), nunca dizendo qual dos dois.
- Pé da página: as submarcas Redesign, centralizadas, a 15px da borda de baixo. No tema escuro, direto sobre o fundo; no claro, sobre uma tarja preta de largura total com 15px acima e abaixo. Só desligue (`submarcas={false}`) com aprovação do Marketing.
