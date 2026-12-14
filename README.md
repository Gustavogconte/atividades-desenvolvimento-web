# Validação de nome em tempo real

Tarefa de JavaScript e DOM. A página tem um campo de nome que é validado enquanto a pessoa digita, com JavaScript puro para mexer no DOM e Tailwind CSS para o visual.

Para o exercício ficar mais completo, usei como tema a inscrição de um evento (DevWeek 2026), e o crachá do participante vai sendo montado ao lado conforme os campos são preenchidos.

## Como rodar

Não precisa instalar nada, é só abrir o `index.html` no navegador. O Tailwind vem pela CDN, então precisa estar com internet.

## O que foi pedido

| Etapa | Onde está |
| --- | --- |
| Input e parágrafo para a mensagem | `index.html`, `#nome` e `#mensagem-nome` |
| Estilo com Tailwind | borda (`border-2`), padding (`px-4 py-3`) e espaçamento (`space-y-2`, `gap-2`) |
| Seleção dos elementos | `querySelector` no começo do `js/script.js` |
| Evento de digitação | `inputNome.addEventListener('input', validarNome)` |
| Validação | menos de 3 caracteres mostra a mensagem de erro com borda vermelha, senão mostra sucesso com borda verde |

As cores mudam trocando as classes do Tailwind com `classList`, sem mexer no `style` direto. O nome passa por um `trim()` antes da validação, para espaço não contar como letra.

## Extras

- Três barrinhas embaixo do nome, que acendem uma por caractere até chegar no mínimo, e um contador de caracteres.
- Validação do e-mail em tempo real, do mesmo jeito que o nome.
- Crachá com as iniciais, o nome e o e-mail, que só fica "pronto" quando os dois campos estão certos.
- Animação de entrada nos cards.
- Tema claro e escuro, com a escolha salva no `localStorage` para continuar igual quando a página é recarregada.

## Estrutura

```
index.html      página com o formulário e o crachá
js/script.js    seleção dos elementos, eventos e validação
```
