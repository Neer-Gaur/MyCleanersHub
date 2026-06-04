import React, { useContext, useState, useEffect } from 'react';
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
  const [selectedGarments, setSelectedGarments] = useState({});
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  
  // Auto-play promo carousel every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide(prev => (prev === 0 ? 1 : 0));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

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
  const updateCartQty = (serviceId, delta, garmentType = '') => {
    // Login Guard
    if (!currentUser && delta > 0) {
      setIsLoginModalOpen(true);
      return;
    }

    const service = services.find(s => s.id === serviceId);
    const selectedType = garmentType || (service?.garmentTypes?.[0] || 'Garment');
    const cartKey = `${serviceId}::${selectedType}`;

    setCart(prev => {
      const currentQty = prev[cartKey] || 0;
      const newQty = Math.max(0, currentQty + delta);
      const updated = { ...prev };
      if (newQty === 0) {
        delete updated[cartKey];
      } else {
        updated[cartKey] = newQty;
      }
      return updated;
    });
  };

  const cartItems = Object.entries(cart).map(([key, qty]) => {
    const [serviceId, garmentType] = key.split('::');
    const service = services.find(s => s.id === serviceId);
    return { ...service, qty, garmentType, cartKey: key };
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
            {/* Promo Viewport with Swipe Carousel */}
            <div 
              className="promo-carousel-viewport"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              <div 
                className="promo-carousel-track" 
                style={{ 
                  transform: activeSlide === 0 
                    ? (isHovered ? 'translateX(-10%)' : 'translateX(0%)') 
                    : (isHovered ? 'translateX(-40%)' : 'translateX(-50%)')
                }}
              >
                {/* Slide 1 */}
                <div className="promo-slide">
                  {/* Card 1 */}
                  <div className="offer-subcard">
                    <div>
                      <span style={{ background: 'rgba(212, 178, 111, 0.15)', color: 'var(--gold)', border: '1px solid rgba(212, 178, 111, 0.3)', padding: '4px 10px', borderRadius: '20px', fontSize: '10px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px', display: 'inline-block' }}>HERO SPECIAL</span>
                      <h3 style={{ fontSize: '22px', color: 'var(--cream-light)', margin: '12px 0 6px', fontWeight: '800', fontFamily: 'var(--font-serif)', lineHeight: '1.2' }}>Flat 20% Off + Free Delivery</h3>
                      <p style={{ opacity: 0.8, fontSize: '13px', color: '#CBD5E1', lineHeight: '1.4' }}>On your first booking. Experience premium luxury garment dry cleaning.</p>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px' }}>
                      <button className="coupon-badge" style={{ margin: 0, padding: '6px 12px', fontSize: '11px' }} onClick={(e) => { e.stopPropagation(); navigator.clipboard.writeText('CLEAN20'); alert('CLEAN20 code copied to clipboard!'); }}>CODE: CLEAN20</button>
                      <img src="/hero_laundry.png" alt="Folded Shirt" style={{ width: '48px', height: '48px', objectFit: 'cover', borderRadius: '8px', border: '1px solid rgba(212,178,111,0.2)' }} />
                    </div>
                  </div>

                  {/* Card 2 */}
                  <div className="offer-subcard">
                    <div>
                      <span style={{ background: 'rgba(212, 178, 111, 0.15)', color: 'var(--gold)', border: '1px solid rgba(212, 178, 111, 0.3)', padding: '4px 10px', borderRadius: '20px', fontSize: '10px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px', display: 'inline-block' }}>SILK SPECIALTY</span>
                      <h3 style={{ fontSize: '22px', color: 'var(--cream-light)', margin: '12px 0 6px', fontWeight: '800', fontFamily: 'var(--font-serif)', lineHeight: '1.2' }}>Buy 3, Get 1 Free Silk Care</h3>
                      <p style={{ opacity: 0.8, fontSize: '13px', color: '#CBD5E1', lineHeight: '1.4' }}>Specialist dry cleaning treatment for silk sarees, dresses, and designer ties.</p>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px' }}>
                      <button className="coupon-badge" style={{ margin: 0, padding: '6px 12px', fontSize: '11px' }} onClick={(e) => { e.stopPropagation(); navigator.clipboard.writeText('SILKFREE'); alert('SILKFREE code copied to clipboard!'); }}>CODE: SILKFREE</button>
                      <img src="/service_dry_clean.png" alt="Dry Cleaning" style={{ width: '48px', height: '48px', objectFit: 'cover', borderRadius: '8px', border: '1px solid rgba(212,178,111,0.2)' }} />
                    </div>
                  </div>
                </div>

                {/* Slide 2 */}
                <div className="promo-slide">
                  {/* Card 3 */}
                  <div className="offer-subcard">
                    <div>
                      <span style={{ background: 'rgba(212, 178, 111, 0.15)', color: 'var(--gold)', border: '1px solid rgba(212, 178, 111, 0.3)', padding: '4px 10px', borderRadius: '20px', fontSize: '10px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px', display: 'inline-block' }}>EXPRESS RETURN</span>
                      <h3 style={{ fontSize: '22px', color: 'var(--cream-light)', margin: '12px 0 6px', fontWeight: '800', fontFamily: 'var(--font-serif)', lineHeight: '1.2' }}>Next-Day Express Return</h3>
                      <p style={{ opacity: 0.8, fontSize: '13px', color: '#CBD5E1', lineHeight: '1.4' }}>Need your laundry urgently? Express service is available for only ₹99 extra.</p>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px' }}>
                      <button className="coupon-badge" style={{ margin: 0, padding: '6px 12px', fontSize: '11px' }} onClick={(e) => { e.stopPropagation(); navigator.clipboard.writeText('EXPRESS99'); alert('EXPRESS99 code copied to clipboard!'); }}>CODE: EXPRESS99</button>
                      <img src="/service_ironing.png" alt="Express Ironing" style={{ width: '48px', height: '48px', objectFit: 'cover', borderRadius: '8px', border: '1px solid rgba(212,178,111,0.2)' }} />
                    </div>
                  </div>

                  {/* Card 4 */}
                  <div className="offer-subcard">
                    <div>
                      <span style={{ background: 'rgba(212, 178, 111, 0.15)', color: 'var(--gold)', border: '1px solid rgba(212, 178, 111, 0.3)', padding: '4px 10px', borderRadius: '20px', fontSize: '10px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px', display: 'inline-block' }}>WALLET OFFER</span>
                      <h3 style={{ fontSize: '22px', color: 'var(--cream-light)', margin: '12px 0 6px', fontWeight: '800', fontFamily: 'var(--font-serif)', lineHeight: '1.2' }}>10% Wallet Cashback</h3>
                      <p style={{ opacity: 0.8, fontSize: '13px', color: '#CBD5E1', lineHeight: '1.4' }}>Receive instant 10% cashback directly into your account wallet ledger.</p>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px' }}>
                      <button className="coupon-badge" style={{ margin: 0, padding: '6px 12px', fontSize: '11px' }} onClick={(e) => { e.stopPropagation(); navigator.clipboard.writeText('WALL10'); alert('WALL10 code copied to clipboard!'); }}>CODE: WALL10</button>
                      <img src="/service_shoe_care.png" alt="Shoe Restoration" style={{ width: '48px', height: '48px', objectFit: 'cover', borderRadius: '8px', border: '1px solid rgba(212,178,111,0.2)' }} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Slide Navigation Dots */}
              <div className="promo-carousel-dots">
                <button 
                  className={`promo-carousel-dot ${activeSlide === 0 ? 'active' : ''}`}
                  onClick={() => setActiveSlide(0)}
                  title="Offer page 1"
                />
                <button 
                  className={`promo-carousel-dot ${activeSlide === 1 ? 'active' : ''}`}
                  onClick={() => setActiveSlide(1)}
                  title="Offer page 2"
                />
              </div>
            </div>

            {/* Quick Catalog preview */}
            <div style={{ margin: '40px 0' }}>
              <div className="flex-between" style={{ marginBottom: '24px' }}>
                <div>
                  <h3 style={{ fontSize: '24px', fontWeight: '800', color: 'var(--navy)', fontFamily: 'var(--font-serif)' }}>Our Premium Services</h3>
                  <p style={{ fontSize: '13px', color: '#64748B', marginTop: '2px' }}>Curated garment care executed to royal perfection.</p>
                </div>
                <button onClick={() => setActiveTab('services')} className="btn btn-outline" style={{ padding: '8px 18px', fontSize: '13px', borderRadius: '8px', fontWeight: '700' }}>Explore Services Catalog</button>
              </div>

              <div className="grid-4">
                {services.slice(0, 4).map(service => {
                  const serviceImage = {
                    'wash-fold': '/service_wash_fold.png',
                    'dry-clean': '/service_dry_clean.png',
                    'ironing': '/service_ironing.png',
                    'shoe-care': '/service_shoe_care.png'
                  }[service.id] || '/service_wash_fold.png';

                  return (
                    <div key={service.id} className="service-web-card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: 'var(--navy)', color: 'var(--cream-light)', borderRadius: '16px', border: '1px solid rgba(212, 178, 111, 0.15)', boxShadow: 'var(--neumorphic-navy-flat)' }}>
                      <div>
                        <div style={{
                          width: '100%',
                          height: '140px',
                          borderRadius: '10px',
                          overflow: 'hidden',
                          background: 'rgba(255, 255, 255, 0.03)',
                          marginBottom: '16px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          border: '1px solid rgba(212, 178, 111, 0.05)'
                        }}>
                          <img 
                            src={serviceImage} 
                            alt={service.name} 
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                          />
                        </div>
                        <h4 style={{ fontSize: '16px', fontWeight: '800', color: 'var(--cream-light)', fontFamily: 'var(--font-sans)' }}>{service.name}</h4>
                        <p style={{ fontSize: '11px', color: '#94A3B8', marginTop: '6px', lineHeight: '1.4' }}>{service.description}</p>
                      </div>
                      <div className="flex-between" style={{ marginTop: '20px', paddingTop: '12px', borderTop: '1px solid rgba(255, 255, 255, 0.1)' }}>
                        <span style={{ fontSize: '14px', fontWeight: '800', color: 'var(--gold)' }}>₹{service.price} / {service.unit}</span>
                        <button 
                          onClick={() => {
                            if (!currentUser) {
                              setIsLoginModalOpen(true);
                            } else {
                              updateCartQty(service.id, 1);
                              setActiveTab('services');
                            }
                          }}
                          className="btn btn-primary"
                          style={{ padding: '6px 14px', fontSize: '12px', borderRadius: '8px', fontWeight: '700', background: 'var(--gold)', color: 'var(--navy)' }}
                        >
                          Add +
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Tracking Section */}
            <div className="web-card" style={{ marginTop: '32px', padding: '32px', background: '#FFFFFF', borderRadius: '16px', boxShadow: 'var(--neumorphic-cream-flat)', border: '1px solid var(--border)' }}>
              <div className="flex-between" style={{ marginBottom: '28px', flexWrap: 'wrap', gap: '16px' }}>
                <div>
                  <h4 style={{ fontSize: '20px', fontWeight: '800', color: 'var(--navy)', fontFamily: 'var(--font-serif)' }}>Order Tracker Status</h4>
                  <p style={{ fontSize: '13px', color: '#64748B', marginTop: '2px' }}>Follow your garments live from pickup dispatch to doorstep return.</p>
                </div>
                {!currentUser && (
                  <button onClick={() => setIsLoginModalOpen(true)} className="btn btn-navy" style={{ padding: '10px 24px', borderRadius: '8px', fontWeight: '700' }}>
                    Log In to Track
                  </button>
                )}
              </div>

              {/* Horizontal Timeline */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '20px', position: 'relative', marginTop: '16px', paddingBottom: '16px' }}>
                {/* Connector line */}
                <div style={{ position: 'absolute', top: '24px', left: '16%', right: '16%', height: '4px', background: 'var(--border)', zIndex: 1 }}>
                  {currentUser && recentOrder && (
                    <div style={{ 
                      width: recentOrder.status === 'Pending' || recentOrder.status === 'Assigned' ? '0%' :
                             recentOrder.status === 'Picked Up' || recentOrder.status === 'In Process' ? '50%' : '100%',
                      height: '100%', 
                      background: 'var(--gold)', 
                      transition: 'width 0.4s ease' 
                    }}></div>
                  )}
                </div>

                {/* Step 1: Pickup Car */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', zIndex: 2 }}>
                  <div style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    background: (currentUser && recentOrder && ['Pending', 'Assigned', 'Picked Up', 'In Process', 'Out for Delivery', 'Delivered'].includes(recentOrder.status)) ? 'var(--navy)' : '#F1F5F9',
                    color: (currentUser && recentOrder && ['Pending', 'Assigned', 'Picked Up', 'In Process', 'Out for Delivery', 'Delivered'].includes(recentOrder.status)) ? 'var(--gold)' : '#94A3B8',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: 'var(--shadow-md)',
                    border: '2px solid',
                    borderColor: (currentUser && recentOrder && ['Pending', 'Assigned', 'Picked Up', 'In Process', 'Out for Delivery', 'Delivered'].includes(recentOrder.status)) ? 'var(--gold)' : 'transparent',
                    marginBottom: '10px'
                  }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>
                  </div>
                  <span style={{ fontSize: '13px', fontWeight: '800', color: 'var(--navy)' }}>Pickup Car Dispatch</span>
                  <span style={{ fontSize: '11px', color: '#64748B', marginTop: '2px' }}>Garment inspection at doorstep</span>
                </div>

                {/* Step 2: Clothes in Cleaning */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', zIndex: 2 }}>
                  <div style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    background: (currentUser && recentOrder && ['Picked Up', 'In Process', 'Out for Delivery', 'Delivered'].includes(recentOrder.status)) ? 'var(--navy)' : '#F1F5F9',
                    color: (currentUser && recentOrder && ['Picked Up', 'In Process', 'Out for Delivery', 'Delivered'].includes(recentOrder.status)) ? 'var(--gold)' : '#94A3B8',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: 'var(--shadow-md)',
                    border: '2px solid',
                    borderColor: (currentUser && recentOrder && ['Picked Up', 'In Process', 'Out for Delivery', 'Delivered'].includes(recentOrder.status)) ? 'var(--gold)' : 'transparent',
                    marginBottom: '10px'
                  }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20.38 3.46L16 7.83V16l-4.38 4.38a2 2 0 0 1-2.83 0l-5.61-5.61a2 2 0 0 1 0-2.83L7.56 7.56a2 2 0 0 1 2.83 0L14 11.23V7.83L9.62 3.46a2 2 0 0 1 0-2.83l5.61 5.61a2 2 0 0 1 0 2.83z"></path><line x1="16" y1="11" x2="22" y2="11"></line><path d="M12 2v2"></path><path d="M12 20v2"></path><path d="M20 12h2"></path><path d="M2 12h2"></path></svg>
                  </div>
                  <span style={{ fontSize: '13px', fontWeight: '800', color: 'var(--navy)' }}>Garment Process</span>
                  <span style={{ fontSize: '11px', color: '#64748B', marginTop: '2px' }}>Luxury wash & steam press</span>
                </div>

                {/* Step 3: Delivery Truck */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', zIndex: 2 }}>
                  <div style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    background: (currentUser && recentOrder && ['Out for Delivery', 'Delivered'].includes(recentOrder.status)) ? 'var(--navy)' : '#F1F5F9',
                    color: (currentUser && recentOrder && ['Out for Delivery', 'Delivered'].includes(recentOrder.status)) ? 'var(--gold)' : '#94A3B8',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: 'var(--shadow-md)',
                    border: '2px solid',
                    borderColor: (currentUser && recentOrder && ['Out for Delivery', 'Delivered'].includes(recentOrder.status)) ? 'var(--gold)' : 'transparent',
                    marginBottom: '10px'
                  }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>
                  </div>
                  <span style={{ fontSize: '13px', fontWeight: '800', color: 'var(--navy)' }}>Delivery Courier</span>
                  <span style={{ fontSize: '11px', color: '#64748B', marginTop: '2px' }}>Returned fresh at your door</span>
                </div>
              </div>

              {/* Active order action banner */}
              {currentUser && recentOrder ? (
                <div style={{ marginTop: '24px', paddingTop: '20px', borderTop: '1px dashed var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <span style={{ fontSize: '11px', color: '#64748B', fontWeight: '700', textTransform: 'uppercase' }}>Active Track Shipment</span>
                    <div style={{ fontSize: '15px', fontWeight: '700', color: 'var(--navy)', marginTop: '2px' }}>
                      Order #{recentOrder.id} • {recentOrder.items.length} garments • ₹{recentOrder.total}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    <span className={`badge badge-${(recentOrder.status || 'Pending').toLowerCase().replace(/\s+/g, '')}`}>
                      {recentOrder.status}
                    </span>
                    <button 
                      onClick={() => {
                        setSelectedOrderId(recentOrder.id);
                        setActiveTab('tracking');
                      }}
                      className="btn btn-navy"
                      style={{ padding: '8px 16px', fontSize: '12px', borderRadius: '8px', fontWeight: '700' }}
                    >
                      Track Live Map
                    </button>
                  </div>
                </div>
              ) : currentUser ? (
                <div style={{ marginTop: '24px', paddingTop: '20px', borderTop: '1px dashed var(--border)', textAlignment: 'center', color: '#64748B', fontSize: '13px' }}>
                  You have no active orders. Click "Explore Services Catalog" above to book your pickup.
                </div>
              ) : null}
            </div>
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
                  const currentGarment = selectedGarments[service.id] || (service.garmentTypes?.[0] || 'Garment');
                  const qty = cart[`${service.id}::${currentGarment}`] || 0;
                  return (
                    <div key={service.id} className="web-card" style={{ padding: '20px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ flex: 1, paddingRight: '20px' }}>
                        <div style={{ fontSize: '16px', fontWeight: '800', color: 'var(--navy)', fontFamily: 'var(--font-sans)' }}>{service.name}</div>
                        <div style={{ fontSize: '13px', color: '#64748B', marginTop: '4px', lineHeight: '1.4' }}>{service.description}</div>
                      </div>
                      <div className="flex-row" style={{ gap: '20px', flexWrap: 'wrap' }}>
                        <div className="flex-row" style={{ gap: '8px' }}>
                          <span style={{ fontSize: '12px', fontWeight: '700', color: '#64748B', textTransform: 'uppercase' }}>Garment:</span>
                          <select
                            value={currentGarment}
                            onChange={(e) => setSelectedGarments(prev => ({ ...prev, [service.id]: e.target.value }))}
                            className="premium-select"
                          >
                            {service.garmentTypes?.map(g => (
                              <option key={g} value={g}>{g}</option>
                            ))}
                          </select>
                        </div>

                        <span style={{ fontSize: '15px', fontWeight: '800', color: 'var(--navy)', minWidth: '90px', textAlignment: 'right' }}>
                          ₹{service.price} / {service.unit}
                        </span>
                        
                        <div className="quantity-ctrl">
                          <button 
                            className="quantity-btn" 
                            onClick={() => updateCartQty(service.id, -1, currentGarment)}
                            disabled={qty === 0}
                          >
                            <MinusCircle size={16} />
                          </button>
                          <span style={{ width: '24px', textAlignment: 'center', fontSize: '13px', fontWeight: '700', color: 'var(--navy)' }}>{qty}</span>
                          <button className="quantity-btn" onClick={() => updateCartQty(service.id, 1, currentGarment)}>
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
                      <div key={item.cartKey} className="flex-between" style={{ fontSize: '13px' }}>
                        <div>
                          <span style={{ fontWeight: '600', color: 'var(--navy)' }}>{item.name} <span style={{ color: 'var(--gold)', fontWeight: '700' }}>({item.garmentType})</span></span>
                          <span style={{ color: '#64748B', fontSize: '11px', marginLeft: '6px' }}>({item.qty} {item.unit})</span>
                        </div>
                        <span style={{ fontWeight: '700', color: 'var(--navy)' }}>₹{item.price * item.qty}</span>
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
                        {order.items.map(i => `${i.name}${i.garmentType ? ` (${i.garmentType})` : ''} (x${i.qty})`).join(', ')}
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
            width: '38px',
            height: '38px',
            background: 'var(--navy)',
            borderRadius: '8px',
            color: 'var(--gold)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: '900',
            fontSize: '18px',
            border: '1.5px solid var(--gold)',
            boxShadow: 'var(--shadow-sm)'
          }}>
            H
          </div>
          <div>
            <span style={{ fontSize: '18px', fontWeight: '800', color: 'var(--navy)', fontFamily: 'var(--font-serif)', display: 'block', letterSpacing: '0.2px' }}>My Cleaner Hub</span>
            <span style={{ fontSize: '9px', color: '#64748B', display: 'block', marginTop: '-2px', textTransform: 'uppercase', letterSpacing: '0.8px' }}>Luxury Drycleaning</span>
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
          <div className="flex-row" style={{ gap: '16px', zIndex: 10 }}>
            <div style={{ textAlignment: 'right' }}>
              <div style={{ fontSize: '13px', fontWeight: '700', color: 'var(--navy)' }}>{currentUser.name}</div>
              <div style={{ fontSize: '10px', color: '#64748B' }}>{currentUser.memberType || 'Standard Member'}</div>
            </div>
            <div style={{
              width: '38px',
              height: '38px',
              borderRadius: '50%',
              background: 'var(--navy)',
              color: 'var(--gold)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 'bold',
              fontSize: '14px',
              border: '1px solid var(--gold)'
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
            className="btn btn-navy"
            style={{ borderRadius: '8px', padding: '8px 24px', fontWeight: '700' }}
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
