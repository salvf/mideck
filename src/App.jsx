import React, { useState, useEffect, useRef } from 'react';
import { Play, Edit, Save, Upload, Download, Grid3x3, Search, Volume2, Video, Image, Trash2, X } from 'lucide-react';

// Estilos en línea
const styles = `
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html {
    background: transparent !important;
  }

  body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', sans-serif;
    color: #ffffff;
    min-height: 100vh;
  }
  
  body.control-mode {
    background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f0f1e 100%) !important;
  }
  
  body.display-mode {
    background: rgba(0, 0, 0, 0) !important;
    background-color: transparent !important;
  }
  
  #root {
    min-height: 100vh;
  }
  
  #root.display-mode {
    background: transparent !important;
  }

  .container {
    max-width: 1400px;
    margin: 0 auto;
    padding: 24px;
  }

  .header {
    margin-bottom: 24px;
  }

  .title {
    font-size: 2.5rem;
    font-weight: bold;
    background: linear-gradient(to right, #60a5fa, #a78bfa);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    margin-bottom: 8px;
  }

  .subtitle {
    color: #9ca3af;
    font-size: 1rem;
  }

  .toolbar {
    background: #1f2937;
    border-radius: 12px;
    padding: 16px;
    margin-bottom: 24px;
    border: 1px solid #374151;
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
    align-items: center;
  }

  .toolbar-group {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .toolbar-label {
    font-size: 0.875rem;
    font-weight: 500;
    color: #e5e7eb;
  }

  .select, .input {
    background: #374151;
    color: #ffffff;
    border: 1px solid #4b5563;
    border-radius: 6px;
    padding: 6px 12px;
    font-size: 0.875rem;
    outline: none;
  }

  .select:focus, .input:focus {
    border-color: #60a5fa;
  }

  .btn {
    padding: 6px 16px;
    border-radius: 6px;
    font-size: 0.875rem;
    font-weight: 500;
    border: none;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 8px;
    transition: all 0.2s;
  }

  .btn:hover {
    transform: translateY(-1px);
  }

  .btn:active {
    transform: translateY(0);
  }

  .btn-primary {
    background: #2563eb;
    color: white;
  }

  .btn-primary:hover {
    background: #1d4ed8;
  }

  .btn-success {
    background: #16a34a;
    color: white;
  }

  .btn-success:hover {
    background: #15803d;
  }

  .btn-danger {
    background: #dc2626;
    color: white;
  }

  .btn-danger:hover {
    background: #b91c1c;
  }

  .btn-purple {
    background: #7c3aed;
    color: white;
  }

  .btn-purple:hover {
    background: #6d28d9;
  }

  .btn-gray {
    background: #4b5563;
    color: white;
  }

  .btn-gray:hover {
    background: #374151;
  }

  .grid-container {
    background: #1f2937;
    border-radius: 12px;
    padding: 24px;
    border: 1px solid #374151;
    display: grid;
    gap: 12px;
  }

  .grid-cell {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .cell-button {
    aspect-ratio: 1;
    border-radius: 8px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8px;
    border: none;
    cursor: pointer;
    transition: all 0.2s;
    font-size: 0.75rem;
    color: white;
    padding: 8px;
  }

  .cell-button-active {
    background: linear-gradient(135deg, #374151 0%, #1f2937 100%);
  }

  .cell-button-active:hover {
    background: linear-gradient(135deg, #4b5563 0%, #374151 100%);
  }

  .cell-button-active:active {
    transform: scale(0.95);
  }

  .cell-button-inactive {
    background: #111827;
    cursor: default;
  }

  .cell-label {
    text-align: center;
    overflow: hidden;
    text-overflow: ellipsis;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    line-height: 1.2;
  }

  .edit-btn {
    padding: 4px 8px;
    background: #374151;
    color: white;
    border: none;
    border-radius: 4px;
    font-size: 0.75rem;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
  }

  .edit-btn:hover {
    background: #4b5563;
  }

  .modal-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.75);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 50;
    padding: 16px;
  }

  .modal {
    background: #1f2937;
    border-radius: 12px;
    max-width: 600px;
    width: 100%;
    max-height: 90vh;
    overflow-y: auto;
    padding: 24px;
  }

  .modal-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 24px;
  }

  .modal-title {
    font-size: 1.5rem;
    font-weight: bold;
    color: white;
  }

  .close-btn {
    background: none;
    border: none;
    color: #9ca3af;
    cursor: pointer;
    padding: 4px;
  }

  .close-btn:hover {
    color: white;
  }

  .form-group {
    margin-bottom: 16px;
  }

  .form-label {
    display: block;
    font-size: 0.875rem;
    font-weight: 500;
    color: #d1d5db;
    margin-bottom: 8px;
  }

  .form-input {
    width: 100%;
    background: #374151;
    color: white;
    border: 1px solid #4b5563;
    border-radius: 6px;
    padding: 8px 12px;
    font-size: 0.875rem;
  }

  .search-results {
    margin-top: 16px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .search-result-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px;
    background: #374151;
    border-radius: 8px;
    cursor: pointer;
    transition: background 0.2s;
  }

  .search-result-item:hover {
    background: #4b5563;
  }

  .search-result-item.selected {
    background: #2563eb;
  }

  .search-result-thumbnail {
    width: 80px;
    height: 60px;
    object-fit: cover;
    border-radius: 4px;
  }

  .search-result-info {
    flex: 1;
  }

  .search-result-title {
    color: white;
    font-size: 0.875rem;
    margin-bottom: 4px;
  }

  .search-result-duration {
    color: #9ca3af;
    font-size: 0.75rem;
  }

  .radio-group {
    display: flex;
    gap: 16px;
  }

  .radio-label {
    display: flex;
    align-items: center;
    gap: 8px;
    color: white;
    cursor: pointer;
  }

  .time-range {
    display: flex;
    gap: 16px;
    margin-bottom: 8px;
  }

  .time-input-group {
    flex: 1;
  }

  .time-label {
    font-size: 0.75rem;
    color: #9ca3af;
    margin-bottom: 4px;
  }

  .range-input {
    width: 100%;
    margin-top: 8px;
  }

  .modal-actions {
    display: flex;
    gap: 12px;
    margin-top: 24px;
  }

  .btn-flex {
    flex: 1;
  }

  .divider {
    border-top: 1px solid #374151;
    padding-top: 16px;
    margin-top: 16px;
  }

  .section-title {
    font-size: 1.125rem;
    font-weight: 600;
    color: white;
    margin-bottom: 12px;
  }

  .view-switcher {
    position: fixed;
    top: 16px;
    right: 16px;
    z-index: 50;
    display: flex;
    gap: 8px;
  }
  
  .view-switcher.hidden {
    display: none;
  }

  .view-btn {
    padding: 8px 16px;
    border-radius: 6px;
    border: none;
    cursor: pointer;
    font-weight: 500;
  }

  .view-btn-active {
    background: #2563eb;
    color: white;
  }

  .view-btn-inactive {
    background: #374151;
    color: #d1d5db;
  }

  .view-btn-inactive:hover {
    background: #4b5563;
  }

  .display-container {
    width: 100vw;
    height: 100vh;
    background: transparent !important;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  body.display-mode {
    background: transparent !important;
  }
  
  #root.display-mode {
    background: transparent !important;
  }

  .display-video, .display-gif {
    max-width: 100%;
    max-height: 100%;
  }

  .toolbar-spacer {
    margin-left: auto;
  }

  .profile-input-group {
    display: flex;
    gap: 8px;
  }
`;

