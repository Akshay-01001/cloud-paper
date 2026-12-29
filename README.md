# cloud-paper

React (Vite + TypeScript) client, Express + Node (TypeScript) server, and a Hocuspocus collaboration server.

## Structure

- `client/` — React + Vite + Tailwind CSS v4 + Tiptap frontend (`http://localhost:5173`)
- `server/` — Express + Node REST API (`http://localhost:5000`)
- `collab-server/` — Hocuspocus collaboration server (`ws://localhost:1234`)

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

### Server

```bash
cd server
cp .env.example .env
npm install
npm run dev      # Express API on :5000
```

### Collab Server

```bash
cd collab-server
cp .env.example .env
npm install
npm run dev      # Hocuspocus WebSocket on :1234
```

### Client

```bash
cd client
cp .env.example .env
npm install
npm run dev      # Vite app on :5173
```
