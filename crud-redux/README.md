# CRUD + Redux Template

This standalone React template provides generic components and logic for scaling Database interactions (CRUD).

## Features
- Redux Toolkit setup (`store/entitySlice.js`)
- Operations managed by standard Redux Thunks (Fetch, Add, Edit, Delete).
- Mock Database mimicking `api.js` endpoints.
- `EntityList.jsx` mapping Read and Delete logic.
- `EntityForm.jsx` managing Form states for Create & Update.

## Getting Started
```bash
npm install
npm run dev
```

*We use a generic entity name so it is trivial to duplicate and rename into domains like `productsSlice`, `customersSlice`, etc.*
