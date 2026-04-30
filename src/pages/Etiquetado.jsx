import React, { useState, useEffect, useRef } from 'react';
import { ImagenPreprocesadaService } from '../api/imagenes';
import EtiquetaService from '../api/etiquetas';
import TipoLesionService from '../api/tiposLesion';
import UsuarioService from '../api/usuarios';
import TablaGenerica from '../components/TablaGenerica';

const Etiquetado = () => {
  const [imagenes, setImagenes] = useState([]);
  const [selectedImage, setSelectedImage] = useState(null);
  const [tiposLesion, setTiposLesion] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const [etiquetas, setEtiquetas] = useState([]);
  
  const [drawing, setDrawing] = useState(false);
  const [startPos, setStartPos] = useState({ x: 0, y: 0 });
  const [currentRect, setCurrentRect] = useState(null);
  const [showForm, setShowForm] = useState(false);
  
  const [newEtiqueta, setNewEtiqueta] = useState({
    lesion: { idLesion: '' },
    usuario: { idUsuario: '' }
  });

  const canvasRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    fetchInitialData();
  }, []);

  useEffect(() => {
    if (selectedImage) {
      fetchEtiquetas(selectedImage.idPreprocesada);
      drawEtiquetas();
    }
  }, [selectedImage, etiquetas]);

  const fetchInitialData = async () => {
    try {
      const [imgsRes, lesionsRes, usersRes] = await Promise.all([
        ImagenPreprocesadaService.getAll(),
        TipoLesionService.getAll(),
        UsuarioService.getAll()
      ]);
      setImagenes(imgsRes.data);
      setTiposLesion(lesionsRes.data);
      setUsuarios(usersRes.data);
    } catch (error) {
      console.error("Error al cargar datos:", error);
    }
  };

  const fetchEtiquetas = async (id) => {
    try {
      const response = await EtiquetaService.getByImage(id);
      setEtiquetas(response.data);
    } catch (error) {
      console.error("Error al cargar etiquetas:", error);
    }
  };

  const handleImageSelect = (id) => {
    const img = imagenes.find(i => i.idPreprocesada === parseInt(id));
    setSelectedImage(img);
    setCurrentRect(null);
    setShowForm(false);
  };

  const getMousePos = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };
  };

  const handleMouseDown = (e) => {
    if (!selectedImage) return;
    const pos = getMousePos(e);
    setStartPos(pos);
    setDrawing(true);
    setShowForm(false);
  };

  const handleMouseMove = (e) => {
    if (!drawing) return;
    const pos = getMousePos(e);
    const rect = {
      x: Math.min(startPos.x, pos.x),
      y: Math.min(startPos.y, pos.y),
      width: Math.abs(startPos.x - pos.x),
      height: Math.abs(startPos.y - pos.y)
    };
    setCurrentRect(rect);
    drawAll(rect);
  };

  const handleMouseUp = () => {
    if (!drawing) return;
    setDrawing(false);
    if (currentRect && currentRect.width > 5 && currentRect.height > 5) {
      setShowForm(true);
    }
  };

  const drawAll = (tempRect = null) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw existing etiquetas
    ctx.strokeStyle = '#E8A838';
    ctx.lineWidth = 2;
    etiquetas.forEach(et => {
      const [x, y, w, h] = et.coordenadas.split(',').map(Number);
      ctx.strokeRect(x, y, w, h);
    });

    // Draw current drawing rect
    if (tempRect) {
      ctx.strokeStyle = '#6B8F71';
      ctx.setLineDash([5, 5]);
      ctx.strokeRect(tempRect.x, tempRect.y, tempRect.width, tempRect.height);
      ctx.setLineDash([]);
    }
  };

  const drawEtiquetas = () => {
    drawAll();
  };

  const handleSaveEtiqueta = async (e) => {
    e.preventDefault();
    const coords = `${Math.round(currentRect.x)},${Math.round(currentRect.y)},${Math.round(currentRect.width)},${Math.round(currentRect.height)}`;
    try {
      await EtiquetaService.create({
        coordenadas: coords,
        imagenPreprocesada: { idPreprocesada: selectedImage.idPreprocesada },
        lesion: { idLesion: newEtiqueta.lesion.idLesion },
        usuario: { idUsuario: newEtiqueta.usuario.idUsuario }
      });
      setShowForm(false);
      setCurrentRect(null);
      fetchEtiquetas(selectedImage.idPreprocesada);
    } catch (error) {
      alert("Error al guardar la etiqueta");
    }
  };

  const handleDeleteEtiqueta = async (id) => {
    try {
      await EtiquetaService.delete(id);
      fetchEtiquetas(selectedImage.idPreprocesada);
    } catch (error) {
      alert("Error al eliminar la etiqueta");
    }
  };

  const columns = [
    { header: 'Tipo de Lesión', render: (row) => row.lesion?.nombreLesion },
    { header: 'Coordenadas', field: 'coordenadas' },
    { header: 'Usuario', render: (row) => row.usuario?.nombre },
    { 
      header: 'Acciones', 
      render: (row) => (
        <button className="btn-danger" onClick={() => handleDeleteEtiqueta(row.idEtiqueta)}>Eliminar</button>
      )
    }
  ];

  return (
    <div>
      <h1>Etiquetado Manual</h1>

      <div className="form-group" style={{ maxWidth: '400px' }}>
        <label>Seleccionar Imagen Preprocesada</label>
        <select onChange={(e) => handleImageSelect(e.target.value)}>
          <option value="">Seleccione una imagen...</option>
          {imagenes.map(img => (
            <option key={img.idPreprocesada} value={img.idPreprocesada}>
              Imagen #{img.idPreprocesada} (Original #{img.imagenOriginal?.idImagen})
            </option>
          ))}
        </select>
      </div>

      {selectedImage && (
        <div style={{ display: 'flex', gap: '2rem', marginTop: '2rem' }}>
          <div style={{ position: 'relative', border: '2px solid var(--green-dark)' }}>
            <img 
              ref={imageRef}
              src={selectedImage.rutaMejorada} 
              alt="Para etiquetar" 
              style={{ display: 'block', maxWidth: '600px' }}
              onLoad={() => {
                canvasRef.current.width = imageRef.current.width;
                canvasRef.current.height = imageRef.current.height;
                drawEtiquetas();
              }}
            />
            <canvas
              ref={canvasRef}
              style={{ position: 'absolute', top: 0, left: 0, cursor: 'crosshair' }}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
            />
          </div>

          <div style={{ flex: 1 }}>
            {showForm && (
              <div className="card" style={{ marginBottom: '2rem' }}>
                <h3>Nueva Etiqueta</h3>
                <form onSubmit={handleSaveEtiqueta}>
                  <div className="form-group">
                    <label>Tipo de Lesión</label>
                    <select 
                      required 
                      value={newEtiqueta.lesion.idLesion}
                      onChange={(e) => setNewEtiqueta({...newEtiqueta, lesion: { idLesion: e.target.value }})}
                    >
                      <option value="">Seleccionar...</option>
                      {tiposLesion.map(t => (
                        <option key={t.idLesion} value={t.idLesion}>{t.nombreLesion}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Usuario</label>
                    <select 
                      required 
                      value={newEtiqueta.usuario.idUsuario}
                      onChange={(e) => setNewEtiqueta({...newEtiqueta, usuario: { idUsuario: e.target.value }})}
                    >
                      <option value="">Seleccionar...</option>
                      {usuarios.map(u => (
                        <option key={u.idUsuario} value={u.idUsuario}>{u.nombre}</option>
                      ))}
                    </select>
                  </div>
                  <button type="submit" className="btn-primary" style={{ width: '100%' }}>Guardar Etiqueta</button>
                </form>
              </div>
            )}

            <h3>Etiquetas Existentes</h3>
            <TablaGenerica columns={columns} data={etiquetas} emptyMessage="No hay etiquetas para esta imagen" />
          </div>
        </div>
      )}
    </div>
  );
};

export default Etiquetado;
