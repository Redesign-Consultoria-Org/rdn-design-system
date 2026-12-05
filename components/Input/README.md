# Input

Campo de texto de uma linha (ou várias, com `multiline`).

**O que o consumidor fornece:** os atributos de `<input>` (`value`, `onChange`, `type`, `placeholder`…), opcionalmente `label`, `hint`, `error`, `icon` (à esquerda), `size` (`sm` 28px, `md` 36px, `lg` 44px), `multiline`.

**Regras**
- Contorno `border-control` (3:1); no foco, contorno `focus-ring` + halo `shadow-focus`.
- Ícone à esquerda só para busca, e-mail, senha, valor. Sempre `ink-subtle`.
- Valores numéricos e moeda alinhados à direita quando em tabela.
