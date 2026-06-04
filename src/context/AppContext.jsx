import React, { createContext, useState, useEffect } from 'react';

export const AppContext = createContext();

const DEMO_CUSTOMERS = [
  { id: 'cust-1', name: 'Rohan Kumar', phone: '+91 9876543210', balance: 540.00, memberType: 'Gold Subscriber', email: 'rohan@mydrycleaner.com' },
  { id: 'cust-2', name: 'Priya Sharma', phone: '+91 9876543215', balance: 1200.00, memberType: 'Premium Member', email: 'priya@mydrycleaner.com' },
  { id: 'cust-3', name: 'Amit Patel', phone: '+91 9876543219', balance: 50.00, memberType: 'Standard Member', email: 'amit@mydrycleaner.com' }
];

const DEMO_DELIVERY_BOYS = [
  { id: 'db-1', name: 'Rahul Singh', phone: '+91 9876543211', status: 'Active', earnings: 450, email: 'rahul@mydrycleaner.com' },
  { id: 'db-2', name: 'Vikram Patel', phone: '+91 9876543212', status: 'Active', earnings: 300, email: 'vikram@mydrycleaner.com' },
  { id: 'db-3', name: 'Rajesh Kumar', phone: '+91 9876543213', status: 'Inactive', earnings: 0, email: 'rajesh@mydrycleaner.com' }
];

const DEMO_ADMINS = [
  { id: 'admin-1', name: 'Chief Admin', email: 'chief@mydrycleaner.com', role: 'Super Admin' },
  { id: 'admin-2', name: 'Dispatcher Admin', email: 'dispatch@mydrycleaner.com', role: 'Operations Manager' },
  { id: 'admin-3', name: 'Editor Admin', email: 'editor@mydrycleaner.com', role: 'Content Editor' }
];

const DEFAULT_SERVICES = [
  {
    id: 'wash-fold',
    name: 'Wash & Fold',
    price: 60,
    unit: 'Kg',
    description: 'Freshly washed and folded everyday clothes',
    icon: 'Shirt',
    garmentTypes: ['T-shirt', 'Jeans', 'Shorts', 'Socks', 'Towel', 'Bedsheet']
  },
  {
    id: 'dry-clean',
    name: 'Dry Clean',
    price: 120,
    unit: 'Pc',
    description: 'Professional dry cleaning for delicate garments',
    icon: 'Sparkles',
    garmentTypes: ['Suit', 'Shirt', 'Trousers', 'Dress', 'Jacket', 'Coat']
  },
  {
    id: 'ironing',
    name: 'Ironing',
    price: 20,
    unit: 'Pc',
    description: 'Crisp steam press for shirts, trousers and dresses',
    icon: 'Container',
    garmentTypes: ['Shirt', 'Trousers', 'Kurta', 'Skirt', 'Saree']
  },
  {
    id: 'shoe-care',
    name: 'Shoe Care',
    price: 150,
    unit: 'Pair',
    description: 'Premium cleaning and shine restoration for shoes',
    icon: 'Footprints',
    garmentTypes: ['Sneakers', 'Formal Shoes', 'Boots', 'Suede Shoes']
  },
  {
    id: 'curtain-cleaning',
    name: 'Curtain Cleaning',
    price: 100,
    unit: 'Kg',
    description: 'Deep hygienic wash for curtains and drapes',
    icon: 'Layers',
    garmentTypes: ['Heavy Drapes', 'Sheer Curtains', 'Blinds']
  }
];

