import React, { useState } from 'react';
import './App.css';

const App = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [isSignedUp, setIsSignedUp] = useState(false);


  const handleSignUp = (e) => {
    e.preventDefault();
    //it will use  handle backend logic here.

    console.log('Email:', email);
    console.log('Password:', password);

    setMessage('Sign-up successful! Check the console for data.');
    setIsSignedUp(true);

    setEmail('');
    setPassword('');
  };

  return (
    <div className="app-container">
      <div className="form-container">
        <h1 className="form-title">Sign Up</h1>
        {isSignedUp ? (
          <div className="text-center">
            <p className="form-message success-message">Sign-up successful!</p>
            <p className="form-message">You can check the browser console for the form data.</p>
          </div>
        ) : (
          <form onSubmit={handleSignUp}>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              required
              className="form-input"
            />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              required
              className="form-input"
            />
            <button
              type="submit"
              className="form-button"
            >
              Sign Up
            </button>
            {message && <p className={`form-message`}>{message}</p>}
          </form>
        )}
      </div>
    </div>
  );
};

export default App;
