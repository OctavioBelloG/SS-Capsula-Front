import React, { useState, useEffect } from 'react';
import { ImagenOriginalService } from '../api/imagenes';
import VideoService from '../api/videos';
import Galeria from '../components/Galeria';
import Badge from '../components/Badge';

const ImagenesOriginales = () => {
  const [imagenes, setImagenes] = useState([]);
  const [videos, setVideos] = useState([]);
  const [filterVideo, setFilterVideo] = useState('');

  useEffect(() => {
    fetchImagenes();
    fetchVideos();
  }, []);

  const fetchImagenes = async () => {
    try {
      const response = await ImagenOriginalService.getAll();
      setImagenes(response.data);
    } catch (error) {
      console.error("Error al obtener imágenes:", error);
    }
  };

  const fetchVideos = async () => {
    try {
      const response = await VideoService.getAll();
      setVideos(response.data);
    } catch (error) {
      console.error("Error al obtener videos:", error);
    }
  };

  const handleAnonimizar = async (idImagen) => {
    try {
      await ImagenOriginalService.anonimizar({
        fecha: new Date().toISOString().split('T')[0],
        imagen: { idImagen },
        usuario: { idUsuario: 1 } // Usuario por defecto para demo
      });
      fetchImagenes();
      alert("Imagen anonimizada con éxito");
    } catch (error) {
      alert("Error al anonimizar la imagen");
    }
  };

  const filteredImagenes = filterVideo 
    ? imagenes.filter(img => img.video?.idVideo === parseInt(filterVideo))
    : imagenes;

  const renderCard = (item) => (
    <div key={item.idImagen}>
      <img src={item.rutaArchivo} alt={`Frame ${item.frameNumero}`} />
      <div style={{ marginTop: '1rem' }}>
        <p><strong>Frame:</strong> {item.frameNumero}</p>
        <p>
          {item.estaAnonimizada ? (
            <Badge text="Anonimizada" color="green" />
          ) : (
            <Badge text="Pendiente" color="yellow" />
          )}
        </p>
        {!item.estaAnonimizada && (
          <button 
            className="btn-warning" 
            style={{ marginTop: '0.5rem', width: '100%' }}
            onClick={() => handleAnonimizar(item.idImagen)}
          >
            Anonimizar
          </button>
        )}
      </div>
    </div>
  );

  return (
    <div>
      <h1>Imágenes Originales</h1>

      <div className="form-group" style={{ maxWidth: '300px', margin: '1rem 0' }}>
        <label>Filtrar por Video</label>
        <select value={filterVideo} onChange={(e) => setFilterVideo(e.target.value)}>
          <option value="">Todos los videos</option>
          {videos.map(v => (
            <option key={v.idVideo} value={v.idVideo}>Video #{v.idVideo} ({v.rutaVideo})</option>
          ))}
        </select>
      </div>

      <Galeria 
        items={filteredImagenes} 
        renderCard={renderCard} 
        emptyMessage="No hay imágenes registradas" 
      />
    </div>
  );
};

export default ImagenesOriginales;
