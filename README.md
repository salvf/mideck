# MiDeck — React + Vite (with Node WebSocket/REST backend)

Minimal React + Vite UI with a Node.js backend providing WebSocket (ws/wss) and REST endpoints for storing "profiles" on disk.

## Requirements
- Node.js v18+ (v24 tested)
- npm (bundled with Node)

## Quick start (local)

From project root (MiDeck\mideck):

1. Install dependencies
   - npm install

2. Start the backend (WebSocket + REST on port 3001)
   - node server.js
   - The server will create a `data/` folder and persist profiles as `data/<name>.json`.

3. Start the frontend (Vite dev server, default port 5173)
   - npm run dev

Open:
- UI: http://localhost:5173
- Backend API: http://localhost:3001
- WebSocket: ws://localhost:3001 (or wss:// when served over HTTPS)

## Available scripts (add to package.json if missing)
- "dev": start Vite dev server
- "build": build the frontend
- "preview": preview the production build
- "start": node server.js

Example package.json scripts:
```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview --port 5173",
    "start": "node server.js"
  }
}
```

## Behavior
- Profiles are saved on the server under `data/*.json`.
- Server broadcasts the current profiles list to all connected clients via WebSocket (message type: `profiles`).
- Server also broadcasts display actions (message type: `display-action`) to all clients.
- Client attempts to use `wss://` if the page is served over HTTPS, otherwise `ws://`.

## Troubleshooting
- "ReferenceError: require is not defined": project uses ESM (`"type": "module"`). Use `node server.js` with import-based server (no `require`).
- WebSocket blocked on HTTPS: ensure the client connects with `wss://` or serve the UI over HTTP in development.
- Profiles not syncing across devices: confirm server port 3001 is reachable from other devices (firewall/NAT).
- Check logs:
  - Backend: terminal where `node server.js` runs.
  - Frontend: browser console and Vite terminal.

## Notes
- You can add validation or structure checks before saving profiles on the server.
- If you want, I can add the example scripts to your `package.json` and commit the changes.
