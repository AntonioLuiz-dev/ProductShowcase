# README-CANDIDATO

## Seção 1 — Instruções para rodar

### Variáveis de ambiente

Nenhuma. A PokeAPI é pública e não exige chave.

### Instalar dependências

```bash
npm install
```

### Rodar em desenvolvimento

```bash
npm run dev
```

Acesse `http://localhost:5173`.

### Build de produção

```bash
npm run build
npm run preview
```

---

## Seção 2 — Decisões de design

### Estrutura de pastas

```
src/
├── api/            # Serviço axios + cache
├── components/     # Componentes reutilizáveis (Navbar, PokemonCard, TypeBadge)
├── context/        # Context API (time Pokémon)
├── pages/          # Telas da aplicação (Home, PokemonDetail)
├── types/          # Interfaces TypeScript
├── App.tsx         # Configuração de rotas
├── main.tsx        # Entry point
└── index.css       # Reset + import do Tailwind
```

A separação por responsabilidade foi a escolha porque escala bem. `api/` trata exclusivamente da comunicação com a PokeAPI. `context/` isola o estado global. `pages/` concentra a lógica de cada tela. `components/` contém apenas peças reutilizáveis. Qualquer dev novo consegue localizar um arquivo em menos de 10 segundos.

### Maior dificuldade

O endpoint `/pokemon?limit=151` não retorna imagens, apenas nome e URL de detalhes. Buscar os detalhes de 151 Pokémon em paralelo seria 151 chamadas na montagem da tela, o que causaria lentidão e possível rate-limit.

A solução foi extrair o ID numérico da URL de cada item (ex: `https://pokeapi.co/api/v2/pokemon/25/` → `25`) e construir a URL da imagem diretamente via CDN estático do PokeAPI:

```
https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/{id}.png
```

Dessa forma, a Home carrega com uma única chamada de API e as imagens são lazy-loaded pelo browser de forma nativa, sem nenhum estado de carregamento adicional por card.

Tive dificuldades em alguns momento pois há no projeto algumas tecnologias que eu ainda não estudei como por exemplo TypeScript, contudo pedi auxilio ao meu professor do curso para sanar algumas dúvidas, com isso consegui ir desenvolvendo devagar.

### O que não teve tempo de fazer

- **Paginação**: carregar os 151 de uma vez é aceitável para a geração 1, mas uma lista de mais de 1000 Pokémon precisaria de paginação ou virtualização de lista (ex: `react-virtual`).
- **Persistência do time**: o time Pokémon vive apenas em memória (React state). Com mais tempo salvaria no `localStorage` para sobreviver a um refresh da página.
- **Animações de entrada**: uma entrada suave nos cards via `framer-motion` melhoraria a percepção de qualidade.

---

## Seção 3 — Link para Deploy

> _Cole aqui o link após o deploy (ex: Vercel, Netlify)._

---

## Seção final — Recomendações sobre o desafio

**O que funcionou bem:** o escopo é bem calibrado para 4h. A divisão entre requisitos essenciais e bônus deixa claro o que é obrigatório sem pressionar o candidato a sacrificar qualidade por quantidade.

**Sugestão de melhoria no enunciado:** o critério de avaliação da imagem na Home ("Encontre uma solução para esse problema") é o ponto mais interessante do desafio. Poderia deixar mais explicado na avaliação que soluções que não fazem chamadas extras são preferíveis ao invés das que fazem 151 chamadas paralelas.

**Sobre o bônus de Cache:** o cache em memória implementado aqui (Map no módulo `api/pokemon.ts`) resolve o problema de chamadas duplicadas durante a sessão. Uma evolução natural seria `localStorage` com TTL, ou `React Query` / `SWR` que entregam cache.
