import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import LoginModal from './LoginModal';
import { 
  Home as HomeIcon, 
  ClipboardList, 
  Plus, 
  Wallet as WalletIcon, 
  User as UserIcon, 
  Search, 
  ChevronRight, 
  MapPin, 
  Phone, 
  Clock, 
  PlusCircle, 
  MinusCircle, 
  CheckCircle,
  HelpCircle, 
  ArrowLeft,
  Calendar,
  Gift,
  Bell,
  ArrowRight,
  ShieldCheck,
  LogOut,
  Shirt,
  Sparkles,
  Layers,
  CreditCard
} from 'lucide-react';

export default function CustomerApp() {
  const { 
    currentUser, 
    logout,
    services, 
    orders, 
    transactions, 
    addWalletMoney, 
    placeOrder 
  } = useContext(AppContext);

  // Navigation tabs: 'dashboard', 'services', 'bookings', 'wallet', 'tracking', 'checkout'
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  
  // Login Modal Overlay trigger
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  // E-Commerce cart state: { serviceId: qty }
  const [cart, setCart] = useState({});
  const [selectedDate, setSelectedDate] = useState('12 May');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('11 AM - 1 PM');
  const [address, setAddress] = useState('115 Green Park, New Delhi');
  const [instructions, setInstructions] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [isEditingAddress, setIsEditingAddress] = useState(false);
  const [tempAddress, setTempAddress] = useState(address);
  
  // Wallet deposit
  const [depositAmount, setDepositAmount] = useState('');
  const [serviceSearch, setServiceSearch] = useState('');
  const [ordersFilter, setOrdersFilter] = useState('All');

  // Load date configs
  const nextDays = [
    { day: '12', weekday: 'Tue', label: '12 May' },
    { day: '13', weekday: 'Wed', label: '13 May' },
    { day: '14', weekday: 'Thu', label: '14 May' },
    { day: '15', weekday: 'Fri', label: '15 May' },
    { day: '16', weekday: 'Sat', label: '16 May' }
  ];

  const timeSlots = [
    '9 AM - 11 AM', '11 AM - 1 PM', '1 PM - 3 PM',
    '3 PM - 5 PM', '5 PM - 7 PM', '7 PM - 9 PM'
  ];

  // Cart operations
  const updateCartQty = (serviceId, delta) => {
    // Login Guard
    if (!currentUser && delta > 0) {
      setIsLoginModalOpen(true);
      return;
    }

    setCart(prev => {
      const currentQty = prev[serviceId] || 0;
      const newQty = Math.max(0, currentQty + delta);
      const updated = { ...prev };
      if (newQty === 0) {
        delete updated[serviceId];
      } else {
        updated[serviceId] = newQty;
      }
      return updated;
    });
  };

  const cartItems = Object.entries(cart).map(([id, qty]) => {
    const service = services.find(s => s.id === id);
    return { ...service, qty };
  }).filter(item => item.qty > 0);

  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.qty), 0);
  const deliveryFee = subtotal > 0 ? 30 : 0;
  const discount = subtotal > 0 ? 50 : 0; // CLEAN20 coupon simulation
  const orderTotal = Math.max(0, subtotal + deliveryFee - discount);

  // Sync address changes
  const saveAddress = () => {
    setAddress(tempAddress);
    setIsEditingAddress(false);
  };

  // Filter orders for active logged in customer
  const userOrders = currentUser ? orders.filter(o => o.customerName === currentUser.name) : [];
  const recentOrder = userOrders[0];

  // Filter transaction log for current logged in customer
  const custId = currentUser ? (currentUser.id || 'cust-1') : 'cust-1';
  const userTransactions = currentUser ? transactions.filter(t => t.custId === custId) : [];

  const handleCheckoutSubmit = () => {
    if (!currentUser) {
      setIsLoginModalOpen(true);
      return;
    }
    if (paymentMethod === 'Wallet' && currentUser.balance < orderTotal) {
      alert('Insufficient wallet balance. Please load money or choose a different payment method.');
      return;
    }

    const orderId = placeOrder(
      custId,
      cartItems,
      selectedDate,
      selectedTimeSlot,
      address,
      instructions,
      paymentMethod,
      orderTotal
    );

    setCart({}); // Reset cart
    setSelectedOrderId(orderId);
    setActiveTab('tracking');
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="animate-fade-in-up">
            {/* Promo banner */}
            <div className="home-promo-banner">
              <span style={{ background: 'rgba(255,255,255,0.2)', padding: '4px 10px', borderRadius: '4px', fontSize: '11px', fontWeight: '700' }}>ONLINE OFFER</span>
              <h2 style={{ fontSize: '28px', color: '#FFFFFF', margin: '8px 0 4px', fontWeight: '800' }}>Flat 20% Off + Free Delivery</h2>
              <p style={{ opacity: 0.9, fontSize: '14px' }}>On your first booking. Get premium laundry at your doorstep.</p>
              <div className="coupon-badge">USE CODE: CLEAN20</div>
            </div>

            {/* Quick Catalog preview */}
            <div style={{ margin: '32px 0' }}>
              <div className="flex-between" style={{ marginBottom: '16px' }}>
                <h3 style={{ fontSize: '20px', fontWeight: '700', color: '#1E293B' }}>Our Laundry Services</h3>
                <button onClick={() => setActiveTab('services')} className="btn btn-outline" style={{ padding: '6px 14px', fontSize: '12px' }}>Explore Services Catalog</button>
              </div>

              <div className="grid-4">
                {services.slice(0, 4).map(service => (
                  <div key={service.id} className="service-web-card" style={{ padding: '24px' }}>
                    <div>
                      <div style={{
                        width: '42px',
                        height: '42px',
                        borderRadius: '10px',
                        background: service.id === 'wash-fold' ? '#E3F2FD' : service.id === 'dry-clean' ? '#E0F2F1' : service.id === 'ironing' ? '#FFE0B2' : '#F3E5F5',
                        color: service.id === 'wash-fold' ? '#1E88E5' : service.id === 'dry-clean' ? '#00A7A1' : service.id === 'ironing' ? '#FB8C00' : '#8E24AA',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: '16px'
                      }}>
                        {service.id === 'wash-fold' && <Shirt size={22} />}
                        {service.id === 'dry-clean' && <Sparkles size={22} />}
                        {service.id === 'ironing' && <Layers size={22} />}
                        {service.id === 'shoe-care' && <Gift size={22} />}
                      </div>
                      <h4 style={{ fontSize: '15px', fontWeight: '700', color: '#1E293B' }}>{service.name}</h4>
                      <p style={{ fontSize: '11px', color: '#64748B', marginTop: '6px', lineHeight: '1.4' }}>{service.description}</p>
                    </div>
                    <div className="flex-between" style={{ marginTop: '20px', paddingTop: '12px', borderTop: '1px solid #F1F5F9' }}>
                      <span style={{ fontSize: '13px', fontWeight: '700', color: '#1E88E5' }}>₹{service.price} / {service.unit}</span>
                      <button 
                        onClick={() => {
                          if (!currentUser) {
                            setIsLoginModalOpen(true);
                          } else {
                            updateCartQty(service.id, 1);
                            setActiveTab('services');
                          }
                        }}
                        style={{ border: 'none', background: 'none', color: '#1E88E5', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '2px', fontSize: '12px', fontWeight: '600' }}
                      >
                        Add <ArrowRight size={12} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Orders section */}
            {currentUser && recentOrder ? (
              <div className="web-card animate-fade-in-up" style={{ marginTop: '24px' }}>
                <h4 style={{ fontSize: '15px', fontWeight: '700', color: '#1E293B', marginBottom: '16px' }}>Active Tracker Preview</h4>
                <div className="flex-between">
                  <div className="flex-row" style={{ gap: '16px' }}>
                    <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#F1F5F9', color: '#1E88E5', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <ClipboardList size={24} />
                    </div>
                    <div>
                      <div style={{ fontSize: '14px', fontWeight: '700', color: '#1E293B' }}>Order #{recentOrder.id}</div>
                      <div style={{ fontSize: '12px', color: '#64748B', marginTop: '2px' }}>
                        {recentOrder.items.length} items • ₹{recentOrder.total} • Pick-up slot: {recentOrder.timeSlot}
                      </div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <span className={`badge badge-${(recentOrder.status || 'Pending').toLowerCase().replace(/\s+/g, '')}`}>
                      {recentOrder.status || 'Pending'}
                    </span>
                    <button 
                      onClick={() => {
                        setSelectedOrderId(recentOrder.id);
                        setActiveTab('tracking');
                      }}
                      className="btn btn-primary"
                      style={{ padding: '8px 16px', fontSize: '12px' }}
                    >
                      Track Shipment
                    </button>
                  </div>
                </div>
              </div>
            ) : currentUser ? (
              <div className="web-card" style={{ padding: '40px', textAlignment: 'center', color: '#64748B', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '12px' }}>
                <ClipboardList size={40} color="#94A3B8" />
                <div>You haven't booked any drycleaning pick-ups yet.</div>
                <button onClick={() => setActiveTab('services')} className="btn btn-primary">Book Your First Delivery</button>
              </div>
            ) : (
              <div className="web-card animate-fade-in-up" style={{ padding: '24px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h4 style={{ fontSize: '15px', fontWeight: '700', color: '#1E293B' }}>Track existing order?</h4>
                  <p style={{ fontSize: '12px', color: '#64748B', marginTop: '2px' }}>Log in to view live dryclean processes, maps, and order history.</p>
                </div>
                <button onClick={() => setIsLoginModalOpen(true)} className="btn btn-primary" style={{ padding: '8px 24px' }}>Log In to Track</button>
              </div>
            )}
          </div>
        );

      case 'services':
        const filtered = services.filter(s => 
          s.name.toLowerCase().includes(serviceSearch.toLowerCase())
        );

        return (
          <div className="grid-2 animate-fade-in-up" style={{ gridTemplateColumns: '2.5fr 1.5fr', alignItems: 'start' }}>
            {/* Catalog Grid */}
            <div>
              <div className="flex-between" style={{ marginBottom: '20px' }}>
                <h3 style={{ fontSize: '20px', fontWeight: '700', color: '#1E293B' }}>Select Drycleaning Services</h3>
                <div style={{ position: 'relative', width: '280px' }}>
                  <Search size={16} color="#94A3B8" style={{ position: 'absolute', left: '12px', top: '10px' }} />
                  <input 
                    type="text" 
                    placeholder="Search dry clean, press..." 
                    value={serviceSearch}
                    onChange={(e) => setServiceSearch(e.target.value)}
                    className="form-input"
                    style={{ paddingLeft: '36px', height: '36px' }}
                  />
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {filtered.map(service => {
                  const qty = cart[service.id] || 0;
                  return (
                    <div key={service.id} className="web-card" style={{ padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ flex: 1, paddingRight: '20px' }}>
                        <div style={{ fontSize: '15px', fontWeight: '700', color: '#1E293B' }}>{service.name}</div>
                        <div style={{ fontSize: '13px', color: '#64748B', marginTop: '4px', lineHeight: '1.4' }}>{service.description}</div>
                      </div>
                      <div className="flex-row" style={{ gap: '24px' }}>
                        <span style={{ fontSize: '14px', fontWeight: '700', color: '#1E88E5', minWidth: '80px', textAlignment: 'right' }}>
                          ₹{service.price} / {service.unit}
                        </span>
                        
                        <div className="quantity-ctrl">
                          <button 
                            className="quantity-btn" 
                            onClick={() => updateCartQty(service.id, -1)}
                            disabled={qty === 0}
                          >
                            <MinusCircle size={16} />
                          </button>
                          <span style={{ width: '24px', textAlignment: 'center', fontSize: '13px', fontWeight: '700' }}>{qty}</span>
                          <button className="quantity-btn" onClick={() => updateCartQty(service.id, 1)}>
                            <PlusCircle size={16} />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Shopping Cart Sidebar */}
            <div className="web-card" style={{ position: 'sticky', top: '94px' }}>
              <h4 style={{ fontSize: '14px', fontWeight: '700', color: '#64748B', borderBottom: '1px solid #E2E8F0', paddingBottom: '10px', marginBottom: '16px', letterSpacing: '0.5px' }}>YOUR SELECTIONS</h4>
              
              {cartItems.length > 0 ? (
                <>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxHeight: '200px', overflowY: 'auto', marginBottom: '16px' }}>
                    {cartItems.map(item => (
                      <div key={item.id} className="flex-between" style={{ fontSize: '13px' }}>
                        <div>
                          <span style={{ fontWeight: '600', color: '#1E293B' }}>{item.name}</span>
                          <span style={{ color: '#64748B', fontSize: '11px', marginLeft: '6px' }}>({item.qty} {item.unit})</span>
                        </div>
                        <span style={{ fontWeight: '700', color: '#1E293B' }}>₹{item.price * item.qty}</span>
                      </div>
                    ))}
                  </div>

                  <div style={{ borderTop: '1px dashed #CBD5E1', paddingTop: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <div className="flex-between" style={{ fontSize: '12px', color: '#64748B' }}>
                      <span>Subtotal</span>
                      <span>₹{subtotal}</span>
                    </div>
                    <div className="flex-between" style={{ fontSize: '12px', color: '#64748B' }}>
                      <span>Delivery Service Fee</span>
                      <span>₹{deliveryFee}</span>
                    </div>
                    <div className="flex-between" style={{ fontSize: '12px', color: '#22C55E' }}>
                      <span>CLEAN20 Coupon Discount</span>
                      <span>-₹{discount}</span>
                    </div>
                    <div style={{ height: '1px', background: '#E2E8F0', margin: '8px 0' }}></div>
                    <div className="flex-between" style={{ fontSize: '16px', fontWeight: '800', color: '#1E293B' }}>
                      <span>Total Invoice</span>
                      <span>₹{orderTotal}</span>
                    </div>
                  </div>

                  <button 
                    onClick={() => {
                      if (!currentUser) {
                        setIsLoginModalOpen(true);
                      } else {
                        setActiveTab('checkout');
                      }
                    }}
                    className="btn btn-primary"
                    style={{ width: '100%', marginTop: '20px' }}
                  >
                    Proceed to Schedule Pickup <ArrowRight size={16} />
                  </button>
                </>
              ) : (
                <div style={{ textAlignment: 'center', padding: '30px 10px', color: '#94A3B8', fontSize: '13px' }}>
                  Your shopping basket is empty. Select services from the left catalog to proceed.
                </div>
              )}
            </div>
          </div>
        );

      case 'checkout':
        if (!currentUser) return null;
        return (
          <div className="grid-2 animate-fade-in-up" style={{ gridTemplateColumns: '1.7fr 1.3fr', alignItems: 'start' }}>
            {/* Scheduling Form */}
            <div className="web-card">
              <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#1E293B', marginBottom: '20px' }}>Schedule Appointment</h3>
              
              {/* Pickup Date Slider */}
              <div style={{ marginBottom: '20px' }}>
                <label style={{ fontSize: '12px', fontWeight: '700', color: '#64748B', display: 'block', marginBottom: '8px' }}>SELECT DATE</label>
                <div style={{ display: 'flex', gap: '10px' }}>
                  {nextDays.map(day => (
                    <button
                      key={day.label}
                      type="button"
                      onClick={() => setSelectedDate(day.label)}
                      style={{
                        flex: 1,
                        padding: '10px',
                        borderRadius: '10px',
                        border: '1px solid',
                        borderColor: selectedDate === day.label ? '#1E88E5' : '#E2E8F0',
                        background: selectedDate === day.label ? '#E3F2FD' : '#FFFFFF',
                        color: selectedDate === day.label ? '#1E88E5' : '#1E293B',
                        cursor: 'pointer',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        fontFamily: 'inherit'
                      }}
                    >
                      <span style={{ fontSize: '10px', opacity: 0.8 }}>{day.weekday}</span>
                      <span style={{ fontSize: '16px', fontWeight: '700', marginTop: '2px' }}>{day.day}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Time Slot Picker */}
              <div style={{ marginBottom: '20px' }}>
                <label style={{ fontSize: '12px', fontWeight: '700', color: '#64748B', display: 'block', marginBottom: '8px' }}>SELECT TIME SLOT</label>
                <div className="grid-3">
                  {timeSlots.map(slot => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedTimeSlot(slot)}
                      style={{
                        padding: '10px',
                        borderRadius: '10px',
                        border: '1px solid',
                        borderColor: selectedTimeSlot === slot ? '#1E88E5' : '#E2E8F0',
                        background: selectedTimeSlot === slot ? '#E3F2FD' : '#FFFFFF',
                        color: selectedTimeSlot === slot ? '#1E88E5' : '#1E293B',
                        cursor: 'pointer',
                        fontFamily: 'inherit',
                        fontSize: '11px',
                        fontWeight: '600'
                      }}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              {/* Delivery Address */}
              <div style={{ marginBottom: '20px' }}>
                <div className="flex-between" style={{ marginBottom: '8px' }}>
                  <label style={{ fontSize: '12px', fontWeight: '700', color: '#64748B' }}>DELIVERY ADDRESS</label>
                  <button 
                    type="button"
                    onClick={() => {
                      if (isEditingAddress) {
                        saveAddress();
                      } else {
                        setIsEditingAddress(true);
                      }
                    }}
                    style={{ border: 'none', background: 'none', color: '#1E88E5', fontSize: '12px', fontWeight: '600', cursor: 'pointer' }}
                  >
                    {isEditingAddress ? 'Save Location' : 'Modify'}
                  </button>
                </div>
                {isEditingAddress ? (
                  <textarea 
                    value={tempAddress} 
                    onChange={(e) => setTempAddress(e.target.value)} 
                    className="form-input" 
                    rows={2}
                  />
                ) : (
                  <div style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', padding: '12px 16px', borderRadius: '8px', fontSize: '13px', display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <MapPin size={16} color="#1E88E5" />
                    <span>{address}</span>
                  </div>
                )}
              </div>

              {/* Special Instructions */}
              <div>
                <label style={{ fontSize: '12px', fontWeight: '700', color: '#64748B', display: 'block', marginBottom: '8px' }}>SPECIAL INSTRUCTIONS</label>
                <input 
                  type="text" 
                  placeholder="e.g. Ring the doorbell, leave at the desk" 
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                  className="form-input"
                />
              </div>
            </div>

            {/* Bill checkout details */}
            <div className="web-card">
              <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#1E293B', marginBottom: '20px' }}>Invoice Summary</h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '16px' }}>
                <div className="flex-between" style={{ fontSize: '13px', color: '#64748B' }}>
                  <span>Selections subtotal</span>
                  <span>₹{subtotal}</span>
                </div>
                <div className="flex-between" style={{ fontSize: '13px', color: '#64748B' }}>
                  <span>Delivery fee</span>
                  <span>₹{deliveryFee}</span>
                </div>
                <div className="flex-between" style={{ fontSize: '13px', color: '#22C55E' }}>
                  <span>Clean20 discount</span>
                  <span>-₹{discount}</span>
                </div>
                <div style={{ height: '1px', background: '#E2E8F0', margin: '8px 0' }}></div>
                <div className="flex-between" style={{ fontSize: '16px', fontWeight: '800', color: '#1E293B' }}>
                  <span>Total Payable</span>
                  <span>₹{orderTotal}</span>
                </div>
              </div>

              {/* Payment Methods */}
              <div style={{ borderTop: '1px solid #E2E8F0', paddingTop: '16px', marginBottom: '20px' }}>
                <label style={{ fontSize: '11px', fontWeight: '700', color: '#64748B', display: 'block', marginBottom: '10px', textTransform: 'uppercase' }}>Select Payment Method</label>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {[
                    { id: 'UPI', label: 'UPI Wallet/Apps', desc: 'Scan code or pay via link' },
                    { id: 'Razorpay', label: 'Razorpay Gateway', desc: 'Credit cards, netbanking' },
                    { id: 'Wallet', label: `Personal Wallet (Balance: ₹${currentUser.balance.toFixed(2)})`, desc: 'Pay instantly via wallet balance' },
                    { id: 'Cash on Delivery', label: 'Cash on Delivery', desc: 'Pay in cash during delivery' }
                  ].map(m => (
                    <div 
                      key={m.id}
                      onClick={() => setPaymentMethod(m.id)}
                      style={{
                        border: '1px solid',
                        borderColor: paymentMethod === m.id ? '#1E88E5' : '#E2E8F0',
                        borderRadius: '8px',
                        padding: '10px 14px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        background: paymentMethod === m.id ? '#E3F2FD20' : '#FFFFFF'
                      }}
                    >
                      <div>
                        <div style={{ fontSize: '13px', fontWeight: '600', color: '#1E293B' }}>{m.label}</div>
                        <div style={{ fontSize: '10px', color: '#94A3B8', marginTop: '2px' }}>{m.desc}</div>
                      </div>
                      <div style={{ width: '16px', height: '16px', borderRadius: '50%', border: '2px solid', borderColor: paymentMethod === m.id ? '#1E88E5' : '#CBD5E1', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        {paymentMethod === m.id && <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#1E88E5' }}></div>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <button onClick={handleCheckoutSubmit} className="btn btn-primary" style={{ width: '100%' }}>
                Place Order (₹{orderTotal})
              </button>
            </div>
          </div>
        );

      case 'bookings':
        if (!currentUser) return null;
        const filteredBookings = userOrders.filter(o => {
          if (ordersFilter === 'All') return true;
          if (ordersFilter === 'In Progress') {
            return ['Pending', 'Assigned', 'Picked Up', 'In Process', 'Out for Delivery'].includes(o.status);
          }
          return o.status === ordersFilter;
        });

        return (
          <div className="web-card animate-fade-in-up">
            <div className="flex-between" style={{ marginBottom: '20px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#1E293B' }}>My Appointments</h3>
              <div style={{ display: 'flex', gap: '8px' }}>
                {['All', 'In Progress', 'Completed', 'Cancelled'].map(f => (
                  <button
                    key={f}
                    onClick={() => setOrdersFilter(f)}
                    className="btn"
                    style={{
                      padding: '6px 12px',
                      fontSize: '11px',
                      borderRadius: '20px',
                      background: ordersFilter === f ? '#E3F2FD' : 'transparent',
                      border: '1px solid',
                      borderColor: ordersFilter === f ? '#1E88E5' : '#E2E8F0',
                      color: ordersFilter === f ? '#1E88E5' : '#64748B'
                    }}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            {filteredBookings.length > 0 ? (
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>ORDER ID</th>
                    <th>APPOINTMENT DATE</th>
                    <th>ITEMS DETAILED</th>
                    <th>BILLING AMOUNT</th>
                    <th>STATUS</th>
                    <th>ASSIGNED EXEC</th>
                    <th>ACTION</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredBookings.map(order => (
                    <tr key={order.id}>
                      <td style={{ fontWeight: '700' }}>#{order.id}</td>
                      <td>
                        <div style={{ fontWeight: '600' }}>{order.date}</div>
                        <span style={{ fontSize: '10px', color: '#94A3B8' }}>{order.timeSlot}</span>
                      </td>
                      <td style={{ fontSize: '12px', color: '#64748B' }}>
                        {order.items.map(i => `${i.name} (x${i.qty})`).join(', ')}
                      </td>
                      <td style={{ fontWeight: '600' }}>₹{order.total}</td>
                      <td>
                        <span className={`badge badge-${(order.status || 'Pending').toLowerCase().replace(/\s+/g, '')}`}>
                          {order.status || 'Pending'}
                        </span>
                      </td>
                      <td>{order.deliveryBoy || <span style={{ color: '#94A3B8' }}>Unassigned</span>}</td>
                      <td>
                        <button
                          onClick={() => {
                            setSelectedOrderId(order.id);
                            setActiveTab('tracking');
                          }}
                          className="btn btn-outline"
                          style={{ padding: '6px 12px', fontSize: '11px' }}
                        >
                          Track
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div style={{ textAlignment: 'center', padding: '40px', color: '#64748B' }}>
                No drycleaning appointments found.
              </div>
            )}
          </div>
        );

      case 'tracking':
        if (!currentUser) return null;
        const order = orders.find(o => o.id === selectedOrderId) || recentOrder;
        if (!order) {
          return (
            <div className="web-card" style={{ textAlignment: 'center', padding: '40px', color: '#64748B' }}>
              No orders found to track. Go to the Catalog to book a drycleaning pickup.
            </div>
          );
        }

        // Sim map driver coordinates
        let driverTop = '180px';
        let driverLeft = '120px';
        if (order.status === 'Pending' || order.status === 'Assigned') {
          driverTop = '60px'; // Near Shop
          driverLeft = '450px';
        } else if (order.status === 'Picked Up') {
          driverTop = '180px'; // Near Customer
          driverLeft = '120px';
        } else if (order.status === 'In Process') {
          driverTop = '60px'; // At Factory
          driverLeft = '450px';
        } else if (order.status === 'Out for Delivery') {
          driverTop = '180px';
          driverLeft = '280px';
        } else if (order.status === 'Delivered') {
          driverTop = '180px';
          driverLeft = '120px';
        }

        const stages = ['Pending', 'Assigned', 'Picked Up', 'In Process', 'Out for Delivery', 'Delivered'];
        const getIndex = (st) => stages.indexOf(st);
        const currentIdx = getIndex(order.status);

        return (
          <div className="grid-2 animate-fade-in-up" style={{ gridTemplateColumns: '1.5fr 1fr' }}>
            {/* Left side: Map representation */}
            <div>
              <div className="web-card" style={{ marginBottom: '20px' }}>
                <h4 style={{ fontSize: '14px', fontWeight: '700', color: '#64748B', marginBottom: '12px' }}>LIVE GPS TRACKER MAP</h4>
                
                <div className="map-simulation-container">
                  <div className="map-grid-pattern"></div>
                  <div className="map-road-network">
                    <div className="map-road map-road-h1"></div>
                    <div className="map-road map-road-h2"></div>
                    <div className="map-road map-road-v1"></div>
                    <div className="map-road map-road-v2"></div>
                  </div>

                  {/* Connecting path line */}
                  <div style={{
                    position: 'absolute',
                    top: '64px',
                    left: '124px',
                    width: '330px',
                    height: '120px',
                    borderLeft: '3px dashed #1E88E5',
                    borderBottom: '3px dashed #1E88E5',
                    zIndex: 4
                  }}></div>

                  {/* Factory node */}
                  <div className="map-marker shop" style={{ top: '52px', left: '442px' }}></div>
                  <span style={{ position: 'absolute', top: '34px', left: '428px', fontSize: '9px', fontWeight: '700', color: '#0F172A', background: '#E0F2F1', padding: '2px 4px', borderRadius: '4px' }}>FACTORY</span>

                  {/* Home node */}
                  <div className="map-marker home" style={{ top: '172px', left: '112px' }}></div>
                  <span style={{ position: 'absolute', top: '194px', left: '104px', fontSize: '9px', fontWeight: '700', color: '#0F172A', background: '#E3F2FD', padding: '2px 4px', borderRadius: '4px' }}>YOUR HOME</span>

                  {/* Rider icon */}
                  {order.status !== 'Cancelled' && order.status !== 'Delivered' && (
                    <>
                      <div className="map-marker driver" style={{ top: driverTop, left: driverLeft }}></div>
                      <span style={{ position: 'absolute', top: `calc(${driverTop} - 20px)`, left: `calc(${driverLeft} - 20px)`, fontSize: '8px', fontWeight: '700', color: '#FFFFFF', background: '#FB8C00', padding: '2px 5px', borderRadius: '4px', whiteSpace: 'nowrap', zIndex: 11 }}>
                        {order.deliveryBoy || 'Rider'}
                      </span>
                    </>
                  )}
                </div>
              </div>

              {/* Delivery executive */}
              {order.deliveryBoy && (
                <div className="web-card">
                  <h4 style={{ fontSize: '12px', fontWeight: '700', color: '#64748B', marginBottom: '12px' }}>DELIVERY AGENT PROFILE</h4>
                  <div className="flex-between">
                    <div className="flex-row" style={{ gap: '14px' }}>
                      <div style={{ width: '46px', height: '46px', borderRadius: '50%', background: '#00A7A1', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '18px' }}>
                        {order.deliveryBoy[0]}
                      </div>
                      <div>
                        <div style={{ fontSize: '14px', fontWeight: '700', color: '#1E293B' }}>{order.deliveryBoy}</div>
                        <div style={{ fontSize: '11px', color: '#64748B', marginTop: '2px' }}>Laundry Courier Representative</div>
                      </div>
                    </div>
                    <div className="flex-row" style={{ gap: '8px', background: '#F8FAFC', border: '1px solid #E2E8F0', padding: '8px 16px', borderRadius: '20px', fontSize: '12px', color: '#1E293B', fontWeight: '600' }}>
                      <Phone size={12} color="#00A7A1" /> +91 9876543211
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Right side: tracker timeline */}
            <div className="tracker-timeline">
              <h4 style={{ fontSize: '14px', fontWeight: '700', color: '#1E293B', borderBottom: '1px solid #E2E8F0', paddingBottom: '10px', marginBottom: '8px' }}>Laundry Timeline Stages</h4>
              {[
                { status: 'Pending', label: 'Appointment Booked', desc: 'Drycleaning request registered' },
                { status: 'Assigned', label: 'Executive Dispatched', desc: 'Rider is on the way for dryclean pickup' },
                { status: 'Picked Up', label: 'Clothes Picked Up', desc: 'Rider loaded clothes; transit to factory' },
                { status: 'In Process', label: 'Factory Processing', desc: 'Undergoing washing, starching, and pressing' },
                { status: 'Out for Delivery', label: 'Out for Delivery', desc: 'Ironed clothes packed and dispatched to home' },
                { status: 'Delivered', label: 'Delivered successfully', desc: 'Clean wear handed over' }
              ].map((step, index) => {
                const stageIdx = getIndex(step.status);
                const isCompleted = stageIdx <= currentIdx;
                const isActive = stageIdx === currentIdx;
                const hist = order.history.find(h => h.status === step.status);

                return (
                  <div key={step.status} className={`tracker-step ${isCompleted ? 'completed' : ''} ${isActive ? 'active' : ''}`}>
                    <div className="tracker-step-icon">
                      {isCompleted ? <CheckCircle size={14} /> : index + 1}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div className="flex-between">
                        <span style={{ fontSize: '13px', fontWeight: '700', color: isCompleted ? '#1E293B' : '#94A3B8' }}>{step.label}</span>
                        {hist && <span style={{ fontSize: '10px', color: '#64748B' }}>{hist.time}</span>}
                      </div>
                      <div style={{ fontSize: '11px', color: isCompleted ? '#64748B' : '#CBD5E1', marginTop: '2px', lineHeight: '1.4' }}>{step.desc}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );

      case 'wallet':
        if (!currentUser) return null;
        return (
          <div className="grid-2 animate-fade-in-up" style={{ gridTemplateColumns: '1.5fr 2.5fr' }}>
            {/* Wallet Cash card */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div className="wallet-web-balance">
                <div style={{ fontSize: '13px', opacity: 0.8, textTransform: 'uppercase', letterSpacing: '0.5px' }}>YOUR WALLET LEDGER</div>
                <h1 style={{ fontSize: '36px', fontWeight: '800', color: '#FFFFFF', margin: '8px 0 20px' }}>₹{currentUser.balance.toFixed(2)}</h1>
                
                <div style={{ display: 'flex', gap: '8px' }}>
                  <input 
                    type="number" 
                    placeholder="Enter deposit amount" 
                    value={depositAmount}
                    onChange={(e) => setDepositAmount(e.target.value)}
                    style={{
                      flex: 1,
                      padding: '10px 14px',
                      borderRadius: '8px',
                      border: 'none',
                      fontSize: '13px',
                      outline: 'none',
                      color: '#1E293B'
                    }}
                  />
                  <button 
                    onClick={() => {
                      const amount = parseFloat(depositAmount);
                      if (amount > 0) {
                        addWalletMoney(custId, amount);
                        setDepositAmount('');
                      } else {
                        alert('Please enter a valid deposit amount.');
                      }
                    }}
                    className="btn"
                    style={{ background: '#FFFFFF', color: '#00A7A1', padding: '10px 20px', borderRadius: '8px' }}
                  >
                    Deposit Funds
                  </button>
                </div>
              </div>

              {/* Quick load shortcuts */}
              <div className="web-card">
                <h4 style={{ fontSize: '11px', fontWeight: '700', color: '#64748B', textTransform: 'uppercase', marginBottom: '12px' }}>QUICK LOAD SHORTCUTS</h4>
                <div style={{ display: 'flex', gap: '8px' }}>
                  {[100, 200, 500, 1000].map(amt => (
                    <button
                      key={amt}
                      onClick={() => addWalletMoney(custId, amt)}
                      style={{
                        flex: 1,
                        padding: '8px',
                        background: '#FFFFFF',
                        border: '1px solid #E2E8F0',
                        borderRadius: '8px',
                        color: '#00A7A1',
                        fontSize: '12px',
                        fontWeight: '700',
                        cursor: 'pointer',
                        transition: 'all 0.2s'
                      }}
                    >
                      + ₹{amt}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Wallet transactions ledger */}
            <div className="web-card">
              <h4 style={{ fontSize: '14px', fontWeight: '700', color: '#1E293B', marginBottom: '16px' }}>Account Transactions Log</h4>
              {userTransactions.length > 0 ? (
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>TRANSACTION ID</th>
                      <th>DESCRIPTION</th>
                      <th>DATE</th>
                      <th>TYPE</th>
                      <th>AMOUNT</th>
                    </tr>
                  </thead>
                  <tbody>
                    {userTransactions.map(tx => (
                      <tr key={tx.id}>
                        <td style={{ fontWeight: '600', color: '#94A3B8' }}>{tx.id.substring(0, 8)}</td>
                        <td style={{ fontWeight: '600' }}>{tx.desc}</td>
                        <td>{tx.date}</td>
                        <td>
                          <span className={`badge ${tx.type === 'credit' ? 'badge-assigned' : 'badge-cancelled'}`}>
                            {tx.type === 'credit' ? 'Deposit' : 'Payment'}
                          </span>
                        </td>
                        <td style={{ fontWeight: '800', color: tx.type === 'credit' ? '#22C55E' : '#EF4444' }}>
                          {tx.type === 'credit' ? '+' : '-'}₹{Math.abs(tx.amount)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <div style={{ textAlignment: 'center', padding: '40px', color: '#64748B' }}>
                  No transactions logged on this account.
                </div>
              )}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', width: '100%' }}>
      {/* Premium Web Header */}
      <header className="web-header">
        <div className="flex-row" style={{ gap: '12px' }}>
          <div style={{
            width: '36px',
            height: '36px',
            background: 'linear-gradient(135deg, #1E88E5 0%, #00A7A1 100%)',
            borderRadius: '8px',
            color: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 'bold'
          }}>
            MD
          </div>
          <div>
            <span style={{ fontSize: '15px', fontWeight: '800', color: '#1E293B', display: 'block' }}>My Drycleaner</span>
            <span style={{ fontSize: '9px', color: '#64748B', display: 'block', marginTop: '-2px' }}>Clean Clothes, Happy You</span>
          </div>
        </div>

        {/* Web Navigation Menu Links */}
        <nav className="web-nav-links">
          {[
            { id: 'dashboard', label: 'Dashboard', icon: HomeIcon },
            { id: 'services', label: 'Services Catalog', icon: Shirt },
            { id: 'bookings', label: 'My Bookings', icon: ClipboardList },
            { id: 'wallet', label: 'Wallet Ledger', icon: WalletIcon }
          ].map(lnk => (
            <button
              key={lnk.id}
              onClick={() => {
                if (lnk.id !== 'dashboard' && lnk.id !== 'services' && !currentUser) {
                  setIsLoginModalOpen(true);
                } else {
                  setActiveTab(lnk.id);
                }
              }}
              className={`web-nav-link ${activeTab === lnk.id || (lnk.id === 'bookings' && activeTab === 'tracking') ? 'active' : ''}`}
            >
              <lnk.icon size={16} />
              <span>{lnk.label}</span>
            </button>
          ))}
        </nav>

        {/* Active Client Details or Login button */}
        {currentUser ? (
          <div className="flex-row" style={{ gap: '16px' }}>
            <div style={{ textAlignment: 'right' }}>
              <div style={{ fontSize: '13px', fontWeight: '700', color: '#1E293B' }}>{currentUser.name}</div>
              <div style={{ fontSize: '10px', color: '#64748B' }}>{currentUser.memberType || 'Standard Member'}</div>
            </div>
            <div style={{
              width: '38px',
              height: '38px',
              borderRadius: '50%',
              background: '#1E88E5',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 'bold',
              fontSize: '14px'
            }}>
              {(currentUser.name || 'C').split(' ').map(n => n[0]).join('')}
            </div>
            <button 
              onClick={logout} 
              className="btn btn-outline" 
              style={{ padding: '8px', borderRadius: '50%', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderColor: '#FCA5A5', color: '#EF4444' }}
              title="Log out from account"
            >
              <LogOut size={16} />
            </button>
          </div>
        ) : (
          <button 
            onClick={() => setIsLoginModalOpen(true)} 
            className="btn btn-primary"
            style={{ borderRadius: '20px', padding: '8px 24px' }}
          >
            Log In
          </button>
        )}
      </header>

      {/* Main Workspace Frame */}
      <main className="web-layout">
        {renderTabContent()}
      </main>

      {/* Login Modal Overlay */}
      <LoginModal 
        isOpen={isLoginModalOpen} 
        onClose={() => setIsLoginModalOpen(false)} 
      />
    </div>
  );
}
