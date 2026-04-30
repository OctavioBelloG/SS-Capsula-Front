import React from 'react';
import EstadoVacio from './EstadoVacio';

const TablaGenerica = ({ columns, data, emptyMessage = "No hay datos disponibles" }) => {
  if (!data || data.length === 0) {
    return <EstadoVacio message={emptyMessage} />;
  }

  return (
    <div className="table-responsive">
      <table>
        <thead>
          <tr>
            {columns.map((col, index) => (
              <th key={index}>{col.header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {columns.map((col, colIndex) => (
                <td key={colIndex}>
                  {col.render ? col.render(row) : row[col.field]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TablaGenerica;
