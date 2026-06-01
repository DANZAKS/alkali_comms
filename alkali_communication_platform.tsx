import React, { useState, useEffect, useRef } from 'react';
import { 
  Smartphone, Wifi, Tv, Zap, Wallet, ShoppingBag, Search, User, 
  Shield, Activity, Plus, X, ChevronRight, CreditCard, ArrowUpRight, 
  CheckCircle, TrendingUp, PlusCircle, Eye, Heart, Bell, Trash2, Sliders,
  ShoppingBag as CartIcon, HelpCircle, Sparkles, Send, RefreshCw, BarChart2, Check, ArrowLeft
} from 'lucide-react';

// Premium black & gold theme styling tokens to match the uploaded Alkali Communication logo
const styles = {
  customScroll: `
    ::-webkit-scrollbar {
      width: 6px;
      height: 6px;
    }
    ::-webkit-scrollbar-track {
      background: rgba(255, 255, 255, 0.02);
    }
    ::-webkit-scrollbar-thumb {
      background: rgba(212, 175, 55, 0.3); /* Metallic Gold */
      border-radius: 4px;
    }
    ::-webkit-scrollbar-thumb:hover {
      background: rgba(212, 175, 55, 0.6);
    }
  `,
  glowEffect: {
    boxShadow: '0 0 25px rgba(212, 175, 55, 0.2)'
  },
  neonText: {
    textShadow: '0 0 10px rgba(212, 175, 55, 0.5)'
  }
};

const LOGO_SRC = "file_0000000066d072469cc77f3364b50079.png";

const NETWORKS = [
  { id: 'mtn', name: 'MTN Nigeria', logo: '🟡', color: 'bg-yellow-500' },
  { id: 'airtel', name: 'Airtel', logo: '🔴', color: 'bg-red-600' },
  { id: 'glo', name: 'Glo', logo: '🟢', color: 'bg-green-600' },
  { id: '9mobile', name: '9mobile', logo: '🟢🟢', color: 'bg-teal-700' }
];

const DATA_PLANS = {
  mtn: [
    { id: 'm1', size: '1.2GB', price: 350, validity: '30 Days' },
    { id: 'm2', size: '3GB', price: 1000, validity: '30 Days' },
    { id: 'm3', size: '10GB', price: 2500, validity: '30 Days' },
    { id: 'm4', size: '20GB', price: 4500, validity: '30 Days' }
  ],
  airtel: [
    { id: 'a1', size: '1.5GB', price: 400, validity: '30 Days' },
    { id: 'a2', size: '4.5GB', price: 1200, validity: '30 Days' },
    { id: 'a3', size: '12GB', price: 2800, validity: '30 Days' },
    { id: 'a4', size: '25GB', price: 5000, validity: '30 Days' }
  ],
  glo: [
    { id: 'g1', size: '2GB', price: 450, validity: '30 Days' },
    { id: 'g2', size: '5.8GB', price: 1350, validity: '30 Days' },
    { id: 'g3', size: '15GB', price: 3000, validity: '30 Days' },
    { id: 'g4', size: '30GB', price: 5500, validity: '30 Days' }
  ],
  '9mobile': [
    { id: '91', size: '1.5GB', price: 400, validity: '30 Days' },
    { id: '92', size: '4GB', price: 1100, validity: '30 Days' },
    { id: '93', size: '11GB', price: 2600, validity: '30 Days' },
    { id: '94', size: '22GB', price: 4700, validity: '30 Days' }
  ]
};

const ELECTRICITY_PROVIDERS = [
  { id: 'ikedc', name: 'Ikeja Electricity (IKEDC)' },
  { id: 'kedco', name: 'Kano Electricity (KEDCO)' },
  { id: 'aedc', name: 'Abuja Electricity (AEDC)' },
  { id: 'eedc', name: 'Enugu Electricity (EEDC)' }
];

const CABLE_PROVIDERS = [
  { id: 'dstv', name: 'DSTV', packages: [
    { id: 'd1', name: 'DStv Yanga', price: 4200 },
    { id: 'd2', name: 'DStv Confam', price: 7400 },
    { id: 'd3', name: 'DStv Compact Plus', price: 16600 },
    { id: 'd4', name: 'DStv Premium', price: 24500 }
  ]},
  { id: 'gotv', name: 'GOTV', packages: [
    { id: 'gotv_lite', name: 'GOtv Lite', price: 1100 },
    { id: 'gotv_value', name: 'GOtv Value', price: 2100 },
    { id: 'gotv_plus', name: 'GOtv Plus', price: 4300 },
    { id: 'gotv_max', name: 'GOtv Max', price: 4850 }
  ]},
  { id: 'startimes', name: 'Startimes', packages: [
    { id: 's_nova', name: 'Nova Package', price: 1500 },
    { id: 's_basic', name: 'Basic Package', price: 2600 },
    { id: 's_classic', name: 'Classic Package', price: 3800 },
    { id: 's_super', name: 'Super Package', price: 6500 }
  ]}
];

const INITIAL_PRODUCTS = [
  {
    id: 'p1',
    name: 'Alkali Apex Smart Watch Ultra',
    price: 45000,
    category: 'Smart Watches',
    image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&q=80&w=400',
    description: 'Rugged design with a massive Retina display, dual-frequency GPS, and up to 48 hours of battery life with customizable gold action button.',
    specs: ['Battery: 48 Hours', 'Screen: Always-On OLED', 'Waterproof: IPX8 rating', 'Gold Accent Ring'],
    rating: 4.9,
    reviews: 142,
    badge: 'Best Seller',
    isFeatured: true
  },
  {
    id: 'p2',
    name: 'Acoustic Pro Anc Earbuds',
    price: 28000,
    category: 'AirPods & Earbuds',
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&q=80&w=400',
    description: 'Immersive sound with high-grade Active Noise Cancellation, personalized transparency, and premium gold acoustic trim.',
    specs: ['Anc level: -45dB', 'Battery Life: 32h with Case', 'Bluetooth Version: 5.3', 'Type-C Smart Charging'],
    rating: 4.8,
    reviews: 98,
    badge: 'Popular',
    isFeatured: true
  },
  {
    id: 'p3',
    name: 'SuperCharge 30W Power Bank',
    price: 15500,
    category: 'Power Banks',
    image: 'https://images.unsplash.com/photo-1609592424085-f55a1d5dc370?auto=format&fit=crop&q=80&w=400',
    description: 'Ultra-slim high capacity charging brick with status LED screen and dual PD ports for fast charging multiple devices simultaneously.',
    specs: ['Capacity: 20,000mAh', 'Output power: 30W Max PD', 'Input: Dual ports', 'Weight: 240g'],
    rating: 4.7,
    reviews: 215,
    badge: 'Essential',
    isFeatured: true
  },
  {
    id: 'p4',
    name: 'NitroX Pro Gaming Headset',
    price: 35000,
    category: 'Gaming Accessories',
    image: 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&q=80&w=400',
    description: 'Engineered for competitive gaming. Crystal clear mic clarity, memory foam ear cups, and glowing futuristic RGB gold aura effects.',
    specs: ['Sound: 7.1 Surround', 'Glow Aura: RGB customizable', 'Cable Type: Braided Fiber', 'Mic: Smart Noise Filtering'],
    rating: 4.9,
    reviews: 73,
    badge: 'Pro Choice',
    isFeatured: true
  },
  {
    id: 'p5',
    name: 'MagSafe Cyberphone Case',
    price: 5000,
    category: 'Phone Cases',
    image: 'https://images.unsplash.com/photo-1601784551144-7ba536817576?auto=format&fit=crop&q=80&w=400',
    description: 'Premium carbon-fiber bumper case with reinforced gold corners and an integrated high-strength magnet ring for MagSafe charging.',
    specs: ['Material: TPU + Polycarbonate', 'Magnets: N52 Neodymium', 'Drop Protection: Up to 12 feet', 'Thickness: 1.2mm'],
    rating: 4.5,
    reviews: 340,
    badge: 'Sleek',
    isFeatured: false
  },
  {
    id: 'p6',
    name: 'VoltWave 2.0 Bluetooth Speaker',
    price: 38000,
    category: 'Bluetooth Speakers',
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&q=80&w=400',
    description: 'Waterproof portable speaker with heavy vibrating bass diaphragm and synchronization of gold party lights to your music beat.',
    specs: ['Power Output: 20W', 'Battery Life: 15 Hours', 'Water resistance: IPX7', 'Gold Party Sync mode'],
    rating: 4.7,
    reviews: 89,
    badge: 'New Arrival',
    isFeatured: false
  }
];

const INITIAL_TRANSACTIONS = [
  { id: 'T-1029', type: 'Data', detail: 'MTN 5GB - 08140320491', amount: 1200, status: 'Success', date: 'May 20, 2026' },
  { id: 'T-1028', type: 'Fund Wallet', detail: 'Card Funding (Paystack)', amount: 10000, status: 'Success', date: 'May 19, 2026' },
  { id: 'T-1027', type: 'Electricity', detail: 'KEDCO - Meter 450912440', amount: 5000, status: 'Success', date: 'May 18, 2026' },
  { id: 'T-1026', type: 'Purchase', detail: 'Acoustic Pro Earbuds', amount: 28000, status: 'Success', date: 'May 15, 2026' },
  { id: 'T-1025', type: 'Cable TV', detail: 'DSTV Yanga Subscription', amount: 4200, status: 'Failed', date: 'May 12, 2026' }
];

