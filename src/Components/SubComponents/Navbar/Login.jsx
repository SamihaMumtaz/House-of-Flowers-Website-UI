import React, { useState } from 'react';
import logo from '../../../assets/images/Navbar/logo.png';
import { Link, useNavigate } from 'react-router-dom'; 
import Button from '../../../Utility/Button';

const Login = () => {
  const [email, setEmail] = useState('');
  const [step, setStep] = useState(1);
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate(); 

  const handleLogin = (e) => {
    e.preventDefault();
    if (email) {
      setStep(2);
      setError('');
    } else {
      setError('Please enter a valid email.');
    }
  };

  const handleCodeSubmit = (e) => {
    e.preventDefault();
    if (code.length === 6) {
      console.log('Code:', code);
      setError('');
      navigate('/dashboard'); 
    } else {
      setError('Please enter a valid 6-digit code.');
    }
  };

  const handleCodeChange = (e) => {
    const value = e.target.value;
    if (/^\d{0,6}$/.test(value)) {
      setCode(value);
    }
  };

  const handleReset = () => {
    setEmail('');
    setStep(1);
    setCode('');
    setError('');
  };

  return (
    <div className="login-container">
      <div className="login">
        <Link to="/"><img src={logo} alt="logo" /></Link>

        {step === 1 ? (
          <>
            <h3>Log in</h3>
            <p>Enter your email and we'll send you a login code</p>
            <form onSubmit={handleLogin}>
              <div className="input-group">
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="Email"
                />
              </div>
              <Button type="submit" text="Continue" />
            </form>
            {error && <p className="error-text">{error}</p>}
          </>
        ) : (
          <>
            <h3>Enter Code</h3>
            <p>Sent to {email}</p>
            <form onSubmit={handleCodeSubmit}>
              <div className="input-group">
                <input
                  type="text"
                  id="code"
                  value={code}
                  onChange={handleCodeChange}
                  required
                  placeholder="Enter 6-digit Code"
                  maxLength="6"
                />
              </div>
              <Button type="submit" text="Submit" />
            </form>
            {error && <p className="error-text">{error}</p>}
            <p className="reset-text" onClick={handleReset}>
              Log in with a different email
            </p>
          </>
        )}

        <Link to="/privacy" className="privacy-link">Privacy</Link>
      </div>
    </div>
  );
};

export default Login;
