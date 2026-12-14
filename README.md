# Validação de nome em tempo real

Nessa tarefa o objetivo foi validar o nome enquanto a pessoa digita, usando JavaScript puro para mexer no DOM e o Tailwind para o visual. Usei como tema a inscrição de um evento, então do lado do formulário tem um crachá que vai sendo montado conforme os campos são preenchidos.

## Como rodar

É só abrir o `index.html` no navegador. O Tailwind vem pela CDN, então precisa estar com internet.

## Como funciona

O `index.html` tem o input do nome e um parágrafo embaixo para a mensagem. No `js/script.js` os dois são pegos com `querySelector` e o input ganha um `addEventListener` no evento `input`, que roda a cada letra digitada. A função de validar (`validarNome`) confere o tamanho do nome depois do `trim()`, e se tiver menos de 3 caracteres mostra "Curto demais!" com a borda vermelha, senão mostra "Nome válido!" com a borda verde. As cores mudam trocando as classes do Tailwind com `classList.toggle`.

Como extra coloquei três barrinhas embaixo do nome, que acendem uma por letra até chegar no mínimo, a validação do e-mail no mesmo esquema do nome e o crachá, que mostra as iniciais, o nome e o e-mail e só fica pronto quando os dois campos estão certos. Também tem uma animação de entrada nos cards e o botão de tema claro e escuro, que salva a escolha no `localStorage` para continuar igual quando a página é recarregada.
