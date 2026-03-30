# Auth + Redux Template

This standalone React template provides a robust setup for Authentication scenarios.

## Features
- Redux Toolkit Setup (`store/authSlice.js`)
- JWT Token Interceptors (`utils/api.js`)
- Protected Routes wrapping sensitive views (`components/ProtectedRoute.jsx`)
- Auto-Login on refresh via `localStorage`.
- Basic `Login` and `Signup` UI flow.

## Getting Started
```bash
npm install
npm run dev
```

*Mock API details: The frontend simulates lag (500ms) with hardcoded logic for credentials.*
