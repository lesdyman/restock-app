# Restock Console

This project is my solution for the test task described [here] (https://drive.google.com/file/d/16ZMqWGMdBbkXaIEyAtA9hDh_wvb4yRBW/view).

And here is a live version of this project: [restock-app](https://lesdyman.github.io/restock-app/)

Basically this is an SPA app for reviewing and managing low-stock products.
Includes a filterable/paginated product list synced to the URL and
a product detail page with an image gallery, pricing/inventory widget,
shipping/logistics info, and customer reviews.

Data is fetched from the [DummyJSON](https://dummyjson.com/) products API as described in the task list above.

## Tech stack I've used

- **React 19** + **TypeScript 6**, built with **Vite**
- **react-router-dom v7** — routing, URL-synced filters (`useSearchParams`), navigation state
- **TanStack Query v5** — data fetching/caching
- **Redux Toolkit** + **react-redux** + **redux-persist** — cart/order state (maybe this is a little overkill to use Redux + Redux persist middleware here, but I've chosen those instruments to showcase my skills)
- **Axios** — HTTP client
- **Swiper** — image gallery
- **Sass** — component-scoped styles (BEM naming), CSS custom properties as design tokens
- **ESLint** + **Prettier** + **Husky** + **lint-staged** — linting, formatting, pre-commit checks

### Project structure

```
src/
  app-state/    Redux store and slices
  components/   Generic, reusable UI (Header, Dropdown, Pagination, StyledButton, ...)
  features/     Domain-specific building blocks (WorkingListTable, ReviewCard, LogisticsWidget, ...)
  hooks/        Data-fetching and state hooks
  pages/        Route-level pages (WorkingList, ProductPage)
  icons/        SVG icon components
  types/        Shared TypeScript types
  styles/       Global styles and design tokens (variables.scss)
  utils/        Helper functions
```

Path aliases (`@components`, `@features`, `@hooks`, `@pages`, `@icons`,
`@app-types`, `@styles`, `@utils`) are configured in `vite.config.ts` and
`tsconfig.app.json`.

## Commands

```bash
npm start          # start the dev server (Vite, with HMR) & automatically open localhost page in browser
npm run build         # type-check (tsc -b) and build for production
npm run preview       # preview the production build locally
npm run lint           # run ESLint
npm run lint:fix        # run ESLint and auto-fix
npm run format          # format all files with Prettier
npm run format:check    # check formatting without writing changes
```

Type-checking on its own (without a build) can be run with:

```bash
npx tsc -b --noEmit
```

A `pre-commit` hook (Husky + lint-staged) automatically lints and formats
staged files before each commit.
