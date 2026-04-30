import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

const GraficaMetricas = ({ data }) => {
  return (
    <div style={{ width: '100%', height: 400 }}>
      <ResponsiveContainer>
        <BarChart
          data={data}
          margin={{
            top: 20,
            right: 30,
            left: 20,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="nombreModelo" />
          <YAxis domain={[0, 1]} />
          <Tooltip />
          <Legend />
          <Bar dataKey="valorPrecision" name="Precisión" fill="#6B8F71" />
          <Bar dataKey="valorCobertura" name="Cobertura" fill="#4A7C59" />
          <Bar dataKey="valorEvaluacion" name="Evaluación (F1)" fill="#E8A838" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default GraficaMetricas;
