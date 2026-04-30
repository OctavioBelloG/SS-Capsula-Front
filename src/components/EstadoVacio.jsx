import React from 'react';

const EstadoVacio = ({ message }) => {
  return (
    <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
      <p style={{ color: '#666', fontSize: '1.1rem' }}>{message}</p>
    </div>
  );
};

export default EstadoVacio;
