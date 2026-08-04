import React from 'react';
import { Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import AdminDashboard from './pages/AdminDashboard';
import MedicalPortal from './pages/MedicalPortal';
import PatientDashboard from './pages/PatientDashboard';
import AgencyDashboard from './pages/AgencyDashboard';
import DriverApp from './pages/DriverApp';

export function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="/medico" element={<MedicalPortal />} />
      <Route path="/paciente" element={<PatientDashboard />} />
      <Route path="/agencia" element={<AgencyDashboard />} />
      <Route path="/chofer" element={<DriverApp />} />
    </Routes>
  );
}

export default App;
