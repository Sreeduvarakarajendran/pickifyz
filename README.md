# Pickifyz - E-Commerce Platform

Pickifyz is a full-stack e-commerce application designed for handcrafted, plastic-free kitchenware and personal care products.

## Project Structure

```
pickifyz/
├── backend/    # Express & Prisma API server
└── frontend/   # React & Vite frontend application
```

## Features

- **Frontend**: Built with React, Vite, Tailwind CSS, and Lucide icons.
- **Backend**: Express API server with SQLite database managed via Prisma ORM.
- **Responsive Design**: Modern, eco-friendly pastel aesthetic with interactive cart, product details, subscribe & save, and community features.

## Getting Started

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run database migrations / seed:
   ```bash
   npx prisma db push
   node seed.js
   ```
4. Start the server:
   ```bash
   npm start
   ```

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the dev server:
   ```bash
   npm run dev
   ```

## Repository

- GitHub: [https://github.com/Sreeduvarakarajendran/pickifyz.git](https://github.com/Sreeduvarakarajendran/pickifyz.git)
