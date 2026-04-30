import React, { useState, useEffect } from 'react';
import EstudioService from '../api/estudios';
import PacienteService from '../api/pacientes';
import TablaGenerica from '../components/TablaGenerica';
import Modal from '../components/Modal';

const Estudios = () => {
  const [estudios, setEstudios] = useState([]);
  const [pacientes, setPacientes] = useState([]);
  const [filterPaciente, setFilterPaciente] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newEstudio, setNewEstudio] = useState({
    fechaEstudio: '',
    medicoResponsable: '',
    paciente: { idPaciente: '' }
  });

  useEffect(() => {
    fetchEstudios();
    fetchPacientes();
  }, []);

  const fetchEstudios = async () => {
    try {
      const response = await EstudioService.getAll();
      setEstudios(response.data);
    } catch (error) {
      console.error("Error al obtener estudios:", error);
    }
  };

  const fetchPacientes = async () => {
    try {
      const response = await PacienteService.getAll();
      setPacientes(response.data);
    } catch (error) {
      console.error("Error al obtener pacientes:", error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("¿Estás seguro de eliminar este estudio?")) {
      try {
        await EstudioService.delete(id);
        fetchEstudios();
      } catch (error) {
        alert("Error al eliminar el estudio");
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await EstudioService.create(newEstudio);
      setIsModalOpen(false);
      setNewEstudio({ fechaEstudio: '', medicoResponsable: '', paciente: { idPaciente: '' } });
      fetchEstudios();
    } catch (error) {
      alert("Error al registrar el estudio");
    }
  };

  const filteredEstudios = filterPaciente 
    ? estudios.filter(e => e.paciente?.idPaciente === parseInt(filterPaciente))
    : estudios;

  const columns = [
    { header: 'Fecha', field: 'fechaEstudio' },
    { header: 'Médico Responsable', field: 'medicoResponsable' },
    { 
      header: 'Paciente', 
      render: (row) => row.paciente?.nombreCompleto || 'N/A' 
    },
    {
      header: 'Acciones',
      render: (row) => (
        <button className="btn-danger" onClick={() => handleDelete(row.idEstudio)}>Eliminar</button>
      )
    }
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Estudios</h1>
        <button className="btn-primary" onClick={() => setIsModalOpen(true)}>Nuevo Estudio</button>
      </div>

      <div className="form-group" style={{ maxWidth: '300px', margin: '1rem 0' }}>
        <label>Filtrar por Paciente</label>
        <select value={filterPaciente} onChange={(e) => setFilterPaciente(e.target.value)}>
          <option value="">Todos los pacientes</option>
          {pacientes.map(p => (
            <option key={p.idPaciente} value={p.idPaciente}>{p.nombreCompleto}</option>
          ))}
        </select>
      </div>

      <TablaGenerica 
        columns={columns} 
        data={filteredEstudios} 
        emptyMessage="No hay estudios registrados" 
      />

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="Registrar Nuevo Estudio"
      >
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Fecha del Estudio</label>
            <input 
              type="date" 
              required 
              value={newEstudio.fechaEstudio}
              onChange={(e) => setNewEstudio({...newEstudio, fechaEstudio: e.target.value})}
            />
          </div>
          <div className="form-group">
            <label>Médico Responsable</label>
            <input 
              type="text" 
              required 
              value={newEstudio.medicoResponsable}
              onChange={(e) => setNewEstudio({...newEstudio, medicoResponsable: e.target.value})}
            />
          </div>
          <div className="form-group">
            <label>Paciente</label>
            <select 
              required 
              value={newEstudio.paciente.idPaciente}
              onChange={(e) => setNewEstudio({...newEstudio, paciente: { idPaciente: e.target.value }})}
            >
              <option value="">Seleccionar paciente</option>
              {pacientes.map(p => (
                <option key={p.idPaciente} value={p.idPaciente}>{p.nombreCompleto}</option>
              ))}
            </select>
          </div>
          <button type="submit" className="btn-primary" style={{ width: '100%' }}>Guardar</button>
        </form>
      </Modal>
    </div>
  );
};

export default Estudios;
