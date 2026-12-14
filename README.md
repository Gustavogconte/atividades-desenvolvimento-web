# Conecta - sistema de usuários em Next.js

Nessa atividade o objetivo foi criar um pequeno sistema de usuários em Next.js usando rotas, useState e useEffect. Os usuários ficam num array mockado (`dados/usuarios.ts`) e as páginas simulam o tempo de resposta de uma API com um `setTimeout`, para dar para ver o carregamento.

## Como rodar

```
npm install
npm run dev
```

O site abre em `http://localhost:3000`.

## Rotas

| Rota | Página |
| --- | --- |
| `/` | Início, com um usuário em destaque que troca sozinho |
| `/usuarios` | Lista de usuários com busca e filtro por área |
| `/usuarios/[id]` | Perfil do usuário |
| `/sobre` | Sobre o projeto |

Cada rota é uma pasta dentro de `app/` com o seu `page.tsx`. A Navbar fica no `layout.tsx`, então ela aparece em todas as páginas, e os links usam o `Link` do Next, que troca de página sem recarregar. O link da página atual fica marcado usando o `usePathname`.

## Como funciona

Na página `/usuarios` a lista fica num `useState` e começa vazia. Um `useEffect` com o array de dependências vazio roda quando a página abre e coloca os usuários do array no estado depois de 800 ms, e enquanto isso aparecem cards de carregamento. A busca e o filtro por área também são `useState`, e a lista filtrada é calculada a partir deles, sem precisar de outro estado.

Já na página `/usuarios/[id]` o id vem da URL pelo `useParams` e é convertido com `Number()`. O `useEffect` dessa página tem o `id` nas dependências, então toda vez que o id muda (por exemplo clicando em "Próximo") ele roda de novo, busca o usuário no array com `find` e mostra o nome, o e-mail e o resto do perfil. Se o id não existir aparece a mensagem de usuário não encontrado.

O cleanup é o `return` do `useEffect`. Ele cancela o `setTimeout` e mostra no console de qual página a pessoa saiu ("saiu do usuário 2", "saiu da lista de usuários"). Para ver é só abrir o console do navegador (F12) e navegar entre os perfis. Rodando com `npm run dev` as mensagens aparecem duplicadas quando a página abre, porque em desenvolvimento o React monta, desmonta e monta de novo cada componente para testar o cleanup, e isso não acontece na versão de produção (`npm run build` e `npm start`).

Como extra a página inicial tem um card de destaque que troca de usuário a cada 4 segundos, também com `useEffect` e cleanup, e tem a página 404 para rotas que não existem.
