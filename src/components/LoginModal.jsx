import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { X, Shirt, Info } from 'lucide-react';

export default function LoginModal({ isOpen, onClose }) {
  const { loginWithEmail } = useContext(AppContext);
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('password123'); // default mock password
  const [fullName, setFullName] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');
    if (!email) {
      setErrorMsg('Please enter your email address.');
      return;
    }
    if (isSignUp && !fullName) {
      setErrorMsg('Please enter your full name.');
      return;
    }

    try {
      const res = loginWithEmail(email, password, isSignUp, fullName);
      if (res.success) {
        onClose();
      }
    } catch (err) {
      setErrorMsg(err.message || 'Authentication failed. Please try again.');
    }
  };

  const handleAutofill = (demoEmail, demoName = '') => {
    setEmail(demoEmail);
    setFullName(demoName);
    setIsSignUp(false);
    setErrorMsg('');
  };

  const demoAccounts = [
    { email: 'chief@mydrycleaner.com', label: 'Admin (Chief)', role: 'admin' },
    { email: 'rahul@mydrycleaner.com', label: 'Rider (Rahul Singh)', role: 'delivery_boy' },
    { email: 'priya@mydrycleaner.com', label: 'Customer (Priya Sharma)', role: 'customer' }
  ];

  return (
    <div className="modal-overlay" style={{ position: 'fixed', zIndex: 2000 }}>
      <div className="modal-content" style={{ maxWidth: '460px', padding: '32px' }} onClick={(e) => e.stopPropagation()}>
        
        {/* Header */}
        <div className="flex-between" style={{ marginBottom: '24px' }}>
          <div className="flex-row" style={{ gap: '8px' }}>
            <Shirt size={22} color="#1E88E5" />
            <h3 style={{ fontSize: '18px', fontWeight: '800', color: '#1E293B' }}>
              {isSignUp ? 'Create Account' : 'Account Login'}
            </h3>
          </div>
          <button 
            onClick={onClose} 
            style={{ border: 'none', background: 'none', cursor: 'pointer', color: '#64748B' }}
            title="Cancel"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          {isSignUp && (
            <div>
              <label style={{ fontSize: '11px', fontWeight: '700', color: '#64748B', display: 'block', marginBottom: '6px' }}>FULL NAME</label>
              <input 
                type="text" 
                placeholder="Rohan Kumar" 
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="form-input"
                required
              />
            </div>
          )}

          <div>
            <label style={{ fontSize: '11px', fontWeight: '700', color: '#64748B', display: 'block', marginBottom: '6px' }}>EMAIL ADDRESS</label>
            <input 
              type="email" 
              placeholder="name@mydrycleaner.com" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="form-input"
              required
            />
          </div>

          <div>
            <label style={{ fontSize: '11px', fontWeight: '700', color: '#64748B', display: 'block', marginBottom: '6px' }}>PASSWORD</label>
            <input 
              type="password" 
              placeholder="••••••••" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="form-input"
              required
            />
          </div>

          {errorMsg && (
            <div style={{ color: '#EF4444', fontSize: '12px', fontWeight: '600' }}>
              ⚠️ {errorMsg}
            </div>
          )}

          <button type="submit" className="btn btn-primary" style={{ marginTop: '6px' }}>
            {isSignUp ? 'Sign Up' : 'Log In'}
          </button>

          {/* Toggle */}
          <div style={{ textAlign: 'center', fontSize: '13px', color: '#64748B', marginTop: '4px' }}>
            {isSignUp ? 'Already have an account? ' : "Don't have an account? "}
            <button 
              type="button" 
              onClick={() => setIsSignUp(!isSignUp) || setErrorMsg('')}
              style={{ border: 'none', background: 'none', color: '#1E88E5', fontWeight: '700', cursor: 'pointer', fontFamily: 'inherit' }}
            >
              {isSignUp ? 'Log In' : 'Sign Up'}
            </button>
          </div>

        </form>

        {/* Demo Accounts List Autofill Section */}
        <div style={{ marginTop: '24px', borderTop: '1px solid #E2E8F0', paddingTop: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', fontWeight: '700', color: '#94A3B8', textTransform: 'uppercase', marginBottom: '10px' }}>
            <Info size={12} /> Click to Autofill Demo Accounts
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {demoAccounts.map(demo => (
              <button
                key={demo.email}
                type="button"
                onClick={() => handleAutofill(demo.email)}
                style={{
                  padding: '8px 12px',
                  background: '#F8FAFC',
                  border: '1px solid #E2E8F0',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  textAlign: 'left',
                  fontFamily: 'inherit',
                  fontSize: '12px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  transition: 'background 0.2s'
                }}
                className="autofill-btn"
              >
                <div>
                  <span style={{ fontWeight: '600', color: '#1E293B' }}>{demo.label}</span>
                  <div style={{ fontSize: '10px', color: '#64748B', marginTop: '1px' }}>{demo.email}</div>
                </div>
                <span style={{
                  fontSize: '9px',
                  fontWeight: '700',
                  textTransform: 'uppercase',
                  padding: '2px 6px',
                  borderRadius: '4px',
                  background: demo.role === 'admin' ? '#E2E8F0' : demo.role === 'delivery_boy' ? '#E0F2F1' : '#E3F2FD',
                  color: demo.role === 'admin' ? '#475569' : demo.role === 'delivery_boy' ? '#00A7A1' : '#1E88E5'
                }}>
                  {demo.role.replace('_', ' ')}
                </span>
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
