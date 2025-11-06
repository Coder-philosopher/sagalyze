import React from 'react';

const Dashboard = ({ user, onLogout, onPatientSelect }) => {
  // Hardcoded patient data
  const patients = [
    {
      id: 1,
      name: 'John Doe',
      age: 28,
      condition: 'Acne Vulgaris',
      skinTone: 'Fitzpatrick IV',
      lastVisit: '2024-02-01',
      status: 'improving',
      image: '/sample.jpg'
    },
    {
      id: 2,
      name: 'Jane Smith',
      age: 35,
      condition: 'Eczema',
      skinTone: 'Fitzpatrick III',
      lastVisit: '2024-01-28',
      status: 'stable',
      image: '/sample.jpg'
    },
    {
      id: 3,
      name: 'Mike Johnson',
      age: 42,
      condition: 'Psoriasis',
      skinTone: 'Fitzpatrick V',
      lastVisit: '2024-01-25',
      status: 'worsening',
      image: '/sample.jpg'
    }
  ];

  const patientProgress = [
    {
      patientName: 'John Doe',
      condition: 'Acne Treatment',
      improvement: '34%',
      lastUpdate: '2024-02-01',
      clinicianNote: 'Good progress observed. Continue treatment.'
    }
  ];

  return (
    <div className="dashboard">
      {/* Header */}
      <div className="dashboard-header">
        <div>
          <h1>Welcome, {user.name} 👋</h1>
          <p>{user.userType === 'doctor' ? 'Clinician Dashboard' : 'Patient Portal'}</p>
        </div>
        <button onClick={onLogout} className="btn-logout">
          Logout
        </button>
      </div>

      {user.userType === 'doctor' ? (
        /* Doctor View */
        <div className="dashboard-content">
          <div className="section">
            <h2>My Patients</h2>
            <div className="patients-grid">
              {patients.map(patient => (
                <div key={patient.id} className="patient-card">
                  <div className="patient-info">
                    <h3>{patient.name}</h3>
                    <p>Age: {patient.age} | {patient.condition}</p>
                    <p>Skin Tone: {patient.skinTone}</p>
                    <p>Last Visit: {patient.lastVisit}</p>
                    <span className={`status-badge ${patient.status}`}>
                      {patient.status}
                    </span>
                  </div>
                  <button 
                    onClick={() => onPatientSelect(patient)}
                    className="btn-primary"
                  >
                    Analyze
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* Patient View */
        <div className="dashboard-content">
          <div className="section">
            <h2>My Treatment Progress</h2>
            {patientProgress.map((progress, index) => (
              <div key={index} className="progress-card">
                <h3>Treatment: {progress.condition}</h3>
                <div className="improvement-badge">
                  Overall Improvement: {progress.improvement}
                </div>
                <div className="progress-info">
                  <p><strong>Last Update:</strong> {progress.lastUpdate}</p>
                  <p><strong>Clinician Note:</strong> {progress.clinicianNote}</p>
                </div>
                <button className="btn-primary">
                  View Detailed Progress
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;