import React, { useState } from 'react';
import './App.css';
import Login from './login';
import Dashboard from './dashboard';
import PatientAnalysis from './analysis';

function App() {
  const [user, setUser] = useState(null);
  const [currentPatient, setCurrentPatient] = useState(null);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPatient(null);
  };

  const handlePatientSelect = (patient) => {
    setCurrentPatient(patient);
  };

  const handleBackToDashboard = () => {
    setCurrentPatient(null);
  };

  return (
    <div className="App">
      {!user ? (
        <Login onLogin={handleLogin} />
      ) : currentPatient ? (
        <PatientAnalysis 
          patient={currentPatient}
          onBack={handleBackToDashboard}
        />
      ) : (
        <Dashboard 
          user={user}
          onLogout={handleLogout}
          onPatientSelect={handlePatientSelect}
        />
      )}
    </div>
  );
}

export default App;