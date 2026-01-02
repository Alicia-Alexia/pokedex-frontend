# ⚡ Pokedex React - Performance & UX

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

> Uma aplicação moderna de listagem de Pokémon focada em **Core Web Vitals**, UX fluida e arquitetura limpa.

### 🔗 [Acesse o Deploy Online Aqui](https://pokedex-frontend-4atfg7qsi-alicia-alexias-projects.vercel.app/)

---

## 📸 Screenshots

| Tela Inicial (Dark Mode) | Modal de Detalhes | Filtros 
|:-------------------------:|:-------------------:|
| <img src="./img_project/home.png" width="400"> | <img src="./img_project/modal.png" width="400"> | <img src="./img_project/filter.png" width="400">

---

## 🚀 Funcionalidades

- **Busca em Tempo Real:** Filtragem instantânea por nome.
- **Filtro por Tipos:** Seleção de tipos (Fire, Water, etc.) com feedback visual e tratamento de estados vazios.
- **Scroll Infinito:** Carregamento automático de novos itens usando `IntersectionObserver` (sem botão de "carregar mais").
- **Modal de Detalhes:** Exibição de stats, tipos e sprite em alta definição.
- **Cadeia de Evolução Recursiva:** Algoritmo que percorre a árvore de evolução da API para mostrar todas as formas (ex: Eevee e suas 8 evoluções).
- **Navegação Fluida:** Clique na evolução dentro do modal para navegar diretamente para ela.

---

## 🧠 Destaques Técnicos & Performance

Este projeto foi otimizado para atingir pontuações máximas no **Lighthouse** e **Core Web Vitals**.

### 1. Cumulative Layout Shift (CLS) Zerado
Utilizei **Skeleton Screens** "anatômicos" (que imitam a estrutura real do card) e propriedade CSS `aspect-ratio` para reservar espaço das imagens antes do carregamento. Isso impede que o layout "pule" quando os dados chegam.

### 2. Interaction to Next Paint (INP) Otimizado
Implementação do hook `useTransition` do React 18 no filtro de categorias. Isso prioriza a renderização visual do botão (feedback imediato) e processa a filtragem da lista em segundo plano, mantendo a interface responsiva mesmo em dispositivos mais lentos.

### 3. Largest Contentful Paint (LCP)
Estratégia de carregamento de imagens:
- **Lista:** Sprites leves (pixel art) para carregamento instantâneo.
- **Modal:** Official Artwork (HD) carregada apenas sob demanda.

### 4. Arquitetura
- **TypeScript:** Interfaces rigorosas para todos os dados da API.
- **Componentização:** Separação clara entre `PokemonCard`, `PokemonModal` e `SkeletonCard`.
- **Custom Hooks & Logic:** Lógica de busca recursiva e observers isolados para manutenção.

---

## 🛠️ Tecnologias

- **Frontend:** React 18, TypeScript, Vite.
- **Estilização:** CSS3 Moderno (Variaveis CSS, Grid Layout, Flexbox, Animations).
- **API:** [PokeAPI](https://pokeapi.co/).
- **Deploy:** Vercel CI/CD.

---

## 📦 Como rodar localmente

1. Clone o projeto:
```bash
git clone [https://github.com/Alicia-Alexia/pokedex-frontend.git)