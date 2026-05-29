import React, { useContext, useState, useEffect } from 'react';
import { AppProvider, AppContext } from './context/AppContext';
import RoleSwitcher from './components/RoleSwitcher';
import CustomerApp from './components/CustomerApp';
import DeliveryBoyApp from './components/DeliveryBoyApp';
import AdminDashboard from './components/AdminDashboard';
import { Shirt } from 'lucide-react';

function AppContent() {
  const { currentUser, activeRole } = useContext(AppContext);
  const [showSplash, setShowSplash] = useState(true);

  // Trigger brief splash screen loading on initial login or startup
  useEffect(() => {
    if (currentUser) {
      setShowSplash(true);
      const timer = setTimeout(() => {
        setShowSplash(false);
      }, 1200);
      return () => clearTimeout(timer);
    }
  }, [currentUser]);

  // Render Splash loading screen
  const renderSplashScreen = () => {
    return (
      <div className="login-portal-bg">
        <div className="login-portal-card" style={{ maxWidth: '400px', textAlign: 'center', padding: '50px 30px' }}>
          <div className="splash-logo-container" style={{ margin: '0 auto 24px' }}>
            <Shirt size={48} style={{ transform: 'rotate(-15deg)' }} />
          </div>
          <h2 style={{ fontSize: '24px', fontWeight: '800', color: '#1E88E5', margin: '0' }}>My Drycleaner</h2>
          <p style={{ fontSize: '13px', color: '#64748B', marginTop: '6px' }}>Entering Workspace Interface...</p>
          
          <div className="splash-loading-bar" style={{ margin: '30px auto 0' }}>
            <div className="splash-loading-progress"></div>
          </div>
        </div>
      </div>
    );
  };

  if (!currentUser) {
    return (
      <div className="app-container">
        <CustomerApp />
        <RoleSwitcher />
      </div>
    );
  }

  if (showSplash) {
    return renderSplashScreen();
  }

  return (
    <div className="app-container">
      {activeRole === 'customer' && <CustomerApp />}
      {activeRole === 'delivery_boy' && <DeliveryBoyApp />}
      {activeRole === 'admin' && <AdminDashboard />}
      <RoleSwitcher />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
