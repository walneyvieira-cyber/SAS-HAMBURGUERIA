# Exemplo Atomic Design — React

React 19 + Vite + React Router 7, componentes em função (`.jsx`) e ESLint no padrão JavaScript Standard (neostandard).

## Como rodar

```bash
npm install
npm run dev       # servidor de desenvolvimento
npm run lint      # verifica o código
npm run lint:fix  # corrige o que for automático
npm run build     # gera a versão de produção em dist/
```

## Estrutura

```
src/
  atoms/        Button, Card, CardBody, CardTitle, Input, Text
  molecules/    CardSomos, NavbarMenu, SearchKeyword
  organisms/    Header, ListCard
  templates/    MainTemplate (layout com <Outlet />), OutroTemplate
  pages/        Home, Linx, Neemu, ComAtomic, SemAtomic + lista de rotas
  App.jsx       roteamento
  main.jsx      ponto de entrada
```