const DEFAULT_ORDERS = [
  {
    id: '1234',
    customerName: 'Rohan Kumar',
    phone: '+91 9876543210',
    address: '221B Baker Street, London, UK',
    date: '28 May, 2026',
    timeSlot: '11:00 AM - 01:00 PM',
    items: [
      { id: 'wash-fold', name: 'Wash & Fold', qty: 2, price: 60 },
      { id: 'dry-clean', name: 'Dry Clean', qty: 1, price: 120 }
    ],
    subtotal: 240,
    deliveryFee: 30,
    discount: 50,
    total: 220,
    status: 'Out for Delivery',
    deliveryBoy: 'Rahul Singh',
    instructions: 'Ring the bell, call before pickup',
    paymentMethod: 'Razorpay',
    history: [
      { status: 'Pending', time: '28 May, 10:00 AM' },
      { status: 'Assigned', time: '28 May, 10:15 AM' },
      { status: 'Picked Up', time: '28 May, 10:30 AM' },
      { status: 'In Process', time: '28 May, 11:45 AM' },
      { status: 'Out for Delivery', time: '28 May, 12:30 PM' }
    ]
  },
  {
    id: '1235',
    customerName: 'Priya Sharma',
    phone: '+91 9876543215',
    address: '115 Green Park, New Delhi',
    date: '29 May, 2026',
    timeSlot: '09:00 AM - 11:00 AM',
    items: [
      { id: 'wash-fold', name: 'Wash & Fold', qty: 3, price: 60 }
    ],
    subtotal: 180,
    deliveryFee: 30,
    discount: 0,
    total: 210,
    status: 'Pending',
    deliveryBoy: null,
    instructions: '',
    paymentMethod: 'UPI',
    history: [
      { status: 'Pending', time: '29 May, 09:15 AM' }
    ]
  },
  {
    id: '1231',
    customerName: 'Amit Patel',
    phone: '+91 9876543219',
    address: '42 Queen Road, Mumbai',
    date: '27 May, 2026',
    timeSlot: '03:00 PM - 05:00 PM',
    items: [
      { id: 'shoe-care', name: 'Shoe Care', qty: 2, price: 150 }
    ],
    subtotal: 300,
    deliveryFee: 30,
    discount: 0,
    total: 330,
    status: 'In Process',
    deliveryBoy: 'Vikram Patel',
    instructions: 'Leave at reception',
    paymentMethod: 'Wallet',
    history: [
      { status: 'Pending', time: '27 May, 03:00 PM' },
      { status: 'Assigned', time: '27 May, 03:10 PM' },
      { status: 'Picked Up', time: '27 May, 03:30 PM' },
      { status: 'In Process', time: '27 May, 04:15 PM' }
    ]
  },
  {
    id: '1233',
    customerName: 'Priya Sharma',
    phone: '+91 9876543215',
    address: '115 Green Park, New Delhi',
    date: '25 May, 2026',
    timeSlot: '01:00 PM - 03:00 PM',
    items: [
      { id: 'dry-clean', name: 'Dry Clean', qty: 2, price: 120 }
    ],
    subtotal: 240,
    deliveryFee: 30,
    discount: 20,
    total: 250,
    status: 'Delivered',
    deliveryBoy: 'Rahul Singh',
    instructions: '',
    paymentMethod: 'UPI',
    history: [
      { status: 'Pending', time: '25 May, 01:10 PM' },
      { status: 'Assigned', time: '25 May, 01:25 PM' },
      { status: 'Picked Up', time: '25 May, 01:50 PM' },
      { status: 'In Process', time: '25 May, 02:40 PM' },
      { status: 'Out for Delivery', time: '25 May, 03:10 PM' },
      { status: 'Delivered', time: '25 May, 03:30 PM' }
    ]
  },
  {
    id: '1230',
    customerName: 'Rohan Kumar',
    phone: '+91 9876543210',
    address: '221B Baker Street, London, UK',
    date: '24 May, 2026',
    timeSlot: '05:00 PM - 07:00 PM',
    items: [
      { id: 'ironing', name: 'Ironing', qty: 10, price: 20 }
    ],
    subtotal: 200,
    deliveryFee: 30,
    discount: 0,
    total: 230,
    status: 'Cancelled',
    deliveryBoy: null,
    instructions: '',
    paymentMethod: 'Cash on Delivery',
    history: [
      { status: 'Pending', time: '24 May, 05:00 PM' },
      { status: 'Cancelled', time: '24 May, 05:15 PM' }
    ]
  }
];

const DEFAULT_TRANSACTIONS = [
  // Rohan Kumar
  { id: 'tx-1', custId: 'cust-1', amount: -220.00, date: '28 May, 2026', type: 'payment', desc: 'Paid for Order #1234' },
  { id: 'tx-2', custId: 'cust-1', amount: 500.00, date: '26 May, 2026', type: 'credit', desc: 'Added Money to Wallet' },
  // Priya Sharma
  { id: 'tx-3', custId: 'cust-2', amount: -250.00, date: '25 May, 2026', type: 'payment', desc: 'Paid for Order #1233' },
  { id: 'tx-4', custId: 'cust-2', amount: 1000.00, date: '24 May, 2026', type: 'credit', desc: 'Added Money to Wallet' },
  // Amit Patel
  { id: 'tx-5', custId: 'cust-3', amount: -330.00, date: '27 May, 2026', type: 'payment', desc: 'Paid for Order #1231' },
  { id: 'tx-6', custId: 'cust-3', amount: 380.00, date: '27 May, 2026', type: 'credit', desc: 'Added Money to Wallet' }
];

