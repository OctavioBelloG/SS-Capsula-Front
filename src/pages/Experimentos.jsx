import React, { useState, useEffect } from 'react';
import ExperimentoService from '../api/experimentos';
import ModeloService from '../api/modelos';
import TablaGenerica from '../components/TablaGenerica';
import Modal from '../components/Modal';

const Experimentos = () => {
  const [experimentos, setExperimentos] = useState([]);
  const [modelos, setModelos] = useState([]);
  const [filterModelo, setFilterModelo] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newExperimento, setNewExperimento] = useState({
    descripcion: '',
    modelo: { idModelo: '' }
  });

  useEffect(() => {
    fetchExperimentos();
    fetchModelos();
  }, []);

  const fetchExperimentos = async () => {
    try {
      const response = await ExperimentoService.getAll();
      setExperimentos(response.data);
    } catch (error) {
      console.error("Error al obtener experimentos:", error);
    }
  };

  const fetchModelos = async () => {
    try {
      const response = await ModeloService.getAll();
      setModelos(response.data);
    } catch (error) {
      console.error("Error al obtener modelos:", error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("¿Estás seguro de eliminar este experimento?")) {
      try {
        await ExperimentoService.delete(id);
        fetchExperimentos();
      } catch (error) {
        alert("Error al eliminar el experimento");
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await ExperimentoService.create(newExperimento);
      setIsModalOpen(false);
      setNewExperimento({ descripcion: '', modelo: { idModelo: '' } });
      fetchExperimentos();
    } catch (error) {
      alert("Error al registrar el experimento");
    }
  };

  const filteredExperimentos = filterModelo 
    ? experimentos.filter(exp => exp.modelo?.idModelo === parseInt(filterModelo))
    : experimentos;

  const columns = [
    { header: 'Descripción', field: 'descripcion' },
    { 
      header: 'Modelo Asociado', 
      render: (row) => row.modelo?.nombreModelo || 'N/A' 
    },
    {
      header: 'Acciones',
      render: (row) => (
        <button className="btn-danger" onClick={() => handleDelete(row.idExperimento)}>Eliminar</button>
      )
    }
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Experimentos</h1>
        <button className="btn-primary" onClick={() => setIsModalOpen(true)}>Nuevo Experimento</button>
      </div>

      <div className="form-group" style={{ maxWidth: '300px', margin: '1rem 0' }}>
        <label>Filtrar por Modelo</label>
        <select value={filterModelo} onChange={(e) => setFilterModelo(e.target.value)}>
          <option value="">Todos los modelos</option>
          {modelos.map(m => (
            <option key={m.idModelo} value={m.idModelo}>{m.nombreModelo}</option>
          ))}
        </select>
      </div>

      <TablaGenerica 
        columns={columns} 
        data={filteredExperimentos} 
        emptyMessage="No hay experimentos registrados" 
      />

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="Registrar Nuevo Experimento"
      >
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Descripción</label>
            <textarea 
              required 
              rows="3"
              value={newExperimento.descripcion}
              onChange={(e) => setNewExperimento({...newExperimento, descripcion: e.target.value})}
            />
          </div>
          <div className="form-group">
            <label>Modelo</label>
            <select 
              required 
              value={newExperimento.modelo.idModelo}
              onChange={(e) => setNewExperimento({...newExperimento, modelo: { idModelo: e.target.value }})}
            >
              <option value="">Seleccionar modelo...</option>
              {modelos.map(m => (
                <option key={m.idModelo} value={m.idModelo}>{m.nombreModelo}</option>
              ))}
            </select>
          </div>
          <button type="submit" className="btn-primary" style={{ width: '100%' }}>Guardar</button>
        </form>
      </Modal>
    </div>
  );
};

export default Experimentos;
