# Field

A moldura de todo campo de formulário: rótulo acima, campo, e abaixo a dica ou o erro.

**O que o consumidor fornece:** `label`, `children` (o controle), opcionalmente `hint`, `error`, `optional`, `htmlFor`. `Input` e `Select` já montam o `Field` sozinhos quando recebem `label`.

**Regras**
- Rótulo sempre visível, acima do campo. Placeholder é exemplo, nunca rótulo.
- Marque os **opcionais** com "(opcional)"; os obrigatórios ficam sem marca.
- Erro: frase curta que diz como resolver ("CNPJ incompleto: faltam dígitos."), em `danger`, com ícone. Substitui a dica.
- Formulários em 1 coluna por padrão; 2 colunas só para pares curtos (CEP/Cidade). Espaço entre campos: `space-4`.
