/* ==========================================================================
   SHOPNEARBY – HYPERLOCAL PRODUCT FINDER (JAVASCRIPT / REACT APPLICATION)
   ========================================================================== */

const { useState, useEffect, useMemo, useRef } = React;

// ==========================================
// 1. REALISTIC SEED DATA (PUNE DEMO)
// ==========================================
const PUNE_LOCATIONS = [
  { id: 'loc1', name: 'Kothrud, Pune (Demo)', lat: 18.5074, lng: 73.8077 },
  { id: 'loc2', name: 'Viman Nagar, Pune (Demo)', lat: 18.5679, lng: 73.9143 },
  { id: 'loc3', name: 'Baner Road, Pune (Demo)', lat: 18.5590, lng: 73.7868 },
  { id: 'loc4', name: 'FC Road, Shivajinagar (Demo)', lat: 18.5284, lng: 73.8414 },
];

const CATEGORIES = [
  'All',
  'Dairy & Bakery',
  'Groceries',
  'Electronics',
  'Medicines',
  'Stationery',
  'Fruits & Veg',
  'Fashion',
];

const INITIAL_SHOPS = [
  {
    id: 's1',
    name: 'Om Dairy & Daily Needs',
    category: 'Dairy & Bakery',
    ownerEmail: 'owner@shopnearby.demo',
    area: 'Kothrud',
    lat: 18.5089,
    lng: 73.8092,
    rating: 4.8,
    hours: '6:30 AM – 10:30 PM',
    phone: '+91 98220 11223',
    status: 'Approved',
    reported: false,
    description: 'Fresh morning dairy, Amul products, artisanal breads & daily essentials.',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 's2',
    name: 'Sharma General Store',
    category: 'Groceries',
    ownerEmail: 'sharma@shopnearby.demo',
    area: 'Kothrud',
    lat: 18.5112,
    lng: 73.8125,
    rating: 4.6,
    hours: '7:30 AM – 10:00 PM',
    phone: '+91 98220 33445',
    status: 'Approved',
    reported: false,
    description: 'Trusted neighbourhood kirana store with grains, dairy, snacks & household supplies.',
    image: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 's3',
    name: 'Fresh Mart Superstore',
    category: 'Groceries',
    ownerEmail: 'freshmart@shopnearby.demo',
    area: 'Paud Road',
    lat: 18.5145,
    lng: 73.8160,
    rating: 4.9,
    hours: '8:00 AM – 11:00 PM',
    phone: '+91 98220 55667',
    status: 'Approved',
    reported: false,
    description: 'Modern neighbourhood supermarket with chilled dairy section, staples & organic produce.',
    image: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 's4',
    name: 'City Electronics',
    category: 'Electronics',
    ownerEmail: 'cityelec@shopnearby.demo',
    area: 'FC Road',
    lat: 18.5260,
    lng: 73.8421,
    rating: 4.7,
    hours: '10:00 AM – 9:30 PM',
    phone: '+91 98220 77889',
    status: 'Approved',
    reported: false,
    description: 'Genuine chargers, cables, power banks, earphones and smart home gadgets.',
    image: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 's5',
    name: 'Royal Medical Store',
    category: 'Medicines',
    ownerEmail: 'royalmed@shopnearby.demo',
    area: 'Kothrud',
    lat: 18.5061,
    lng: 73.8055,
    rating: 4.9,
    hours: '24 Hours Open',
    phone: '+91 98220 99001',
    status: 'Approved',
    reported: false,
    description: '24/7 chemist & wellness pharmacy with verified medicines and healthcare devices.',
    image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 's6',
    name: 'Pune Stationery House',
    category: 'Stationery',
    ownerEmail: 'punestat@shopnearby.demo',
    area: 'Deccan',
    lat: 18.5180,
    lng: 73.8380,
    rating: 4.5,
    hours: '9:30 AM – 9:00 PM',
    phone: '+91 98221 12345',
    status: 'Approved',
    reported: false,
    description: 'Notebooks, art supplies, office stationery, engineering instruments & print services.',
    image: 'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 's7',
    name: 'Green Basket Organics',
    category: 'Fruits & Veg',
    ownerEmail: 'greenbasket@shopnearby.demo',
    area: 'Baner',
    lat: 18.5565,
    lng: 73.7901,
    rating: 4.7,
    hours: '7:00 AM – 9:30 PM',
    phone: '+91 98221 23456',
    status: 'Approved',
    reported: false,
    description: 'Farm-fresh hydroponic greens, seasonal fruits, and cold-pressed juices.',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 's8',
    name: 'Smart Mobile Hub',
    category: 'Electronics',
    ownerEmail: 'smartmob@shopnearby.demo',
    area: 'Viman Nagar',
    lat: 18.5662,
    lng: 73.9120,
    rating: 4.4,
    hours: '10:30 AM – 9:30 PM',
    phone: '+91 98221 34567',
    status: 'Approved',
    reported: true,
    description: 'Fast chargers, cases, tempered glass & mobile accessories.',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 's9',
    name: 'Daily Needs Grocery',
    category: 'Groceries',
    ownerEmail: 'dailyneeds@shopnearby.demo',
    area: 'Karve Nagar',
    lat: 18.4995,
    lng: 73.8150,
    rating: 4.3,
    hours: '7:00 AM – 10:00 PM',
    phone: '+91 98221 45678',
    status: 'Approved',
    reported: false,
    description: 'Quick pick-up grocery store for pantry essentials, biscuits, beverages & dairy.',
    image: 'https://images.unsplash.com/photo-1583258292688-d0213dc5a3a8?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 's10',
    name: 'Fashion Corner Boutique',
    category: 'Fashion',
    ownerEmail: 'fashion@shopnearby.demo',
    area: 'Camp',
    lat: 18.5167,
    lng: 73.8780,
    rating: 4.6,
    hours: '11:00 AM – 9:00 PM',
    phone: '+91 98221 56789',
    status: 'Pending',
    reported: false,
    description: 'Casual cotton wear, ethnic kurtas, tote bags & everyday accessories.',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=600&q=80',
  },
];

