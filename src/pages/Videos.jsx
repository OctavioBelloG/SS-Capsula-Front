import React, { useState, useEffect } from 'react';
import VideoService from '../api/videos';
import EstudioService from '../api/estudios';
import TablaGenerica from '../components/TablaGenerica';
import Modal from '../components/Modal';

const Videos = () => {
  const [videos, setVideos] = useState([]);
  const [estudios, setEstudios] = useState([]);
  const [filterEstudio, setFilterEstudio] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newVideo, setNewVideo] = useState({
    rutaVideo: '',
    duracion: '',
    estudio: { idEstudio: '' }
  });

  useEffect(() => {
    fetchVideos();
    fetchEstudios();
  }, []);

  const fetchVideos = async () => {
    try {
      const response = await VideoService.getAll();
      setVideos(response.data);
    } catch (error) {
      console.error("Error al obtener videos:", error);
    }
  };

  const fetchEstudios = async () => {
    try {
      const response = await EstudioService.getAll();
      setEstudios(response.data);
    } catch (error) {
      console.error("Error al obtener estudios:", error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("¿Estás seguro de eliminar este video?")) {
      try {
        await VideoService.delete(id);
        fetchVideos();
      } catch (error) {
        alert("Error al eliminar el video");
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await VideoService.create(newVideo);
      setIsModalOpen(false);
      setNewVideo({ rutaVideo: '', duracion: '', estudio: { idEstudio: '' } });
      fetchVideos();
    } catch (error) {
      alert("Error al agregar el video");
    }
  };

  const filteredVideos = filterEstudio 
    ? videos.filter(v => v.estudio?.idEstudio === parseInt(filterEstudio))
    : videos;

  const columns = [
    { header: 'Ruta del Video', field: 'rutaVideo' },
    { header: 'Duración (s)', field: 'duracion' },
    { 
      header: 'Estudio', 
      render: (row) => `Estudio #${row.estudio?.idEstudio} - ${row.estudio?.fechaEstudio}` 
    },
    {
      header: 'Acciones',
      render: (row) => (
        <button className="btn-danger" onClick={() => handleDelete(row.idVideo)}>Eliminar</button>
      )
    }
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Videos</h1>
        <button className="btn-primary" onClick={() => setIsModalOpen(true)}>Agregar Video</button>
      </div>

      <div className="form-group" style={{ maxWidth: '300px', margin: '1rem 0' }}>
        <label>Filtrar por Estudio</label>
        <select value={filterEstudio} onChange={(e) => setFilterEstudio(e.target.value)}>
          <option value="">Todos los estudios</option>
          {estudios.map(e => (
            <option key={e.idEstudio} value={e.idEstudio}>Estudio #{e.idEstudio} ({e.fechaEstudio})</option>
          ))}
        </select>
      </div>

      <TablaGenerica 
        columns={columns} 
        data={filteredVideos} 
        emptyMessage="No hay videos registrados" 
      />

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="Agregar Nuevo Video"
      >
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Ruta del Video</label>
            <input 
              type="text" 
              required 
              value={newVideo.rutaVideo}
              onChange={(e) => setNewVideo({...newVideo, rutaVideo: e.target.value})}
            />
          </div>
          <div className="form-group">
            <label>Duración (segundos)</label>
            <input 
              type="number" 
              required 
              value={newVideo.duracion}
              onChange={(e) => setNewVideo({...newVideo, duracion: e.target.value})}
            />
          </div>
          <div className="form-group">
            <label>Estudio</label>
            <select 
              required 
              value={newVideo.estudio.idEstudio}
              onChange={(e) => setNewVideo({...newVideo, estudio: { idEstudio: e.target.value }})}
            >
              <option value="">Seleccionar estudio</option>
              {estudios.map(e => (
                <option key={e.idEstudio} value={e.idEstudio}>Estudio #{e.idEstudio} ({e.fechaEstudio})</option>
              ))}
            </select>
          </div>
          <button type="submit" className="btn-primary" style={{ width: '100%' }}>Guardar</button>
        </form>
      </Modal>
    </div>
  );
};

export default Videos;