// Inyectar estilos
const styleSheet = document.createElement("style");
styleSheet.innerText = styles;
document.head.appendChild(styleSheet);

// Configuración del servidor
const SERVER_URL = 'http://localhost:3001';
const WS_URL = 'ws://localhost:3001';

// API del servidor con WebSockets
const ServerAPI = {
  ws: null,
  listeners: [],

  connect() {
    if (this.ws?.readyState === WebSocket.OPEN) return;
    
    // Elegir protocolo ws/wss según el protocolo de la página
    const protocol = window.location.protocol === 'https:' ? 'wss' : 'ws';
    const host = window.location.hostname || 'localhost';
    const port = 3001;
    const url = `${protocol}://${host}:${port}`;

    this.ws = new WebSocket(url);
    
    this.ws.onopen = () => {
      console.log('Connected to MiDeck server');
    };
    
    this.ws.onmessage = (event) => {
      const message = JSON.parse(event.data);
      this.listeners.forEach(callback => callback(message));
    };
    
    this.ws.onerror = (error) => {
      console.error('WebSocket error:', error);
    };
    
    this.ws.onclose = () => {
      console.log('Disconnected from server, reconnecting...');
      setTimeout(() => this.connect(), 3000);
    };
  },

  onMessage(callback) {
    this.listeners.push(callback);
    return () => {
      this.listeners = this.listeners.filter(cb => cb !== callback);
    };
  },

  async saveProfile(profileName, data) {
    try {
      const response = await fetch(`${SERVER_URL}/api/profiles/${profileName}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      return await response.json();
    } catch (error) {
      console.error('Error saving profile:', error);
      return { success: false, error };
    }
  },
  
  async loadProfile(profileName) {
    try {
      const response = await fetch(`${SERVER_URL}/api/profiles/${profileName}`);
      const result = await response.json();
      return result.success ? result.data : null;
    } catch (error) {
      console.error('Profile not found:', error);
      return null;
    }
  },
  
  async listProfiles() {
    try {
      const response = await fetch(`${SERVER_URL}/api/profiles`);
      const result = await response.json();
      return result.success ? result.profiles : [];
    } catch (error) {
      console.error('Error listing profiles:', error);
      return [];
    }
  },
  
  async deleteProfile(profileName) {
    try {
      const response = await fetch(`${SERVER_URL}/api/profiles/${profileName}`, {
        method: 'DELETE'
      });
      return await response.json();
    } catch (error) {
      console.error('Error deleting profile:', error);
      return { success: false, error };
    }
  },
  
  sendToDisplay(action) {
    if (this.ws?.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify({
        type: 'display-action',
        data: action
      }));
      return { success: true };
    }
    console.error('WebSocket not connected');
    return { success: false, error: 'Not connected to server' };
  }
};

// Componente Display (para OBS)
const Display = () => {
  const [currentAction, setCurrentAction] = useState(null);
  const videoRef = useRef(null);
  const audioRef = useRef(null);

  useEffect(() => {
    // Hacer el fondo transparente cuando estamos en modo Display
    const html = document.documentElement;
    const body = document.body;
    const root = document.getElementById('root');
    
    html.style.background = 'transparent';
    body.className = 'display-mode';
    body.style.background = 'transparent';
    if (root) {
      root.className = 'display-mode';
      root.style.background = 'transparent';
    }

    return () => {
      // Restaurar cuando salimos
      html.style.background = '';
      body.className = 'control-mode';
      body.style.background = '';
      if (root) {
        root.className = '';
        root.style.background = '';
      }
    };
  }, []);

  useEffect(() => {
    // Conectar al servidor WebSocket
    ServerAPI.connect();
    
    const unsubscribe = ServerAPI.onMessage((message) => {
      if (message.type === 'display-action' && message.data) {
        setCurrentAction(message.data);
      }
    });

    return unsubscribe;
  }, []);

  useEffect(() => {
    if (!currentAction) return;

    if (currentAction.type === 'video' && videoRef.current) {
      videoRef.current.src = currentAction.url;
      if (currentAction.startTime) {
        videoRef.current.currentTime = currentAction.startTime;
      }
      videoRef.current.play();
      
      if (currentAction.endTime) {
        const checkTime = setInterval(() => {
          if (videoRef.current.currentTime >= currentAction.endTime) {
            videoRef.current.pause();
            setCurrentAction(null);
            clearInterval(checkTime);
          }
        }, 100);
      }
    }

    if (currentAction.type === 'audio' && audioRef.current) {
      audioRef.current.src = currentAction.url;
      if (currentAction.startTime) {
        audioRef.current.currentTime = currentAction.startTime;
      }
      audioRef.current.play();
      
      if (currentAction.endTime) {
        const checkTime = setInterval(() => {
          if (audioRef.current.currentTime >= currentAction.endTime) {
            audioRef.current.pause();
            setCurrentAction(null);
            clearInterval(checkTime);
          }
        }, 100);
      }
    }
  }, [currentAction]);

  return (
    <div className="display-container">
      {currentAction?.type === 'video' && (
        <video
          ref={videoRef}
          className="display-video"
          onEnded={() => setCurrentAction(null)}
        />
      )}
      {currentAction?.type === 'gif' && (
        <img
          src={currentAction.url}
          alt="GIF"
          className="display-gif"
        />
      )}
      {currentAction?.type === 'audio' && (
        <audio
          ref={audioRef}
          onEnded={() => setCurrentAction(null)}
        />
      )}
    </div>
  );
};

// Componente de celda del grid
const GridCell = ({ cell, index, onEdit, onTrigger }) => {
  const getIcon = () => {
    if (!cell.type) return <div style={{ width: 32, height: 32 }} />;
    switch (cell.type) {
      case 'audio': return <Volume2 size={32} />;
      case 'video': return <Video size={32} />;
      case 'gif': return <Image size={32} />;
      default: return <div style={{ width: 32, height: 32 }} />;
    }
  };

  return (
    <div className="grid-cell">
      <button
        onClick={onTrigger}
        disabled={!cell.type}
        className={`cell-button ${cell.type ? 'cell-button-active' : 'cell-button-inactive'}`}
      >
        {getIcon()}
        {cell.label && (
          <span className="cell-label">
            {cell.label}
          </span>
        )}
      </button>
      <button onClick={onEdit} className="edit-btn">
        <Edit size={12} />
        Editar
      </button>
    </div>
  );
};

// Modal de configuración de celda
const ConfigModal = ({ cell, onSave, onClose }) => {
  const [config, setConfig] = useState(cell || { type: '', label: '', url: '', startTime: 0, endTime: 0 });
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [videoMode, setVideoMode] = useState('audio');

  const searchYouTube = async () => {
    setSearchResults([
      { id: '1', title: 'Video de ejemplo 1', thumbnail: 'https://via.placeholder.com/120x90', duration: 180 },
      { id: '2', title: 'Video de ejemplo 2', thumbnail: 'https://via.placeholder.com/120x90', duration: 240 },
      { id: '3', title: 'Video de ejemplo 3', thumbnail: 'https://via.placeholder.com/120x90', duration: 300 },
    ]);
  };

  const selectVideo = (video) => {
    setSelectedVideo(video);
    setConfig({
      ...config,
      url: `https://www.youtube.com/embed/${video.id}`,
      endTime: video.duration
    });
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-header">
          <h2 className="modal-title">Configurar Celda</h2>
          <button onClick={onClose} className="close-btn">
            <X size={24} />
          </button>
        </div>

        <div className="form-group">
          <label className="form-label">Tipo de Acción</label>
          <select
            value={config.type}
            onChange={(e) => setConfig({ ...config, type: e.target.value })}
            className="form-input select"
          >
            <option value="">Seleccionar...</option>
            <option value="audio">Audio</option>
            <option value="video">Video</option>
            <option value="gif">GIF</option>
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Etiqueta</label>
          <input
            type="text"
            value={config.label}
            onChange={(e) => setConfig({ ...config, label: e.target.value })}
            className="form-input input"
            placeholder="Nombre descriptivo"
          />
        </div>

        {config.type && (
          <>
            <div className="divider">
              <h3 className="section-title">Buscar en YouTube</h3>
              <div style={{ display: 'flex', gap: 8 }}>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="form-input input"
                  placeholder="Buscar videos..."
                  onKeyPress={(e) => e.key === 'Enter' && searchYouTube()}
                  style={{ flex: 1 }}
                />
                <button onClick={searchYouTube} className="btn btn-danger">
                  <Search size={16} />
                  Buscar
                </button>
              </div>

              {searchResults.length > 0 && (
                <div className="search-results">
                  {searchResults.map((video) => (
                    <div
                      key={video.id}
                      onClick={() => selectVideo(video)}
                      className={`search-result-item ${selectedVideo?.id === video.id ? 'selected' : ''}`}
                    >
                      <img
                        src={video.thumbnail}
                        alt={video.title}
                        className="search-result-thumbnail"
                      />
                      <div className="search-result-info">
                        <p className="search-result-title">{video.title}</p>
                        <p className="search-result-duration">
                          Duración: {Math.floor(video.duration / 60)}:{(video.duration % 60).toString().padStart(2, '0')}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {selectedVideo && (
              <div className="divider">
                <h3 className="section-title">Configurar Reproducción</h3>
                
                <div className="form-group">
                  <label className="form-label">Modo de Reproducción</label>
                  <div className="radio-group">
                    <label className="radio-label">
                      <input
                        type="radio"
                        value="audio"
                        checked={videoMode === 'audio'}
                        onChange={(e) => setVideoMode(e.target.value)}
                      />
                      Solo Audio
                    </label>
                    <label className="radio-label">
                      <input
                        type="radio"
                        value="video"
                        checked={videoMode === 'video'}
                        onChange={(e) => setVideoMode(e.target.value)}
                      />
                      Video y Audio
                    </label>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Rango de Tiempo (segundos)</label>
                  <div className="time-range">
                    <div className="time-input-group">
                      <label className="time-label">Inicio</label>
                      <input
                        type="number"
                        min="0"
                        max={selectedVideo.duration}
                        value={config.startTime}
                        onChange={(e) => setConfig({ ...config, startTime: parseFloat(e.target.value) })}
                        className="form-input input"
                      />
                    </div>
                    <div className="time-input-group">
                      <label className="time-label">Fin</label>
                      <input
                        type="number"
                        min={config.startTime}
                        max={selectedVideo.duration}
                        value={config.endTime}
                        onChange={(e) => setConfig({ ...config, endTime: parseFloat(e.target.value) })}
                        className="form-input input"
                      />
                    </div>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max={selectedVideo.duration}
                    value={config.startTime}
                    onChange={(e) => setConfig({ ...config, startTime: parseFloat(e.target.value) })}
                    className="range-input"
                  />
                  <input
                    type="range"
                    min="0"
                    max={selectedVideo.duration}
                    value={config.endTime}
                    onChange={(e) => setConfig({ ...config, endTime: parseFloat(e.target.value) })}
                    className="range-input"
                  />
                </div>
              </div>
            )}

            <div className="form-group">
              <label className="form-label">URL Directa (opcional)</label>
              <input
                type="text"
                value={config.url}
                onChange={(e) => setConfig({ ...config, url: e.target.value })}
                className="form-input input"
                placeholder="https://..."
              />
            </div>
          </>
        )}

        <div className="modal-actions">
          <button onClick={() => onSave({ ...config, videoMode })} className="btn btn-primary btn-flex">
            Guardar
          </button>
          <button onClick={onClose} className="btn btn-gray">
            Cancelar
          </button>
          {config.type && (
            <button onClick={() => onSave(null)} className="btn btn-danger">
              <Trash2 size={16} />
              Limpiar
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

// Componente principal de Control
const ControlPanel = () => {
  const [gridSize, setGridSize] = useState('3x2');
  const [cells, setCells] = useState([]);
  const [editingCell, setEditingCell] = useState(null);
  const [profiles, setProfiles] = useState([]);
  const [currentProfile, setCurrentProfile] = useState('default');
  const [newProfileName, setNewProfileName] = useState('');
  const [showProfileInput, setShowProfileInput] = useState(false);

  const gridSizes = {
    '3x2': { cols: 3, rows: 2 },
    '5x3': { cols: 5, rows: 3 },
    '8x4': { cols: 8, rows: 4 },
    '8x8': { cols: 8, rows: 8 }
  };

  useEffect(() => {
    loadProfiles();
    loadProfile('default');
  }, []);

  useEffect(() => {
    const totalCells = gridSizes[gridSize].cols * gridSizes[gridSize].rows;
    setCells(prev => {
      const newCells = Array(totalCells).fill(null).map((_, i) => prev[i] || {});
      return newCells;
    });
  }, [gridSize]);

  const loadProfiles = async () => {
    const profileList = await ServerAPI.listProfiles();
    setProfiles(profileList.length > 0 ? profileList : ['default']);
  };

  const loadProfile = async (profileName) => {
    const data = await ServerAPI.loadProfile(profileName);
    if (data) {
      setGridSize(data.gridSize || '3x2');
      setCells(data.cells || []);
      setCurrentProfile(profileName);
    }
  };

  const saveProfile = async () => {
    await ServerAPI.saveProfile(currentProfile, { gridSize, cells });
    alert('Perfil guardado exitosamente');
  };

  const createProfile = async () => {
    if (newProfileName.trim()) {
      await ServerAPI.saveProfile(newProfileName, { gridSize: '3x2', cells: [] });
      await loadProfiles();
      setCurrentProfile(newProfileName);
      setNewProfileName('');
      setShowProfileInput(false);
    }
  };

  const deleteProfile = async (profileName) => {
    if (profileName === 'default') {
      alert('No se puede eliminar el perfil default');
      return;
    }
    if (window.confirm(`¿Eliminar perfil "${profileName}"?`)) {
      await ServerAPI.deleteProfile(profileName);
      await loadProfiles();
      if (currentProfile === profileName) {
        setCurrentProfile('default');
        loadProfile('default');
      }
    }
  };

  const exportProfile = () => {
    const data = JSON.stringify({ gridSize, cells }, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mideck-${currentProfile}.json`;
    a.click();
  };

  const importProfile = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const data = JSON.parse(event.target.result);
          setGridSize(data.gridSize || '3x2');
          setCells(data.cells || []);
        } catch (error) {
          alert('Error al importar el archivo');
        }
      };
      reader.readAsText(file);
    }
  };

  const handleCellEdit = (index) => {
    setEditingCell({ index, cell: cells[index] || {} });
  };

  const handleCellSave = (config) => {
    const newCells = [...cells];
    newCells[editingCell.index] = config || {};
    setCells(newCells);
    setEditingCell(null);
  };

  const handleCellTrigger = async (index) => {
    const cell = cells[index];
    if (cell && cell.type) {
      const result = ServerAPI.sendToDisplay(cell);
      if (!result.success) {
        alert('Error: No conectado al servidor. Asegúrate de que el servidor está corriendo.');
      }
    }
  };

  const { cols, rows } = gridSizes[gridSize];

  return (
    <div className="container">
      <div className="header">
        <h1 className="title">MiDeck</h1>
        <p className="subtitle">Panel de Control - Stream Deck Web</p>
      </div>

      <div className="toolbar">
        <div className="toolbar-group">
          <Grid3x3 size={20} />
          <span className="toolbar-label">Tamaño Grid:</span>
          <select
            value={gridSize}
            onChange={(e) => setGridSize(e.target.value)}
            className="select"
          >
            <option value="3x2">3x2</option>
            <option value="5x3">5x3</option>
            <option value="8x4">8x4</option>
            <option value="8x8">8x8</option>
          </select>
        </div>

        <div className="toolbar-group">
          <span className="toolbar-label">Perfil:</span>
          <select
            value={currentProfile}
            onChange={(e) => loadProfile(e.target.value)}
            className="select"
          >
            {profiles.map(p => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
          {!showProfileInput ? (
            <button onClick={() => setShowProfileInput(true)} className="btn btn-success">
              Nuevo
            </button>
          ) : (
            <div className="profile-input-group">
              <input
                type="text"
                value={newProfileName}
                onChange={(e) => setNewProfileName(e.target.value)}
                placeholder="Nombre del perfil"
                className="input"
                onKeyPress={(e) => e.key === 'Enter' && createProfile()}
              />
              <button onClick={createProfile} className="btn btn-success">
                Crear
              </button>
              <button onClick={() => setShowProfileInput(false)} className="btn btn-gray">
                Cancelar
              </button>
            </div>
          )}
          {currentProfile !== 'default' && (
            <button onClick={() => deleteProfile(currentProfile)} className="btn btn-danger">
              Eliminar
            </button>
          )}
        </div>

        <div className="toolbar-spacer" />

        <div className="toolbar-group">
          <button onClick={saveProfile} className="btn btn-primary">
            <Save size={16} />
            Guardar
          </button>
          <button onClick={exportProfile} className="btn btn-purple">
            <Download size={16} />
            Exportar
          </button>
          <label className="btn btn-purple" style={{ cursor: 'pointer' }}>
            <Upload size={16} />
            Importar
            <input
              type="file"
              accept=".json"
              onChange={importProfile}
              style={{ display: 'none' }}
            />
          </label>
        </div>
      </div>

      <div
        className="grid-container"
        style={{
          gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`
        }}
      >
        {cells.map((cell, index) => (
          <GridCell
            key={index}
            cell={cell}
            index={index}
            onEdit={() => handleCellEdit(index)}
            onTrigger={() => handleCellTrigger(index)}
          />
        ))}
      </div>

      {editingCell && (
        <ConfigModal
          cell={editingCell.cell}
          onSave={handleCellSave}
          onClose={() => setEditingCell(null)}
        />
      )}
    </div>
  );
};

// Componente principal que maneja la vista
const App = () => {
  const [view, setView] = useState('control');

  // Leer parámetro de URL y localStorage
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const viewParam = urlParams.get('view');
    
    if (viewParam === 'display' || viewParam === 'control') {
      setView(viewParam);
      localStorage.setItem('mideck:view', viewParam);
    } else {
      const savedView = localStorage.getItem('mideck:view');
      if (savedView) {
        setView(savedView);
      }
    }
  }, []);

  // Aplicar clase al body según la vista
  useEffect(() => {
    document.body.className = view === 'display' ? 'display-mode' : 'control-mode';
  }, [view]);

  // Conectar el WebSocket desde el arranque, así la vista "control" puede enviar acciones
  useEffect(() => {
    ServerAPI.connect();
  }, []);

  const changeView = (newView) => {
    setView(newView);
    localStorage.setItem('mideck:view', newView);
    // Actualizar URL sin recargar
    const url = new URL(window.location);
    url.searchParams.set('view', newView);
    window.history.pushState({}, '', url);
  };

  return (
    <div>
      {view === 'control' && (
        <div className="view-switcher">
          <button
            onClick={() => changeView('control')}
            className="view-btn view-btn-active"
          >
            Control
          </button>
          <button
            onClick={() => changeView('display')}
            className="view-btn view-btn-inactive"
          >
            Display
          </button>
        </div>
      )}

      {view === 'control' ? <ControlPanel /> : <Display />}
    </div>
  );
};

export default App;