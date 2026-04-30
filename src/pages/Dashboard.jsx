import React, { useState, useEffect } from 'react';
import ModeloService from '../api/modelos';
import MetricaService from '../api/metricas';
import GraficaMetricas from '../components/GraficaMetricas';
import TablaGenerica from '../components/TablaGenerica';

const Dashboard = () => {
  const [modelos, setModelos] = useState([]);
  const [metricas, setMetricas] = useState([]);
  const [stats, setStats] = useState({
    totalModelos: 0,
    avgPrecision: 0,
    avgCobertura: 0
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [modRes, metRes] = await Promise.all([
        ModeloService.getAll(),
        MetricaService.getAll()
      ]);
      
      const mods = modRes.data;
      const mets = metRes.data;
      
      setModelos(mods);
      setMetricas(mets);

      // Calculate stats
      const total = mods.length;
      const avgP = mets.length > 0 ? mets.reduce((acc, m) => acc + m.valorPrecision, 0) / mets.length : 0;
      const avgC = mets.length > 0 ? mets.reduce((acc, m) => acc + m.valorCobertura, 0) / mets.length : 0;

      setStats({
        totalModelos: total,
        avgPrecision: avgP.toFixed(2),
        avgCobertura: avgC.toFixed(2)
      });
    } catch (error) {
      console.error("Error al cargar dashboard:", error);
    }
  };

  // Prepare data for chart: join modelos and metricas
  const chartData = modelos.map(mod => {
    const met = metricas.find(m => m.modelo?.idModelo === mod.idModelo) || {};
    return {
      nombreModelo: mod.nombreModelo,
      valorPrecision: met.valorPrecision || 0,
      valorCobertura: met.valorCobertura || 0,
      valorEvaluacion: met.valorEvaluacion || 0
    };
  });

  // Ranking data
  const rankingData = [...chartData].sort((a, b) => b.valorEvaluacion - a.valorEvaluacion);

  const columns = [
    { header: 'Posición', render: (row, index) => index + 1 },
    { header: 'Modelo', field: 'nombreModelo' },
    { header: 'Evaluación (F1)', field: 'valorEvaluacion' },
    { header: 'Precisión', field: 'valorPrecision' },
    { header: 'Cobertura', field: 'valorCobertura' }
  ];

  return (
    <div>
      <h1>Dashboard de Análisis</h1>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '2rem' }}>
        <div className="card" style={{ textAlign: 'center' }}>
          <h4 style={{ color: '#666' }}>Total Modelos</h4>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--green-dark)' }}>{stats.totalModelos}</p>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <h4 style={{ color: '#666' }}>Promedio Precisión</h4>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--green-dark)' }}>{stats.avgPrecision}</p>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <h4 style={{ color: '#666' }}>Promedio Cobertura</h4>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--green-dark)' }}>{stats.avgCobertura}</p>
        </div>
      </div>

      <div className="card" style={{ marginBottom: '2rem' }}>
        <h3>Comparativa de Métricas por Modelo</h3>
        <GraficaMetricas data={chartData} />
      </div>

      <div className="card">
        <h3>Ranking de Modelos (por F1 Score)</h3>
        <TablaGenerica columns={columns} data={rankingData} />
      </div>
    </div>
  );
};

export default Dashboard;
