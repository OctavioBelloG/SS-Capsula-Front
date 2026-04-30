import React, { useState, useEffect } from 'react';
import { ImagenPreprocesadaService, ImagenOriginalService } from '../api/imagenes';
import Galeria from '../components/Galeria';
import Modal from '../components/Modal';

const ImagenesPreprocesadas = () => {
  const [imagenes, setImagenes] = useState([]);
  const [originales, setOriginales] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newPreprocesada, setNewPreprocesada] = useState({
    rutaMejorada: '',
    imagenOriginal: { idImagen: '' }
  });

  useEffect(() => {
    fetchImagenes();
    fetchOriginales();
  }, []);

  const fetchImagenes = async () => {
    try {
      const response = await ImagenPreprocesadaService.getAll();
      setImagenes(response.data);
    } catch (error) {
      console.error("Error al obtener imágenes:", error);
    }
  };

  const fetchOriginales = async () => {
    try {
      const response = await ImagenOriginalService.getAll();
      setOriginales(response.data);
    } catch (error) {
      console.error("Error al obtener imágenes originales:", error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("¿Estás seguro de eliminar esta imagen?")) {
      try {
        await ImagenPreprocesadaService.delete(id);
        fetchImagenes();
      } catch (error) {
        alert("Error al eliminar la imagen");
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await ImagenPreprocesadaService.create(newPreprocesada);
      setIsModalOpen(false);
      setNewPreprocesada({ rutaMejorada: '', imagenOriginal: { idImagen: '' } });
      fetchImagenes();
    } catch (error) {
      alert("Error al registrar la imagen preprocesada");
    }
  };

  const renderCard = (item) => (
    <div key={item.idPreprocesada}>
      <img src={item.rutaMejorada} alt={`Preprocesada ${item.idPreprocesada}`} />
      <div style={{ marginTop: '1rem' }}>
        <p><strong>ID Original:</strong> {item.imagenOriginal?.idImagen}</p>
        <button 
          className="btn-danger" 
          style={{ marginTop: '0.5rem', width: '100%' }}
          onClick={() => handleDelete(item.idPreprocesada)}
        >
          Eliminar
        </button>
      </div>
    </div>
  );

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h1>Imágenes Preprocesadas</h1>
        <button className="btn-primary" onClick={() => setIsModalOpen(true)}>Registrar Imagen Preprocesada</button>
      </div>

      <Galeria 
        items={imagenes} 
        renderCard={renderCard} 
        emptyMessage="No hay imágenes preprocesadas registradas" 
      />

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="Nueva Imagen Preprocesada"
      >
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Ruta de la Imagen Mejorada</label>
            <input 
              type="text" 
              required 
              value={newPreprocesada.rutaMejorada}
              onChange={(e) => setNewPreprocesada({...newPreprocesada, rutaMejorada: e.target.value})}
            />
          </div>
          <div className="form-group">
            <label>Imagen Original Asociada</label>
            <select 
              required 
              value={newPreprocesada.imagenOriginal.idImagen}
              onChange={(e) => setNewPreprocesada({...newPreprocesada, imagenOriginal: { idImagen: e.target.value }})}
            >
              <option value="">Seleccionar original...</option>
              {originales.map(img => (
                <option key={img.idImagen} value={img.idImagen}>ID #{img.idImagen} (Frame {img.frameNumero})</option>
              ))}
            </select>
          </div>
          <button type="submit" className="btn-primary" style={{ width: '100%' }}>Guardar</button>
        </form>
      </Modal>
    </div>
  );
};

export default ImagenesPreprocesadas;
