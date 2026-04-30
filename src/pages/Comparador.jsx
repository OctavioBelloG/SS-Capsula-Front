import React, { useState, useEffect } from 'react';
import { ImagenOriginalService, ImagenPreprocesadaService, ProcesoService } from '../api/imagenes';
import EstadoVacio from '../components/EstadoVacio';

const Comparador = () => {
  const [originales, setOriginales] = useState([]);
  const [selectedOriginal, setSelectedOriginal] = useState(null);
  const [preprocesada, setPreprocesada] = useState(null);
  const [procesos, setProcesos] = useState([]);

  useEffect(() => {
    fetchOriginales();
  }, []);

  const fetchOriginales = async () => {
    try {
      const response = await ImagenOriginalService.getAll();
      setOriginales(response.data);
    } catch (error) {
      console.error("Error al obtener imágenes:", error);
    }
  };

  const handleOriginalSelect = async (id) => {
    if (!id) {
      setSelectedOriginal(null);
      setPreprocesada(null);
      setProcesos([]);
      return;
    }

    const original = originales.find(img => img.idImagen === parseInt(id));
    setSelectedOriginal(original);

    try {
      const preRes = await ImagenPreprocesadaService.getAll();
      const pre = preRes.data.find(img => img.imagenOriginal?.idImagen === original.idImagen);
      setPreprocesada(pre);

      if (pre) {
        const procRes = await ProcesoService.getImagenProcesos(pre.idPreprocesada);
        setProcesos(procRes.data);
      } else {
        setProcesos([]);
      }
    } catch (error) {
      console.error("Error al buscar versión preprocesada:", error);
    }
  };

  return (
    <div>
      <h1>Comparador de Imágenes</h1>

      <div className="form-group" style={{ maxWidth: '400px', marginBottom: '2rem' }}>
        <label>Seleccionar Imagen Original</label>
        <select onChange={(e) => handleOriginalSelect(e.target.value)}>
          <option value="">Seleccione una imagen...</option>
          {originales.map(img => (
            <option key={img.idImagen} value={img.idImagen}>
              ID #{img.idImagen} (Frame {img.frameNumero})
            </option>
          ))}
        </select>
      </div>

      {selectedOriginal ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
            <div className="card">
              <h3>Imagen Original</h3>
              <img src={selectedOriginal.rutaArchivo} alt="Original" style={{ width: '100%', borderRadius: '4px' }} />
            </div>
            <div className="card">
              <h3>Imagen Preprocesada</h3>
              {preprocesada ? (
                <img src={preprocesada.rutaMejorada} alt="Preprocesada" style={{ width: '100%', borderRadius: '4px' }} />
              ) : (
                <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f0f0f0', borderRadius: '4px' }}>
                  <p>Esta imagen aún no tiene versión preprocesada</p>
                </div>
              )}
            </div>
          </div>

          {preprocesada && (
            <div className="card">
              <h3>Procesos Aplicados</h3>
              {procesos.length > 0 ? (
                <ul>
                  {procesos.map((p, index) => (
                    <li key={index}>{p.proceso?.nombreProceso}</li>
                  ))}
                </ul>
              ) : (
                <p>No hay procesos registrados para esta imagen.</p>
              )}
            </div>
          )}
        </div>
      ) : (
        <EstadoVacio message="Seleccione una imagen original para comparar" />
      )}
    </div>
  );
};

export default Comparador;
