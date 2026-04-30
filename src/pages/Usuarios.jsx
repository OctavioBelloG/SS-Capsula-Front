import React, { useState, useEffect } from 'react';
import UsuarioService from '../api/usuarios';
import TablaGenerica from '../components/TablaGenerica';
import Modal from '../components/Modal';

const Usuarios = () => {
  const [usuarios, setUsuarios] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newUsuario, setNewUsuario] = useState({
    nombre: '',
    correo: '',
    rol: ''
  });

  useEffect(() => {
    fetchUsuarios();
  }, []);

  const fetchUsuarios = async () => {
    try {
      const response = await UsuarioService.getAll();
      setUsuarios(response.data);
    } catch (error) {
      console.error("Error al obtener usuarios:", error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("¿Estás seguro de eliminar este usuario?")) {
      try {
        await UsuarioService.delete(id);
        fetchUsuarios();
      } catch (error) {
        alert("Error al eliminar el usuario");
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await UsuarioService.create(newUsuario);
      setIsModalOpen(false);
      setNewUsuario({ nombre: '', correo: '', rol: '' });
      fetchUsuarios();
    } catch (error) {
      alert("Error al registrar el usuario");
    }
  };

  const columns = [
    { header: 'Nombre', field: 'nombre' },
    { header: 'Correo', field: 'correo' },
    { header: 'Rol', field: 'rol' },
    {
      header: 'Acciones',
      render: (row) => (
        <button className="btn-danger" onClick={() => handleDelete(row.idUsuario)}>Eliminar</button>
      )
    }
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Usuarios</h1>
        <button className="btn-primary" onClick={() => setIsModalOpen(true)}>Registrar Usuario</button>
      </div>

      <TablaGenerica 
        columns={columns} 
        data={usuarios} 
        emptyMessage="No hay usuarios registrados" 
      />

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="Registrar Nuevo Usuario"
      >
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Nombre</label>
            <input 
              type="text" 
              required 
              value={newUsuario.nombre}
              onChange={(e) => setNewUsuario({...newUsuario, nombre: e.target.value})}
            />
          </div>
          <div className="form-group">
            <label>Correo Electrónico</label>
            <input 
              type="email" 
              required 
              value={newUsuario.correo}
              onChange={(e) => setNewUsuario({...newUsuario, correo: e.target.value})}
            />
          </div>
          <div className="form-group">
            <label>Rol</label>
            <select 
              required 
              value={newUsuario.rol}
              onChange={(e) => setNewUsuario({...newUsuario, rol: e.target.value})}
            >
              <option value="">Seleccionar rol...</option>
              <option value="Administrador">Administrador</option>
              <option value="Médico">Médico</option>
              <option value="Analista">Analista</option>
            </select>
          </div>
          <button type="submit" className="btn-primary" style={{ width: '100%' }}>Guardar</button>
        </form>
      </Modal>
    </div>
  );
};

export default Usuarios;
