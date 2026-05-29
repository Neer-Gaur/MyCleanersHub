import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { User, Shield, Bike, RotateCcw, HelpCircle } from 'lucide-react';

export default function RoleSwitcher() {
  const { activeRole, login, customers, deliveryBoys, admins, resetAllData } = useContext(AppContext);
  const [isOpen, setIsOpen] = useState(false);

  const roles = [
    { id: 'customer', name: 'Customer Simulator', icon: User, color: '#1E88E5' },
    { id: 'delivery_boy', name: 'Delivery Boy App', icon: Bike, color: '#00A7A1' },
    { id: 'admin', name: 'Admin Dashboard', icon: Shield, color: '#434D5F' }
  ];

  return (
    <div className="role-switcher-container">
      {isOpen && (
        <div className="role-switcher-menu">
          <div style={{ padding: '8px 12px', fontSize: '11px', fontWeight: 'bold', color: '#94A3B8', borderBottom: '1px solid #E2E8F0', marginBottom: '4px' }}>
            SELECT INTERFACE ROLE
          </div>
          {roles.map(role => {
            const Icon = role.icon;
            return (
              <button
                key={role.id}
                className={activeRole === role.id ? 'active' : ''}
                onClick={() => {
                  const defaultAcc = role.id === 'customer' 
                    ? customers[0] 
                    : role.id === 'delivery_boy' 
                    ? deliveryBoys[0] 
                    : admins[0];
                  login(role.id, defaultAcc);
                  setIsOpen(false);
                }}
              >
                <Icon size={16} color={activeRole === role.id ? role.color : '#64748B'} />
                <span>{role.name}</span>
              </button>
            );
          })}
          <div style={{ height: '1px', background: '#E2E8F0', margin: '4px 0' }}></div>
          <button
            onClick={() => {
              if (window.confirm('Reset all transaction, orders, and services data back to default?')) {
                resetAllData();
                setIsOpen(false);
              }
            }}
            style={{ color: '#EF4444' }}
          >
            <RotateCcw size={16} />
            <span>Reset Database</span>
          </button>
        </div>
      )}
      <button 
        className="role-switcher-btn" 
        onClick={() => setIsOpen(!isOpen)}
        title="Switch Roles"
        style={{
          backgroundColor: activeRole === 'customer' ? '#1E88E5' : activeRole === 'delivery_boy' ? '#00A7A1' : '#434D5F'
        }}
      >
        <RotateCcw size={24} style={{ transform: isOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.3s ease' }} />
      </button>
    </div>
  );
}
