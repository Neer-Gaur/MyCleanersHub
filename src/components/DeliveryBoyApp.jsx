import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { 
  Bike, 
  DollarSign, 
  CheckCircle2, 
  User, 
  Phone, 
  MapPin, 
  ClipboardCheck, 
  Play, 
  ArrowRight, 
  Award,
  LogOut,
  Shirt,
  Layers,
  Map
} from 'lucide-react';

export default function DeliveryBoyApp() {
  const { currentUser, logout, orders, deliveryBoys, updateOrderStatus, assignDeliveryBoy } = useContext(AppContext);
  
  // Connect simulation driver session. Rahul Singh is preloaded.
  const activeDriverName = currentUser ? currentUser.name : 'Rahul Singh';
  const driverData = deliveryBoys.find(b => b.name === activeDriverName) || {
    name: activeDriverName,
    phone: '+91 9876543211',
    status: 'Active',
    earnings: 450
  };

  // Nav links: 'tasks', 'earnings', 'profile'
  const [activeTab, setActiveTab] = useState('tasks');
  // Task filter: 'new', 'progress', 'completed'
  const [taskFilter, setTaskFilter] = useState('new');
  const [isOnline, setIsOnline] = useState(driverData.status === 'Active');

  // Filter orders for active logged in delivery executive
  const driverOrders = orders.filter(o => o.deliveryBoy === activeDriverName);
  
  // Unassigned orders which are pending pickup
  const unassignedPending = orders.filter(o => !o.deliveryBoy && o.status === 'Pending');

  // New Orders = assigned orders + unassigned orders
  const newTasks = [
    ...driverOrders.filter(o => o.status === 'Assigned'),
    ...unassignedPending
  ];

  const activeTasks = driverOrders.filter(o => 
    ['Picked Up', 'In Process', 'Out for Delivery'].includes(o.status)
  );

  const completedTasks = driverOrders.filter(o => o.status === 'Delivered');

  const renderTabContent = () => {
    switch (activeTab) {
      case 'tasks':
        return (
          <div className="animate-fade-in-up" style={{ display: 'grid', gridTemplateColumns: '1fr 3fr', gap: '24px', alignItems: 'start' }}>
            
            {/* Sidebar Stats and Controls */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              
              {/* Rider Status block */}
              <div className="web-card">
                <div className="flex-between" style={{ marginBottom: '14px' }}>
                  <span style={{ fontSize: '12px', fontWeight: '700', color: '#64748B' }}>DUTY STATUS</span>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: isOnline ? '#22C55E' : '#94A3B8' }}></div>
                </div>

                <div className="flex-between">
                  <div style={{ fontSize: '15px', fontWeight: '700', color: '#1E293B' }}>
                    {isOnline ? 'Active On Duty' : 'Offline'}
                  </div>
                  <button 
                    onClick={() => setIsOnline(!isOnline)}
                    className="btn"
                    style={{
                      background: isOnline ? '#FEE2E2' : '#DCFCE7',
                      color: isOnline ? '#EF4444' : '#15803D',
                      padding: '6px 12px',
                      fontSize: '11px',
                      borderRadius: '8px'
                    }}
                  >
                    {isOnline ? 'Go Offline' : 'Go Online'}
                  </button>
                </div>
              </div>

              {/* Statistics */}
              <div className="web-card">
                <h4 style={{ fontSize: '11px', fontWeight: '700', color: '#64748B', textTransform: 'uppercase', marginBottom: '16px' }}>PERFORMANCE TODAY</h4>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <div className="flex-between">
                    <span style={{ fontSize: '13px', color: '#64748B' }}>Deliveries Completed</span>
                    <span style={{ fontSize: '15px', fontWeight: '700', color: '#1E293B' }}>{completedTasks.length}</span>
                  </div>
                  <div className="flex-between">
                    <span style={{ fontSize: '13px', color: '#64748B' }}>Rider Commission</span>
                    <span style={{ fontSize: '15px', fontWeight: '700', color: '#00A7A1' }}>₹{completedTasks.length * 50}</span>
                  </div>
                  <div className="flex-between">
                    <span style={{ fontSize: '13px', color: '#64748B' }}>Active Queue</span>
                    <span style={{ fontSize: '15px', fontWeight: '700', color: '#FB8C00' }}>{activeTasks.length} tasks</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Main Task Pipeline */}
            <div className="web-card">
              <div className="flex-between" style={{ borderBottom: '1px solid #E2E8F0', paddingBottom: '16px', marginBottom: '20px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#1E293B' }}>Delivery Pipeline Tasks</h3>
                
                <div style={{ display: 'flex', background: '#F1F5F9', padding: '3px', borderRadius: '8px' }}>
                  {[
                    { id: 'new', label: 'New Pickups', count: newTasks.length },
                    { id: 'progress', label: 'In Progress', count: activeTasks.length },
                    { id: 'completed', label: 'Completed', count: completedTasks.length }
                  ].map(tab => (
                    <button
                      key={tab.id}
                      onClick={() => setTaskFilter(tab.id)}
                      style={{
                        padding: '6px 12px',
                        border: 'none',
                        background: taskFilter === tab.id ? '#FFFFFF' : 'transparent',
                        color: taskFilter === tab.id ? '#00A7A1' : '#64748B',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontWeight: '600',
                        fontSize: '11px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        transition: 'all 0.2s'
                      }}
                    >
                      <span>{tab.label}</span>
                      <span style={{
                        fontSize: '9px',
                        background: taskFilter === tab.id ? '#E0F2F1' : '#CBD5E1',
                        color: taskFilter === tab.id ? '#00A7A1' : '#475569',
                        padding: '1px 6px',
                        borderRadius: '10px'
                      }}>{tab.count}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Tasks List Table */}
              {taskFilter === 'new' && (
                <div>
                  {newTasks.length > 0 ? (
                    <table className="admin-table">
                      <thead>
                        <tr>
                          <th>ORDER ID</th>
                          <th>CUSTOMER NAME</th>
                          <th>PICKUP ADDRESS</th>
                          <th>INSTRUCTIONS</th>
                          <th>STATUS</th>
                          <th>ACTION</th>
                        </tr>
                      </thead>
                      <tbody>
                        {newTasks.map(order => (
                          <tr key={order.id}>
                            <td style={{ fontWeight: '700' }}>#{order.id}</td>
                            <td style={{ fontWeight: '600' }}>{order.customerName}</td>
                            <td style={{ fontSize: '12px', color: '#64748B', maxWidth: '240px' }}>
                              📍 {order.address}
                            </td>
                            <td style={{ fontSize: '11px', color: '#FB8C00', maxWidth: '200px' }}>
                              {order.instructions ? `💡 ${order.instructions}` : 'None'}
                            </td>
                            <td>
                              <span className={`badge badge-${(order.status || 'Pending').toLowerCase().replace(/\s+/g, '')}`}>
                                {order.status || 'Pending'}
                              </span>
                            </td>
                            <td>
                              <button
                                onClick={() => {
                                  if (!order.deliveryBoy) {
                                    assignDeliveryBoy(order.id, activeDriverName);
                                  }
                                  updateOrderStatus(order.id, 'Picked Up');
                                  setTaskFilter('progress');
                                }}
                                className="btn btn-secondary"
                                style={{ padding: '6px 12px', fontSize: '12px' }}
                              >
                                <Play size={12} /> Pickup Clothes
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  ) : (
                    <div style={{ textAlignment: 'center', padding: '40px', color: '#64748B' }}>
                      No new pick-ups currently available.
                    </div>
                  )}
                </div>
              )}

              {taskFilter === 'progress' && (
                <div>
                  {activeTasks.length > 0 ? (
                    <table className="admin-table">
                      <thead>
                        <tr>
                          <th>ORDER ID</th>
                          <th>CUSTOMER NAME</th>
                          <th>DELIVERY ADDRESS</th>
                          <th>CURRENT STEP</th>
                          <th>INSTRUCTIONS</th>
                          <th>ACTIONS</th>
                        </tr>
                      </thead>
                      <tbody>
                        {activeTasks.map(order => (
                          <tr key={order.id}>
                            <td style={{ fontWeight: '700' }}>#{order.id}</td>
                            <td style={{ fontWeight: '600' }}>{order.customerName}</td>
                            <td style={{ fontSize: '12px', color: '#64748B', maxWidth: '240px' }}>
                              📍 {order.address}
                            </td>
                            <td>
                              <span className={`badge badge-${(order.status || 'Pending').toLowerCase().replace(/\s+/g, '')}`}>
                                {order.status || 'Pending'}
                              </span>
                            </td>
                            <td style={{ fontSize: '11px', color: '#FB8C00' }}>
                              {order.instructions ? `💡 ${order.instructions}` : 'None'}
                            </td>
                            <td>
                              {order.status === 'Picked Up' && (
                                <button 
                                  onClick={() => updateOrderStatus(order.id, 'In Process')}
                                  className="btn btn-primary"
                                  style={{ padding: '6px 12px', fontSize: '12px', background: '#8E24AA' }}
                                >
                                  <ClipboardCheck size={12} /> Send to Factory (In Process)
                                </button>
                              )}

                              {order.status === 'In Process' && (
                                <button 
                                  onClick={() => updateOrderStatus(order.id, 'Out for Delivery')}
                                  className="btn"
                                  style={{ padding: '6px 12px', fontSize: '12px', background: '#FB8C00', color: '#FFFFFF' }}
                                >
                                  <Bike size={12} /> Out for Delivery
                                </button>
                              )}

                              {order.status === 'Out for Delivery' && (
                                <button 
                                  onClick={() => {
                                    updateOrderStatus(order.id, 'Delivered');
                                    setTaskFilter('completed');
                                  }}
                                  className="btn btn-secondary"
                                  style={{ padding: '6px 12px', fontSize: '12px' }}
                                >
                                  <CheckCircle2 size={12} /> Mark as Delivered
                                </button>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  ) : (
                    <div style={{ textAlignment: 'center', padding: '40px', color: '#64748B' }}>
                      No active orders in progress.
                    </div>
                  )}
                </div>
              )}

              {taskFilter === 'completed' && (
                <div>
                  {completedTasks.length > 0 ? (
                    <table className="admin-table">
                      <thead>
                        <tr>
                          <th>ORDER ID</th>
                          <th>CUSTOMER NAME</th>
                          <th>ADDRESS</th>
                          <th>BILLING DETAILS</th>
                          <th>DELIVERY STATUS</th>
                          <th>BONUS COMMISSION</th>
                        </tr>
                      </thead>
                      <tbody>
                        {completedTasks.map(order => (
                          <tr key={order.id} style={{ opacity: 0.85 }}>
                            <td style={{ fontWeight: '700' }}>#{order.id}</td>
                            <td style={{ fontWeight: '600' }}>{order.customerName}</td>
                            <td style={{ fontSize: '12px', color: '#64748B' }}>{order.address}</td>
                            <td>₹{order.total} ({order.paymentMethod})</td>
                            <td>
                              <span className="badge badge-completed">Delivered</span>
                            </td>
                            <td style={{ fontWeight: '700', color: '#22C55E' }}>+₹50.00 Commission</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  ) : (
                    <div style={{ textAlignment: 'center', padding: '40px', color: '#64748B' }}>
                      No completed deliveries recorded.
                    </div>
                  )}
                </div>
              )}

            </div>

          </div>
        );

      case 'earnings':
        return (
          <div className="animate-fade-in-up" style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '24px', alignItems: 'start' }}>
            {/* Earnings balance card */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div className="wallet-web-balance" style={{ background: 'linear-gradient(135deg, #00A7A1 0%, #00796B 100%)' }}>
                <span style={{ fontSize: '12px', opacity: 0.8, textTransform: 'uppercase' }}>CUMULATIVE EARNINGS</span>
                <h1 style={{ fontSize: '36px', fontWeight: '800', color: '#FFFFFF', margin: '8px 0 16px' }}>₹{completedTasks.length * 50 + 450}</h1>
                <div style={{ fontSize: '11px', background: 'rgba(255,255,255,0.2)', padding: '4px 10px', borderRadius: '12px', display: 'inline-block' }}>
                  Commission Rate: ₹50.00 / Delivery
                </div>
              </div>

              <div className="web-card">
                <h4 style={{ fontSize: '11px', fontWeight: '700', color: '#64748B', textTransform: 'uppercase', marginBottom: '10px' }}>EARNINGS STRUCTURE</h4>
                <p style={{ fontSize: '12px', color: '#64748B', lineHeight: '1.4' }}>
                  Your account receives ₹50.00 directly for every completed wash, fold, dryclean, or ironing delivery task. Payments are wired weekly to your bank account.
                </p>
              </div>
            </div>

            {/* Earnings list ledger */}
            <div className="web-card">
              <h4 style={{ fontSize: '14px', fontWeight: '700', color: '#1E293B', marginBottom: '16px' }}>Commission Ledger Logs</h4>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {completedTasks.map(order => (
                  <div key={order.id} style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', padding: '14px 20px', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ fontSize: '14px', fontWeight: '700', color: '#1E293B' }}>Delivery Commission Awarded</div>
                      <div style={{ fontSize: '11px', color: '#94A3B8', marginTop: '2px' }}>Order #{order.id} • Customer: {order.customerName}</div>
                    </div>
                    <div style={{ fontSize: '16px', fontWeight: '800', color: '#22C55E' }}>+₹50.00</div>
                  </div>
                ))}

                <div style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', padding: '14px 20px', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontSize: '14px', fontWeight: '700', color: '#1E293B' }}>Delivery Commission Awarded</div>
                    <div style={{ fontSize: '11px', color: '#94A3B8', marginTop: '2px' }}>Order #1233 • Customer: Priya Sharma</div>
                  </div>
                  <div style={{ fontSize: '16px', fontWeight: '800', color: '#22C55E' }}>+₹50.00</div>
                </div>

                <div style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', padding: '14px 20px', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontSize: '14px', fontWeight: '700', color: '#1E293B' }}>Rider Daily Allowance</div>
                    <div style={{ fontSize: '11px', color: '#94A3B8', marginTop: '2px' }}>Login guarantee bonus</div>
                  </div>
                  <div style={{ fontSize: '16px', fontWeight: '800', color: '#22C55E' }}>+₹400.00</div>
                </div>
              </div>
            </div>

          </div>
        );

      case 'profile':
        return (
          <div className="animate-fade-in-up" style={{ maxWidth: '600px', margin: '0 auto' }}>
            <div className="web-card" style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
              
              <div className="flex-row" style={{ gap: '20px', borderBottom: '1px solid #E2E8F0', paddingBottom: '24px' }}>
                <div style={{ width: '70px', height: '70px', borderRadius: '50%', background: '#00A7A1', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '28px' }}>
                  {driverData.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h3 style={{ fontSize: '20px', fontWeight: '700', color: '#1E293B' }}>{driverData.name}</h3>
                  <p style={{ fontSize: '13px', color: '#64748B', marginTop: '4px' }}>Rider ID: {driverData.id}</p>
                  <span style={{ background: '#E0F2F1', color: '#00A7A1', fontSize: '10px', fontWeight: '700', padding: '2px 8px', borderRadius: '4px', display: 'inline-block', marginTop: '8px' }}>
                    LEVEL 2 COURIER REPRESENTATIVE
                  </span>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div className="flex-between" style={{ borderBottom: '1px solid #F1F5F9', paddingBottom: '10px' }}>
                  <span style={{ color: '#64748B', fontSize: '13px' }}>Phone Number</span>
                  <span style={{ fontWeight: '600', color: '#1E293B', fontSize: '14px' }}>{driverData.phone}</span>
                </div>
                <div className="flex-between" style={{ borderBottom: '1px solid #F1F5F9', paddingBottom: '10px' }}>
                  <span style={{ color: '#64748B', fontSize: '13px' }}>Vehicle Assignment</span>
                  <span style={{ fontWeight: '600', color: '#1E293B', fontSize: '14px' }}>Honda Activa (Clean-09-GP)</span>
                </div>
                <div className="flex-between" style={{ borderBottom: '1px solid #F1F5F9', paddingBottom: '10px' }}>
                  <span style={{ color: '#64748B', fontSize: '13px' }}>Rider Badge Rating</span>
                  <span style={{ fontWeight: '600', color: '#1E293B', fontSize: '14px' }}>4.9⭐ (120 deliveries)</span>
                </div>
                <div className="flex-between" style={{ borderBottom: '1px solid #F1F5F9', paddingBottom: '10px' }}>
                  <span style={{ color: '#64748B', fontSize: '13px' }}>Account Settings</span>
                  <span style={{ fontWeight: '600', color: '#00A7A1', fontSize: '14px', cursor: 'pointer' }}>Manage Bank Payouts</span>
                </div>
              </div>

              <button 
                onClick={logout} 
                className="btn btn-outline" 
                style={{ color: '#EF4444', borderColor: '#FCA5A5', marginTop: '16px' }}
              >
                Log Out from Account
              </button>

            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', width: '100%' }}>
      {/* Web Header */}
      <header className="web-header" style={{ borderBottomColor: '#BBF7D0' }}>
        <div className="flex-row" style={{ gap: '12px' }}>
          <div style={{
            width: '36px',
            height: '36px',
            background: '#00A7A1',
            borderRadius: '8px',
            color: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 'bold'
          }}>
            <Bike size={20} />
          </div>
          <div>
            <span style={{ fontSize: '15px', fontWeight: '800', color: '#1E293B', display: 'block' }}>Rider Workspace</span>
            <span style={{ fontSize: '9px', color: '#00A7A1', display: 'block', marginTop: '-2px' }}>My Drycleaner Logistics</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="web-nav-links">
          {[
            { id: 'tasks', label: 'Tasks Dashboard', icon: ClipboardCheck },
            { id: 'earnings', label: 'Earnings Ledger', icon: DollarSign },
            { id: 'profile', label: 'Rider Profile', icon: User }
          ].map(lnk => (
            <button
              key={lnk.id}
              onClick={() => setActiveTab(lnk.id)}
              className={`web-nav-link ${activeTab === lnk.id ? 'active' : ''}`}
              style={{
                color: activeTab === lnk.id ? '#00A7A1' : '',
                borderBottomColor: activeTab === lnk.id ? '#00A7A1' : ''
              }}
            >
              <lnk.icon size={16} />
              <span>{lnk.label}</span>
            </button>
          ))}
        </nav>

        {/* Rider profile and Logout */}
        <div className="flex-row" style={{ gap: '16px' }}>
          <div style={{ textAlignment: 'right' }}>
            <div style={{ fontSize: '13px', fontWeight: '700', color: '#1E293B' }}>{driverData.name}</div>
            <div style={{ fontSize: '10px', color: isOnline ? '#22C55E' : '#64748B', fontWeight: '600' }}>
              {isOnline ? 'Online' : 'Offline'}
            </div>
          </div>
          <div style={{
            width: '38px',
            height: '38px',
            borderRadius: '50%',
            background: '#00A7A1',
            color: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 'bold',
            fontSize: '14px'
          }}>
            {driverData.name.split(' ').map(n => n[0]).join('')}
          </div>
          <button 
            onClick={logout} 
            className="btn btn-outline" 
            style={{ padding: '8px', borderRadius: '50%', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderColor: '#FCA5A5', color: '#EF4444' }}
            title="Logout"
          >
            <LogOut size={16} />
          </button>
        </div>
      </header>

      {/* Main content Area */}
      <main className="web-layout">
        {renderTabContent()}
      </main>
    </div>
  );
}
