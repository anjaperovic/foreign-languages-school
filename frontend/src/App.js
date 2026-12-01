import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import StartPage from './pages/StartPage';
import LoginForm from './pages/LoginForm';
import KurseviPage from './pages/KurseviPage';
import JezikDetaljiPage from './pages/JezikDetaljiPage';
import RegistracijaPage from './pages/RegistracijaPage';
import KursDetailsPage from './pages/KursDetailsPage';
import VerifyPage from './pages/VerifyPage';
import Navbar from './components/Navbar';
import NoviUpisPage from './pages/NoviUpisPage';
import ProfesorDashboardPage from './pages/ProfesorDashboardPage';
import MojProfilPage from './pages/MojProfilPage';
import PregledStudenataPage from './pages/PregledStudenataPage';
import StudentProfilPage from './pages/StudentProfilPage';

import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <div className="App">
          <Routes>
            {/* JAVNE RUTE (Svako može da im pristupi) */}
            <Route path="/" element={<StartPage />} />
            <Route path="/login" element={<LoginForm />} />
            <Route path="/register" element={<RegistracijaPage />} />
            <Route path="/verify" element={<VerifyPage />} />
            <Route path="/kursevi" element={<KurseviPage />} />
            <Route path="/kursevi/:id" element={<KursDetailsPage />} />
            <Route path="/jezik/:jezikId" element={<JezikDetaljiPage />} />

            {/* RUTE SAMO ZA STUDENTE */}
            <Route 
              path="/novi-upis" 
              element={
                <ProtectedRoute dozvoljeneUloge={['STUDENT']}>
                  <NoviUpisPage />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/moj-profil" 
              element={
                <ProtectedRoute dozvoljeneUloge={['STUDENT']}>
                  <StudentProfilPage />
                </ProtectedRoute>
              } 
            />

            {/* RUTE SAMO ZA PROFESORE ILI ADMINE */}
            <Route 
              path="/profesor-panel" 
              element={
                <ProtectedRoute dozvoljeneUloge={['PROFESOR', 'ADMIN']}>
                  <ProfesorDashboardPage />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/profesor-profil" 
              element={
                <ProtectedRoute dozvoljeneUloge={['PROFESOR', 'ADMIN']}>
                  <MojProfilPage />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/pregled-studenata" 
              element={
                <ProtectedRoute dozvoljeneUloge={['PROFESOR', 'ADMIN']}>
                  <PregledStudenataPage />
                </ProtectedRoute>
              } 
            />

          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;