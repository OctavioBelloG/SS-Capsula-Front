import React, { useState, useEffect } from 'react';
import ModeloService from '../api/modelos';
import TablaGenerica from '../components/TablaGenerica';
import Modal from '../components/Modal';

const Modelos = () => {
  const [modelos, setModelos] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newModelo, setNewModelo] = useState({
    nombreModelo: '',
    version: '',
    fechaEntrenamiento: ''
  });

  useEffect(() => {
    fetchModelos();
  }, []);

  const fetchModelos = async () => {
    try {
      const response = await ModeloService.getAll();
      setModelos(response.data);
    } catch (error) {
      console.error("Error al obtener modelos:", error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("¿Estás seguro de eliminar este modelo?")) {
      try {
        await ModeloService.delete(id);
        fetchModelos();
      } catch (error) {
        alert("Error al eliminar el modelo");
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await ModeloService.create(newModelo);
      setIsModalOpen(false);
      setNewModelo({ nombreModelo: '', version: '', fechaEntrenamiento: '' });
      fetchModelos();
    } catch (error) {
      alert("Error al registrar el modelo");
    }
  };

  const columns = [
    { header: 'Nombre', field: 'nombreModelo' },
    { header: 'Versión', field: 'version' },
    { header: 'Fecha de Entrenamiento', field: 'fechaEntrenamiento' },
    {
      header: 'Acciones',
      render: (row) => (
        <button className="btn-danger" onClick={() => handleDelete(row.idModelo)}>Eliminar</button>
      )
    }
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Modelos de IA</h1>
        <button className="btn-primary" onClick={() => setIsModalOpen(true)}>Registrar Modelo</button>
      </div>

      <TablaGenerica 
        columns={columns} 
        data={modelos} 
        emptyMessage="No hay modelos registrados" 
      />

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="Registrar Nuevo Modelo"
      >
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Nombre del Modelo</label>
            <input 
              type="text" 
              required 
              value={newModelo.nombreModelo}
              onChange={(e) => setNewModelo({...newModelo, nombreModelo: e.target.value})}
            />
          </div>
          <div className="form-group">
            <label>Versión</label>
            <input 
              type="text" 
              required 
              value={newModelo.version}
              onChange={(e) => setNewModelo({...newModelo, version: e.target.value})}
            />
          </div>
          <div className="form-group">
            <label>Fecha de Entrenamiento</label>
            <input 
              type="date" 
              required 
              value={newModelo.fechaEntrenamiento}
              onChange={(e) => setNewModelo({...newModelo, fechaEntrenamiento: e.target.value})}
            />
          </div>
          <button type="submit" className="btn-primary" style={{ width: '100%' }}>Guardar</button>
        </form>
      </Modal>
    </div>
  );
};

export default Modelos;