export default function App() {
  // Navigation & Screens state
  const [currentView, setCurrentView] = useState('home'); // home, vtu-data, vtu-airtime, electricity, cable-tv, shop, wallet
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [wishlist, setWishlist] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Custom alerts/toasts state
  const [toasts, setToasts] = useState([]);
  
  // Dynamic stores
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [transactions, setTransactions] = useState(INITIAL_TRANSACTIONS);
  const [walletBalance, setWalletBalance] = useState(15750);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  // Form Inputs
  const [dataNetwork, setDataNetwork] = useState('mtn');
  const [dataPhone, setDataPhone] = useState('');
  const [selectedDataPlan, setSelectedDataPlan] = useState('');
  
  const [airtimeNetwork, setAirtimeNetwork] = useState('mtn');
  const [airtimePhone, setAirtimePhone] = useState('');
  const [airtimeAmount, setAirtimeAmount] = useState('');

  const [elecProvider, setElecProvider] = useState('ikedc');
  const [elecMeter, setElecMeter] = useState('');
  const [elecAmount, setElecAmount] = useState('');

  const [cableProvider, setCableProvider] = useState('dstv');
  const [cableSmartCard, setCableSmartCard] = useState('');
  const [selectedCablePackage, setSelectedCablePackage] = useState('');

  // Wallet Funding State
  const [fundingAmount, setFundingAmount] = useState('');
  const [isFundingModalOpen, setIsFundingModalOpen] = useState(false);

  // User auth state simulation
  const [user, setUser] = useState({
    name: 'Abubakar Alkali',
    email: 'alkali@alkalicomms.com',
    phone: '08140320491'
  });
  
  // AI assistant states
  const [isAIOpen, setIsAIOpen] = useState(false);
  const [aiMessage, setAiMessage] = useState('');
  const [aiHistory, setAiHistory] = useState([
    { role: 'model', parts: [{ text: "Hello! I am Alkali Cyber-Assistant. Ask me anything about our gadgets, current data bundle prices, or system details." }] }
  ]);
  const [isAILoading, setIsAILoading] = useState(false);

  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  // Cart operations
  const addToCart = (product) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === product.id);
      if (existing) {
        addToast(`Increased quantity of ${product.name} in cart`);
        return prevCart.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      addToast(`${product.name} added to cart!`);
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter((item) => item.id !== productId));
    addToast('Item removed from cart', 'info');
  };

  const updateCartQuantity = (productId, amount) => {
    setCart((prev) => prev.map((item) => {
      if (item.id === productId) {
        const newQty = item.quantity + amount;
        return newQty > 0 ? { ...item, quantity: newQty } : item;
      }
      return item;
    }));
  };

  const toggleWishlist = (product) => {
    setWishlist((prev) => {
      const exists = prev.find((item) => item.id === product.id);
      if (exists) {
        addToast(`Removed ${product.name} from wishlist`, 'info');
        return prev.filter((item) => item.id !== product.id);
      } else {
        addToast(`Added ${product.name} to wishlist!`);
        return [...prev, product];
      }
    });
  };

  const handlePurchaseData = (e) => {
    e.preventDefault();
    if (!dataPhone || !selectedDataPlan) {
      addToast('Please fill out all fields', 'error');
      return;
    }
    const plan = DATA_PLANS[dataNetwork].find(p => p.id === selectedDataPlan);
    if (!plan) return;

    if (walletBalance < plan.price) {
      addToast('Insufficient wallet balance. Please fund your wallet.', 'error');
      return;
    }

    setWalletBalance((prev) => prev - plan.price);
    const newTx = {
      id: `T-${Math.floor(1000 + Math.random() * 9000)}`,
      type: 'Data',
      detail: `${dataNetwork.toUpperCase()} ${plan.size} - ${dataPhone}`,
      amount: plan.price,
      status: 'Success',
      date: 'Today'
    };
    setTransactions((prev) => [newTx, ...prev]);
    addToast(`Purchase Successful! ${plan.size} data activated on ${dataPhone}`);
    setDataPhone('');
    setSelectedDataPlan('');
  };

  const handlePurchaseAirtime = (e) => {
    e.preventDefault();
    const amountVal = parseFloat(airtimeAmount);
    if (!airtimePhone || !amountVal || amountVal <= 0) {
      addToast('Please enter a valid phone number and amount', 'error');
      return;
    }

    if (walletBalance < amountVal) {
      addToast('Insufficient wallet balance', 'error');
      return;
    }

    setWalletBalance((prev) => prev - amountVal);
    const newTx = {
      id: `T-${Math.floor(1000 + Math.random() * 9000)}`,
      type: 'Airtime',
      detail: `${airtimeNetwork.toUpperCase()} Airtime - ${airtimePhone}`,
      amount: amountVal,
      status: 'Success',
      date: 'Today'
    };
    setTransactions((prev) => [newTx, ...prev]);
    addToast(`Successfully recharged ₦${amountVal} airtime on ${airtimePhone}`);
    setAirtimePhone('');
    setAirtimeAmount('');
  };

  const handlePayElectricity = (e) => {
    e.preventDefault();
    const amountVal = parseFloat(elecAmount);
    if (!elecMeter || !amountVal || amountVal <= 0) {
      addToast('Please enter valid details', 'error');
      return;
    }

    if (walletBalance < amountVal) {
      addToast('Insufficient balance', 'error');
      return;
    }

    setWalletBalance((prev) => prev - amountVal);
    const newTx = {
      id: `T-${Math.floor(1000 + Math.random() * 9000)}`,
      type: 'Electricity',
      detail: `${elecProvider.toUpperCase()} - Meter: ${elecMeter}`,
      amount: amountVal,
      status: 'Success',
      date: 'Today'
    };
    setTransactions((prev) => [newTx, ...prev]);
    addToast(`Payment of ₦${amountVal} for meter ${elecMeter} was successful! Token dispatched.`);
    setElecMeter('');
    setElecAmount('');
  };

  const handlePayCable = (e) => {
    e.preventDefault();
    if (!cableSmartCard || !selectedCablePackage) {
      addToast('Please fill out card number and packages', 'error');
      return;
    }

    const providerData = CABLE_PROVIDERS.find(p => p.id === cableProvider);
    const selectedPkg = providerData?.packages.find(p => p.id === selectedCablePackage);
    if (!selectedPkg) return;

    if (walletBalance < selectedPkg.price) {
      addToast('Insufficient balance', 'error');
      return;
    }

    setWalletBalance((prev) => prev - selectedPkg.price);
    const newTx = {
      id: `T-${Math.floor(1000 + Math.random() * 9000)}`,
      type: 'Cable TV',
      detail: `${cableProvider.toUpperCase()} - ${selectedPkg.name} (${cableSmartCard})`,
      amount: selectedPkg.price,
      status: 'Success',
      date: 'Today'
    };
    setTransactions((prev) => [newTx, ...prev]);
    addToast(`Successfully subscribed to ${selectedPkg.name} for smart card ${cableSmartCard}`);
    setCableSmartCard('');
    setSelectedCablePackage('');
  };

  const handleFundWallet = (e) => {
    e.preventDefault();
    const amountVal = parseFloat(fundingAmount);
    if (!amountVal || amountVal < 100) {
      addToast('Minimum deposit is ₦100', 'error');
      return;
    }

    addToast('Processing transaction secure gateway...', 'info');
    setTimeout(() => {
      setWalletBalance((prev) => prev + amountVal);
      const newTx = {
        id: `T-${Math.floor(1000 + Math.random() * 9000)}`,
        type: 'Fund Wallet',
        detail: 'Card Funding (Monnify/Paystack Mock)',
        amount: amountVal,
        status: 'Success',
        date: 'Today'
      };
      setTransactions((prev) => [newTx, ...prev]);
      addToast(`Successfully funded wallet with ₦${amountVal.toLocaleString()}`);
      setFundingAmount('');
      setIsFundingModalOpen(false);
    }, 1500);
  };

  const handleCheckout = () => {
    if (cart.length === 0) {
      addToast('Your cart is empty', 'error');
      return;
    }

    const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    
    // Constructing detailed WhatsApp checkout message
    let messageText = `Hello Alkali Communication!\n\nI want to place an order for the following gadgets:\n\n`;
    cart.forEach((item, index) => {
      messageText += `${index + 1}. *${item.name}*\n   Qty: ${item.quantity} | Total Price: ₦${(item.price * item.quantity).toLocaleString()}\n\n`;
    });
    messageText += `*Total Order Value*: ₦${total.toLocaleString()}\n\nMy Registered Details:\n- Name: ${user.name}\n- Phone: ${user.phone}\n\nPlease finalize my order processing!`;

    const encodedMessage = encodeURIComponent(messageText);
    const whatsappUrl = `https://wa.me/2348140320491?text=${encodedMessage}`;
    
    // Open WhatsApp link in a secure new tab
    window.open(whatsappUrl, '_blank');

    // Recording the dispatch entry in our simulated transactions ledger logs
    const newTx = {
      id: `ORD-${Math.floor(10000 + Math.random() * 90000)}`,
      type: 'Purchase',
      detail: `Order Dispatch: ${cart.length} item(s) sent to WhatsApp`,
      amount: total,
      status: 'Success',
      date: 'Today'
    };
    setTransactions((prev) => [newTx, ...prev]);

    addToast('Routing order to WhatsApp for fulfillment!', 'success');
    setCart([]);
    setIsCartOpen(false);
  };

  const askAI = async (e) => {
    e.preventDefault();
    if (!aiMessage.trim()) return;

    const userMsg = aiMessage;
    setAiMessage('');
    const updatedHistory = [...aiHistory, { role: 'user', parts: [{ text: userMsg }] }];
    setAiHistory(updatedHistory);
    setIsAILoading(true);

    try {
      const systemInstruction = `
        You are "Alkali Cyber-Assistant", a helpful, elite AI specialist for "Alkali Communication".
        The platform sells gadgets, accessories (Smart Watches, Earbuds, Powerbanks, Gaming headphones, Speakers) and provides automated fintech VTU data & airtime bundles, electricity bill payments, and smart card cable recharge.
        - Answer creatively using golden high tech futuristic terminology. 
        - Promote our high-grade watches, ANC earbuds, and easy automated wallet service.
        - Be friendly, concise (2-4 sentences max), and luxury-focused.
      `;

      const payload = {
        contents: updatedHistory,
        systemInstruction: {
          parts: [{ text: systemInstruction }]
        }
      };

      const apiKey = ""; // Built-in preview system handles dynamic mapping
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const result = await response.json();
      const answer = result.candidates?.[0]?.content?.parts?.[0]?.text || "System diagnostics completed. Connecting to local server link was interrupted. Please ask me again.";

      setAiHistory((prev) => [...prev, { role: 'model', parts: [{ text: answer }] }]);
    } catch (error) {
      console.error(error);
      setAiHistory((prev) => [...prev, { role: 'model', parts: [{ text: "Operational offline. System error connecting with central network nodes. Please check back shortly." }] }]);
    } finally {
      setIsAILoading(false);
    }
  };

  // Scroll to products helper
  const scrollToProducts = () => {
    setCurrentView('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-white flex flex-col font-sans relative overflow-x-hidden select-none selection:bg-[#D4AF37]/30">
      
      {/* Ambient Blur Highlights */}
      <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-[#D4AF37]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-[800px] right-10 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-40 left-10 w-[300px] h-[300px] bg-[#D4AF37]/5 rounded-full blur-[100px] pointer-events-none" />

      {/* STYLES ELEMENT FOR CUSTOM UTILITIES */}
      <style>{styles.customScroll}</style>

      {/* Toast Notification Container */}
      <div className="fixed top-24 right-4 z-50 flex flex-col gap-2 max-w-sm pointer-events-auto">
        {toasts.map((toast) => (
          <div 
            key={toast.id} 
            className={`flex items-center gap-3 p-4 rounded-xl border backdrop-blur-md shadow-2xl transition-all duration-300 transform translate-y-0 animate-fade-in ${
              toast.type === 'error' 
                ? 'bg-red-950/80 border-red-500/30 text-red-200 shadow-red-500/5' 
                : toast.type === 'info'
                ? 'bg-amber-950/80 border-amber-500/30 text-amber-200'
                : 'bg-black/80 border-[#D4AF37]/30 text-amber-200 shadow-amber-500/5'
            }`}
          >
            {toast.type === 'error' ? (
              <span className="p-1 rounded-full bg-red-500/20 text-red-400">⚠️</span>
            ) : (
              <span className="p-1 rounded-full bg-amber-500/20 text-amber-400">✓</span>
            )}
            <p className="text-sm font-medium">{toast.message}</p>
          </div>
        ))}
      </div>

      {/* Header/Navbar */}
      <header className="sticky top-0 z-40 bg-black/60 backdrop-blur-xl border-b border-white/5 transition-all duration-300 px-4 py-2.5 md:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Logo Frame: Optimized size, no clipping, high-definition display */}
          <div onClick={() => setCurrentView('home')} className="flex items-center gap-3 cursor-pointer group">
            <div className="w-16 h-16 flex items-center justify-center transition-transform duration-300 group-hover:scale-105 p-0.5">
              <img 
                src={LOGO_SRC} 
                alt="Alkali Communication Emblem" 
                className="w-full h-full object-contain filter drop-shadow-[0_0_15px_rgba(212,175,55,0.4)]" 
              />
            </div>
            <div>
              <h1 className="text-lg md:text-xl font-bold bg-gradient-to-r from-white via-slate-100 to-[#D4AF37] bg-clip-text text-transparent uppercase tracking-wider leading-none">
                Alkali
              </h1>
              <span className="text-[10px] uppercase text-[#D4AF37] tracking-widest block font-bold mt-1" style={styles.neonText}>
                Communication
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
            <button 
              onClick={() => setCurrentView('home')} 
              className={`hover:text-[#D4AF37] transition-colors ${currentView === 'home' ? 'text-[#D4AF37]' : ''}`}
            >
              Overview
            </button>
            <button 
              onClick={() => setCurrentView('shop')} 
              className={`hover:text-[#D4AF37] transition-colors ${currentView === 'shop' ? 'text-[#D4AF37]' : ''}`}
            >
              Gadget Store
            </button>
            <button 
              onClick={() => setCurrentView('wallet')} 
              className={`hover:text-[#D4AF37] transition-colors ${currentView === 'wallet' ? 'text-[#D4AF37]' : ''}`}
            >
              My Wallet
            </button>
            <div className="h-4 w-[1px] bg-white/10" />
            
            <span className="text-slate-500 text-xs uppercase">Services:</span>
            <button onClick={() => setCurrentView('vtu-data')} className="text-slate-400 hover:text-[#D4AF37] text-xs py-1 px-2 rounded-md bg-white/5 border border-white/5">
              Data Bundle
            </button>
            <button onClick={() => setCurrentView('vtu-airtime')} className="text-slate-400 hover:text-[#D4AF37] text-xs py-1 px-2 rounded-md bg-white/5 border border-white/5">
              Airtime
            </button>
          </nav>

          {/* User Interface actions */}
          <div className="flex items-center gap-3">

            {/* Cart drawer activator */}
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-slate-200 transition-all duration-200"
            >
              <CartIcon className="w-4 h-4" />
              {cart.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-[#D4AF37] text-black text-[10px] font-black rounded-full flex items-center justify-center animate-pulse">
                  {cart.reduce((sum, item) => sum + item.quantity, 0)}
                </span>
              )}
            </button>

            {/* Wallet quick summary widget */}
            <div onClick={() => setCurrentView('wallet')} className="flex items-center gap-2 bg-gradient-to-r from-amber-950/20 to-stone-950/20 border border-white/5 pl-2.5 pr-3 py-1 rounded-xl cursor-pointer hover:border-[#D4AF37]/30 transition-all">
              <div className="w-6 h-6 rounded-full bg-stone-800 text-xs text-[#D4AF37] font-black flex items-center justify-center border border-amber-400/20">
                {user.name.split(' ').map(n=>n[0]).join('')}
              </div>
              <div className="hidden lg:block text-left">
                <p className="text-[11px] text-slate-400 leading-none">Wallet Balance</p>
                <p className="text-xs text-white font-bold">₦{walletBalance.toLocaleString()}</p>
              </div>
            </div>
          </div>

        </div>
      </header>

      {/* Cart Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-md transition-opacity" onClick={() => setIsCartOpen(false)} />
          <div className="absolute inset-y-0 right-0 max-w-full flex">
            <div className="w-screen max-w-md bg-[#0F0F11]/95 border-l border-white/10 text-white flex flex-col shadow-2xl">
              
              <div className="p-6 border-b border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-[#D4AF37]" />
                  <h2 className="text-lg font-bold">Your Cart</h2>
                </div>
                <button onClick={() => setIsCartOpen(false)} className="p-1 hover:bg-white/10 rounded-lg text-slate-400 hover:text-white transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Cart Items Scroll Area */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4" style={{maxHeight: 'calc(100vh - 240px)'}}>
                {cart.length === 0 ? (
                  <div className="h-64 flex flex-col items-center justify-center text-slate-500 gap-3">
                    <ShoppingBag className="w-12 h-12 text-slate-700 stroke-1" />
                    <p className="text-sm">Your virtual shopping bag is empty.</p>
                    <button 
                      onClick={() => { setIsCartOpen(false); setCurrentView('shop'); }} 
                      className="mt-2 text-xs text-[#D4AF37] font-bold hover:underline"
                    >
                      Browse Cyber Store
                    </button>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div key={item.id} className="flex gap-4 p-3 rounded-xl bg-white/5 border border-white/5 items-center">
                      <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg bg-slate-900 border border-white/10" />
                      <div className="flex-1">
                        <h4 className="text-sm font-semibold text-slate-100 line-clamp-1">{item.name}</h4>
                        <p className="text-xs text-[#D4AF37] mt-0.5">₦{item.price.toLocaleString()}</p>
                        
                        <div className="flex items-center gap-2 mt-2">
                          <button 
                            onClick={() => updateCartQuantity(item.id, -1)} 
                            className="w-5 h-5 bg-white/5 rounded-md hover:bg-white/10 flex items-center justify-center text-xs text-slate-300"
                          >
                            -
                          </button>
                          <span className="text-xs font-semibold px-2">{item.quantity}</span>
                          <button 
                            onClick={() => updateCartQuantity(item.id, 1)} 
                            className="w-5 h-5 bg-white/5 rounded-md hover:bg-white/10 flex items-center justify-center text-xs text-slate-300"
                          >
                            +
                          </button>
                        </div>
                      </div>
                      <button 
                        onClick={() => removeFromCart(item.id)} 
                        className="p-1.5 hover:bg-red-950/50 rounded-lg text-slate-500 hover:text-red-400 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))
                )}
              </div>

              {/* Cart Footer Checkout Actions */}
              {cart.length > 0 && (
                <div className="p-6 border-t border-white/5 bg-black/40 space-y-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-400">Total amount:</span>
                    <span className="text-lg font-bold text-[#D4AF37]">
                      ₦{cart.reduce((total, item) => total + (item.price * item.quantity), 0).toLocaleString()}
                    </span>
                  </div>

                  <div className="rounded-xl bg-amber-950/20 border border-amber-500/20 p-3 text-[11px] text-amber-300 flex items-start gap-2">
                    <Shield className="w-4 h-4 flex-shrink-0" />
                    <span>Securely processes directly from your digital communication wallet.</span>
                  </div>

                  <button 
                    onClick={handleCheckout}
                    className="w-full bg-gradient-to-r from-amber-600 to-[#D4AF37] hover:opacity-90 text-black font-bold py-3 px-4 rounded-xl transition-all shadow-lg shadow-amber-500/10 flex items-center justify-center gap-2"
                  >
                    <span>Proceed to Checkout (WhatsApp)</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}

            </div>
          </div>
        </div>
      )}

      {/* Wallet Deposit modal portal */}
      {isFundingModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={() => setIsFundingModalOpen(false)} />
          <div className="bg-[#121214] border border-white/10 rounded-2xl p-6 max-w-sm w-full relative z-10 shadow-2xl">
            <button 
              onClick={() => setIsFundingModalOpen(false)} 
              className="absolute top-4 right-4 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="text-center mb-6">
              <div className="w-12 h-12 bg-amber-500/10 text-[#D4AF37] rounded-xl flex items-center justify-center mx-auto mb-3">
                <Wallet className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold">Fund Your Wallet</h3>
              <p className="text-xs text-slate-400 mt-1">Instant funding via Monnify, Paystack, or Bank Transfer</p>
            </div>

            <form onSubmit={handleFundWallet} className="space-y-4">
              <div>
                <label className="text-xs text-slate-400 uppercase tracking-wider block mb-1">Deposit Amount (₦)</label>
                <input 
                  type="number" 
                  value={fundingAmount}
                  onChange={(e) => setFundingAmount(e.target.value)}
                  placeholder="e.g. 5000"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-[#D4AF37] text-center font-bold text-lg"
                  required
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                {[1000, 2000, 5000].map(amt => (
                  <button 
                    key={amt} 
                    type="button" 
                    onClick={() => setFundingAmount(amt.toString())}
                    className="py-1.5 px-2 bg-white/5 hover:bg-white/10 border border-white/5 rounded-lg text-xs font-semibold text-slate-300"
                  >
                    +₦{amt}
                  </button>
                ))}
              </div>

              <button 
                type="submit"
                className="w-full bg-[#D4AF37] hover:bg-amber-400 text-black font-bold py-3 rounded-xl transition-all shadow-lg shadow-amber-500/20"
              >
                Simulate Secure Paystack
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Main View Area */}
      <main className="flex-1">

        {/* 1. HOME VIEW */}
        {currentView === 'home' && (
          <div className="space-y-16 pb-16">
            
            {/* HERO SECTION */}
            <section className="relative max-w-7xl mx-auto px-4 pt-10 md:pt-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              <div className="lg:col-span-7 text-left space-y-6 relative z-10">
                <div className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500/10 to-transparent border border-amber-400/20 px-3 py-1 rounded-full text-xs text-[#D4AF37] font-bold">
                  <Sparkles className="w-3.5 h-3.5 animate-spin-slow" />
                  <span>The Ultimate Automated Connectivity Platform</span>
                </div>
                
                <h2 className="text-4xl md:text-6xl font-black tracking-tight leading-none text-white">
                  Premium Gadgets <br />
                  <span className="bg-gradient-to-r from-amber-500 via-amber-300 to-[#D4AF37] bg-clip-text text-transparent">
                    & Smart VTU Services
                  </span>
                </h2>

                <p className="text-sm md:text-base text-slate-400 max-w-xl leading-relaxed">
                  Experience seamless lifestyle management. Purchase authentic top-tier accessories, recharge high-speed data plans, clear electricity bills, and subscribe to television packs in a fast, automated cyberpunk-themed dashboard.
                </p>

                <div className="flex flex-wrap gap-4 pt-2">
                  <button 
                    onClick={() => setCurrentView('vtu-data')}
                    className="px-6 py-3.5 bg-gradient-to-r from-amber-600 to-[#D4AF37] text-black font-bold rounded-xl shadow-lg shadow-amber-500/20 hover:opacity-90 hover:scale-[1.02] transition-all flex items-center gap-2 text-sm"
                  >
                    <span>Instant Data Bundle</span>
                    <Wifi className="w-4 h-4 text-black" />
                  </button>
                  <button 
                    onClick={scrollToProducts}
                    className="px-6 py-3.5 bg-white/5 hover:bg-white/10 text-white font-bold rounded-xl border border-white/10 hover:border-[#D4AF37]/30 transition-all text-sm flex items-center gap-2"
                  >
                    <span>Explore Gadget Shop</span>
                    <ShoppingBag className="w-4 h-4 text-[#D4AF37]" />
                  </button>
                </div>

                {/* Micro stats counter widget */}
                <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/5 max-w-md">
                  <div>
                    <h5 className="text-xl md:text-2xl font-black text-white">99.9%</h5>
                    <p className="text-[11px] text-slate-400 uppercase tracking-widest mt-0.5">Uptime SLA</p>
                  </div>
                  <div>
                    <h5 className="text-xl md:text-2xl font-black text-white">10K+</h5>
                    <p className="text-[11px] text-slate-400 uppercase tracking-widest mt-0.5">Orders Processed</p>
                  </div>
                  <div>
                    <h5 className="text-xl md:text-2xl font-black text-[#D4AF37]">₦0.00</h5>
                    <p className="text-[11px] text-slate-400 uppercase tracking-widest mt-0.5">Hidden Charge</p>
                  </div>
                </div>
              </div>

              {/* Floating Medallion/Gadget mockup side */}
              <div className="lg:col-span-5 relative flex items-center justify-center">
                <div className="absolute w-72 h-72 bg-gradient-to-tr from-amber-500/10 to-transparent rounded-full blur-[80px] -z-10" />
                
                {/* Premium Interactive Showcase Card - Perfectly calibrated logo frame */}
                <div className="w-full max-w-sm rounded-3xl bg-[#121215] border border-[#D4AF37]/20 p-6 backdrop-blur-xl relative shadow-2xl overflow-hidden group hover:border-[#D4AF37]/50 transition-all duration-500 text-center">
                  <div className="absolute top-0 right-0 bg-gradient-to-l from-amber-500/20 to-transparent px-4 py-1 text-[10px] font-black tracking-widest uppercase text-[#D4AF37] rounded-bl-xl">
                    OFFICIAL BRAND
                  </div>

                  <div className="relative h-64 flex items-center justify-center p-3">
                    <img 
                      src={LOGO_SRC} 
                      alt="Alkali Communication Emblem" 
                      className="h-full w-full object-contain transform hover:scale-105 transition-transform duration-500 filter drop-shadow-[0_4px_20px_rgba(212,175,55,0.35)]"
                    />
                    
                    {/* Glowing float status badging */}
                    <div className="absolute bottom-2 left-0 bg-black/80 border border-white/10 p-2.5 rounded-xl flex items-center gap-2 animate-bounce">
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-[10px] font-bold text-emerald-400 uppercase">Auto-Recharge Active</span>
                    </div>
                  </div>

                  <div className="space-y-2 mt-4 text-left">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-400">Exclusive Luxury Communications</span>
                      <span className="text-xs text-[#D4AF37] font-bold">★ 4.9 Premium Rated</span>
                    </div>
                    <h4 className="text-lg font-bold">Original Alkali Certified Hardware</h4>
                    <div className="flex items-center justify-between pt-2">
                      <span className="text-xs text-slate-400 max-w-[200px]">Authentic smart accessories and zero-failure network node recharges.</span>
                      <button 
                        onClick={scrollToProducts}
                        className="bg-[#D4AF37] hover:bg-amber-400 text-black text-xs font-bold px-4 py-2 rounded-lg transition-all shadow-md shadow-amber-500/20"
                      >
                        Enter Store
                      </button>
                    </div>
                  </div>
                </div>
              </div>

            </section>

            {/* QUICK SERVICES SECTION */}
            <section className="max-w-7xl mx-auto px-4">
              <div className="text-center space-y-2 mb-10">
                <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-widest block" style={styles.neonText}>
                  Instant Gateways
                </span>
                <h3 className="text-2xl md:text-4xl font-extrabold text-white">
                  Automated Digital Hub
                </h3>
                <p className="text-slate-400 text-xs md:text-sm max-w-lg mx-auto">
                  Execute secure transactions seamlessly. Fully calibrated APIs delivering prompt feedback, and top-tier smart technology.
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                
                {/* Data Bundle card */}
                <div 
                  onClick={() => setCurrentView('vtu-data')} 
                  className="bg-white/5 border border-white/5 rounded-2xl p-5 hover:border-[#D4AF37]/30 transition-all duration-300 cursor-pointer text-center group relative overflow-hidden flex flex-col items-center justify-between"
                >
                  <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-[#D4AF37] flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    <Wifi className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white mb-1">Buy Data</h4>
                    <p className="text-[10px] text-slate-400">As low as ₦300/GB</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#D4AF37] opacity-0 group-hover:opacity-100 transition-opacity mt-3" />
                </div>

                {/* Airtime card */}
                <div 
                  onClick={() => setCurrentView('vtu-airtime')} 
                  className="bg-white/5 border border-white/5 rounded-2xl p-5 hover:border-[#D4AF37]/30 transition-all duration-300 cursor-pointer text-center group relative overflow-hidden flex flex-col items-center justify-between"
                >
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    <Smartphone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white mb-1">Buy Airtime</h4>
                    <p className="text-[10px] text-slate-400">Up to 3% Discount</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity mt-3" />
                </div>

                {/* Electricity Bills card */}
                <div 
                  onClick={() => setCurrentView('electricity')} 
                  className="bg-white/5 border border-white/5 rounded-2xl p-5 hover:border-amber-500/30 transition-all duration-300 cursor-pointer text-center group relative overflow-hidden flex flex-col items-center justify-between"
                >
                  <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    <Zap className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white mb-1">Electricity</h4>
                    <p className="text-[10px] text-slate-400">Token dispatched fast</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-amber-400 opacity-0 group-hover:opacity-100 transition-opacity mt-3" />
                </div>

                {/* Cable TV card */}
                <div 
                  onClick={() => setCurrentView('cable-tv')} 
                  className="bg-white/5 border border-white/5 rounded-2xl p-5 hover:border-purple-500/30 transition-all duration-300 cursor-pointer text-center group relative overflow-hidden flex flex-col items-center justify-between"
                >
                  <div className="w-12 h-12 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    <Tv className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white mb-1">Cable TV</h4>
                    <p className="text-[10px] text-slate-400">DSTV, GOTV, StarTimes</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-purple-400 opacity-0 group-hover:opacity-100 transition-opacity mt-3" />
                </div>

                {/* Wallet System access card */}
                <div 
                  onClick={() => setCurrentView('wallet')} 
                  className="bg-white/5 border border-white/5 rounded-2xl p-5 hover:border-[#D4AF37]/30 transition-all duration-300 cursor-pointer text-center group relative overflow-hidden flex flex-col items-center justify-between"
                >
                  <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-[#D4AF37] flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    <Wallet className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white mb-1">My Wallet</h4>
                    <p className="text-[10px] text-slate-400 font-bold">₦{walletBalance}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#D4AF37] opacity-0 group-hover:opacity-100 transition-opacity mt-3" />
                </div>

                {/* Gadget Shop navigation */}
                <div 
                  onClick={() => setCurrentView('shop')} 
                  className="bg-white/5 border border-white/5 rounded-2xl p-5 hover:border-[#D4AF37]/30 transition-all duration-300 cursor-pointer text-center group relative overflow-hidden flex flex-col items-center justify-between"
                >
                  <div className="w-12 h-12 rounded-xl bg-stone-800 text-[#D4AF37] flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    <ShoppingBag className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white mb-1">Gadget Shop</h4>
                    <p className="text-[10px] text-slate-400">Premium Tech Hub</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#D4AF37] opacity-0 group-hover:opacity-100 transition-opacity mt-3" />
                </div>

              </div>
            </section>

            {/* FEATURED PRODUCTS SECTION */}
            <section className="max-w-7xl mx-auto px-4">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-widest block">Futuristic Hardware</span>
                  <h3 className="text-2xl md:text-3xl font-extrabold text-white">Alkali Hot Deals</h3>
                </div>
                <button 
                  onClick={() => setCurrentView('shop')} 
                  className="text-xs md:text-sm text-[#D4AF37] font-bold flex items-center gap-1 hover:underline hover:scale-102 transition-transform"
                >
                  <span>View Entire Inventory</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* Horizontal Scroll Product List */}
              <div className="flex gap-6 overflow-x-auto pb-6 snap-x" style={{ scrollbarWidth: 'thin' }}>
                {products.filter(p => p.isFeatured).map(product => (
                  <div 
                    key={product.id}
                    className="flex-shrink-0 w-72 snap-start rounded-2xl bg-white/5 border border-white/5 hover:border-[#D4AF37]/30 transition-all duration-300 p-4 relative flex flex-col justify-between"
                  >
                    <div className="absolute top-3 left-3 bg-[#D4AF37]/10 border border-[#D4AF37]/20 text-[#D4AF37] text-[9px] font-black uppercase px-2 py-0.5 rounded-full">
                      {product.badge}
                    </div>

                    <div className="h-44 flex items-center justify-center bg-black/40 rounded-xl mb-4 overflow-hidden relative">
                      <img src={product.image} alt={product.name} className="h-40 object-cover rounded-lg hover:scale-105 transition-transform duration-500" />
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] text-slate-400 uppercase tracking-widest">{product.category}</span>
                        <div className="flex items-center gap-1 text-[10px] text-[#D4AF37]">
                          <span>★</span> <span>{product.rating}</span>
                        </div>
                      </div>
                      
                      <h4 className="font-bold text-sm text-white line-clamp-1">{product.name}</h4>
                      <p className="text-xs text-slate-400 line-clamp-2">{product.description}</p>
                      
                      <div className="flex items-center justify-between pt-3 border-t border-white/5 mt-2">
                        <span className="text-sm font-black text-white">₦{product.price.toLocaleString()}</span>
                        <div className="flex gap-2">
                          <button 
                            onClick={() => setQuickViewProduct(product)}
                            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300"
                            title="Quick View"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => addToCart(product)}
                            className="bg-[#D4AF37] hover:bg-amber-400 text-black text-xs font-black px-3 py-1.5 rounded-lg transition-all"
                          >
                            + Add
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* WHY CHOOSE US SECTION */}
            <section className="max-w-7xl mx-auto px-4 bg-gradient-to-b from-stone-900/40 to-black/25 rounded-3xl p-8 border border-white/5">
              <div className="max-w-xl mx-auto text-center space-y-2 mb-10">
                <span className="text-xs text-[#D4AF37] uppercase tracking-widest font-black">Robust Infrastructure</span>
                <h3 className="text-2xl md:text-3xl font-extrabold text-white">Designed For Infinite Reliability</h3>
                <p className="text-xs text-slate-400">We leverage ultra-fast automation channels with secure banking integrations to keep your utility solutions online 24/7.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-6 bg-white/5 rounded-2xl border border-white/5 space-y-3">
                  <div className="w-10 h-10 bg-amber-500/10 rounded-xl text-[#D4AF37] flex items-center justify-center">
                    <Shield className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-base">Secured By Military Protocols</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">All operations pass through top-tier encrypted checkout pathways. Powered by Paystack security integrations.</p>
                </div>

                <div className="p-6 bg-white/5 rounded-2xl border border-white/5 space-y-3">
                  <div className="w-10 h-10 bg-emerald-500/10 rounded-xl text-emerald-400 flex items-center justify-center">
                    <Activity className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-base">Instant Dispatch System</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">No queue times. Your TV channels activate, smart-meters top up, and mobile data launches instantly upon wallet deduction.</p>
                </div>

                <div className="p-6 bg-white/5 rounded-2xl border border-white/5 space-y-3">
                  <div className="w-10 h-10 bg-amber-500/10 rounded-xl text-[#D4AF37] flex items-center justify-center">
                    <HelpCircle className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-base">Dedicated Human Support</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">Reach our agents instantly via secure WhatsApp channels or live email logs. Ready to resolve any network issues.</p>
                </div>
              </div>
            </section>

            {/* NEWSLETTER SECTION */}
            <section className="max-w-5xl mx-auto px-4 text-center space-y-6">
              <div className="bg-gradient-to-r from-amber-950/20 via-[#0B0B0B] to-stone-950/20 border border-white/10 rounded-3xl p-8 md:p-12 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-32 h-32 bg-[#D4AF37]/5 rounded-full blur-[40px]" />
                <div className="relative z-10 max-w-xl mx-auto space-y-4">
                  <span className="text-[10px] tracking-widest text-[#D4AF37] font-black uppercase">Cyber Transmission</span>
                  <h3 className="text-2xl md:text-4xl font-black">Stay In The Connectivity Loop</h3>
                  <p className="text-xs text-slate-400">Subscribe for early alerts on accessory flash sales, exclusive discount codes, and pricing drops on premium data bundles.</p>
                  
                  <div className="flex flex-col sm:flex-row gap-3 pt-4">
                    <input 
                      type="email" 
                      placeholder="Enter security email"
                      className="bg-white/5 border border-white/10 text-white placeholder-slate-500 text-sm px-4 py-3 rounded-xl focus:outline-none focus:border-[#D4AF37] flex-1"
                    />
                    <button 
                      onClick={() => addToast('Verification email dispatched to newsletter subscriber.')}
                      className="bg-[#D4AF37] hover:bg-amber-400 text-black font-bold py-3 px-6 rounded-xl transition-all text-sm"
                    >
                      Connect Access
                    </button>
                  </div>
                </div>
              </div>
            </section>

          </div>
        )}

        {/* VTU DATA PURCHASE VIEW */}
        {currentView === 'vtu-data' && (
          <div className="max-w-2xl mx-auto px-4 py-12">
            <div className="bg-[#121215] border border-white/10 rounded-3xl p-6 md:p-8 backdrop-blur-xl shadow-2xl space-y-6">
              <div className="flex items-center justify-between border-b border-white/5 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-[#D4AF37] flex items-center justify-center">
                    <Wifi className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg md:text-xl font-bold">Automated Data Bundle</h3>
                    <p className="text-xs text-slate-400">High speed instant provisioning</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-slate-500 uppercase leading-none">Wallet Balance</p>
                  <p className="text-sm font-bold text-emerald-400">₦{walletBalance.toLocaleString()}</p>
                </div>
              </div>

              <form onSubmit={handlePurchaseData} className="space-y-6">
                
                {/* 1. Network Selection */}
                <div>
                  <label className="text-xs text-slate-400 uppercase tracking-wider block mb-2">Select Telecom Network</label>
                  <div className="grid grid-cols-4 gap-2">
                    {NETWORKS.map((net) => (
                      <button
                        key={net.id}
                        type="button"
                        onClick={() => {
                          setDataNetwork(net.id);
                          setSelectedDataPlan('');
                        }}
                        className={`p-3 rounded-xl border text-center transition-all flex flex-col items-center justify-center gap-1.5 ${
                          dataNetwork === net.id 
                            ? 'bg-[#D4AF37]/10 border-[#D4AF37] text-[#D4AF37]' 
                            : 'bg-white/5 border-white/5 text-slate-300 hover:bg-white/10'
                        }`}
                      >
                        <span className="text-lg">{net.logo}</span>
                        <span className="text-[10px] font-black uppercase">{net.id}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* 2. Phone Input */}
                <div>
                  <label className="text-xs text-slate-400 uppercase tracking-wider block mb-1">Recipient Phone Number</label>
                  <div className="relative">
                    <Smartphone className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-500" />
                    <input 
                      type="tel" 
                      placeholder="e.g. 08140320491"
                      value={dataPhone}
                      onChange={(e) => setDataPhone(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-[#D4AF37] text-sm"
                      required
                    />
                  </div>
                </div>

                {/* 3. Package selection */}
                <div>
                  <label className="text-xs text-slate-400 uppercase tracking-wider block mb-2">Choose Plan Size</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {DATA_PLANS[dataNetwork].map((plan) => (
                      <div
                        key={plan.id}
                        onClick={() => setSelectedDataPlan(plan.id)}
                        className={`p-4 rounded-xl border cursor-pointer transition-all flex justify-between items-center ${
                          selectedDataPlan === plan.id 
                            ? 'bg-[#D4AF37]/10 border-[#D4AF37] text-white' 
                            : 'bg-white/5 border-white/5 hover:border-white/10 text-slate-300'
                        }`}
                      >
                        <div>
                          <p className="font-bold text-sm">{plan.size}</p>
                          <p className="text-[10px] text-slate-400">{plan.validity}</p>
                        </div>
                        <p className="font-bold text-[#D4AF37]">₦{plan.price}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-amber-600 to-[#D4AF37] hover:opacity-95 text-black font-bold py-3 px-4 rounded-xl transition-all shadow-lg shadow-amber-500/20 text-sm flex items-center justify-center gap-2"
                >
                  <span>Provision Secure Activation</span>
                  <CheckCircle className="w-4 h-4" />
                </button>

              </form>
            </div>
          </div>
        )}

        {/* VTU AIRTIME VIEW */}
        {currentView === 'vtu-airtime' && (
          <div className="max-w-2xl mx-auto px-4 py-12">
            <div className="bg-[#121215] border border-white/10 rounded-3xl p-6 md:p-8 backdrop-blur-xl shadow-2xl space-y-6">
              <div className="flex items-center justify-between border-b border-white/5 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-[#D4AF37] flex items-center justify-center">
                    <Smartphone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg md:text-xl font-bold">Fast Airtime Recharge</h3>
                    <p className="text-xs text-slate-400">Save up to 3% discount per recharge</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-slate-500 uppercase leading-none">Wallet Balance</p>
                  <p className="text-sm font-bold text-emerald-400 font-mono">₦{walletBalance.toLocaleString()}</p>
                </div>
              </div>

              <form onSubmit={handlePurchaseAirtime} className="space-y-6">
                {/* Network select */}
                <div>
                  <label className="text-xs text-slate-400 uppercase tracking-wider block mb-2">Network Provider</label>
                  <div className="grid grid-cols-4 gap-2">
                    {NETWORKS.map((net) => (
                      <button
                        key={net.id}
                        type="button"
                        onClick={() => setAirtimeNetwork(net.id)}
                        className={`p-3 rounded-xl border text-center transition-all flex flex-col items-center justify-center gap-1.5 ${
                          airtimeNetwork === net.id 
                            ? 'bg-amber-500/10 border-amber-500 text-[#D4AF37]' 
                            : 'bg-white/5 border-white/5 text-slate-300 hover:bg-white/10'
                        }`}
                      >
                        <span className="text-lg">{net.logo}</span>
                        <span className="text-[10px] font-black uppercase">{net.id}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Recipient Phone */}
                <div>
                  <label className="text-xs text-slate-400 uppercase tracking-wider block mb-1">Mobile Recipient</label>
                  <input 
                    type="tel" 
                    placeholder="e.g. 08140320491"
                    value={airtimePhone}
                    onChange={(e) => setAirtimePhone(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-[#D4AF37] text-sm"
                    required
                  />
                </div>

                {/* Amount input */}
                <div>
                  <label className="text-xs text-slate-400 uppercase tracking-wider block mb-1">Recharge Amount (₦)</label>
                  <input 
                    type="number" 
                    placeholder="e.g. 500"
                    value={airtimeAmount}
                    onChange={(e) => setAirtimeAmount(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-[#D4AF37] text-sm font-bold"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#D4AF37] hover:bg-amber-400 text-black font-bold py-3 rounded-xl transition-all shadow-lg shadow-amber-500/10 text-sm flex items-center justify-center gap-2"
                >
                  <span>Deploy Instant Top-up</span>
                  <Check className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        )}

        {/* ELECTRICITY VIEW */}
        {currentView === 'electricity' && (
          <div className="max-w-2xl mx-auto px-4 py-12">
            <div className="bg-[#121215] border border-white/10 rounded-3xl p-6 md:p-8 backdrop-blur-xl shadow-2xl space-y-6">
              <div className="flex items-center justify-between border-b border-white/5 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center">
                    <Zap className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg md:text-xl font-bold">Electricity Bill Payment</h3>
                    <p className="text-xs text-slate-400 font-mono">24/7 immediate token generation</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-slate-500 uppercase leading-none">Wallet</p>
                  <p className="text-sm font-bold text-amber-400 font-mono">₦{walletBalance}</p>
                </div>
              </div>

              <form onSubmit={handlePayElectricity} className="space-y-6">
                
                {/* Choose DisCo */}
                <div>
                  <label className="text-xs text-slate-400 uppercase tracking-wider block mb-2">Electricity Provider (DisCo)</label>
                  <select 
                    value={elecProvider}
                    onChange={(e) => setElecProvider(e.target.value)}
                    className="w-full bg-slate-900 border border-white/10 text-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-500"
                  >
                    {ELECTRICITY_PROVIDERS.map(prov => (
                      <option key={prov.id} value={prov.id} className="bg-slate-950">{prov.name}</option>
                    ))}
                  </select>
                </div>

                {/* Meter details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-slate-400 uppercase tracking-wider block mb-1">Meter Number</label>
                    <input 
                      type="text" 
                      placeholder="e.g. 450912440"
                      value={elecMeter}
                      onChange={(e) => setElecMeter(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-amber-500 text-sm"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-xs text-slate-400 uppercase tracking-wider block mb-1">Amount (₦)</label>
                    <input 
                      type="number" 
                      placeholder="e.g. 5000"
                      value={elecAmount}
                      onChange={(e) => setElecAmount(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-amber-500 text-sm"
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-amber-500 hover:bg-amber-400 text-black font-bold py-3 rounded-xl transition-all shadow-lg shadow-amber-500/10 text-sm"
                >
                  Pay Bill & Generate Token
                </button>
              </form>
            </div>
          </div>
        )}

        {/* CABLE TV VIEW */}
        {currentView === 'cable-tv' && (
          <div className="max-w-2xl mx-auto px-4 py-12">
            <div className="bg-[#121215] border border-white/10 rounded-3xl p-6 md:p-8 backdrop-blur-xl shadow-2xl space-y-6">
              <div className="flex items-center justify-between border-b border-white/5 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center">
                    <Tv className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg md:text-xl font-bold">Cable TV Activation</h3>
                    <p className="text-xs text-slate-400">Immediate transmission reconnect</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-slate-500 uppercase leading-none">Wallet</p>
                  <p className="text-sm font-bold text-purple-400 font-mono">₦{walletBalance}</p>
                </div>
              </div>

              <form onSubmit={handlePayCable} className="space-y-6">
                {/* Choose Provider */}
                <div>
                  <label className="text-xs text-slate-400 uppercase tracking-wider block mb-2">Cable Provider</label>
                  <div className="grid grid-cols-3 gap-2">
                    {CABLE_PROVIDERS.map(prov => (
                      <button
                        key={prov.id}
                        type="button"
                        onClick={() => {
                          setCableProvider(prov.id);
                          setSelectedCablePackage('');
                        }}
                        className={`p-3 rounded-xl border text-center font-bold text-sm transition-all ${
                          cableProvider === prov.id 
                            ? 'bg-purple-500/10 border-purple-500 text-purple-400' 
                            : 'bg-white/5 border-white/5 text-slate-300 hover:bg-white/10'
                        }`}
                      >
                        {prov.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Smart Card No */}
                <div>
                  <label className="text-xs text-slate-400 uppercase tracking-wider block mb-1">Smart Card / IUC Number</label>
                  <input 
                    type="text" 
                    placeholder="Enter Smart Card Number"
                    value={cableSmartCard}
                    onChange={(e) => setCableSmartCard(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-purple-500 text-sm"
                    required
                  />
                </div>

                {/* Pack Selection */}
                <div>
                  <label className="text-xs text-slate-400 uppercase tracking-wider block mb-2">Choose Plan Package</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {CABLE_PROVIDERS.find(p => p.id === cableProvider)?.packages.map(pkg => (
                      <div
                        key={pkg.id}
                        onClick={() => setSelectedCablePackage(pkg.id)}
                        className={`p-4 rounded-xl border cursor-pointer transition-all flex justify-between items-center ${
                          selectedCablePackage === pkg.id 
                            ? 'bg-purple-500/10 border-purple-500 text-white' 
                            : 'bg-white/5 border-white/5 hover:border-white/10 text-slate-300'
                        }`}
                      >
                        <span className="font-bold text-xs">{pkg.name}</span>
                        <span className="font-bold text-[#D4AF37] text-xs">₦{pkg.price}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-purple-500 hover:bg-purple-400 text-black font-bold py-3 rounded-xl transition-all shadow-lg shadow-purple-500/10 text-sm"
                >
                  Activate Subscription
                </button>
              </form>
            </div>
          </div>
        )}

        {/* ECOMMERCE GADGET SHOP VIEW */}
        {currentView === 'shop' && (
          <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
            
            {/* Store header filter and search tools */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-[#121215] border border-white/5 p-6 rounded-3xl">
              <div>
                <h2 className="text-2xl font-black text-white flex items-center gap-2">
                  <ShoppingBag className="w-6 h-6 text-[#D4AF37]" />
                  <span>Alkali Gadget Store</span>
                </h2>
                <p className="text-xs text-slate-400">Authentic luxury accessories with express courier delivery nationwide.</p>
              </div>

              {/* Search Bar */}
              <div className="relative max-w-sm w-full">
                <Search className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                <input 
                  type="text" 
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 pl-10 pr-4 py-2.5 rounded-xl text-xs text-white placeholder-slate-600 focus:outline-none focus:border-[#D4AF37]"
                />
              </div>
            </div>

            {/* Category selection bar */}
            <div className="flex gap-2 overflow-x-auto pb-2" style={{ scrollbarWidth: 'none' }}>
              {['All', 'Smart Watches', 'AirPods & Earbuds', 'Power Banks', 'Gaming Accessories', 'Phone Cases', 'Bluetooth Speakers'].map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap border transition-all ${
                    activeCategory === cat 
                      ? 'bg-[#D4AF37] border-[#D4AF37] text-black font-bold shadow-lg shadow-amber-500/10' 
                      : 'bg-white/5 border-white/5 text-slate-400 hover:border-white/10 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Product catalog display */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products
                .filter(p => activeCategory === 'All' || p.category === activeCategory)
                .filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
                .map(product => (
                  <div 
                    key={product.id}
                    className="rounded-3xl bg-[#121215]/80 border border-white/5 p-5 relative flex flex-col justify-between group hover:border-[#D4AF37]/30 transition-all duration-300"
                  >
                    {/* Floating Heart / wishlist indicator */}
                    <button 
                      onClick={() => toggleWishlist(product)}
                      className="absolute top-4 right-4 p-2 rounded-full bg-black/40 border border-white/5 text-slate-400 hover:text-[#D4AF37] transition-all"
                    >
                      <Heart className={`w-4 h-4 ${wishlist.some(w => w.id === product.id) ? 'fill-[#D4AF37] text-[#D4AF37]' : ''}`} />
                    </button>

                    <div>
                      <div className="h-56 bg-black/40 rounded-2xl flex items-center justify-center overflow-hidden mb-4 border border-white/5 relative">
                        <img 
                          src={product.image} 
                          alt={product.name} 
                          className="h-44 object-cover rounded-xl group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute bottom-2 left-2 bg-[#0B0B0B]/80 text-[10px] text-slate-400 font-bold px-2 py-0.5 rounded-md border border-white/5">
                          {product.category}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-[#D4AF37] font-bold">★ {product.rating}</span>
                          <span className="text-[10px] text-slate-500">({product.reviews} reviews)</span>
                        </div>
                        <h3 className="font-extrabold text-white text-base leading-tight group-hover:text-[#D4AF37] transition-colors">
                          {product.name}
                        </h3>
                        <p className="text-xs text-slate-400 line-clamp-2">{product.description}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 mt-4 border-t border-white/5">
                      <span className="text-lg font-black text-white">₦{product.price.toLocaleString()}</span>
                      <div className="flex gap-2">
                        <button 
                          onClick={() => setQuickViewProduct(product)}
                          className="p-2.5 rounded-xl bg-white/5 border border-white/5 text-slate-300 hover:bg-white/10"
                        >
                          <Eye className="w-4.5 h-4.5" />
                        </button>
                        <button 
                          onClick={() => addToCart(product)}
                          className="bg-[#D4AF37] hover:bg-amber-400 text-black text-xs font-bold px-4 py-2.5 rounded-xl transition-all shadow-md shadow-amber-500/10 flex items-center gap-1.5"
                        >
                          <CartIcon className="w-3.5 h-3.5" />
                          <span>Buy Now</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
            </div>

          </div>
        )}

        {/* WALLET SYSTEM DASHBOARD */}
        {currentView === 'wallet' && (
          <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
            
            {/* Primary wallet card & action trigger */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              <div className="lg:col-span-4 space-y-6">
                
                {/* Stunning glow card credit block */}
                <div className="rounded-3xl bg-gradient-to-br from-amber-950/30 via-slate-900 to-black/90 p-6 border border-[#D4AF37]/30 relative overflow-hidden shadow-2xl">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37]/15 rounded-full blur-3xl pointer-events-none" />
                  
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-xs text-slate-400 uppercase tracking-widest font-bold">ALKALI DIGITAL ACCOUNT</p>
                      <h3 className="text-lg font-bold mt-1 text-slate-100">{user.name}</h3>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-black/40 border border-white/10 flex items-center justify-center text-[#D4AF37] font-bold">
                      AC
                    </div>
                  </div>

                  <div className="mt-12 space-y-1">
                    <p className="text-[10px] text-slate-400 uppercase tracking-widest leading-none">Total Available Cash</p>
                    <h2 className="text-3xl font-black text-white font-mono">
                      ₦{walletBalance.toLocaleString()}.00
                    </h2>
                  </div>

                  <div className="flex items-center justify-between pt-6 border-t border-white/5 mt-6 text-xs text-slate-400">
                    <span className="font-mono">ID: {user.phone}</span>
                    <span className="text-emerald-400 flex items-center gap-1">
                      <CheckCircle className="w-3 h-3 text-emerald-400" />
                      Active Secure Node
                    </span>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button 
                    onClick={() => setIsFundingModalOpen(true)}
                    className="flex-1 py-3 bg-[#D4AF37] hover:bg-amber-400 text-black font-extrabold rounded-xl transition-all shadow-lg shadow-amber-500/10 flex items-center justify-center gap-2 text-sm"
                  >
                    <PlusCircle className="w-4 h-4" />
                    <span>Deposit Funds</span>
                  </button>
                  <button 
                    onClick={() => {
                      addToast('Simulated Monnify / Bank integration details visible in logs.');
                      setIsFundingModalOpen(true);
                    }}
                    className="px-4 py-3 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-xl text-sm"
                    title="Transfer details"
                  >
                    <CreditCard className="w-4 h-4" />
                  </button>
                </div>

                {/* Instant action card list */}
                <div className="bg-white/5 border border-white/5 rounded-2xl p-4 space-y-3">
                  <h4 className="text-xs uppercase tracking-widest text-slate-400 font-black">Direct transfers allowed</h4>
                  <div className="p-3 bg-black/40 rounded-xl border border-white/5 flex items-center justify-between text-xs">
                    <div>
                      <p className="text-slate-400 font-medium">CyberBank Virtual Account</p>
                      <p className="font-bold text-white mt-1">9024042894 (Wema Bank)</p>
                    </div>
                    <span className="text-[10px] uppercase font-bold text-slate-500 bg-white/5 p-1 rounded-md border border-white/5">Auto</span>
                  </div>
                </div>

              </div>

              {/* Transaction Logs panel */}
              <div className="lg:col-span-8 bg-[#121215]/80 border border-white/5 rounded-3xl p-6 space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-bold">Ledger Transactions & System Logs</h3>
                    <p className="text-xs text-slate-400">Audit trail of VTU provisionings and shop purchases</p>
                  </div>
                  <button 
                    onClick={() => {
                      setTransactions(INITIAL_TRANSACTIONS);
                      addToast('Logs reset successfully', 'info');
                    }}
                    className="p-1.5 rounded-lg hover:bg-white/5 text-slate-400"
                    title="Reset history"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-3 overflow-y-auto max-h-[360px]" style={{ scrollbarWidth: 'thin' }}>
                  {transactions.map((tx) => (
                    <div 
                      key={tx.id} 
                      className="p-3 bg-black/40 border border-white/5 rounded-xl flex items-center justify-between hover:border-slate-800 transition-all"
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-9 h-9 rounded-lg flex items-center justify-center text-xs font-bold ${
                          tx.type === 'Fund Wallet' 
                            ? 'bg-emerald-500/10 text-emerald-400' 
                            : tx.type === 'Purchase' 
                            ? 'bg-amber-500/10 text-[#D4AF37]' 
                            : 'bg-purple-500/10 text-purple-400'
                        }`}>
                          {tx.type[0]}
                        </div>
                        <div>
                          <p className="text-xs font-bold text-white leading-tight">{tx.detail}</p>
                          <span className="text-[10px] text-slate-400">{tx.date} • {tx.id}</span>
                        </div>
                      </div>

                      <div className="text-right">
                        <p className={`text-xs font-black ${tx.type === 'Fund Wallet' ? 'text-emerald-400' : 'text-slate-200'}`}>
                          {tx.type === 'Fund Wallet' ? '+' : '-'}₦{tx.amount.toLocaleString()}
                        </p>
                        <span className="inline-flex items-center text-[8px] uppercase tracking-wider bg-emerald-950/20 text-emerald-400 border border-emerald-950 px-1.5 py-0.2 rounded mt-0.5">
                          {tx.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Weekly activity analytics chart using simple div columns */}
                <div className="pt-6 border-t border-white/5 space-y-3">
                  <h4 className="text-xs uppercase tracking-widest text-slate-400 font-bold">Weekly Activity Diagnostics</h4>
                  <div className="h-24 flex items-end justify-between gap-1 pt-4">
                    {[30, 45, 20, 80, 50, 95, 60].map((val, idx) => (
                      <div key={idx} className="flex-1 flex flex-col items-center gap-1.5">
                        <div 
                          className="w-full rounded-t bg-gradient-to-t from-amber-600 to-[#D4AF37] relative group" 
                          style={{ height: `${val}%` }}
                        >
                          <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-slate-900 border border-slate-700 px-1.5 py-0.5 rounded text-[8px] font-bold text-white opacity-0 group-hover:opacity-100 transition-opacity">
                            {val}%
                          </div>
                        </div>
                        <span className="text-[8px] uppercase text-slate-400">Day {idx + 1}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

            </div>

          </div>
        )}

      </main>

      {/* QUICK VIEW PRODUCT MODAL */}
      {quickViewProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/85 backdrop-blur-md" onClick={() => setQuickViewProduct(null)} />
          <div className="bg-[#121214] border border-[#D4AF37]/30 rounded-3xl p-6 max-w-2xl w-full relative z-10 shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2 gap-6">
            
            <button 
              onClick={() => setQuickViewProduct(null)} 
              className="absolute top-4 right-4 text-slate-400 hover:text-white bg-white/5 p-1.5 rounded-lg border border-white/5"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Product Image preview */}
            <div className="bg-black/40 border border-white/5 rounded-2xl p-4 flex items-center justify-center">
              <img src={quickViewProduct.image} alt={quickViewProduct.name} className="max-h-64 object-contain rounded-xl" />
            </div>

            {/* Specs Detail view */}
            <div className="flex flex-col justify-between space-y-4 text-left">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-bold block">{quickViewProduct.category}</span>
                <h3 className="text-lg font-black mt-1">{quickViewProduct.name}</h3>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">{quickViewProduct.description}</p>
              </div>

              <div className="space-y-2">
                <p className="text-[10px] uppercase font-bold text-slate-400">Diagnostic Specs:</p>
                <div className="grid grid-cols-2 gap-1.5">
                  {quickViewProduct.specs.map((spec, i) => (
                    <div key={i} className="bg-white/5 border border-white/5 p-2 rounded-lg text-[10px] text-slate-300">
                      • {spec}
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                <div>
                  <p className="text-[10px] text-slate-500 leading-none">Price Value</p>
                  <p className="text-xl font-bold text-[#D4AF37] mt-1 font-mono">₦{quickViewProduct.price.toLocaleString()}</p>
                </div>

                <button 
                  onClick={() => {
                    addToCart(quickViewProduct);
                    setQuickViewProduct(null);
                  }}
                  className="bg-[#D4AF37] hover:bg-amber-400 text-black font-extrabold text-xs px-6 py-3 rounded-xl transition-all"
                >
                  Confirm Purchase
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* FLOATING CYBER-ASSISTANT */}
      <div className="fixed bottom-6 right-6 z-40">
        {!isAIOpen ? (
          <button 
            onClick={() => setIsAIOpen(true)}
            className="w-14 h-14 bg-gradient-to-tr from-amber-600 to-[#D4AF37] text-black rounded-full flex items-center justify-center shadow-lg shadow-amber-500/30 hover:scale-105 transition-all duration-300 border-2 border-[#0B0B0B]"
            title="Ask Alkali AI"
          >
            <Sparkles className="w-6 h-6 text-black animate-pulse" />
          </button>
        ) : (
          <div className="w-[320px] md:w-[360px] h-[450px] bg-[#0F0F11]/95 border border-[#D4AF37]/30 rounded-3xl overflow-hidden shadow-2xl flex flex-col justify-between backdrop-blur-xl">
            
            {/* Header block */}
            <div className="p-4 bg-gradient-to-r from-amber-950/40 to-slate-900 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <div>
                  <h4 className="text-xs font-bold text-white">Alkali Cyber-Assistant</h4>
                  <span className="text-[9px] text-[#D4AF37] uppercase block font-black" style={styles.neonText}>AI Agent Offline-Ready</span>
                </div>
              </div>
              <button onClick={() => setIsAIOpen(false)} className="p-1 hover:bg-white/5 rounded text-slate-400">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Message streams */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3" style={{ scrollbarWidth: 'thin' }}>
              {aiHistory.map((item, index) => (
                <div 
                  key={index} 
                  className={`flex ${item.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`p-3 rounded-2xl text-xs max-w-[85%] leading-relaxed ${
                    item.role === 'user' 
                      ? 'bg-[#D4AF37]/10 border border-[#D4AF37]/20 text-[#D4AF37]' 
                      : 'bg-white/5 border border-white/5 text-slate-300'
                  }`}>
                    {item.parts[0].text}
                  </div>
                </div>
              ))}
              {isAILoading && (
                <div className="flex justify-start">
                  <div className="p-3 bg-white/5 border border-white/5 rounded-2xl text-xs text-slate-500 flex items-center gap-2">
                    <div className="w-3 h-3 border-2 border-[#D4AF37] border-t-transparent rounded-full animate-spin" />
                    <span>Analyzing connectivity...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Input prompt form */}
            <form onSubmit={askAI} className="p-3 border-t border-white/5 bg-black/30 flex gap-2">
              <input 
                type="text" 
                placeholder="Ask pricing, models, instructions..."
                value={aiMessage}
                onChange={(e) => setAiMessage(e.target.value)}
                className="bg-white/5 border border-white/10 text-white placeholder-slate-600 text-xs px-3 py-2.5 rounded-xl focus:outline-none focus:border-[#D4AF37] flex-1"
              />
              <button 
                type="submit" 
                className="bg-[#D4AF37] hover:bg-amber-400 text-black px-3.5 rounded-xl transition-all"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-[#08080A] border-t border-white/5 mt-auto pt-16 pb-8 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 text-left mb-12">
          
          {/* Column 1: Brand details with resized logo frame */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-16 h-16 flex items-center justify-center">
                <img 
                  src={LOGO_SRC} 
                  alt="Alkali Logo" 
                  className="w-full h-full object-contain filter drop-shadow-[0_2px_6px_rgba(212,175,55,0.15)]" 
                />
              </div>
              <div>
                <h4 className="text-sm font-extrabold uppercase text-white">Alkali Communication</h4>
              </div>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              We engineer the next-generation premium platform merging custom smart tech hardware with instant utility recharges. No lag, full uptime.
            </p>
            <div className="pt-2">
              <button 
                onClick={() => {
                  window.open('https://wa.me/2348140320491', '_blank');
                  addToast('Opening secure encrypted chat to support center...');
                }}
                className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs px-4 py-2 rounded-xl hover:bg-emerald-500/20 transition-all font-bold"
              >
                <span>WhatsApp Live Support</span>
              </button>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase text-white tracking-widest border-l-2 border-[#D4AF37] pl-2">
              Telecommunication
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <button onClick={() => setCurrentView('vtu-data')} className="hover:text-[#D4AF37] transition-colors">
                  Buy High-Speed Data
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('vtu-airtime')} className="hover:text-[#D4AF37] transition-colors">
                  VTU Airtime Recharge
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('electricity')} className="hover:text-[#D4AF37] transition-colors">
                  Pay Electricity Providers
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView('cable-tv')} className="hover:text-[#D4AF37] transition-colors">
                  Renew Cable TV Package
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Platform status */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase text-white tracking-widest border-l-2 border-[#D4AF37] pl-2">
              System Diagnostics
            </h4>
            <div className="p-4 bg-white/5 border border-white/5 rounded-2xl space-y-3">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-slate-400">API Gateway</span>
                <span className="text-emerald-400 font-bold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Calibrated
                </span>
              </div>
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-slate-400">SSL Encryption</span>
                <span className="text-emerald-400 font-bold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  Active
                </span>
              </div>
              <p className="text-[10px] text-slate-500 leading-normal">
                Alkali Communication secure network operations. Built for fast, automated, and secure digital utility services.
              </p>
            </div>
          </div>

        </div>

        {/* Bottom copyright area */}
        <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 Alkali Communication. Crafted to perfection.</p>
          <div className="flex gap-4">
            <button className="hover:text-white transition-colors">Privacy Policy</button>
            <span>•</span>
            <button className="hover:text-white transition-colors">Terms of Operations</button>
          </div>
        </div>
      </footer>

    </div>
  );
}