import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginUser, registerUser } from '../services/api';
import { BrainCircuit } from 'lucide-react';
import '../App.css';

const Login = () => {
  const [isRegister, setIsRegister] = useState(false);
  const [formData, setFormData] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = isRegister 
        ? await registerUser(formData) 
        : await loginUser(formData);
      
      localStorage.setItem('token', data.token);
      navigate('/dashboard');
    } catch (error) {
      alert('Authentication Failed: ' + (error.response?.data?.msg || 'Error'));
    }
  };

  return (
    <div className="app-container" style={{justifyContent:'center', alignItems:'center'}}>
      <div className="setup-container" style={{maxWidth:'400px', marginTop:0}}>
        <div style={{textAlign:'center', marginBottom:'20px'}}>
          <BrainCircuit size={48} color="var(--brand-color)" />
          <h2 style={{marginTop:'10px'}}>EduTech Portal</h2>
        </div>
        
        <form onSubmit={handleSubmit} className="setup-form">
          <input 
            className="form-input" 
            type="email" 
            placeholder="Email Address"
            required
            onChange={(e) => setFormData({...formData, email: e.target.value})}
          />
          <input 
            className="form-input" 
            type="password" 
            placeholder="Password"
            required
            onChange={(e) => setFormData({...formData, password: e.target.value})}
          />
          <button className="btn-primary" style={{justifyContent:'center'}}>
            {isRegister ? 'Register & Start' : 'Login'}
          </button>
        </form>
        
        <p 
          style={{textAlign:'center', marginTop:'15px', cursor:'pointer', color:'var(--brand-color)'}}
          onClick={() => setIsRegister(!isRegister)}
        >
          {isRegister ? 'Already have an account? Login' : 'New student? Register'}
        </p>
      </div>
    </div>
  );
};

export default Login;