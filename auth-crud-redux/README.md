# Auth + CRUD + Redux Template

This standalone template merges the features from `auth-redux` and `crud-redux` into one cohesive architecture.

## Features
- Merged Redux Store mapping `auth` and `entities` slices.
- `ProtectedRoute` logic requiring users to log in before viewing the `Dashboard`.
- Merged mock Axios interceptor attaching tokens to all CRUD requests natively.
- Basic routing hierarchy keeping public pages (`Login`, `Signup`) separate from private ones (`Dashboard`).

## Getting Started
```bash
npm install
npm run dev
```
