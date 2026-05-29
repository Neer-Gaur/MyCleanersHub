import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { User, Bike, Shield, Shirt, Sparkles, ChevronRight } from 'lucide-react';

export default function LoginPortal() {
  const { login, customers, deliveryBoys, admins } = useContext(AppContext);
  const [selectedRole, setSelectedRole] = useState('customer');

  const roleConfigs = {
    customer: {
      title: 'Customer Portal',
      description: 'Book pickup dates, select drycleaning items, pay via wallet/UPI, and track order laundry steps.',
      icon: User,
      color: '#1E88E5',
      accounts: customers
    },
    delivery_boy: {
      title: 'Rider Workspace',
      description: 'Pick up clothes, deliver processed clean wear, toggle online duties, and log delivery earnings.',
      icon: Bike,
      color: '#00A7A1',
      accounts: deliveryBoys
    },
    admin: {
      title: 'Admin Dashboard',
      description: 'Monitor total sales KPIs, assign delivery riders, modify catalog services, and view customers directory.',
      icon: Shield,
      color: '#434D5F',
      accounts: admins
    }
  };

  const activeConfig = roleConfigs[selectedRole];

  return (
    <div className="login-portal-bg">
      <div className="login-portal-card">
        
        {/* Brand Header */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{
            width: '64px',
            height: '64px',
            background: 'rgba(30, 136, 229, 0.08)',
            color: '#1E88E5',
            borderRadius: '16px',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '16px'
          }}>
            <Shirt size={32} style={{ transform: 'rotate(-10deg)' }} />
          </div>
          <h1 style={{ fontSize: '32px', fontWeight: '800', color: '#1E293B', letterSpacing: '-0.5px' }}>My Drycleaner</h1>
          <p style={{ fontSize: '14px', color: '#64748B', marginTop: '6px' }}>Clean Clothes, Happy You. Select a demo account below to begin testing.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '32px' }}>
          
          {/* Left Column: Select Interface Role */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <h4 style={{ fontSize: '12px', fontWeight: '700', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '6px' }}>
              Select Interface
            </h4>
            {Object.entries(roleConfigs).map(([key, config]) => {
              const Icon = config.icon;
              const isActive = selectedRole === key;
              return (
                <div
                  key={key}
                  onClick={() => setSelectedRole(key)}
                  className={`login-role-card ${isActive ? 'active' : ''}`}
                  style={{
                    borderColor: isActive ? config.color : '',
                    background: isActive ? `${config.color}08` : '',
                    textAlign: 'left',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '16px 20px'
                  }}
                >
                  <div style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '8px',
                    background: isActive ? config.color : '#F1F5F9',
                    color: isActive ? '#FFFFFF' : '#64748B',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <Icon size={20} />
                  </div>
                  <div>
                    <div style={{ fontSize: '14px', fontWeight: '700', color: isActive ? config.color : '#1E293B' }}>
                      {config.title}
                    </div>
                    <div style={{ fontSize: '11px', color: '#94A3B8', marginTop: '2px' }}>
                      {key === 'customer' ? '3 Demo Clients' : key === 'delivery_boy' ? '3 Riders' : '3 Admins'}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Prepopulated Accounts */}
          <div style={{ display: 'flex', flexDirection: 'column', background: '#F8FAFC', borderRadius: '16px', padding: '24px', border: '1px solid #E2E8F0' }}>
            <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#1E293B', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <activeConfig.icon size={20} color={activeConfig.color} />
              {activeConfig.title} Accounts
            </h3>
            <p style={{ fontSize: '13px', color: '#64748B', marginTop: '6px', marginBottom: '20px', lineHeight: '1.4' }}>
              {activeConfig.description}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {activeConfig.accounts.map(acc => (
                <div
                  key={acc.id}
                  onClick={() => login(selectedRole, acc)}
                  className="login-account-card"
                >
                  <div className="flex-row" style={{ gap: '14px' }}>
                    <div style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '50%',
                      background: activeConfig.color,
                      color: '#FFFFFF',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 'bold',
                      fontSize: '15px'
                    }}>
                      {acc.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <div style={{ fontSize: '14px', fontWeight: '700', color: '#1E293B' }}>{acc.name}</div>
                      <div style={{ fontSize: '11px', color: '#64748B', marginTop: '2px' }}>
                        {selectedRole === 'customer' && `Wallet: ₹${acc.balance.toFixed(2)} • ${acc.memberType}`}
                        {selectedRole === 'delivery_boy' && `Earnings: ₹${acc.earnings} • Status: ${acc.status}`}
                        {selectedRole === 'admin' && `${acc.email} • ${acc.role}`}
                      </div>
                    </div>
                  </div>
                  <button className="btn" style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', padding: '6px 12px', fontSize: '12px', color: activeConfig.color, fontWeight: '600', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    Login <ChevronRight size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
