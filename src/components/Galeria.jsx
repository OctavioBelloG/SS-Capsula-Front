import React from 'react';
import EstadoVacio from './EstadoVacio';

const Galeria = ({ items, renderCard, emptyMessage = "No hay imágenes registradas" }) => {
  if (!items || items.length === 0) {
    return <EstadoVacio message={emptyMessage} />;
  }

  return (
    <div className="grid-gallery">
      {items.map((item, index) => (
        <div key={index} className="image-card card">
          {renderCard(item)}
        </div>
      ))}
    </div>
  );
};

export default Galeria;
