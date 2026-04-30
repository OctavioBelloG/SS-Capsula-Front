import React, { useState, useEffect } from 'react';
import TipoLesionService from '../api/tiposLesion';
import TablaGenerica from '../components/TablaGenerica';
import Modal from '../components/Modal';

const TiposLesion = () => {
  const [tiposLesion, setTiposLesion] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTipo, setNewTipo] = useState({
    nombreLesion: '',
    descripcion: ''
  });

  useEffect(() => {
    fetchTiposLesion();
  }, []);

  const fetchTiposLesion = async () => {
    try {
      const response = await TipoLesionService.getAll();
      setTiposLesion(response.data);
    } catch (error) {
      console.error("Error al obtener tipos de lesión:", error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("¿Estás seguro de eliminar este tipo de lesión?")) {
      try {
        await TipoLesionService.delete(id);
        fetchTiposLesion();
      } catch (error) {
        alert("Error al eliminar el tipo de lesión");
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await TipoLesionService.create(newTipo);
      setIsModalOpen(false);
      setNewTipo({ nombreLesion: '', descripcion: '' });
      fetchTiposLesion();
    } catch (error) {
      alert("Error al agregar el tipo de lesión");
    }
  };

  const columns = [
    { header: 'Nombre', field: 'nombreLesion' },
    { header: 'Descripción', field: 'descripcion' },
    {
      header: 'Acciones',
      render: (row) => (
        <button className="btn-danger" onClick={() => handleDelete(row.idLesion)}>Eliminar</button>
      )
    }
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Tipos de Lesión</h1>
        <button className="btn-primary" onClick={() => setIsModalOpen(true)}>Agregar Tipo de Lesión</button>
      </div>

      <TablaGenerica 
        columns={columns} 
        data={tiposLesion} 
        emptyMessage="No hay tipos de lesión registrados" 
      />

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="Nuevo Tipo de Lesión"
      >
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Nombre de la Lesión</label>
            <input 
              type="text" 
              required 
              value={newTipo.nombreLesion}
              onChange={(e) => setNewTipo({...newTipo, nombreLesion: e.target.value})}
            />
          </div>
          <div className="form-group">
            <label>Descripción</label>
            <textarea 
              required 
              rows="3"
              value={newTipo.descripcion}
              onChange={(e) => setNewTipo({...newTipo, descripcion: e.target.value})}
            />
          </div>
          <button type="submit" className="btn-primary" style={{ width: '100%' }}>Guardar</button>
        </form>
      </Modal>
    </div>
  );
};

export default TiposLesion;
