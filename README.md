# Vedaz Chat Application

A complete real-time chat application with a backend Node.js API and a frontend React Single Page Application (SPA).

## Project Structure

The project is split into two main folders:

- **[backend](./backend)**: Express server with Socket.io handling chat events, active sessions, and message persistence.
- **[frontend](./frontend)**: React and Vite client styled with a premium responsive dark glassmorphic design.

```
vedaz-application/
├── backend/    # Node.js server
└── frontend/   # React Client
```

For detailed information about each codebase, check:
- [Backend README](./backend/README.md)
- [Frontend README](./frontend/README.md)

## Quick Start

To run the full stack locally:

### 1. Run the Backend
Navigate to the `backend` folder, install dependencies, and launch:
```bash
cd backend
npm install
npm run dev
```
The server will run on `http://localhost:5000`.

### 2. Run the Frontend
Navigate to the `frontend` folder, install dependencies, and launch:
```bash
cd frontend
npm install
npm run dev
```
The client website will run on `http://localhost:5173`. Open this URL in your web browser.