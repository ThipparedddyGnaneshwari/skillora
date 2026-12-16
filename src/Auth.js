import React, { useState } from 'react';
import { supabase } from './supabaseClient';
import './Auth.css';

const Auth = () => {
  const [view, setView] = useState('login'); // 'login', 'signup', 'forgot'
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleGoogleLogin = async () => {
    await supabase.auth.signInWithOAuth({ 
      provider: 'google',
      options: { redirectTo: window.location.origin }
    });
  };

  const handleEmailAuth = async (e) => {
    e.preventDefault();
    setLoading(true);
    if (view === 'signup') {
      const { error } = await supabase.auth.signUp({ email, password });
      if (error) alert(error.message);
      else alert('Success! Check your email for a confirmation link.');
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) alert(error.message);
    }
    setLoading(false);
  };

  return (
    <div className="auth-page-wrapper">
      <div className="auth-glow-1"></div>
      <div className="auth-glow-2"></div>
      
      <div className="auth-container">
        <div className="auth-left-text">
          <h1>
            {view === 'login' && "Welcome Back .!"}
            {view === 'signup' && "Roll the Carpet.!"}
            {view === 'forgot' && "No Worries.!!"}
          </h1>
          <button className="skip-btn" onClick={() => setView(view === 'login' ? 'signup' : 'login')}>
            {view === 'forgot' ? "Take me back.!" : "Skip the lag ?"}
          </button>
        </div>

        <div className="auth-form-card">
          <h2>
            {view === 'login' && "Login"}
            {view === 'signup' && "Signup"}
            {view === 'forgot' && "Forgot Password ?"}
          </h2>
          <p className="auth-subtext">
            {view === 'login' && "Glad you're back.!"}
            {view === 'signup' && "Just some details to get you in.!"}
            {view === 'forgot' && "Please enter your email"}
          </p>

          <form onSubmit={handleEmailAuth}>
            {view === 'signup' && <input type="text" placeholder="Username" className="auth-input" />}
            <input 
              type="email" 
              placeholder="Email / Phone" 
              className="auth-input" 
              required 
              onChange={(e) => setEmail(e.target.value)}
            />
            {view !== 'forgot' && (
              <input 
                type="password" 
                placeholder="Password" 
                className="auth-input" 
                required 
                onChange={(e) => setPassword(e.target.value)}
              />
            )}
            {view === 'signup' && <input type="password" placeholder="Confirm Password" className="auth-input" />}

            {view === 'login' && (
              <div className="form-utils">
                <label><input type="checkbox" /> Remember me</label>
                <span onClick={() => setView('forgot')}>Forgot password ?</span>
              </div>
            )}

            <button type="submit" className={`auth-main-btn ${view}`}>
              {loading ? "Processing..." : (view === 'login' ? "Login" : view === 'signup' ? "Signup" : "Reset Password")}
            </button>
          </form>

          {view !== 'forgot' && (
            <>
              <div className="auth-divider"><span>Or</span></div>
              <div className="social-login">
                <button onClick={handleGoogleLogin}><img src="https://img.icons8.com/color/48/google-logo.png" alt="G"/></button>
                <button><img src="https://img.icons8.com/ios-filled/50/ffffff/facebook-new.png" alt="F"/></button>
                <button><img src="https://img.icons8.com/ios-filled/50/ffffff/github.png" alt="GH"/></button>
              </div>
            </>
          )}

          <p className="auth-footer-link">
            {view === 'login' ? (
              <>Don't have an account? <span onClick={() => setView('signup')}>Signup</span></>
            ) : (
              <>Already Registered? <span onClick={() => setView('login')}>Login</span></>
            )}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Auth;