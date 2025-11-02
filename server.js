// server.js - Servidor para MiDeck con WebSockets
import express from 'express';
import http from 'http';
import { WebSocketServer, WebSocket } from 'ws';
import cors from 'cors';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const server = http.createServer(app);
const wss = new WebSocketServer({ server });

// Configuración
const PORT = 3001;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, 'data');

// Middleware
app.use(cors());
app.use(express.json());

// Asegurar que existe el directorio de datos
async function ensureDataDir() {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
  } catch (error) {
    console.error('Error creating data directory:', error);
  }
}

ensureDataDir();

// Almacenamiento en memoria
let currentDisplayAction = null;
let profiles = {};

// Cargar perfiles desde el disco
async function loadProfiles() {
  try {
    const files = await fs.readdir(DATA_DIR);
    for (const file of files) {
      if (file.endsWith('.json')) {
        const profileName = file.replace('.json', '');
        const content = await fs.readFile(path.join(DATA_DIR, file), 'utf8');
        profiles[profileName] = JSON.parse(content);
      }
    }
    console.log(`Loaded ${Object.keys(profiles).length} profiles`);
  } catch (error) {
    console.error('Error loading profiles:', error);
  }
}

loadProfiles();

// WebSocket - Manejo de conexiones
wss.on('connection', (ws) => {
  console.log('New client connected');

  // Enviar acción actual al nuevo cliente si existe
  if (currentDisplayAction) {
    ws.send(JSON.stringify({
      type: 'display-action',
      data: currentDisplayAction
    }));
  }

  ws.on('message', (message) => {
    try {
      const data = JSON.parse(message);
      
      if (data.type === 'display-action') {
        currentDisplayAction = data.data;
        // Broadcast a todos los clientes conectados
        wss.clients.forEach((client) => {
          if (client.readyState === WebSocket.OPEN) {
            client.send(JSON.stringify({
              type: 'display-action',
              data: currentDisplayAction
            }));
          }
        });
      }
    } catch (error) {
      console.error('Error processing message:', error);
    }
  });

  ws.on('close', () => {
    console.log('Client disconnected');
  });
});

// REST API Endpoints

// Guardar perfil
app.post('/api/profiles/:name', async (req, res) => {
  try {
    const { name } = req.params;
    const data = req.body;
    
    profiles[name] = data;
    await fs.writeFile(
      path.join(DATA_DIR, `${name}.json`),
      JSON.stringify(data, null, 2)
    );
    
    res.json({ success: true, message: 'Profile saved' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Cargar perfil
app.get('/api/profiles/:name', (req, res) => {
  try {
    const { name } = req.params;
    if (profiles[name]) {
      res.json({ success: true, data: profiles[name] });
    } else {
      res.status(404).json({ success: false, error: 'Profile not found' });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Listar perfiles
app.get('/api/profiles', (req, res) => {
  try {
    const profileNames = Object.keys(profiles);
    res.json({ success: true, profiles: profileNames });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Eliminar perfil
app.delete('/api/profiles/:name', async (req, res) => {
  try {
    const { name } = req.params;
    delete profiles[name];
    
    try {
      await fs.unlink(path.join(DATA_DIR, `${name}.json`));
    } catch (error) {
      // Archivo no existe, no hay problema
    }
    
    res.json({ success: true, message: 'Profile deleted' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Enviar acción al display
app.post('/api/display', (req, res) => {
  try {
    currentDisplayAction = req.body;
    
    // Broadcast a todos los displays conectados
    wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(JSON.stringify({
          type: 'display-action',
          data: currentDisplayAction
        }));
      }
    });
    
    res.json({ success: true, message: 'Action sent to displays' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Iniciar servidor
server.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════╗
║         MiDeck Server Running          ║
╠════════════════════════════════════════╣
║  HTTP API: http://localhost:${PORT}    ║
║  WebSocket: ws://localhost:${PORT}     ║
║  Data Dir: ${DATA_DIR}                 ║
╚════════════════════════════════════════╝
  `);
});