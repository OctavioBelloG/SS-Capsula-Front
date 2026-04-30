import React, { useState, useEffect } from 'react';
import PacienteService from '../api/pacientes';
import TablaGenerica from '../components/TablaGenerica';
import Modal from '../components/Modal';
import EstadoVacio from '../components/EstadoVacio';

const Pacientes = () => {
  const [pacientes, setPacientes] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newPaciente, setNewPaciente] = useState({
    nombreCompleto: '',
    identificacionOficial: '',
    fechaNacimiento: ''
  });

  useEffect(() => {
    fetchPacientes();
  }, []);

  const fetchPacientes = async () => {
    try {
      const response = await PacienteService.getAll();
      setPacientes(response.data);
    } catch (error) {
      console.error("Error al obtener pacientes:", error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("¿Estás seguro de eliminar este paciente?")) {
      try {
        await PacienteService.delete(id);
        fetchPacientes();
      } catch (error) {
        alert("Error al eliminar el paciente");
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await PacienteService.create(newPaciente);
      setIsModalOpen(false);
      setNewPaciente({ nombreCompleto: '', identificacionOficial: '', fechaNacimiento: '' });
      fetchPacientes();
    } catch (error) {
      alert("Error al registrar el paciente");
    }
  };

  const columns = [
    { header: 'Nombre Completo', field: 'nombreCompleto' },
    { header: 'Identificación', field: 'identificacionOficial' },
    { header: 'Fecha de Nacimiento', field: 'fechaNacimiento' },
    {
      header: 'Acciones',
      render: (row) => (
        <button className="btn-danger" onClick={() => handleDelete(row.idPaciente)}>Eliminar</button>
      )
    }
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Pacientes</h1>
        <button className="btn-primary" onClick={() => setIsModalOpen(true)}>Registrar Paciente</button>
      </div>

      <TablaGenerica 
        columns={columns} 
        data={pacientes} 
        emptyMessage="No hay pacientes registrados" 
      />

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="Registrar Nuevo Paciente"
      >
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Nombre Completo</label>
            <input 
              type="text" 
              required 
              value={newPaciente.nombreCompleto}
              onChange={(e) => setNewPaciente({...newPaciente, nombreCompleto: e.target.value})}
            />
          </div>
          <div className="form-group">
            <label>Identificación</label>
            <input 
              type="text" 
              required 
              value={newPaciente.identificacionOficial}
              onChange={(e) => setNewPaciente({...newPaciente, identificacionOficial: e.target.value})}
            />
          </div>
          <div className="form-group">
            <label>Fecha de Nacimiento</label>
            <input 
              type="date" 
              required 
              value={newPaciente.fechaNacimiento}
              onChange={(e) => setNewPaciente({...newPaciente, fechaNacimiento: e.target.value})}
            />
          </div>
          <button type="submit" className="btn-primary" style={{ width: '100%' }}>Guardar</button>
        </form>
      </Modal>
    </div>
  );
};

export default Pacientes;
