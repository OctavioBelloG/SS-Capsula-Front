import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Pacientes from './pages/Pacientes';
import Estudios from './pages/Estudios';
import Videos from './pages/Videos';
import ImagenesOriginales from './pages/ImagenesOriginales';
import Etiquetado from './pages/Etiquetado';
import ImagenesPreprocesadas from './pages/ImagenesPreprocesadas';
import Comparador from './pages/Comparador';
import Procesos from './pages/Procesos';
import Dashboard from './pages/Dashboard';
import Modelos from './pages/Modelos';
import Experimentos from './pages/Experimentos';
import Detecciones from './pages/Detecciones';
import Usuarios from './pages/Usuarios';
import TiposLesion from './pages/TiposLesion';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Sidebar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" />} />
            <Route path="/pacientes" element={<Pacientes />} />
            <Route path="/estudios" element={<Estudios />} />
            <Route path="/videos" element={<Videos />} />
            <Route path="/imagenes-originales" element={<ImagenesOriginales />} />
            <Route path="/etiquetado" element={<Etiquetado />} />
            <Route path="/imagenes-preprocesadas" element={<ImagenesPreprocesadas />} />
            <Route path="/comparador" element={<Comparador />} />
            <Route path="/procesos" element={<Procesos />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/modelos" element={<Modelos />} />
            <Route path="/experimentos" element={<Experimentos />} />
            <Route path="/detecciones" element={<Detecciones />} />
            <Route path="/usuarios" element={<Usuarios />} />
            <Route path="/tipos-lesion" element={<TiposLesion />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
