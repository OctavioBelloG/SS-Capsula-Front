import React, { useState, useEffect } from 'react';
import { ProcesoService } from '../api/imagenes';
import TablaGenerica from '../components/TablaGenerica';
import Modal from '../components/Modal';

const Procesos = () => {
  const [procesos, setProcesos] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newProceso, setNewProceso] = useState({ nombreProceso: '' });

  useEffect(() => {
    fetchProcesos();
  }, []);

  const fetchProcesos = async () => {
    try {
      const response = await ProcesoService.getAll();
      setProcesos(response.data);
    } catch (error) {
      console.error("Error al obtener procesos:", error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("¿Estás seguro de eliminar este proceso?")) {
      try {
        await ProcesoService.delete(id);
        fetchProcesos();
      } catch (error) {
        alert("Error al eliminar el proceso");
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await ProcesoService.create(newProceso);
      setIsModalOpen(false);
      setNewProceso({ nombreProceso: '' });
      fetchProcesos();
    } catch (error) {
      alert("Error al agregar el proceso");
    }
  };

  const columns = [
    { header: 'Nombre del Proceso', field: 'nombreProceso' },
    {
      header: 'Acciones',
      render: (row) => (
        <button className="btn-danger" onClick={() => handleDelete(row.idProceso)}>Eliminar</button>
      )
    }
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Procesos de Preprocesamiento</h1>
        <button className="btn-primary" onClick={() => setIsModalOpen(true)}>Agregar Proceso</button>
      </div>

      <TablaGenerica 
        columns={columns} 
        data={procesos} 
        emptyMessage="No hay procesos registrados" 
      />

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="Registrar Nuevo Proceso"
      >
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Nombre del Proceso</label>
            <input 
              type="text" 
              required 
              value={newProceso.nombreProceso}
              onChange={(e) => setNewProceso({ nombreProceso: e.target.value })}
            />
          </div>
          <button type="submit" className="btn-primary" style={{ width: '100%' }}>Guardar</button>
        </form>
      </Modal>
    </div>
  );
};

export default Procesos;