const INITIAL_PRODUCTS = [
  { id: 'p1', shopId: 's1', name: 'Amul Taaza Milk 1L', brand: 'Amul', category: 'Dairy & Bakery', price: 68, stock: 24, image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=500&q=80' },
  { id: 'p2', shopId: 's2', name: 'Amul Taaza Milk 1L', brand: 'Amul', category: 'Dairy & Bakery', price: 70, stock: 12, image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=500&q=80' },
  { id: 'p3', shopId: 's3', name: 'Amul Taaza Milk 1L', brand: 'Amul', category: 'Dairy & Bakery', price: 65, stock: 0, image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=500&q=80' },
  { id: 'p4', shopId: 's1', name: 'Britannia Whole Wheat Bread 400g', brand: 'Britannia', category: 'Dairy & Bakery', price: 50, stock: 15, image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=500&q=80' },
  { id: 'p5', shopId: 's2', name: 'Britannia Whole Wheat Bread 400g', brand: 'Britannia', category: 'Dairy & Bakery', price: 48, stock: 4, image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=500&q=80' },
  { id: 'p6', shopId: 's4', name: '20W USB-C Fast Mobile Charger', brand: 'Apple/Generic', category: 'Electronics', price: 899, stock: 9, image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=500&q=80' },
  { id: 'p7', shopId: 's8', name: '20W USB-C Fast Mobile Charger', brand: 'Apple/Generic', category: 'Electronics', price: 849, stock: 3, image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=500&q=80' },
  { id: 'p8', shopId: 's1', name: 'Amul Butter Pasteurised 500g', brand: 'Amul', category: 'Dairy & Bakery', price: 275, stock: 18, image: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?auto=format&fit=crop&w=500&q=80' },
  { id: 'p9', shopId: 's1', name: 'Farm Fresh White Eggs (Pack of 6)', brand: 'Local Farm', category: 'Dairy & Bakery', price: 45, stock: 3, image: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?auto=format&fit=crop&w=500&q=80' },
  { id: 'p10', shopId: 's2', name: 'India Gate Basmati Rice 5kg', brand: 'India Gate', category: 'Groceries', price: 540, stock: 14, image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=500&q=80' },
  { id: 'p11', shopId: 's3', name: 'India Gate Basmati Rice 5kg', brand: 'India Gate', category: 'Groceries', price: 515, stock: 22, image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=500&q=80' },
  { id: 'p12', shopId: 's5', name: 'Paracetamol 650mg Strip (15 Tabs)', brand: 'Dolo', category: 'Medicines', price: 32, stock: 50, image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=500&q=80' },
  { id: 'p13', shopId: 's5', name: 'Digital Infrared Thermometer', brand: 'Omron', category: 'Medicines', price: 1150, stock: 4, image: 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=500&q=80' },
  { id: 'p14', shopId: 's6', name: 'Classmate Spiral Notebook A4 (200 Pages)', brand: 'Classmate', category: 'Stationery', price: 110, stock: 35, image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=500&q=80' },
  { id: 'p15', shopId: 's6', name: 'Pilot V7 Rollerball Pen Pack (3 Pens)', brand: 'Pilot', category: 'Stationery', price: 180, stock: 16, image: 'https://images.unsplash.com/photo-1585336261022-680e295ce3fe?auto=format&fit=crop&w=500&q=80' },
  { id: 'p16', shopId: 's7', name: 'Organic Alphonso Mangoes (1 Dozen)', brand: 'Ratnagiri', category: 'Fruits & Veg', price: 650, stock: 8, image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=500&q=80' },
  { id: 'p17', shopId: 's9', name: 'Tata Salt Iodized 1kg', brand: 'Tata', category: 'Groceries', price: 28, stock: 40, image: 'https://images.unsplash.com/photo-1518110925495-5fe2fda0442c?auto=format&fit=crop&w=500&q=80' },
  { id: 'p18', shopId: 's4', name: 'boAt Bassheads Wired Earphones', brand: 'boAt', category: 'Electronics', price: 399, stock: 11, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=500&q=80' },
];

const INITIAL_ORDERS = [
  {
    id: 'ORD-8901',
    customerEmail: 'customer@shopnearby.demo',
    customerName: 'Aarav Kulkarni',
    shopId: 's1',
    shopName: 'Om Dairy & Daily Needs',
    items: [{ productId: 'p1', name: 'Amul Taaza Milk 1L', price: 68, qty: 2 }],
    total: 136,
    status: 'Completed',
    createdAt: 'Today, 08:15 AM',
  },
  {
    id: 'ORD-8902',
    customerEmail: 'sneha@shopnearby.demo',
    customerName: 'Sneha Deshmukh',
    shopId: 's1',
    shopName: 'Om Dairy & Daily Needs',
    items: [{ productId: 'p8', name: 'Amul Butter Pasteurised 500g', price: 275, qty: 1 }],
    total: 275,
    status: 'Ready for Pickup',
    createdAt: 'Today, 09:40 AM',
  },
  {
    id: 'ORD-8903',
    customerEmail: 'rohan@shopnearby.demo',
    customerName: 'Rohan Joshi',
    shopId: 's4',
    shopName: 'City Electronics',
    items: [{ productId: 'p6', name: '20W USB-C Fast Mobile Charger', price: 899, qty: 1 }],
    total: 899,
    status: 'Accepted',
    createdAt: 'Today, 11:05 AM',
  },
];

// ==========================================
// 2. UTILITY FUNCTIONS
// ==========================================
function getDistanceKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Number((R * c).toFixed(1));
}

function loadStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in restricted browser modes
  }
}

function Icon({ name, className = 'w-4 h-4' }) {
  const ref = useRef(null);
  useEffect(() => {
    if (ref.current && window.lucide) {
      ref.current.innerHTML = `<i data-lucide="${name}" class="${className}"></i>`;
      window.lucide.createIcons({ root: ref.current });
    }
  }, [name, className]);
  return <span ref={ref} className="inline-flex items-center justify-center"></span>;
}

// ==========================================
// 3. INTERACTIVE LEAFLET MAP COMPONENT
// ==========================================
function ShopMapView({ shops, userLocation }) {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);

  useEffect(() => {
    if (!mapContainerRef.current || !window.L) return;

    if (!mapInstanceRef.current) {
      mapInstanceRef.current = window.L.map(mapContainerRef.current).setView(
        [userLocation.lat, userLocation.lng],
        14
      );
      window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
      }).addTo(mapInstanceRef.current);
    } else {
      mapInstanceRef.current.setView([userLocation.lat, userLocation.lng], 14);
    }

    const map = mapInstanceRef.current;
    map.eachLayer((layer) => {
      if (layer instanceof window.L.Marker || layer instanceof window.L.CircleMarker) {
        map.removeLayer(layer);
      }
    });

    window.L.circleMarker([userLocation.lat, userLocation.lng], {
      radius: 9,
      fillColor: '#2563eb',
      color: '#ffffff',
      weight: 3,
      fillOpacity: 1,
    })
      .addTo(map)
      .bindPopup(`<b>You are here:</b><br/>${userLocation.name}`);

    shops.forEach((shop) => {
      const marker = window.L.marker([shop.lat, shop.lng]).addTo(map);
      marker.bindPopup(`
        <div style="min-width:170px">
          <strong style="font-size:14px;color:#0f172a">${shop.name}</strong><br/>
          <span style="color:#059669;font-weight:600">★ ${shop.rating}</span> • ${shop.distance} km away<br/>
          <span style="font-size:11px;color:#64748b">${shop.category} • ${shop.hours}</span>
        </div>
      `);
    });
  }, [shops, userLocation]);

  return (
    <div className="sn-card p-3">
      <div ref={mapContainerRef} className="w-full h-[420px]"></div>
    </div>
  );
}

// ==========================================
// 4. MAIN APPLICATION
// ==========================================
function App() {
  const [shops, setShops] = useState(() => loadStorage('sn_shops', INITIAL_SHOPS));
  const [products, setProducts] = useState(() => loadStorage('sn_products', INITIAL_PRODUCTS));
  const [orders, setOrders] = useState(() => loadStorage('sn_orders', INITIAL_ORDERS));
  const [cart, setCart] = useState(() => loadStorage('sn_cart', []));

  useEffect(() => saveStorage('sn_shops', shops), [shops]);
  useEffect(() => saveStorage('sn_products', products), [products]);
  useEffect(() => saveStorage('sn_orders', orders), [orders]);
  useEffect(() => saveStorage('sn_cart', cart), [cart]);

  const [role, setRole] = useState('customer');
  const [userLocation, setUserLocation] = useState(PUNE_LOCATIONS[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [maxDistance, setMaxDistance] = useState(15);
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [sortBy, setSortBy] = useState('price_asc');
  const [viewMode, setViewMode] = useState('grid');
  const [selectedShopId, setSelectedShopId] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [ordersModalOpen, setOrdersModalOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState(null);

  const [ownerTab, setOwnerTab] = useState('overview');
  const [newProd, setNewProd] = useState({
    name: '',
    brand: '',
    category: 'Dairy & Bakery',
    price: '',
    stock: '',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=500&q=80',
  });

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3200);
  };

  const resetDemoData = () => {
    localStorage.clear();
    setShops(INITIAL_SHOPS);
    setProducts(INITIAL_PRODUCTS);
    setOrders(INITIAL_ORDERS);
    setCart([]);
    setSelectedShopId(null);
    setSearchQuery('');
    showToast('Demo data reset to fresh Pune defaults!');
  };

  const enrichedShops = useMemo(() => {
    return shops
      .filter((s) => s.status === 'Approved')
      .map((s) => ({
        ...s,
        distance: getDistanceKm(userLocation.lat, userLocation.lng, s.lat, s.lng),
      }))
      .sort((a, b) => a.distance - b.distance);
  }, [shops, userLocation]);

  const filteredProducts = useMemo(() => {
    return products
      .map((p) => {
        const shop = enrichedShops.find((s) => s.id === p.shopId);
        if (!shop) return null;
        return { ...p, shop, distance: shop.distance, shopRating: shop.rating };
      })
      .filter(Boolean)
      .filter((item) => {
        if (selectedShopId && item.shopId !== selectedShopId) return false;
        if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
        if (item.distance > maxDistance) return false;
        if (onlyInStock && item.stock <= 0) return false;
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matches =
            item.name.toLowerCase().includes(q) ||
            item.brand.toLowerCase().includes(q) ||
            item.category.toLowerCase().includes(q) ||
            item.shop.name.toLowerCase().includes(q);
          if (!matches) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price_asc') return a.price - b.price;
        if (sortBy === 'distance_asc') return a.distance - b.distance;
        if (sortBy === 'rating_desc') return b.shopRating - a.shopRating;
        return 0;
      });
  }, [products, enrichedShops, selectedShopId, selectedCategory, maxDistance, onlyInStock, searchQuery, sortBy]);

  const comparisonMatches = useMemo(() => {
    if (!searchQuery.trim() || filteredProducts.length < 2) return null;
    const grouped = {};
    filteredProducts.forEach((p) => {
      const key = p.name.toLowerCase().trim();
      if (!grouped[key]) grouped[key] = [];
      grouped[key].push(p);
    });
    return Object.values(grouped).find((arr) => arr.length >= 2) || null;
  }, [searchQuery, filteredProducts]);

  const addToCart = (product) => {
    if (product.stock <= 0) {
      showToast('Item is currently out of stock at this store.');
      return;
    }
    setCart((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        if (existing.qty >= product.stock) {
          showToast(`Only ${product.stock} units available in stock.`);
          return prev;
        }
        return prev.map((i) => (i.product.id === product.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { product, qty: 1 }];
    });
    showToast(`Added ${product.name} to pickup cart!`);
  };

  const updateCartQty = (productId, delta) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.product.id !== productId) return item;
          const nextQty = item.qty + delta;
          if (nextQty > item.product.stock) {
            showToast(`Max available stock is ${item.product.stock}`);
            return item;
          }
          return { ...item, qty: nextQty };
        })
        .filter((item) => item.qty > 0)
    );
  };

  const handleCheckout = () => {
    if (cart.length === 0) return;
    const byShop = {};
    cart.forEach((item) => {
      const sId = item.product.shopId;
      if (!byShop[sId]) byShop[sId] = [];
      byShop[sId].push(item);
    });

    const newOrders = Object.entries(byShop).map(([shopId, items], idx) => {
      const shop = shops.find((s) => s.id === shopId);
      const total = items.reduce((sum, i) => sum + i.product.price * i.qty, 0);
      return {
        id: `ORD-${Math.floor(1000 + Math.random() * 9000) + idx}`,
        customerEmail: 'customer@shopnearby.demo',
        customerName: 'Aarav Kulkarni (Demo)',
        shopId,
        shopName: shop ? shop.name : 'Local Store',
        items: items.map((i) => ({
          productId: i.product.id,
          name: i.product.name,
          price: i.product.price,
          qty: i.qty,
        })),
        total,
        status: 'New',
        createdAt: 'Just now',
      };
    });

    setProducts((prev) =>
      prev.map((p) => {
        const ordered = cart.find((c) => c.product.id === p.id);
        return ordered ? { ...p, stock: Math.max(0, p.stock - ordered.qty) } : p;
      })
    );

    setOrders((prev) => [...newOrders, ...prev]);
    setCart([]);
    setCartOpen(false);
    setOrdersModalOpen(true);
    showToast('Pickup order placed! Switch to Shop Owner to accept it.');
  };

  const ownerShop = shops.find((s) => s.id === 's1') || shops[0];
  const ownerProducts = products.filter((p) => p.shopId === ownerShop.id);
  const ownerOrders = orders.filter((o) => o.shopId === ownerShop.id);

  const handleUpdateOrderStatus = (orderId, newStatus) => {
    const targetOrder = orders.find((o) => o.id === orderId);
    if (newStatus === 'Cancelled' && targetOrder && targetOrder.status !== 'Cancelled') {
      setProducts((prev) =>
        prev.map((p) => {
          const item = targetOrder.items.find((i) => i.productId === p.id);
          return item ? { ...p, stock: p.stock + item.qty } : p;
        })
      );
    }
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o)));
    showToast(`Order ${orderId} updated to "${newStatus}"`);
  };

  const handleAddProduct = (e) => {
    e.preventDefault();
    if (!newProd.name || !newProd.price) return;
    const created = {
      id: 'p-' + Date.now(),
      shopId: ownerShop.id,
      name: newProd.name,
      brand: newProd.brand || 'Local Brand',
      category: newProd.category,
      price: Number(newProd.price),
      stock: Number(newProd.stock || 10),
      image: newProd.image,
    };
    setProducts((prev) => [created, ...prev]);
    setNewProd({
      name: '',
      brand: '',
      category: 'Dairy & Bakery',
      price: '',
      stock: '',
      image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=500&q=80',
    });
    showToast('Product added to your live store catalog!');
  };

  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);
  const cartSubtotal = cart.reduce((sum, i) => sum + i.product.price * i.qty, 0);

  return (
    <div className="min-h-screen flex flex-col">
      {toastMsg && (
        <div className="sn-toast-enter fixed bottom-5 right-5 z-50 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-xl flex items-center gap-2.5 text-sm font-medium border border-slate-700">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          {toastMsg}
        </div>
      )}

      {/* HACKATHON DEMO ROLE SWITCHER BAR */}
      <div className="bg-slate-900 text-slate-200 px-4 py-2 text-xs border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded font-semibold">
              HACKATHON DEMO MODE
            </span>
            <span className="hidden sm:inline text-slate-400">
              1-Click Role Switcher (Demo Auth — Not Production):
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              onClick={() => setRole('customer')}
              className={`px-3 py-1 rounded-md font-medium transition ${
                role === 'customer' ? 'bg-emerald-600 text-white' : 'bg-slate-800 hover:bg-slate-700'
              }`}
            >
              Customer (customer@shopnearby.demo)
            </button>
            <button
              onClick={() => setRole('owner')}
              className={`px-3 py-1 rounded-md font-medium transition ${
                role === 'owner' ? 'bg-emerald-600 text-white' : 'bg-slate-800 hover:bg-slate-700'
              }`}
            >
              Shop Owner (owner@shopnearby.demo)
            </button>
            <button
              onClick={() => setRole('admin')}
              className={`px-3 py-1 rounded-md font-medium transition ${
                role === 'admin' ? 'bg-emerald-600 text-white' : 'bg-slate-800 hover:bg-slate-700'
              }`}
            >
              Admin (admin@shopnearby.demo)
            </button>
            <button
              onClick={resetDemoData}
              className="ml-2 px-2.5 py-1 rounded-md bg-slate-800 hover:bg-rose-900/60 text-slate-300 hover:text-rose-200 border border-slate-700"
            >
              Reset Data
            </button>
          </div>
        </div>
      </div>

      {/* HEADER */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <div
            onClick={() => {
              setRole('customer');
              setSelectedShopId(null);
            }}
            className="flex items-center gap-2.5 cursor-pointer shrink-0"
          >
            <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-extrabold text-lg shadow-sm">
              S
            </div>
            <div>
              <span className="font-extrabold text-lg tracking-tight text-slate-900">
                Shop<span className="text-emerald-600">Nearby</span>
              </span>
              <p className="text-[10px] text-slate-500 leading-none hidden sm:block">
                Hyperlocal Product Finder
              </p>
            </div>
          </div>

          {role === 'customer' && (
            <div className="hidden md:flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5">
              <Icon name="map-pin" className="w-4 h-4 text-emerald-600" />
              <select
                value={userLocation.id}
                onChange={(e) => setUserLocation(PUNE_LOCATIONS.find((l) => l.id === e.target.value))}
                className="bg-transparent text-xs font-semibold text-slate-700 focus:outline-none cursor-pointer"
              >
                {PUNE_LOCATIONS.map((loc) => (
                  <option key={loc.id} value={loc.id}>
                    {loc.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          {role === 'customer' && (
            <div className="flex-1 max-w-xl relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder='Search "Amul Milk", "Bread", "Charger", "Paracetamol"...'
                className="w-full bg-slate-100 focus:bg-white border border-transparent focus:border-emerald-500 rounded-xl pl-10 pr-4 py-2 text-sm transition focus:outline-none"
              />
              <span className="absolute left-3.5 top-2.5 text-slate-400">
                <Icon name="search" className="w-4 h-4" />
              </span>
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-2.5 text-xs text-slate-400 hover:text-slate-700"
                >
                  Clear
                </button>
              )}
            </div>
          )}

          {role === 'customer' && (
            <div className="flex items-center gap-2.5 shrink-0">
              <button
                onClick={() => setOrdersModalOpen(true)}
                className="px-3 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 flex items-center gap-1.5"
              >
                <Icon name="package" className="w-4 h-4 text-emerald-600" />
                <span className="hidden sm:inline">My Orders</span>
                <span className="bg-slate-100 text-slate-700 px-1.5 py-0.5 rounded-full text-[11px]">
                  {orders.filter((o) => o.customerEmail === 'customer@shopnearby.demo').length}
                </span>
              </button>

              <button
                onClick={() => setCartOpen(true)}
                className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold flex items-center gap-2 shadow-sm transition"
              >
                <Icon name="shopping-bag" className="w-4 h-4" />
                <span>Cart</span>
                {cartCount > 0 && (
                  <span className="bg-white text-emerald-700 px-1.5 py-0.5 rounded-full text-[11px] font-bold">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          )}
        </div>
      </header>

      {/* CUSTOMER VIEW */}
      {role === 'customer' && (
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6 space-y-8">
          {!selectedShopId && !searchQuery && (
            <section className="sn-card p-6 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-4 max-w-xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold">
                  <Icon name="zap" className="w-3.5 h-3.5" />
                  Your Neighbourhood. Your Marketplace. One Search Away.
                </div>
                <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                  Find What You Need. <span className="text-emerald-600">Shop Right Around You.</span>
                </h1>
                <p className="text-slate-600 text-sm md:text-base">
                  Check real-time stock across nearby local stores in Pune, compare prices instantly, and reserve items for zero-wait store pickup.
                </p>
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="text-xs font-medium text-slate-500">Try Demo Search:</span>
                  {['Amul Milk', 'Bread', 'Charger', 'Paracetamol', 'Notebook'].map((tag) => (
                    <button
                      key={tag}
                      onClick={() => setSearchQuery(tag)}
                      className="px-3 py-1.5 rounded-full bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-emerald-700 text-xs font-semibold transition"
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 w-full md:w-auto shrink-0">
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <p className="text-2xl font-extrabold text-slate-900">{enrichedShops.length}</p>
                  <p className="text-xs text-slate-500 mt-0.5">Verified Local Shops</p>
                </div>
                <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-100">
                  <p className="text-2xl font-extrabold text-emerald-700">{products.length}</p>
                  <p className="text-xs text-emerald-700 mt-0.5">Live Store Items</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <p className="text-2xl font-extrabold text-slate-900">10 min</p>
                  <p className="text-xs text-slate-500 mt-0.5">Avg Pickup Ready</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <p className="text-2xl font-extrabold text-slate-900">₹0 Fee</p>
                  <p className="text-xs text-slate-500 mt-0.5">Direct Store Pickup</p>
                </div>
              </div>
            </section>
          )}

          {comparisonMatches && (
            <section className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                    Smart Price & Stock Comparison
                  </span>
                  <h2 className="text-lg font-bold text-slate-900">
                    Comparing &ldquo;{comparisonMatches[0].name}&rdquo; across {comparisonMatches.length} nearby shops
                  </h2>
                </div>
                <span className="text-xs text-slate-600 bg-white px-3 py-1 rounded-full border border-emerald-200">
                  Sorted by Lowest Price First
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {[...comparisonMatches]
                  .sort((a, b) => a.price - b.price)
                  .map((item, idx) => (
                    <div
                      key={item.id}
                      className={`p-4 rounded-xl flex flex-col justify-between gap-3 ${
                        idx === 0 && item.stock > 0 ? 'sn-best-price-card' : 'bg-white border border-slate-200'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-slate-900 text-sm">{item.shop.name}</span>
                          {idx === 0 && item.stock > 0 && (
                            <span className="bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                              BEST PRICE
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {item.distance} km away • ★ {item.shop.rating}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                        <div>
                          <span className="text-xl font-extrabold text-slate-900">₹{item.price}</span>
                          <span
                            className={`ml-2 text-xs font-semibold ${
                              item.stock > 0 ? 'text-emerald-600' : 'text-rose-600'
                            }`}
                          >
                            {item.stock > 5
                              ? `In Stock (${item.stock})`
                              : item.stock > 0
                              ? `Low Stock (${item.stock})`
                              : 'Out of Stock'}
                          </span>
                        </div>
                        <button
                          disabled={item.stock <= 0}
                          onClick={() => addToCart(item)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                            item.stock > 0
                              ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                              : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                          }`}
                        >
                          {item.stock > 0 ? '+ Add' : 'Sold Out'}
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            </section>
          )}

          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      setSelectedCategory(cat);
                      setSelectedShopId(null);
                    }}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition ${
                      selectedCategory === cat
                        ? 'bg-slate-900 text-white'
                        : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="flex items-center bg-white border border-slate-200 rounded-xl p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 ${
                    viewMode === 'grid' ? 'bg-emerald-600 text-white' : 'text-slate-600'
                  }`}
                >
                  <Icon name="grid" className="w-3.5 h-3.5" />
                  Products & Shops
                </button>
                <button
                  onClick={() => setViewMode('map')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 ${
                    viewMode === 'map' ? 'bg-emerald-600 text-white' : 'text-slate-600'
                  }`}
                >
                  <Icon name="map" className="w-3.5 h-3.5" />
                  Map View
                </button>
              </div>
            </div>

            <div className="sn-card p-3.5 flex flex-wrap items-center justify-between gap-4 text-xs">
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-slate-600">Sort by:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 font-semibold text-slate-800"
                  >
                    <option value="price_asc">Lowest Price</option>
                    <option value="distance_asc">Nearest Shop</option>
                    <option value="rating_desc">Highest Shop Rating</option>
                  </select>
                </div>

                <div className="flex items-center gap-2">
                  <span className="font-semibold text-slate-600">Max Distance:</span>
                  <select
                    value={maxDistance}
                    onChange={(e) => setMaxDistance(Number(e.target.value))}
                    className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 font-semibold text-slate-800"
                  >
                    <option value={2}>Within 2 km</option>
                    <option value={5}>Within 5 km</option>
                    <option value={15}>Within 15 km</option>
                  </select>
                </div>

                <label className="flex items-center gap-2 cursor-pointer font-semibold text-slate-700">
                  <input
                    type="checkbox"
                    checked={onlyInStock}
                    onChange={(e) => setOnlyInStock(e.target.checked)}
                    className="rounded text-emerald-600 focus:ring-emerald-500"
                  />
                  In Stock Only
                </label>
              </div>

              {selectedShopId && (
                <button
                  onClick={() => setSelectedShopId(null)}
                  className="text-emerald-700 font-bold hover:underline"
                >
                  ← Showing single store (View All Stores)
                </button>
              )}
            </div>
          </section>

          {viewMode === 'map' ? (
            <ShopMapView shops={enrichedShops} userLocation={userLocation} />
          ) : (
            <>
              <section className="space-y-4">
                <h2 className="text-xl font-bold text-slate-900">
                  {selectedShopId
                    ? `Products at ${shops.find((s) => s.id === selectedShopId)?.name}`
                    : searchQuery
                    ? `Search Results for "${searchQuery}" (${filteredProducts.length})`
                    : 'Available Near You'}
                </h2>

                {filteredProducts.length === 0 ? (
                  <div className="sn-card p-10 text-center space-y-2">
                    <p className="text-base font-bold text-slate-800">No matching products found nearby</p>
                    <p className="text-xs text-slate-500">
                      Try expanding your distance filter or clearing the search term.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {filteredProducts.map((item) => (
                      <div
                        key={item.id}
                        className="sn-card sn-card-interactive overflow-hidden flex flex-col justify-between"
                      >
                        <div>
                          <div className="relative h-44 bg-slate-100">
                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                            <span
                              className={`sn-badge absolute top-3 left-3 px-2.5 py-1 text-[11px] ${
                                item.stock > 5
                                  ? 'sn-badge-instock'
                                  : item.stock > 0
                                  ? 'sn-badge-lowstock'
                                  : 'sn-badge-outofstock'
                              }`}
                            >
                              {item.stock > 5
                                ? `In Stock (${item.stock})`
                                : item.stock > 0
                                ? `Low Stock (${item.stock})`
                                : 'Out of Stock'}
                            </span>
                            <span className="absolute bottom-3 right-3 bg-white/95 px-2 py-0.5 rounded-md text-[11px] font-bold text-slate-700 shadow-sm">
                              {item.distance} km
                            </span>
                          </div>

                          <div className="p-4 space-y-1.5">
                            <p className="text-[11px] font-semibold text-emerald-700 uppercase tracking-wide">
                              {item.category}
                            </p>
                            <h3 className="font-bold text-slate-900 text-sm line-clamp-1">{item.name}</h3>
                            <button
                              onClick={() => setSelectedShopId(item.shopId)}
                              className="text-xs text-slate-500 hover:text-emerald-600 font-medium flex items-center gap-1"
                            >
                              <Icon name="store" className="w-3.5 h-3.5" />
                              {item.shop.name} (★ {item.shop.rating})
                            </button>
                          </div>
                        </div>

                        <div className="px-4 pb-4 pt-2 flex items-center justify-between border-t border-slate-100">
                          <span className="text-lg font-extrabold text-slate-900">₹{item.price}</span>
                          <button
                            disabled={item.stock <= 0}
                            onClick={() => addToCart(item)}
                            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                              item.stock > 0
                                ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                                : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                            }`}
                          >
                            {item.stock > 0 ? 'Add to Cart' : 'Unavailable'}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              {!selectedShopId && (
                <section className="space-y-4 pt-4">
                  <div>
                    <h2 className="text-xl font-bold text-slate-900">Nearby Local Shops</h2>
                    <p className="text-xs text-slate-500">Tap any store to browse its complete live inventory</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {enrichedShops.map((shop) => (
                      <div
                        key={shop.id}
                        className="sn-card sn-card-interactive overflow-hidden flex flex-col justify-between"
                      >
                        <div>
                          <div className="h-36 bg-slate-100 relative">
                            <img src={shop.image} alt={shop.name} className="w-full h-full object-cover" />
                            <span className="absolute top-3 right-3 bg-white/95 px-2.5 py-1 rounded-full text-xs font-bold text-slate-800 shadow-sm">
                              ★ {shop.rating}
                            </span>
                          </div>
                          <div className="p-4 space-y-1.5">
                            <div className="flex items-center justify-between">
                              <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                                {shop.category}
                              </span>
                              <span className="text-xs font-semibold text-slate-500">{shop.distance} km away</span>
                            </div>
                            <h3 className="font-bold text-slate-900 text-base">{shop.name}</h3>
                            <p className="text-xs text-slate-500 line-clamp-2">{shop.description}</p>
                            <p className="text-[11px] text-slate-400 pt-1">Hours: {shop.hours}</p>
                          </div>
                        </div>
                        <div className="px-4 pb-4">
                          <button
                            onClick={() => {
                              setSelectedShopId(shop.id);
                              window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                            className="w-full py-2 rounded-xl border border-emerald-600 text-emerald-700 hover:bg-emerald-50 text-xs font-bold transition"
                          >
                            View Store Inventory →
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </>
          )}
        </main>
      )}

      {/* SHOP OWNER VIEW */}
      {role === 'owner' && (
        <div className="flex-1 max-w-7xl w-full mx-auto px-4 py-6 grid grid-cols-1 md:grid-cols-4 gap-6">
          <aside className="sn-card p-4 h-fit space-y-2">
            <div className="pb-3 mb-2 border-b border-slate-100">
              <span className="text-[10px] font-bold uppercase text-emerald-600">Shop Owner Portal</span>
              <h2 className="font-bold text-slate-900 text-base">{ownerShop.name}</h2>
              <p className="text-xs text-slate-500">{ownerShop.area}, Pune</p>
            </div>
            {[
              { id: 'overview', label: 'Overview & Insights', icon: 'layout-dashboard' },
              { id: 'orders', label: `Pickup Orders (${ownerOrders.length})`, icon: 'shopping-bag' },
              { id: 'products', label: `My Products (${ownerProducts.length})`, icon: 'package' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setOwnerTab(tab.id)}
                className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition ${
                  ownerTab === tab.id ? 'bg-emerald-600 text-white' : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Icon name={tab.icon} className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </aside>

          <div className="md:col-span-3 space-y-6">
            {ownerTab === 'overview' && (
              <>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="sn-card p-4">
                    <p className="text-xs text-slate-500">Total Products</p>
                    <p className="text-2xl font-extrabold text-slate-900 mt-1">{ownerProducts.length}</p>
                  </div>
                  <div className="sn-card p-4">
                    <p className="text-xs text-slate-500">Active Orders</p>
                    <p className="text-2xl font-extrabold text-emerald-600 mt-1">{ownerOrders.length}</p>
                  </div>
                  <div className="sn-card p-4">
                    <p className="text-xs text-slate-500">Today&apos;s Revenue</p>
                    <p className="text-2xl font-extrabold text-slate-900 mt-1">
                      ₹
                      {ownerOrders
                        .filter((o) => o.status !== 'Cancelled')
                        .reduce((s, o) => s + o.total, 0)}
                    </p>
                  </div>
                  <div className="sn-card p-4">
                    <p className="text-xs text-slate-500">Low Stock Alerts</p>
                    <p className="text-2xl font-extrabold text-amber-600 mt-1">
                      {ownerProducts.filter((p) => p.stock <= 5).length}
                    </p>
                  </div>
                </div>

                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-slate-900 text-sm">Smart Business Insights</h3>
                    <span className="text-[10px] font-semibold bg-white px-2 py-0.5 rounded border border-emerald-200 text-emerald-700">
                      Rule-Based Demo Analytics
                    </span>
                  </div>
                  <ul className="text-xs text-slate-700 space-y-1.5 list-disc pl-4">
                    <li>
                      <strong>Top Seller:</strong> Amul Taaza Milk 1L drives the highest repeat local pickup footfall.
                    </li>
                    <li>
                      <strong>Restock Alert:</strong>{' '}
                      {ownerProducts.filter((p) => p.stock <= 5).map((p) => p.name).join(', ') ||
                        'All items well-stocked'}{' '}
                      running low.
                    </li>
                    <li>
                      <strong>Peak Pickup Window:</strong> Most neighbourhood customers pick up orders between 7:30 AM – 10:00 AM.
                    </li>
                  </ul>
                </div>
              </>
            )}

            {ownerTab === 'orders' && (
              <div className="sn-card p-5 space-y-4">
                <h3 className="font-bold text-slate-900 text-base">Incoming Store Pickup Orders</h3>
                <div className="space-y-3">
                  {ownerOrders.map((order) => (
                    <div
                      key={order.id}
                      className="border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-900 text-sm">{order.id}</span>
                          <span className="text-xs text-slate-500">• {order.customerName}</span>
                          <span className="text-xs text-slate-400">({order.createdAt})</span>
                        </div>
                        <p className="text-xs text-slate-600 mt-1">
                          {order.items.map((i) => `${i.name} × ${i.qty}`).join(', ')}
                        </p>
                        <p className="text-sm font-extrabold text-slate-900 mt-1">Pickup Total: ₹{order.total}</p>
                      </div>

                      <select
                        value={order.status}
                        onChange={(e) => handleUpdateOrderStatus(order.id, e.target.value)}
                        className="bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold text-slate-800"
                      >
                        {['New', 'Accepted', 'Preparing', 'Ready for Pickup', 'Completed', 'Cancelled'].map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {ownerTab === 'products' && (
              <div className="space-y-5">
                <form onSubmit={handleAddProduct} className="sn-card p-5 space-y-3">
                  <h3 className="font-bold text-slate-900 text-sm">Add New Product to Store</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                    <input
                      required
                      placeholder="Product Name"
                      value={newProd.name}
                      onChange={(e) => setNewProd({ ...newProd, name: e.target.value })}
                      className="border border-slate-200 rounded-xl px-3 py-2 text-xs"
                    />
                    <input
                      required
                      type="number"
                      placeholder="Price (₹)"
                      value={newProd.price}
                      onChange={(e) => setNewProd({ ...newProd, price: e.target.value })}
                      className="border border-slate-200 rounded-xl px-3 py-2 text-xs"
                    />
                    <input
                      required
                      type="number"
                      placeholder="Stock Qty"
                      value={newProd.stock}
                      onChange={(e) => setNewProd({ ...newProd, stock: e.target.value })}
                      className="border border-slate-200 rounded-xl px-3 py-2 text-xs"
                    />
                    <button
                      type="submit"
                      className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl px-4 py-2 text-xs font-bold"
                    >
                      + Add Product
                    </button>
                  </div>
                </form>

                <div className="sn-card overflow-hidden">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase">
                      <tr>
                        <th className="p-3.5">Product</th>
                        <th className="p-3.5">Price</th>
                        <th className="p-3.5">Stock</th>
                        <th className="p-3.5">Quick Stock Update</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {ownerProducts.map((prod) => (
                        <tr key={prod.id}>
                          <td className="p-3.5 font-bold text-slate-900">{prod.name}</td>
                          <td className="p-3.5 font-semibold">₹{prod.price}</td>
                          <td className="p-3.5">
                            <span
                              className={`sn-badge px-2 py-0.5 ${
                                prod.stock > 5
                                  ? 'sn-badge-instock'
                                  : prod.stock > 0
                                  ? 'sn-badge-lowstock'
                                  : 'sn-badge-outofstock'
                              }`}
                            >
                              {prod.stock} units
                            </span>
                          </td>
                          <td className="p-3.5 flex items-center gap-2">
                            <button
                              onClick={() =>
                                setProducts((prev) =>
                                  prev.map((p) => (p.id === prod.id ? { ...p, stock: p.stock + 5 } : p))
                                )
                              }
                              className="px-2.5 py-1 rounded bg-slate-100 hover:bg-emerald-100 text-slate-700 font-bold"
                            >
                              +5 Stock
                            </button>
                            <button
                              onClick={() =>
                                setProducts((prev) =>
                                  prev.map((p) => (p.id === prod.id ? { ...p, stock: 0 } : p))
                                )
                              }
                              className="px-2.5 py-1 rounded bg-slate-100 hover:bg-rose-100 text-slate-700 font-bold"
                            >
                              Mark Out
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ADMIN VIEW */}
      {role === 'admin' && (
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6 space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="sn-card p-5">
              <p className="text-xs text-slate-500">Total Registered Shops</p>
              <p className="text-2xl font-extrabold text-slate-900 mt-1">{shops.length}</p>
            </div>
            <div className="sn-card p-5">
              <p className="text-xs text-slate-500">Live Catalog Products</p>
              <p className="text-2xl font-extrabold text-emerald-600 mt-1">{products.length}</p>
            </div>
            <div className="sn-card p-5">
              <p className="text-xs text-slate-500">Platform Orders</p>
              <p className="text-2xl font-extrabold text-slate-900 mt-1">{orders.length}</p>
            </div>
            <div className="sn-card p-5">
              <p className="text-xs text-slate-500">Pending Approvals</p>
              <p className="text-2xl font-extrabold text-amber-600 mt-1">
                {shops.filter((s) => s.status === 'Pending').length}
              </p>
            </div>
          </div>

          <div className="sn-card overflow-hidden">
            <div className="p-5 border-b border-slate-200">
              <h2 className="font-bold text-slate-900 text-base">Manage Local Shops & Approvals</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase">
                  <tr>
                    <th className="p-4">Shop Name</th>
                    <th className="p-4">Area</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {shops.map((shop) => (
                    <tr key={shop.id}>
                      <td className="p-4 font-bold text-slate-900">
                        {shop.name}
                        {shop.reported && (
                          <span className="ml-2 bg-rose-100 text-rose-700 px-2 py-0.5 rounded text-[10px]">
                            Flagged
                          </span>
                        )}
                      </td>
                      <td className="p-4 text-slate-600">{shop.area}</td>
                      <td className="p-4 text-slate-600">{shop.category}</td>
                      <td className="p-4">
                        <span
                          className={`sn-badge px-2.5 py-0.5 ${
                            shop.status === 'Approved' ? 'sn-badge-instock' : 'sn-badge-lowstock'
                          }`}
                        >
                          {shop.status}
                        </span>
                      </td>
                      <td className="p-4">
                        {shop.status !== 'Approved' ? (
                          <button
                            onClick={() => {
                              setShops((prev) =>
                                prev.map((s) => (s.id === shop.id ? { ...s, status: 'Approved' } : s))
                              );
                              showToast(`${shop.name} approved and live on marketplace!`);
                            }}
                            className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white font-bold"
                          >
                            Approve Shop
                          </button>
                        ) : (
                          <span className="text-slate-400">Active</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      )}

      {/* CART DRAWER */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex justify-end">
          <div className="sn-drawer-enter bg-white w-full max-w-md h-full flex flex-col justify-between shadow-2xl">
            <div className="p-5 border-b border-slate-200 flex items-center justify-between">
              <div>
                <h2 className="font-extrabold text-slate-900 text-lg">Store Pickup Cart</h2>
                <p className="text-xs text-slate-500">Zero delivery fees • Pay at store counter</p>
              </div>
              <button
                onClick={() => setCartOpen(false)}
                className="text-slate-400 hover:text-slate-700 text-sm font-bold"
              >
                ✕ Close
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {cart.length === 0 ? (
                <div className="text-center py-16 space-y-2">
                  <p className="font-bold text-slate-700">Your pickup cart is empty</p>
                  <p className="text-xs text-slate-500">
                    Search nearby stores and add items to reserve for pickup.
                  </p>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.product.id}
                    className="border border-slate-200 rounded-xl p-3.5 flex items-center justify-between gap-3"
                  >
                    <div>
                      <p className="text-[11px] font-bold text-emerald-700">{item.product.shop.name}</p>
                      <h4 className="font-bold text-slate-900 text-sm">{item.product.name}</h4>
                      <p className="text-xs font-semibold text-slate-600 mt-0.5">₹{item.product.price} each</p>
                    </div>
                    <div className="flex items-center gap-2 bg-slate-100 rounded-lg p-1">
                      <button
                        onClick={() => updateCartQty(item.product.id, -1)}
                        className="w-6 h-6 font-bold text-slate-700"
                      >
                        -
                      </button>
                      <span className="text-xs font-bold px-1">{item.qty}</span>
                      <button
                        onClick={() => updateCartQty(item.product.id, 1)}
                        className="w-6 h-6 font-bold text-slate-700"
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-5 border-t border-slate-200 bg-slate-50 space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600">Pickup Subtotal</span>
                  <span className="font-extrabold text-slate-900 text-lg">₹{cartSubtotal}</span>
                </div>
                <button
                  onClick={handleCheckout}
                  className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-sm transition"
                >
                  Confirm Store Pickup Order
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ORDERS MODAL */}
      {ordersModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden">
            <div className="p-5 border-b border-slate-200 flex items-center justify-between">
              <h2 className="font-extrabold text-slate-900 text-lg">My Store Pickup Orders</h2>
              <button
                onClick={() => setOrdersModalOpen(false)}
                className="text-slate-400 hover:text-slate-700 font-bold text-sm"
              >
                ✕
              </button>
            </div>
            <div className="p-5 max-h-[65vh] overflow-y-auto space-y-3">
              {orders
                .filter((o) => o.customerEmail === 'customer@shopnearby.demo')
                .map((order) => (
                  <div key={order.id} className="border border-slate-200 rounded-xl p-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-900 text-sm">
                        {order.id} • {order.shopName}
                      </span>
                      <span
                        className={`sn-badge px-2.5 py-0.5 text-xs ${
                          order.status === 'Ready for Pickup' || order.status === 'Completed'
                            ? 'sn-badge-instock'
                            : order.status === 'Cancelled'
                            ? 'sn-badge-outofstock'
                            : 'sn-badge-lowstock'
                        }`}
                      >
                        {order.status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600">
                      {order.items.map((i) => `${i.name} × ${i.qty}`).join(', ')}
                    </p>
                    <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
                      <span>{order.createdAt}</span>
                      <span className="font-bold text-slate-800">Total: ₹{order.total}</span>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
