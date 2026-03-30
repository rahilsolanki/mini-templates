# React Mini-Templates Library

This repository acts as a personal starter kit library for Rapid Application Development. It contains three monorepo-style templates (independent applications), built using **React, Vite, and Redux Toolkit**.

## Included Templates

### 1. `auth-redux`
A standalone boilerplate focused on Authentication logic.
- **Features**: Login, Signup screens, Protected Routes, LocalStorage Token Persistence.
- **When to use**: When building an app that primarily focuses on custom dashboards without intensive initial CRUD data.

### 2. `crud-redux`
A standalone boilerplate focused on generic Entity Data Management.
- **Features**: Generic Entity List and Entity Form components, Async Thunks for `Fetch`, `Add`, `Edit`, `Delete`.
- **When to use**: When building an open application (no auth required) that manages records, items, or models aggressively.

### 3. `auth-crud-redux`
A standalone boilerplate combining Authentication and CRUD.
- **Features**: Protected Dashboard layout, combined Redux store mapping `auth` and `entities` slices.
- **When to use**: The default starting point for most standard B2B templates or administration software requiring users to login before managing entities.

---

## How to Use

Each folder is completely independent. To use a template for a new project, simply copy the specific folder out, rename it, and initialize your own Git repository.

1. **Pick your Template:**
   ```bash
   cd auth-crud-redux
   ```

2. **Install Dependencies:**
   ```bash
   npm install
   ```

3. **Run the Development Server:**
   ```bash
   npm run dev
   ```

## Stack Details
- **Frontend**: React 18, Vite
- **State Management**: `@reduxjs/toolkit`, `react-redux`
- **Routing**: `react-router-dom`
- **API Calls**: `axios` with interceptors
