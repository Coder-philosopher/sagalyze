import React, { useState } from 'react';

const Login = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    userType: 'doctor'
  });

  // Hardcoded users for demo
  const demoUsers = {
    doctor: { email: 'doc@skin.com', password: 'doc123', name: 'Dr. Smith', userType: 'doctor' },
    patient: { email: 'patient@skin.com', password: 'patient123', name: 'John Doe', userType: 'patient' }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (isLogin) {
      // Demo login - check against hardcoded users
      const user = Object.values(demoUsers).find(
        u => u.email === formData.email && u.password === formData.password
      );
      
      if (user) {
        onLogin(user);
      } else {
        alert('Invalid credentials. Try: doc@skin.com/doc123 or patient@skin.com/patient123');
      }
    } else {
      // Demo signup
      const newUser = {
        ...formData,
        id: Date.now()
      };
      onLogin(newUser);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>🧬 SAGAlyze</h1>
        <p>Smart Dermatology Assistant</p>
        
        <form onSubmit={handleSubmit} className="login-form">
          {!isLogin && (
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="form-input"
            />
          )}
          
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
            className="form-input"
          />
          
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
            className="form-input"
          />
          
          {!isLogin && (
            <select 
              name="userType" 
              value={formData.userType}
              onChange={handleChange}
              className="form-input"
            >
              <option value="doctor">Doctor</option>
              <option value="patient">Patient</option>
            </select>
          )}

          <button type="submit" className="btn-primary">
            {isLogin ? 'Login' : 'Sign Up'}
          </button>
        </form>

        <p className="toggle-text">
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <span 
            className="toggle-link"
            onClick={() => setIsLogin(!isLogin)}
          >
            {isLogin ? 'Sign Up' : 'Login'}
          </span>
        </p>

        <div className="demo-credentials">
          <h4>Demo Credentials:</h4>
          <p>Doctor: doc@skin.com / doc123</p>
          <p>Patient: patient@skin.com / patient123</p>
        </div>
      </div>
    </div>
  );
};

export default Login;