export const AppProvider = ({ children }) => {
  // Current user state defaults to null (public homepage landing)
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('md_current_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [activeRole, setActiveRole] = useState(() => {
    return localStorage.getItem('md_active_role') || 'customer';
  });

  const [customers, setCustomers] = useState(() => {
    const saved = localStorage.getItem('md_customers');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        return parsed.map(c => {
          if (!c.email) {
            const match = DEMO_CUSTOMERS.find(d => d.id === c.id);
            return { ...c, email: match ? match.email : `${c.name.split(' ')[0].toLowerCase()}@mydrycleaner.com` };
          }
          return c;
        });
      }
    }
    return DEMO_CUSTOMERS;
  });

  const [deliveryBoys, setDeliveryBoys] = useState(() => {
    const saved = localStorage.getItem('md_delivery_boys');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        return parsed.map(b => {
          if (!b.email) {
            const match = DEMO_DELIVERY_BOYS.find(d => d.id === b.id);
            return { ...b, email: match ? match.email : `${b.name.split(' ')[0].toLowerCase()}@mydrycleaner.com` };
          }
          return b;
        });
      }
    }
    return DEMO_DELIVERY_BOYS;
  });

  const [admins] = useState(DEMO_ADMINS);

  const [services, setServices] = useState(() => {
    const saved = localStorage.getItem('md_services');
    const loaded = saved ? JSON.parse(saved) : DEFAULT_SERVICES;
    return loaded.map(s => {
      if (!s.garmentTypes) {
        const dMatch = DEFAULT_SERVICES.find(d => d.id === s.id);
        return { ...s, garmentTypes: dMatch ? dMatch.garmentTypes : ['Shirt', 'T-shirt', 'Pants', 'Jacket'] };
      }
      return s;
    });
  });

  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('md_orders');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return parsed.map(o => {
            if (!o.status) {
              return { ...o, status: 'Pending' };
            }
            return o;
          });
        }
      } catch (err) {
        console.error("Error loading saved orders:", err);
      }
    }
    return DEFAULT_ORDERS;
  });

  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('md_transactions');
    return saved ? JSON.parse(saved) : DEFAULT_TRANSACTIONS;
  });

  const [notifications, setNotifications] = useState([
    { id: 'n-1', title: 'Order Update', message: 'Order #1234 is Out for Delivery!', read: false, time: '10 mins ago' },
    { id: 'n-2', title: 'Wallet Credited', message: 'Funds added successfully to your wallet.', read: true, time: '2 days ago' }
  ]);

  // Synchronizers
  useEffect(() => {
    localStorage.setItem('md_active_role', activeRole);
  }, [activeRole]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('md_current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('md_current_user');
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('md_services', JSON.stringify(services));
  }, [services]);

  useEffect(() => {
    localStorage.setItem('md_delivery_boys', JSON.stringify(deliveryBoys));
  }, [deliveryBoys]);

  useEffect(() => {
    localStorage.setItem('md_customers', JSON.stringify(customers));
  }, [customers]);

  useEffect(() => {
    localStorage.setItem('md_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('md_transactions', JSON.stringify(transactions));
  }, [transactions]);

  // Auth Helper: Determines role and user object based on email address
  const loginWithEmail = (email, password, isSignUp = false, fullName = '') => {
    const cleanEmail = email.trim().toLowerCase();

    // 1. Check Admins
    const adminUser = admins.find(a => a.email && a.email.toLowerCase() === cleanEmail);
    if (adminUser) {
      setCurrentUser(adminUser);
      setActiveRole('admin');
      addNotification('Admin Sign In', `Logged in as Admin: ${adminUser.name}`);
      return { success: true, role: 'admin', user: adminUser };
    }

    // 2. Check Delivery Boys
    const riderUser = deliveryBoys.find(b => b.email && b.email.toLowerCase() === cleanEmail);
    if (riderUser) {
      setCurrentUser(riderUser);
      setActiveRole('delivery_boy');
      addNotification('Rider Sign In', `Logged in as Rider: ${riderUser.name}`);
      return { success: true, role: 'delivery_boy', user: riderUser };
    }

    // 3. Check Customers
    const existingCust = customers.find(c => c.email && c.email.toLowerCase() === cleanEmail);
    if (existingCust && !isSignUp) {
      setCurrentUser(existingCust);
      setActiveRole('customer');
      addNotification('Welcome Back', `Logged in as ${existingCust.name}`);
      return { success: true, role: 'customer', user: existingCust };
    }

    // 4. Register or Auto-register Customer
    const namePrefix = fullName || cleanEmail.split('@')[0];
    const formattedName = namePrefix.charAt(0).toUpperCase() + namePrefix.slice(1);
    
    const newCustomer = {
      id: 'cust-' + Date.now(),
      name: formattedName,
      phone: '+91 9999999999',
      balance: 0.00,
      memberType: 'Standard Member',
      email: cleanEmail
    };

    setCustomers(prev => [...prev, newCustomer]);
    setCurrentUser(newCustomer);
    setActiveRole('customer');
    addNotification('Account Created', `Welcome to My Drycleaner, ${formattedName}!`);
    return { success: true, role: 'customer', user: newCustomer };
  };

  const login = (role, userObj) => {
    setCurrentUser(userObj);
    setActiveRole(role);
  };

  const logout = () => {
    setCurrentUser(null);
    setActiveRole('customer'); // Fallback to customer landing
    addNotification('Logged Out', 'You have been logged out.');
  };

  // Helper actions
  const addNotification = (title, message) => {
    setNotifications(prev => [
      { id: 'n-' + Date.now(), title, message, read: false, time: 'Just now' },
      ...prev
    ]);
  };

  const addWalletMoney = (custId, amount) => {
    setCustomers(prev => prev.map(c => {
      if (c.id === custId) {
        const updatedBalance = c.balance + amount;
        
        // Update current session user if matches
        if (currentUser && currentUser.id === custId) {
          setCurrentUser(sess => ({ ...sess, balance: updatedBalance }));
        }
        
        return { ...c, balance: updatedBalance };
      }
      return c;
    }));

    setTransactions(prev => [
      {
        id: 'tx-' + Date.now(),
        custId: custId,
        amount: amount,
        date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
        type: 'credit',
        desc: 'Added Money to Wallet'
      },
      ...prev
    ]);

    addNotification('Wallet Credited', `₹${amount} added successfully to your wallet.`);
  };

  const placeOrder = (custId, cartItems, pickupDate, timeSlot, address, instructions, paymentMethod, totalAmt) => {
    const orderId = (Math.floor(Math.random() * 9000) + 1000).toString();
    const subtotal = cartItems.reduce((acc, item) => acc + item.qty * item.price, 0);
    const deliveryFee = 30;
    const discount = paymentMethod === 'Wallet' && totalAmt < subtotal ? subtotal + deliveryFee - totalAmt : 0;
    const finalTotal = totalAmt;

    const customer = customers.find(c => c.id === custId) || currentUser;

    const newOrder = {
      id: orderId,
      customerName: customer ? customer.name : 'Rohan Kumar',
      phone: customer ? customer.phone : '+91 9876543210',
      address: address || '221B Baker Street, London, UK',
      date: pickupDate || new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      timeSlot: timeSlot || '11:00 AM - 01:00 PM',
      items: cartItems.map(item => ({
        id: item.id,
        name: item.name,
        qty: item.qty,
        price: item.price,
        garmentType: item.garmentType
      })),
      subtotal,
      deliveryFee,
      discount,
      total: finalTotal,
      status: 'Pending',
      deliveryBoy: null,
      instructions: instructions || '',
      paymentMethod,
      history: [
        {
          status: 'Pending',
          time: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short' }) + ', ' + new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
        }
      ]
    };

    // If payment method is wallet, deduct balance
    if (paymentMethod === 'Wallet') {
      setCustomers(prev => prev.map(c => {
        if (c.id === custId) {
          const updatedBalance = c.balance - finalTotal;

          if (currentUser && currentUser.id === custId) {
            setCurrentUser(sess => ({ ...sess, balance: updatedBalance }));
          }

          return { ...c, balance: updatedBalance };
        }
        return c;
      }));

      setTransactions(prev => [
        {
          id: 'tx-' + Date.now(),
          custId: custId,
          amount: -finalTotal,
          date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
          type: 'payment',
          desc: `Paid for Order #${orderId}`
        },
        ...prev
      ]);
    }

    setOrders(prev => [newOrder, ...prev]);
    addNotification('Order Placed', `Order #${orderId} has been placed successfully.`);
    return orderId;
  };

  const updateOrderStatus = (orderId, newStatus) => {
    setOrders(prev => prev.map(order => {
      if (order.id === orderId) {
        const timeStr = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short' }) + ', ' + new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
        
        const alreadyExists = order.history.some(h => h.status === newStatus);
        const newHistory = alreadyExists 
          ? order.history 
          : [...order.history, { status: newStatus, time: timeStr }];

        // Add earnings to delivery boy if status is delivered
        if (newStatus === 'Delivered' && order.deliveryBoy) {
          setDeliveryBoys(boys => boys.map(boy => {
            if (boy.name === order.deliveryBoy) {
              const updatedEarnings = boy.earnings + 50;

              if (currentUser && currentUser.name === boy.name) {
                setCurrentUser(sess => ({ ...sess, earnings: updatedEarnings }));
              }

              return { ...boy, earnings: updatedEarnings };
            }
            return boy;
          }));
        }

        return {
          ...order,
          status: newStatus,
          history: newHistory
        };
      }
      return order;
    }));

    addNotification('Order Update', `Order #${orderId} status changed to ${newStatus}.`);
  };

  const assignDeliveryBoy = (orderId, deliveryBoyName) => {
    setOrders(prev => prev.map(order => {
      if (order.id === orderId) {
        const timeStr = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short' }) + ', ' + new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
        
        const hasAssigned = order.history.some(h => h.status === 'Assigned');
        const newHistory = hasAssigned 
          ? order.history 
          : [...order.history, { status: 'Assigned', time: timeStr }];

        return {
          ...order,
          deliveryBoy: deliveryBoyName,
          status: order.status === 'Pending' ? 'Assigned' : order.status,
          history: newHistory
        };
      }
      return order;
    }));

    addNotification('Rider Assigned', `Rider ${deliveryBoyName} has been assigned to Order #${orderId}.`);
  };

  const updateServicePrice = (serviceId, newPrice) => {
    setServices(prev => prev.map(service => {
      if (service.id === serviceId) {
        return { ...service, price: parseFloat(newPrice) };
      }
      return service;
    }));
  };

  const addService = (name, price, unit, description) => {
    const id = name.toLowerCase().replace(/\s+/g, '-');
    const newService = {
      id,
      name,
      price: parseFloat(price),
      unit,
      description,
      icon: 'Shirt',
      garmentTypes: ['Shirt', 'T-shirt', 'Pants', 'Jacket']
    };
    setServices(prev => [...prev, newService]);
  };

  const addGarmentTypeToService = (serviceId, garmentName) => {
    if (!garmentName.trim()) return;
    setServices(prev => prev.map(s => {
      if (s.id === serviceId) {
        const currentTypes = s.garmentTypes || [];
        if (currentTypes.includes(garmentName.trim())) return s;
        return { ...s, garmentTypes: [...currentTypes, garmentName.trim()] };
      }
      return s;
    }));
    addNotification('Service Updated', `Added garment type "${garmentName}" to service.`);
  };

  const deleteService = (serviceId) => {
    setServices(prev => prev.filter(s => s.id !== serviceId));
    addNotification('Service Deleted', `Service has been removed from catalog.`);
  };

  const addDeliveryBoy = (name, phone) => {
    const newBoy = {
      id: 'db-' + Date.now(),
      name,
      phone,
      status: 'Active',
      earnings: 0,
      email: name.split(' ')[0].toLowerCase() + '@mydrycleaner.com'
    };
    setDeliveryBoys(prev => [...prev, newBoy]);
  };

  const resetAllData = () => {
    localStorage.removeItem('md_services');
    localStorage.removeItem('md_delivery_boys');
    localStorage.removeItem('md_customers');
    localStorage.removeItem('md_orders');
    localStorage.removeItem('md_transactions');
    localStorage.removeItem('md_current_user');
    
    setServices(DEFAULT_SERVICES);
    setDeliveryBoys(DEMO_DELIVERY_BOYS);
    setCustomers(DEMO_CUSTOMERS);
    setOrders(DEFAULT_ORDERS);
    setTransactions(DEFAULT_TRANSACTIONS);
    setCurrentUser(null);
    setActiveRole('customer');
  };

  return (
    <AppContext.Provider value={{
      currentUser,
      activeRole,
      loginWithEmail,
      login,
      logout,
      customers,
      deliveryBoys,
      admins,
      services,
      orders,
      transactions,
      notifications,
      addWalletMoney,
      placeOrder,
      updateOrderStatus,
      assignDeliveryBoy,
      updateServicePrice,
      addService,
      addDeliveryBoy,
      resetAllData,
      addNotification,
      addGarmentTypeToService,
      deleteService
    }}>
      {children}
    </AppContext.Provider>
  );
};
