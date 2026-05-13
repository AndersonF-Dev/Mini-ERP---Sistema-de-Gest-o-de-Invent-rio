# Mini ERP - Sistema de Gestão de Inventário

Projeto desenvolvido como desafio técnico utilizando React, TypeScript e Styled Components.

O objetivo da aplicação é simular um pequeno sistema de gerenciamento de estoque (Mini-ERP), focando principalmente em:

- Componentização
- Gerenciamento de estado
- Consumo de API
- Estrutura de pastas
- Organização do código
- Tipagem com TypeScript

---

# Tecnologias Utilizadas

- React.js
- TypeScript
- Vite
- Styled Components
- Context API
- Fake Store API

---

# Funcionalidades

## Dashboard de Produtos

A aplicação lista produtos consumidos da Fake Store API:

[Fake Store API](https://fakestoreapi.com?utm_source=chatgpt.com)

Cada produto exibe:

- Nome
- Categoria
- Preço
- Estoque
- Imagem

---

## Busca Dinâmica

Foi implementado um filtro em tempo real para pesquisar produtos pelo nome.

A busca é feita utilizando:

```ts
products.filter((product) =>
  product.title
    .toLowerCase()
    .includes(search.toLowerCase())
)
```

# CRUD Simples

A aplicação possui operações básicas de gerenciamento:

### Adicionar produto

Os produtos podem ser adicionados diretamente no estado da aplicação.

### Remover produto

Cada card possui botão para exclusão.

### Editar produto

A estrutura do projeto já foi preparada para atualização de estoque e preço.

# Indicador de Baixo Estoque

Produtos com estoque menor que 5 recebem destaque visual.

Exemplo:

- Borda vermelha
- Aviso visual

Isso simula regras comuns de sistemas ERP reais.

# Estrutura de Pastas

```md
src/
│
├── components/
│   ├── ProductCard/
│   └── SearchBar/
│
├── context/
│   ├── ProductContext.ts
│   ├── ProductProvider.tsx
│   └── useProducts.ts
│
├── pages/
│   └── Dashboard.tsx
│
├── services/
│   └── api.ts
│
├── styles/
│   └── global.ts
│
├── types/
│   ├── product.ts
│   └── fakeStore.ts
│
├── App.tsx
└── main.tsx

```

### Motivos da Estrutura Escolhida

A estrutura foi organizada pensando em:

- Escalabilidade
- Separação de responsabilidades
- Facilidade de manutenção
- Reutilização de componentes

### Separação dos Contextos

O gerenciamento de estado foi dividido em três arquivos:
### ProductContext.ts
Responsável apenas pela criação do contexto.

## ProductProvider.tsx
Responsável pela lógica:
- carregamento da API
- estados
- CRUD
- atualização dos produtos

### useProducts.ts
Hook customizado para consumir o contexto.

### Exemplo:

```ts
const { products } = useProducts();
```
Essa separação evita arquivos gigantes e segue padrões utilizados em aplicações React profissionais.

### Consumo da API

A busca dos produtos foi centralizada em:
```
services/api.ts
```
Isso permite:

- reutilização
- desacoplamento
- manutenção mais simples
- troca futura de API

Exemplo:
```
export async function getProducts() {
  const response = await fetch(
    "https://fakestoreapi.com/products"
  );

  return response.json();
}
```
### Tipagem com TypeScript

Foi utilizada tipagem completa para evitar uso de `any`.

Exemplo:
```
export interface Product {
  id: number;
  title: string;
  price: number;
  stock: number;
  category: string;
  image: string;
}
```
Também foi criada uma tipagem separada para os dados da Fake Store API.

### Styled Components

A estilização foi feita utilizando Styled Components para:

- encapsular estilos
- evitar conflitos globais
- permitir estilos dinâmicos
- melhorar organização

Exemplo de estilo dinâmico:
```
border: ${({ lowStock }) =>
  lowStock
    ? "2px solid red"
    : "1px solid #ddd"};
```
## Global Styles

Foi criado um arquivo global para:

- reset CSS
- variáveis globais
- padronização visual
- preparação para dark mode

Arquivo:
```
styles/global.ts
```
### Gerenciamento de Estado

Foi utilizada Context API porque:

- o projeto possui estado global simples
- evita prop drilling
- mantém o código mais leve
- Redux seria desnecessário para o escopo atual
# Melhorias Futuras

Possíveis evoluções do projeto:

- Modal de edição
- Persistência com localStorage
- Paginação
- Toast notifications
- Dark mode
- Responsividade avançada
- Integração com backend real
- Testes automatizados
# Como Executar
## Instalar dependências
```
npm install
```
## Rodar o projeto
```
npm run dev
```
## Objetivo do Projeto

O principal objetivo foi demonstrar:

- organização de código
- componentização
- domínio de React
- uso de TypeScript
- boas práticas
- gerenciamento de estado
- consumo de API
- arquitetura escalável