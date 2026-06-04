import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Settings, 
  Users, 
  Bike, 
  BadgeIndianRupee, 
  Plus, 
  Edit, 
  TrendingUp, 
  DollarSign, 
  Clock, 
  User,
  Trash,
  CheckCircle,
  Menu,
  X,
  LogOut
} from 'lucide-react';

export default function AdminDashboard() {
  const { 
    currentUser,
    logout,
    orders, 
    services, 
    deliveryBoys, 
    updateOrderStatus, 
    assignDeliveryBoy, 
    updateServicePrice, 
    addService, 
    addDeliveryBoy,
    addGarmentTypeToService,
    deleteService
  } = useContext(AppContext);

  // Active admin tab: 'dashboard', 'orders', 'services', 'customers', 'delivery_boys'
  const [activeTab, setActiveTab] = useState('dashboard');
  const [newGarmentInputs, setNewGarmentInputs] = useState({});
  
  // Add dialog toggles
  const [showAddServiceModal, setShowAddServiceModal] = useState(false);
  const [showAddRiderModal, setShowAddRiderModal] = useState(false);

  // Service Form State
  const [serviceForm, setServiceForm] = useState({ name: '', price: '', unit: 'Pc', desc: '' });
  // Rider Form State
  const [riderForm, setRiderForm] = useState({ name: '', phone: '' });

  try {
    // Safe defensive lists fallback
    const orderList = Array.isArray(orders) ? orders.filter(Boolean) : [];
    const boysList = Array.isArray(deliveryBoys) ? deliveryBoys.filter(Boolean) : [];
    const servicesList = Array.isArray(services) ? services.filter(Boolean) : [];

    const totalOrdersCount = orderList.length;
    
    // Calculate total revenue safely from Delivered orders + active wallet bookings
    const totalRevenue = orderList
      .filter(o => o && o.status !== 'Cancelled')
      .reduce((acc, o) => acc + (Number(o.total) || 0), 0);

    const pendingOrdersCount = orderList.filter(o => 
      o && o.status && ['Pending', 'Assigned', 'Picked Up', 'In Process', 'Out for Delivery'].includes(o.status)
    ).length;

    // Derive unique customers list safely from orders
    const uniqueCustomers = Array.from(new Set(orderList.map(o => o.customerName || 'Unknown Customer'))).map(name => {
      const custOrders = orderList.filter(o => (o.customerName || 'Unknown Customer') === name);
      const lastOrder = custOrders[0];
      const totalSpent = custOrders.filter(o => o && o.status !== 'Cancelled').reduce((sum, o) => sum + (Number(o.total) || 0), 0);
      return {
        name,
        phone: lastOrder ? (lastOrder.phone || 'N/A') : 'N/A',
        totalOrders: custOrders.length,
        totalSpent
      };
    });

    const handleAddServiceSubmit = (e) => {
      e.preventDefault();
      if (!serviceForm.name || !serviceForm.price) {
        alert('Please fill out all fields.');
        return;
      }
      addService(serviceForm.name, serviceForm.price, serviceForm.unit, serviceForm.desc);
      setServiceForm({ name: '', price: '', unit: 'Pc', desc: '' });
      setShowAddServiceModal(false);
    };

    const handleAddRiderSubmit = (e) => {
      e.preventDefault();
      if (!riderForm.name || !riderForm.phone) {
        alert('Please fill out all fields.');
        return;
      }
      addDeliveryBoy(riderForm.name, riderForm.phone);
      setRiderForm({ name: '', phone: '' });
      setShowAddRiderModal(false);
    };

    const renderContent = () => {
      switch (activeTab) {
        case 'dashboard':
          return (
            <div className="animate-fade-in-up">
              {/* KPI Cards Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px' }}>
                <div className="admin-kpi-card">
                  <div>
                    <div style={{ fontSize: '12px', color: '#64748B', fontWeight: '600' }}>TOTAL ORDERS</div>
                    <div className="admin-kpi-val">{totalOrdersCount}</div>
                    <div style={{ fontSize: '11px', color: '#22C55E', marginTop: '4px' }}>
                      <TrendingUp size={12} style={{ display: 'inline', marginRight: '2px' }} /> +18.2% vs last month
                    </div>
                  </div>
                  <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#E3F2FD', color: '#1E88E5', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <ShoppingBag size={24} />
                  </div>
                </div>

                <div className="admin-kpi-card">
                  <div>
                    <div style={{ fontSize: '12px', color: '#64748B', fontWeight: '600' }}>TOTAL REVENUE</div>
                    <div className="admin-kpi-val">₹{totalRevenue.toLocaleString()}</div>
                    <div style={{ fontSize: '11px', color: '#22C55E', marginTop: '4px' }}>
                      <TrendingUp size={12} style={{ display: 'inline', marginRight: '2px' }} /> +22.4% vs last month
                    </div>
                  </div>
                  <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#E0F2F1', color: '#00A7A1', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <BadgeIndianRupee size={24} />
                  </div>
                </div>

                <div className="admin-kpi-card">
                  <div>
                    <div style={{ fontSize: '12px', color: '#64748B', fontWeight: '600' }}>ACTIVE CUSTOMERS</div>
                    <div className="admin-kpi-val">{uniqueCustomers.length}</div>
                    <div style={{ fontSize: '11px', color: '#22C55E', marginTop: '4px' }}>
                      <TrendingUp size={12} style={{ display: 'inline', marginRight: '2px' }} /> +10.5% vs last month
                    </div>
                  </div>
                  <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#F3E5F5', color: '#8E24AA', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Users size={24} />
                  </div>
                </div>

                <div className="admin-kpi-card">
                  <div>
                    <div style={{ fontSize: '12px', color: '#64748B', fontWeight: '600' }}>PENDING DELIVERIES</div>
                    <div className="admin-kpi-val">{pendingOrdersCount}</div>
                    <div style={{ fontSize: '11px', color: '#EF4444', marginTop: '4px' }}>
                      Requires rider assignment
                    </div>
                  </div>
                  <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#FFF3E0', color: '#FB8C00', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Clock size={24} />
                  </div>
                </div>
              </div>

              {/* Graphs and statistics */}
              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px', marginTop: '24px' }}>
                {/* Revenue Trends */}
                <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '20px' }}>
                  <h4 style={{ fontWeight: '600', color: '#1E293B', marginBottom: '16px' }}>Revenue Overview (Daily Trend)</h4>
                  
                  {/* SVG Graph representation */}
                  <svg className="admin-chart-svg" viewBox="0 0 500 200">
                    <defs>
                      <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#1E88E5" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#1E88E5" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>
                    
                    {/* Grid Lines */}
                    <line x1="40" y1="20" x2="480" y2="20" stroke="#F1F5F9" strokeWidth="1" />
                    <line x1="40" y1="70" x2="480" y2="70" stroke="#F1F5F9" strokeWidth="1" />
                    <line x1="40" y1="120" x2="480" y2="120" stroke="#F1F5F9" strokeWidth="1" />
                    <line x1="40" y1="170" x2="480" y2="170" stroke="#E2E8F0" strokeWidth="2" />
                    
                    {/* Graph line path */}
                    <path 
                      d="M 40 160 Q 100 130 150 110 T 250 80 T 350 90 T 450 40 L 480 30" 
                      fill="none" 
                      stroke="#1E88E5" 
                      strokeWidth="3" 
                    />
                    
                    {/* Area fill */}
                    <path 
                      d="M 40 160 Q 100 130 150 110 T 250 80 T 350 90 T 450 40 L 480 30 L 480 170 L 40 170 Z" 
                      fill="url(#chartGrad)" 
                    />

                    {/* Nodes */}
                    <circle cx="150" cy="110" r="5" fill="#1E88E5" stroke="#FFFFFF" strokeWidth="2" />
                    <circle cx="350" cy="90" r="5" fill="#1E88E5" stroke="#FFFFFF" strokeWidth="2" />
                    <circle cx="480" cy="30" r="5" fill="#1E88E5" stroke="#FFFFFF" strokeWidth="2" />

                    {/* Texts */}
                    <text x="35" y="175" fill="#94A3B8" fontSize="8" textAnchor="end">0</text>
                    <text x="35" y="125" fill="#94A3B8" fontSize="8" textAnchor="end">₹500</text>
                    <text x="35" y="75" fill="#94A3B8" fontSize="8" textAnchor="end">₹1,000</text>
                    <text x="35" y="25" fill="#94A3B8" fontSize="8" textAnchor="end">₹2,000</text>

                    <text x="40" y="185" fill="#94A3B8" fontSize="8" textAnchor="middle">05 May</text>
                    <text x="150" y="185" fill="#94A3B8" fontSize="8" textAnchor="middle">10 May</text>
                    <text x="300" y="185" fill="#94A3B8" fontSize="8" textAnchor="middle">20 May</text>
                    <text x="450" y="185" fill="#94A3B8" fontSize="8" textAnchor="middle">Today</text>
                  </svg>
                </div>

                {/* Service Distribution */}
                <div style={{ background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '20px' }}>
                  <h4 style={{ fontWeight: '600', color: '#1E293B', marginBottom: '16px' }}>Service Analytics</h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {[
                      { name: 'Wash & Fold', pct: 45, color: '#1E88E5' },
                      { name: 'Dry Clean', pct: 30, color: '#00A7A1' },
                      { name: 'Ironing', pct: 15, color: '#FB8C00' },
                      { name: 'Shoe & Curtain Care', pct: 10, color: '#8E24AA' }
                    ].map(item => (
                      <div key={item.name}>
                        <div className="flex-between" style={{ fontSize: '12px', marginBottom: '4px' }}>
                          <span style={{ fontWeight: '600', color: '#1E293B' }}>{item.name}</span>
                          <span style={{ color: '#64748B' }}>{item.pct}%</span>
                        </div>
                        <div style={{ height: '6px', background: '#F1F5F9', borderRadius: '3px', overflow: 'hidden' }}>
                          <div style={{ width: `${item.pct}%`, height: '100%', background: item.color, borderRadius: '3px' }}></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Recent Orders table preview */}
              <div className="admin-table-container">
                <div className="flex-between" style={{ padding: '20px', borderBottom: '1px solid #E2E8F0' }}>
                  <h4 style={{ fontWeight: '600', color: '#1E293B' }}>Recent Orders</h4>
                  <button 
                    onClick={() => setActiveTab('orders')}
                    style={{ border: 'none', background: 'none', color: '#1E88E5', fontSize: '12px', fontWeight: '600', cursor: 'pointer' }}
                  >
                    Manage All
                  </button>
                </div>

                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>ORDER ID</th>
                      <th>CUSTOMER</th>
                      <th>DATE</th>
                      <th>AMOUNT</th>
                      <th>STATUS</th>
                      <th>ASSIGNED RIDER</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orderList.slice(0, 5).map(order => (
                      <tr key={order.id}>
                        <td style={{ fontWeight: '700' }}>#{order.id}</td>
                        <td>
                          <div style={{ fontWeight: '600' }}>{order.customerName || 'Unknown Customer'}</div>
                          <div style={{ fontSize: '11px', color: '#64748B' }}>{order.phone || 'N/A'}</div>
                        </td>
                        <td>{order.date || 'N/A'}</td>
                        <td style={{ fontWeight: '600' }}>₹{order.total || 0}</td>
                        <td>
                          <span className={`badge badge-${(order.status || 'Pending').toLowerCase().replace(/\s+/g, '')}`}>
                            {order.status || 'Pending'}
                          </span>
                        </td>
                        <td>{order.deliveryBoy || <span style={{ color: '#94A3B8', fontSize: '12px' }}>Unassigned</span>}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          );

        case 'orders':
          return (
            <div className="admin-table-container animate-fade-in-up" style={{ marginTop: 0 }}>
              <div style={{ padding: '20px', borderBottom: '1px solid #E2E8F0' }}>
                <h4 style={{ fontWeight: '600', color: '#1E293B' }}>Manage Bookings & Dispatch</h4>
              </div>

              <table className="admin-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>CUSTOMER INFO</th>
                    <th>ITEMS LIST</th>
                    <th>BILL AMT</th>
                    <th>STATUS</th>
                    <th>ASSIGN RIDER</th>
                    <th>ACTIONS</th>
                  </tr>
                </thead>
                <tbody>
                  {orderList.map(order => (
                    <tr key={order.id}>
                      <td style={{ fontWeight: '700' }}>#{order.id}</td>
                      <td>
                        <div style={{ fontWeight: '600' }}>{order.customerName || 'Unknown Customer'}</div>
                        <div style={{ fontSize: '11px', color: '#64748B' }}>{order.phone || 'N/A'}</div>
                        <div style={{ fontSize: '10px', color: '#94A3B8', marginTop: '2px', maxWidth: '180px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={order.address}>
                          📍 {order.address || 'N/A'}
                        </div>
                      </td>
                      <td style={{ maxWidth: '200px' }}>
                        <div style={{ fontSize: '12px', color: '#1E293B' }}>
                          {(order.items || []).map(item => `${item.name}${item.garmentType ? ` (${item.garmentType})` : ''} (x${item.qty})`).join(', ')}
                        </div>
                        <div style={{ fontSize: '10px', color: '#94A3B8', marginTop: '4px' }}>
                          Slot: {order.timeSlot || 'N/A'}
                        </div>
                      </td>
                      <td>
                        <div style={{ fontWeight: '600' }}>₹{order.total || 0}</div>
                        <span style={{ fontSize: '10px', color: '#64748B' }}>{order.paymentMethod || 'N/A'}</span>
                      </td>
                      <td>
                        <span className={`badge badge-${(order.status || 'Pending').toLowerCase().replace(/\s+/g, '')}`}>
                          {order.status || 'Pending'}
                        </span>
                      </td>
                      <td>
                        {order.status === 'Cancelled' || order.status === 'Delivered' ? (
                          <span style={{ color: '#94A3B8', fontSize: '12px' }}>{order.deliveryBoy || 'None'}</span>
                        ) : (
                          <select
                            value={order.deliveryBoy || ''}
                            onChange={(e) => {
                              if (e.target.value) {
                                assignDeliveryBoy(order.id, e.target.value);
                              }
                            }}
                            style={{
                              padding: '6px 10px',
                              borderRadius: '6px',
                              border: '1px solid #E2E8F0',
                              fontSize: '12px',
                              outline: 'none',
                              background: '#FFFFFF'
                            }}
                          >
                            <option value="">-- Assign Rider --</option>
                            {boysList.map(boy => (
                              <option key={boy.id} value={boy.name}>
                                {boy.name} ({boy.status})
                              </option>
                            ))}
                          </select>
                        )}
                      </td>
                      <td>
                        <select
                          value={order.status || 'Pending'}
                          onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                          style={{
                            padding: '6px 10px',
                            borderRadius: '6px',
                            border: '1px solid #E2E8F0',
                            fontSize: '12px',
                            outline: 'none',
                            background: '#FFFFFF',
                            fontWeight: '600'
                          }}
                        >
                          <option value="Pending">Pending</option>
                          <option value="Assigned">Assigned</option>
                          <option value="Picked Up">Picked Up</option>
                          <option value="In Process">In Process</option>
                          <option value="Out for Delivery">Out for Delivery</option>
                          <option value="Delivered">Delivered</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );

        case 'services':
          return (
            <div className="animate-fade-in-up">
              <div className="flex-between" style={{ marginBottom: '16px' }}>
                <h3 style={{ fontSize: '16px', fontWeight: '700', color: '#1E293B' }}>Service Catalog Management</h3>
                <button 
                  onClick={() => setShowAddServiceModal(true)}
                  className="btn btn-primary"
                  style={{ width: 'auto', padding: '10px 18px', borderRadius: '10px' }}
                >
                  <Plus size={16} /> Add New Service
                </button>
              </div>

               <div className="admin-table-container" style={{ marginTop: 0 }}>
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>SERVICE ID</th>
                      <th>SERVICE NAME</th>
                      <th>DESCRIPTION</th>
                      <th>BASE PRICE</th>
                      <th>UNIT RATE</th>
                      <th>GARMENT TYPES</th>
                      <th>ACTION</th>
                    </tr>
                  </thead>
                  <tbody>
                    {servicesList.map(service => (
                      <tr key={service.id}>
                        <td style={{ fontWeight: '700', color: '#94A3B8' }}>{service.id}</td>
                        <td style={{ fontWeight: '600' }}>{service.name}</td>
                        <td style={{ fontSize: '12px', color: '#64748B', maxWidth: '280px' }}>{service.description}</td>
                        <td>
                          <div className="flex-row" style={{ gap: '6px' }}>
                            <span style={{ fontWeight: 'bold' }}>₹</span>
                            <input 
                              type="number" 
                              value={service.price} 
                              onChange={(e) => updateServicePrice(service.id, e.target.value)}
                              style={{
                                width: '80px',
                                padding: '4px 8px',
                                borderRadius: '6px',
                                border: '1px solid #E2E8F0',
                                fontSize: '13px',
                                fontWeight: '600',
                                outline: 'none'
                              }}
                            />
                          </div>
                        </td>
                        <td>
                          <span className="badge" style={{ background: '#F1F5F9', color: '#475569' }}>
                            Per {service.unit}
                          </span>
                        </td>
                        <td>
                          <div className="flex-row" style={{ gap: '8px' }}>
                            <select
                              className="premium-select"
                              style={{ width: '110px' }}
                            >
                              {service.garmentTypes?.map(g => (
                                <option key={g} value={g}>{g}</option>
                              ))}
                            </select>
                            <input 
                              type="text" 
                              placeholder="New type" 
                              value={newGarmentInputs[service.id] || ''}
                              onChange={(e) => setNewGarmentInputs(prev => ({ ...prev, [service.id]: e.target.value }))}
                              style={{
                                width: '80px',
                                padding: '5px 8px',
                                borderRadius: '6px',
                                border: '1px solid #E2E8F0',
                                fontSize: '12px',
                                outline: 'none'
                              }}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                  e.preventDefault();
                                  addGarmentTypeToService(service.id, newGarmentInputs[service.id]);
                                  setNewGarmentInputs(prev => ({ ...prev, [service.id]: '' }));
                                }
                              }}
                            />
                            <button
                              type="button"
                              onClick={() => {
                                addGarmentTypeToService(service.id, newGarmentInputs[service.id]);
                                setNewGarmentInputs(prev => ({ ...prev, [service.id]: '' }));
                              }}
                              className="btn btn-primary"
                              style={{ padding: '6px 10px', fontSize: '12px', height: '28px', borderRadius: '6px', minWidth: '32px' }}
                            >
                              +
                            </button>
                          </div>
                        </td>
                        <td>
                          <button
                            onClick={() => {
                              if (window.confirm(`Are you sure you want to delete "${service.name}"?`)) {
                                deleteService(service.id);
                              }
                            }}
                            className="btn btn-outline"
                            style={{ padding: '6px 12px', borderColor: '#FCA5A5', color: '#EF4444', height: '28px', borderRadius: '6px' }}
                            title="Delete service"
                          >
                            <Trash size={14} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          );

        case 'customers':
          return (
            <div className="admin-table-container animate-fade-in-up" style={{ marginTop: 0 }}>
              <div style={{ padding: '20px', borderBottom: '1px solid #E2E8F0' }}>
                <h4 style={{ fontWeight: '600', color: '#1E293B' }}>Registered Customers Directory</h4>
              </div>

              <table className="admin-table">
                <thead>
                  <tr>
                    <th>CUSTOMER NAME</th>
                    <th>PHONE</th>
                    <th>TOTAL BOOKED ORDERS</th>
                    <th>ACCUMULATED REVENUE</th>
                    <th>MEMBERSHIP STATUS</th>
                  </tr>
                </thead>
                <tbody>
                  {uniqueCustomers.map((cust, idx) => (
                    <tr key={idx}>
                      <td style={{ fontWeight: '600' }}>{cust.name}</td>
                      <td>{cust.phone}</td>
                      <td style={{ fontWeight: '600' }}>{cust.totalOrders} orders</td>
                      <td style={{ fontWeight: '700', color: '#00A7A1' }}>₹{cust.totalSpent}</td>
                      <td>
                        <span className="badge" style={{ background: cust.name === 'Rohan Kumar' ? '#E3F2FD' : '#F1F5F9', color: cust.name === 'Rohan Kumar' ? '#1E88E5' : '#475569' }}>
                          {cust.name === 'Rohan Kumar' ? 'Gold Subscriber' : 'Standard User'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );

        case 'delivery_boys':
          return (
            <div className="animate-fade-in-up">
              <div className="flex-between" style={{ marginBottom: '16px' }}>
                <h3 style={{ fontSize: '16px', fontWeight: '700', color: '#1E293B' }}>Delivery Executives Management</h3>
                <button 
                  onClick={() => setShowAddRiderModal(true)}
                  className="btn btn-primary"
                  style={{ width: 'auto', padding: '10px 18px', borderRadius: '10px' }}
                >
                  <Plus size={16} /> Add Rider
                </button>
              </div>

              <div className="admin-table-container" style={{ marginTop: 0 }}>
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>RIDER ID</th>
                      <th>RIDER NAME</th>
                      <th>PHONE NUMBER</th>
                      <th>AVAILABILITY</th>
                      <th>ACCUMULATED PAYOUTS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {boysList.map(boy => (
                      <tr key={boy.id}>
                        <td style={{ fontWeight: '700', color: '#94A3B8' }}>{boy.id}</td>
                        <td style={{ fontWeight: '600' }}>{boy.name}</td>
                        <td>{boy.phone}</td>
                        <td>
                          <span className={`badge ${boy.status === 'Active' ? 'badge-assigned' : 'badge-cancelled'}`}>
                            {boy.status}
                          </span>
                        </td>
                        <td style={{ fontWeight: '700', color: '#22C55E' }}>₹{boy.earnings}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          );

        default:
          return null;
      }
    };

    return (
      <div className="desktop-layout">
        {/* Sidebar Navigation */}
        <div className="admin-sidebar">
          <div className="admin-sidebar-header">
            <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'linear-gradient(135deg, #1E88E5 0%, #00A7A1 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FFFFFF', fontWeight: 'bold' }}>
              MD
            </div>
            <div>
              <h4 style={{ fontSize: '14px', fontWeight: '700', color: '#FFFFFF' }}>My Drycleaner</h4>
              <span style={{ fontSize: '10px', color: '#64748B' }}>Corporate Portal</span>
            </div>
          </div>

          <div className="admin-sidebar-menu">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
              { id: 'orders', label: 'Orders & Dispatch', icon: ShoppingBag },
              { id: 'services', label: 'Service Catalog', icon: Settings },
              { id: 'customers', label: 'Customers', icon: Users },
              { id: 'delivery_boys', label: 'Delivery Boys', icon: Bike }
            ].map(item => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`admin-sidebar-item ${activeTab === item.id ? 'active' : ''}`}
                >
                  <Icon size={16} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <div style={{ padding: '20px', borderTop: '1px solid #334155', fontSize: '11px', color: '#64748B' }}>
            Version 1.0.0
          </div>
        </div>

        {/* Main Panel Content Area */}
        <div className="admin-main">
          <div className="admin-header">
            <h2 style={{ fontSize: '18px', fontWeight: '700', color: '#1E293B', textTransform: 'capitalize' }}>
              {activeTab.replace('_', ' ')} Overview
            </h2>
            <div className="flex-row" style={{ gap: '12px' }}>
              <div style={{ textAlignment: 'right' }}>
                <div style={{ fontSize: '12px', fontWeight: '600', color: '#1E293B' }}>{currentUser ? currentUser.name : 'Administrator'}</div>
                <div style={{ fontSize: '10px', color: '#64748B' }}>{currentUser ? (currentUser.email || 'admin@mydrycleaner.com') : 'admin@mydrycleaner.com'}</div>
              </div>
              <div style={{ width: '38px', height: '38px', borderRadius: '50%', background: '#434D5F', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                {currentUser ? (currentUser.name || 'Admin').split(' ').map(n => n[0]).join('') : 'AD'}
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
          </div>

          <div className="admin-content">
            {renderContent()}
          </div>
        </div>

        {/* Modal - Add Service */}
        {showAddServiceModal && (
          <div className="modal-overlay" style={{ position: 'fixed', zIndex: 1000 }}>
            <div className="modal-content" style={{ maxWidth: '400px' }}>
              <div className="flex-between" style={{ marginBottom: '16px', borderBottom: '1px solid #E2E8F0', paddingBottom: '8px' }}>
                <h4 style={{ fontWeight: '700', color: '#1E293B' }}>Add New Drycleaning Service</h4>
                <button onClick={() => setShowAddServiceModal(false)} style={{ border: 'none', background: 'none', cursor: 'pointer' }}><X size={18} /></button>
              </div>
              <form onSubmit={handleAddServiceSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div>
                  <label style={{ fontSize: '11px', fontWeight: '600', color: '#64748B', display: 'block', marginBottom: '4px' }}>Service Name</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Jacket Dry Clean, Rug Cleaning" 
                    value={serviceForm.name} 
                    onChange={(e) => setServiceForm({ ...serviceForm, name: e.target.value })}
                    className="form-input"
                    required
                  />
                </div>

                <div className="grid-2">
                  <div>
                    <label style={{ fontSize: '11px', fontWeight: '600', color: '#64748B', display: 'block', marginBottom: '4px' }}>Base Price (₹)</label>
                    <input 
                      type="number" 
                      placeholder="120" 
                      value={serviceForm.price} 
                      onChange={(e) => setServiceForm({ ...serviceForm, price: e.target.value })}
                      className="form-input"
                      required
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '11px', fontWeight: '600', color: '#64748B', display: 'block', marginBottom: '4px' }}>Unit Charge</label>
                    <select 
                      value={serviceForm.unit} 
                      onChange={(e) => setServiceForm({ ...serviceForm, unit: e.target.value })}
                      className="form-input"
                      style={{ background: '#FFFFFF' }}
                    >
                      <option value="Pc">Per Piece (Pc)</option>
                      <option value="Kg">Per Kilogram (Kg)</option>
                      <option value="Pair">Per Pair (Pair)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label style={{ fontSize: '11px', fontWeight: '600', color: '#64748B', display: 'block', marginBottom: '4px' }}>Brief Description</label>
                  <textarea 
                    placeholder="Explain details of services..." 
                    value={serviceForm.desc} 
                    onChange={(e) => setServiceForm({ ...serviceForm, desc: e.target.value })}
                    className="form-input"
                    rows={2}
                  />
                </div>

                <button type="submit" className="btn btn-primary" style={{ marginTop: '8px' }}>Save Service</button>
              </form>
            </div>
          </div>
        )}

        {/* Modal - Add Rider */}
        {showAddRiderModal && (
          <div className="modal-overlay" style={{ position: 'fixed', zIndex: 1000 }}>
            <div className="modal-content" style={{ maxWidth: '400px' }}>
              <div className="flex-between" style={{ marginBottom: '16px', borderBottom: '1px solid #E2E8F0', paddingBottom: '8px' }}>
                <h4 style={{ fontWeight: '700', color: '#1E293B' }}>Register New Delivery Boy</h4>
                <button onClick={() => setShowAddRiderModal(false)} style={{ border: 'none', background: 'none', cursor: 'pointer' }}><X size={18} /></button>
              </div>
              <form onSubmit={handleAddRiderSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div>
                  <label style={{ fontSize: '11px', fontWeight: '600', color: '#64748B', display: 'block', marginBottom: '4px' }}>Full Name</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Vikram Singh, Rajesh Patel" 
                    value={riderForm.name} 
                    onChange={(e) => setRiderForm({ ...riderForm, name: e.target.value })}
                    className="form-input"
                    required
                  />
                </div>

                <div>
                  <label style={{ fontSize: '11px', fontWeight: '600', color: '#64748B', display: 'block', marginBottom: '4px' }}>Contact Phone Number</label>
                  <input 
                    type="text" 
                    placeholder="+91 9876543210" 
                    value={riderForm.phone} 
                    onChange={(e) => setRiderForm({ ...riderForm, phone: e.target.value })}
                    className="form-input"
                    required
                  />
                </div>

                <button type="submit" className="btn btn-primary" style={{ marginTop: '8px' }}>Register Rider</button>
              </form>
            </div>
          </div>
        )}
      </div>
    );
  } catch (error) {
    console.error("AdminDashboard Crash:", error);
    return (
      <div style={{ padding: '40px', background: '#FFF5F5', color: '#C53030', border: '1px solid #FEB2B2', borderRadius: '8px', margin: '20px' }}>
        <h3 style={{ margin: '0 0 10px' }}>Admin Dashboard Render Error</h3>
        <p style={{ margin: '0 0 20px', fontFamily: 'monospace' }}>{error.message}</p>
        <pre style={{ margin: 0, padding: '10px', background: '#FFF', borderRadius: '4px', overflow: 'auto', fontSize: '12px' }}>{error.stack}</pre>
        <button onClick={() => { window.localStorage.clear(); window.location.reload(); }} className="btn btn-primary" style={{ marginTop: '16px' }}>Reset App Data & Reload</button>
      </div>
    );
  }
}
