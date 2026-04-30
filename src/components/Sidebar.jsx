import React from 'react';
import { NavLink } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = () => {
  const sections = [
    {
      title: 'Gestión de Datos',
      links: [
        { path: '/pacientes', label: 'Pacientes' },
        { path: '/estudios', label: 'Estudios' },
        { path: '/videos', label: 'Videos' },
        { path: '/imagenes-originales', label: 'Imágenes Originales' },
        { path: '/etiquetado', label: 'Etiquetado' },
      ],
    },
    {
      title: 'Preprocesamiento',
      links: [
        { path: '/imagenes-preprocesadas', label: 'Imágenes Preprocesadas' },
        { path: '/comparador', label: 'Comparador' },
        { path: '/procesos', label: 'Procesos' },
      ],
    },
    {
      title: 'Análisis y Resultados',
      links: [
        { path: '/dashboard', label: 'Dashboard' },
        { path: '/modelos', label: 'Modelos' },
        { path: '/experimentos', label: 'Experimentos' },
        { path: '/detecciones', label: 'Detecciones' },
      ],
    },
    {
      title: 'Configuración',
      links: [
        { path: '/usuarios', label: 'Usuarios' },
        { path: '/tipos-lesion', label: 'Tipos de Lesión' },
      ],
    },
  ];

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2>SS Colonoscopia</h2>
      </div>
      <nav className="sidebar-nav">
        {sections.map((section, index) => (
          <div key={index} className="sidebar-section">
            <h3 className="section-title">{section.title}</h3>
            <ul>
              {section.links.map((link) => (
                <li key={link.path}>
                  <NavLink
                    to={link.path}
                    className={({ isActive }) => (isActive ? 'active' : '')}
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;
