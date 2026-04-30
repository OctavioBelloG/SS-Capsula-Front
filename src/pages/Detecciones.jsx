import React, { useState, useEffect } from 'react';
import DeteccionService from '../api/detecciones';
import ModeloService from '../api/modelos';
import TablaGenerica from '../components/TablaGenerica';
import Badge from '../components/Badge';

const Detecciones = () => {
  const [detecciones, setDetecciones] = useState([]);
  const [modelos, setModelos] = useState([]);
  const [filterModelo, setFilterModelo] = useState('');

  useEffect(() => {
    fetchDetecciones();
    fetchModelos();
  }, []);

  const fetchDetecciones = async () => {
    try {
      const response = await DeteccionService.getAll();
      setDetecciones(response.data);
    } catch (error) {
      console.error("Error al obtener detecciones:", error);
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
    if (window.confirm("¿Estás seguro de eliminar esta detección?")) {
      try {
        await DeteccionService.delete(id);
        fetchDetecciones();
      } catch (error) {
        alert("Error al eliminar la detección");
      }
    }
  };

  const filteredDetecciones = filterModelo 
    ? detecciones.filter(d => d.modelo?.idModelo === parseInt(filterModelo))
    : detecciones;

  const renderConfianza = (confianza) => {
    if (confianza >= 0.8) return <Badge text="Alta" color="green" />;
    if (confianza >= 0.5) return <Badge text="Media" color="yellow" />;
    return <Badge text="Baja" color="red" />;
  };

  const columns = [
    { 
      header: 'Imagen Preprocesada', 
      render: (row) => row.imagenPreprocesada ? `ID #${row.imagenPreprocesada.idPreprocesada}` : 'N/A' 
    },
    { header: 'Modelo', render: (row) => row.modelo?.nombreModelo },
    { header: 'Tipo de Lesión', render: (row) => row.lesion?.nombreLesion },
    { 
      header: 'Confianza', 
      render: (row) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          {row.confianza} {renderConfianza(row.confianza)}
        </div>
      )
    },
    { header: 'Coordenadas', field: 'coordenadas' },
    {
      header: 'Acciones',
      render: (row) => (
        <button className="btn-danger" onClick={() => handleDelete(row.idDeteccion)}>Eliminar</button>
      )
    }
  ];

  return (
    <div>
      <h1>Detecciones</h1>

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
        data={filteredDetecciones} 
        emptyMessage="No hay detecciones registradas" 
      />
    </div>
  );
};

export default Detecciones;
