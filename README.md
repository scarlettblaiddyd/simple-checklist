# simple-checklist

Basic checklist app for the purpose of having a grocery list on my phone that loads quickly and doesn't serve me popup/banner ads that I accidentally fat-finger when I'm trying to push a cart with the other hand.

Built in Typescript running on 
- Bun (because it's fast)
- Vue (because I like the syntax and patterns for using its reactivity)
- Tailwind v4 (because inline styling is so nice for quick development)
- Tauri (to build/run it on mobile!)

## Type Support for `.vue` Imports in TS
### (Left this stuff in b/c I haven't gotten around to writing my own setup/dev instructions)

TypeScript cannot handle type information for `.vue` imports by default, so we replace the `tsc` CLI with `vue-tsc` for type checking. In editors, we need [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) to make the TypeScript language service aware of `.vue` types.

## Project Setup

```sh
bun install
```

### Compile and Hot-Reload for Development

```sh
bun dev
```

### Type-Check, Compile and Minify for Production

```sh
bun run build
```

### Lint with [ESLint](https://eslint.org/)

```sh
bun lint
```
