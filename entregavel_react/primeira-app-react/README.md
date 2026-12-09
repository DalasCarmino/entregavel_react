# Primeira Aplicação React

Projeto criado com Vite (template React) para praticar JSX, componentização e props.

## Componentes

- **Header**: exibe o título (recebido via props).
- **Footer**: exibe o texto de rodapé (recebido via props).
- **Card**: exibe título e descrição recebidos via props.
- **Lista**: recebe um array de strings e renderiza uma `<ul>` com `.map()` e `key`.
- **App**: monta tudo usando Fragment (`<> </>`) como elemento raiz.

## Estrutura de pastas

```
src/
├── components/
│   ├── Header/Header.jsx
│   ├── Footer/Footer.jsx
│   ├── Card/Card.jsx
│   └── Lista/Lista.jsx
├── App.jsx
├── index.css
└── main.jsx
```

## Como executar

```bash
npm install
npm run dev
```

## Reflexão

**Qual a diferença entre a abordagem imperativa e a declarativa? Por que o Virtual DOM otimiza a performance?**

Na abordagem **imperativa** (JavaScript puro), o desenvolvedor descreve *passo a passo como* a tela deve ser alterada: seleciona elementos com `document.querySelector`, cria nós com `createElement`, altera textos, adiciona e remove classes. Conforme a aplicação cresce, é preciso controlar manualmente cada mudança no DOM, o que deixa o código longo e propenso a erros e inconsistências entre os dados e o que aparece na tela.

Na abordagem **declarativa** (React), o desenvolvedor descreve *o que* a interface deve mostrar para um determinado estado ou conjunto de dados. O React se encarrega de descobrir como atualizar a tela. Se os dados mudam, basta o componente descrever o novo resultado, sem manipular o DOM manualmente. O código fica mais legível, previsível e fácil de manter.

O **Virtual DOM** é uma representação do DOM em memória, feita com objetos JavaScript leves. Quando o estado muda, o React cria uma nova árvore virtual e a compara com a anterior (processo chamado *diffing*, ou reconciliação). Depois, aplica no DOM real apenas as diferenças encontradas. Como mexer no DOM real é uma operação custosa, atualizar somente o que mudou, em vez de recriar tudo, reduz o trabalho do navegador e melhora a performance. É por isso também que a prop `key` é importante nas listas: ela ajuda o React a identificar quais itens mudaram, entraram ou saíram.
