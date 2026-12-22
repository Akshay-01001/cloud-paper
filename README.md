# cloud-paper

React (Vite + TypeScript) client and Express + Node (TypeScript) server with Hocuspocus collaboration.

## Structure

- `client/` — React + Vite + Tailwind CSS v4 + Tiptap frontend (`http://localhost:5173`)
- `server/` — Express + Node REST API (`http://localhost:5000`) & Hocuspocus collaboration server (`ws://localhost:1234`)

## Running with Docker

```bash
docker compose up --build
```

Services:

- Client: `http://localhost:5173`
- Server API: `http://localhost:5000`
- Collab WebSocket: `ws://localhost:1234`
- PostgreSQL: `postgresql://postgres:postgres@localhost:5433/cloud_paper`

## Running Locally

### Server & Collab

```bash
cd server
cp .env.example .env
npm install
npm run dev      # Express API on :5000
npm run collab   # Hocuspocus WebSocket on :1234
```

### Client

```bash
cd client
cp .env.example .env
npm install
npm run dev      # Vite app on :5173
```
