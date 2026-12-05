# Icon

Ícone da família Lucide, sempre na cor do texto ao redor (`currentColor`), traço 1.5px, sem preenchimento.

**O que o consumidor fornece:** `name` (nome Lucide em kebab-case: `house`, `wallet`, `circle-alert`) ou, em apps React, `as` com o componente de `lucide-react` (`<Icon as={Wallet} />`). Opcional: `size` (16, 20 ou 24), `label` quando o ícone é a única informação.

**Regras**
- Uma família só: Lucide. Não misturar com Material, Font Awesome, emojis ou ilustrações.
- **Nunca colorido.** O ícone não tem cor própria: é `ink`, `ink-muted` ou `accent-text` porque o texto ao lado é. Proibido: duas cores, degradê, ícone dentro de círculo colorido.
- Tamanhos fixos: **16** em botões, campos, tabelas e badges; **20** no menu e na topbar; **24** em destaques e estados vazios.
- Traço sempre 1.5 (`strokeWidth`), nunca preenchido (`fill`).
- Ícone sozinho (sem texto) exige `label` ou estar dentro de `IconButton` com `label`.
