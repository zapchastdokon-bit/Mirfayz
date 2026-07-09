import React, { useState, useMemo } from 'react';
import { 
  ShoppingBag, 
  ShoppingCart, 
  Search, 
  Plus, 
  Minus, 
  Leaf, 
  Star, 
  MapPin, 
  Sparkles, 
  Phone, 
  Wallet, 
  Check, 
  X, 
  Flame, 
  CheckCircle2, 
  TrendingUp, 
  ShieldCheck,
  RotateCcw,
  User
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PRODUCTS, INITIAL_USER } from './data';
import { Product, CartItem, UserProfile } from './types';

export default function App() {
  // State definitions
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [user, setUser] = useState<UserProfile>(INITIAL_USER);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Barchasi");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);
  const [latestOrder, setLatestOrder] = useState<{ id: string; total: number; items: number } | null>(null);

  // Filter products based on category and search query
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesCategory = selectedCategory === "Barchasi" || product.category === selectedCategory;
      const matchesSearch = 
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.origin.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [products, selectedCategory, searchQuery]);

  // Categories list derived from products
  const categories = useMemo(() => {
    const list = new Set(products.map(p => p.category));
    return ["Barchasi", ...Array.from(list)];
  }, [products]);

  // Calculate cart total quantity and price
  const cartTotals = useMemo(() => {
    const quantity = cart.reduce((sum, item) => sum + item.quantity, 0);
    const price = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    return { quantity, price };
  }, [cart]);

  // Cart operations
  const addToCart = (product: Product) => {
    setCart(prevCart => {
      const existingIndex = prevCart.findIndex(item => item.product.id === product.id);
      if (existingIndex > -1) {
        // Check stock
        const currentQty = prevCart[existingIndex].quantity;
        if (currentQty >= product.stock) return prevCart;
        const newCart = [...prevCart];
        newCart[existingIndex] = {
          ...newCart[existingIndex],
          quantity: currentQty + 1
        };
        return newCart;
      } else {
        if (product.stock < 1) return prevCart;
        return [...prevCart, { product, quantity: 1 }];
      }
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prevCart => {
      const existingIndex = prevCart.findIndex(item => item.product.id === productId);
      if (existingIndex > -1) {
        const currentQty = prevCart[existingIndex].quantity;
        if (currentQty <= 1) {
          return prevCart.filter(item => item.product.id !== productId);
        } else {
          const newCart = [...prevCart];
          newCart[existingIndex] = {
            ...newCart[existingIndex],
            quantity: currentQty - 1
          };
          return newCart;
        }
      }
      return prevCart;
    });
  };

  const clearItemFromCart = (productId: string) => {
    setCart(prevCart => prevCart.filter(item => item.product.id !== productId));
  };

  // Checkout process
  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    if (user.balance < cartTotals.price) {
      alert("Mablag' yetarli emas! Iltimos, hisobingizni to'ldiring.");
      return;
    }

    // Deduct stock levels and user balance
    setProducts(prevProducts => {
      return prevProducts.map(p => {
        const cartItem = cart.find(item => item.product.id === p.id);
        if (cartItem) {
          return {
            ...p,
            stock: Math.max(0, p.stock - cartItem.quantity)
          };
        }
        return p;
      });
    });

    setUser(prevUser => ({
      ...prevUser,
      balance: prevUser.balance - cartTotals.price
    }));

    const orderId = "FM-" + Math.floor(100000 + Math.random() * 900000);
    setLatestOrder({
      id: orderId,
      total: cartTotals.price,
      items: cartTotals.quantity
    });

    setCart([]);
    setIsCartOpen(false);
    setCheckoutSuccess(true);
  };

  // Reset demo states
  const handleResetDemo = () => {
    setProducts(PRODUCTS);
    setUser(INITIAL_USER);
    setCart([]);
    setCheckoutSuccess(false);
    setLatestOrder(null);
  };

  const formatPrice = (value: number) => {
    return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so'm";
  };

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#1A2E22] flex flex-col antialiased">
      
      {/* Visual background ambient details */}
      <div className="absolute top-0 left-0 right-0 h-96 bg-gradient-to-b from-[#EAEFE9] to-transparent pointer-events-none z-0" />

      {/* HEADER SECTION */}
      <header className="sticky top-0 z-30 bg-[#FAF9F5]/80 backdrop-blur-md border-b border-[#E3ECE6] transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo */}
          <div className="flex items-center space-x-3 z-10">
            <div className="w-11 h-11 bg-[#2A5C43] rounded-xl flex items-center justify-center shadow-md shadow-[#2A5C43]/20">
              <ShoppingBag className="w-6 h-6 text-[#FAF9F5]" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-[#2A5C43] font-sans">
                Fayz Market
              </h1>
              <p className="text-[10px] uppercase tracking-widest text-[#668F7A] font-medium">
                Tabiiy & Milliy Bozor
              </p>
            </div>
          </div>

          {/* Right Header Navigation & Actions */}
          <div className="flex items-center space-x-4 z-10">
            
            {/* Quick Balance Status */}
            <div className="hidden sm:flex items-center space-x-3 bg-white border border-[#E3ECE6] py-1.5 px-3.5 rounded-full shadow-sm">
              <div className="p-1 bg-[#FEF3C7] rounded-full">
                <Wallet className="w-4 h-4 text-[#D97706]" />
              </div>
              <div className="text-left">
                <p className="text-[10px] text-[#668F7A] font-medium leading-none">Hisobingiz</p>
                <p className="text-sm font-semibold text-[#1A2E22] mt-0.5 font-mono">
                  {formatPrice(user.balance)}
                </p>
              </div>
            </div>

            {/* Shopping Cart Trigger */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsCartOpen(true)}
              className="relative p-3 bg-white border border-[#E3ECE6] text-[#2A5C43] hover:text-[#FAF9F5] hover:bg-[#2A5C43] rounded-xl shadow-sm transition-colors flex items-center justify-center cursor-pointer"
              aria-label="Savat"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartTotals.quantity > 0 && (
                <motion.span 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1.5 -right-1.5 bg-[#D97706] text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white shadow-sm font-mono"
                >
                  {cartTotals.quantity}
                </motion.span>
              )}
            </motion.button>

            {/* Reset Demo Quick Button */}
            <button
              onClick={handleResetDemo}
              className="text-xs text-[#668F7A] hover:text-[#2A5C43] flex items-center space-x-1 border border-[#E3ECE6] bg-white/50 px-2.5 py-1.5 rounded-lg transition-all hover:bg-white cursor-pointer"
              title="Demoni qayta tiklash"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Qayta tiklash</span>
            </button>
          </div>
        </div>
      </header>

      {/* MAIN CONTAINER */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        
        {/* HERO / WELCOME SECTION */}
        <section className="mb-10 text-center sm:text-left">
          <div className="bg-gradient-to-br from-[#E2ECE5] to-[#EEF5F0] rounded-2xl p-6 sm:p-8 border border-[#D5E4D9] shadow-sm relative overflow-hidden">
            
            <div className="absolute right-0 bottom-0 top-0 w-1/3 opacity-10 pointer-events-none hidden md:block">
              <div className="w-full h-full bg-radial-gradient from-[#2A5C43] to-transparent rounded-full transform translate-x-12 translate-y-12" />
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
              <div>
                <div className="flex items-center space-x-2 bg-[#FAF9F5] border border-[#CBDED0] px-3 py-1 rounded-full w-fit mb-4 mx-auto sm:mx-0">
                  <Sparkles className="w-3.5 h-3.5 text-[#D97706]" />
                  <span className="text-xs font-semibold text-[#2A5C43]">Fayzli xonadonlar uchun eng sarasi</span>
                </div>
                
                {/* User's specific welcome greeting from Jetpack Compose */}
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1A2E22]">
                  Xush kelibsiz, <span className="text-[#2A5C43]">{user.name}</span>
                </h2>
                <p className="text-sm sm:text-base text-[#4E705B] mt-2 max-w-xl">
                  Bozorimizda har doim yangi, tabiiy va shirin mahsulotlar sizni kutmoqda. Biz faqat qo'lda terilgan, sara mahsulotlarni taqdim etamiz.
                </p>
              </div>

              {/* Mobile Profile Visual Card */}
              <div className="bg-[#FAF9F5]/90 backdrop-blur-sm border border-[#CBDED0] p-4 rounded-xl flex items-center space-x-4 shadow-sm w-full sm:w-auto min-w-[280px]">
                <div className="relative">
                  <img 
                    src={user.avatar} 
                    alt={user.name} 
                    className="w-12 h-12 rounded-full object-cover border-2 border-[#2A5C43]"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-white" />
                </div>
                <div className="text-left flex-1">
                  <h4 className="text-sm font-bold text-[#1A2E22]">{user.name}</h4>
                  <div className="flex items-center text-xs text-[#668F7A] mt-0.5">
                    <MapPin className="w-3 h-3 text-[#2A5C43] mr-1 flex-shrink-0" />
                    <span className="truncate max-w-[150px]">{user.address}</span>
                  </div>
                  <div className="flex items-center text-xs text-[#668F7A] mt-0.5">
                    <Phone className="w-3 h-3 text-[#2A5C43] mr-1 flex-shrink-0" />
                    <span>{user.phone}</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* SEARCH AND FILTERING BAR */}
        <section className="mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            
            {/* Elegant Search Input */}
            <div className="relative w-full md:w-96">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-[#668F7A]">
                <Search className="w-5 h-5" />
              </span>
              <input
                type="text"
                placeholder="Mahsulot yoki joy nomini qidiring..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-white border border-[#E3ECE6] rounded-xl text-sm placeholder-[#9CBCA8] focus:outline-none focus:border-[#2A5C43] focus:ring-2 focus:ring-[#2A5C43]/10 transition-all shadow-sm"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-[#668F7A] hover:text-[#1A2E22]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Quick Category Tabs */}
            <div className="flex space-x-2 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    selectedCategory === category
                      ? "bg-[#2A5C43] text-[#FAF9F5] shadow-sm shadow-[#2A5C43]/20"
                      : "bg-white text-[#4E705B] border border-[#E3ECE6] hover:bg-[#FAF9F5] hover:border-[#CBDED0]"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

          </div>
        </section>

        {/* PRODUCTS GRID */}
        <section>
          
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-[#1A2E22] flex items-center space-x-2">
              <span>Mahsulotlar katalogi</span>
              <span className="text-xs font-normal text-[#668F7A] bg-white border border-[#E3ECE6] px-2 py-0.5 rounded-full font-mono">
                {filteredProducts.length} dona
              </span>
            </h3>
            
            {searchQuery && (
              <p className="text-xs text-[#668F7A]">
                Qidiruv: <span className="font-semibold text-[#2A5C43]">"{searchQuery}"</span>
              </p>
            )}
          </div>

          {filteredProducts.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-white border border-[#E3ECE6] rounded-2xl p-12 text-center max-w-md mx-auto shadow-sm"
            >
              <div className="w-16 h-16 bg-[#FDF2F2] text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8" />
              </div>
              <h4 className="text-base font-bold text-[#1A2E22]">Bunday mahsulot topilmadi</h4>
              <p className="text-xs text-[#668F7A] mt-1.5">
                Iltimos, boshqa kalit so'zdan foydalanib ko'ring yoki boshqa toifaga o'ting.
              </p>
              <button
                onClick={() => { setSearchQuery(""); setSelectedCategory("Barchasi"); }}
                className="mt-4 px-4 py-2 bg-[#2A5C43] text-white text-xs font-semibold rounded-lg hover:bg-[#1E4330] transition-colors cursor-pointer"
              >
                Filtrni tozalash
              </button>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <AnimatePresence mode="popLayout">
                {filteredProducts.map((product) => {
                  const cartItem = cart.find(item => item.product.id === product.id);
                  const isOutofStock = product.stock === 0;

                  return (
                    <motion.div
                      layout
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.3 }}
                      key={product.id}
                      className="bg-white rounded-2xl border border-[#E3ECE6] hover:border-[#CBDED0] overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-md transition-all group"
                    >
                      {/* Product Image Section */}
                      <div className="relative aspect-4/3 overflow-hidden bg-[#FAF9F5] cursor-pointer" onClick={() => setSelectedProduct(product)}>
                        <img 
                          src={product.image} 
                          alt={product.name} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          referrerPolicy="no-referrer"
                        />
                        
                        {/* Organic Tag */}
                        {product.organic && (
                          <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm border border-[#CBDED0] py-1 px-2 rounded-lg flex items-center space-x-1 shadow-sm">
                            <Leaf className="w-3 h-3 text-[#2A5C43] fill-[#2A5C43]/10" />
                            <span className="text-[10px] font-bold text-[#2A5C43] uppercase tracking-wider">Tabiiy</span>
                          </div>
                        )}

                        {/* Stock Warning Tag */}
                        {product.stock <= 5 && product.stock > 0 && (
                          <div className="absolute top-3 right-3 bg-amber-50/90 backdrop-blur-sm border border-amber-200 py-1 px-2 rounded-lg flex items-center space-x-1 shadow-sm">
                            <Flame className="w-3 h-3 text-amber-600" />
                            <span className="text-[10px] font-bold text-amber-700">Tugamoqda</span>
                          </div>
                        )}

                        {isOutofStock && (
                          <div className="absolute inset-0 bg-[#FAF9F5]/85 backdrop-blur-xs flex items-center justify-center">
                            <span className="bg-[#FAF9F5] border border-[#CBDED0] text-red-500 text-xs font-bold px-3.5 py-1.5 rounded-full shadow-sm uppercase tracking-wider">
                              Sotilgan
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Content Details */}
                      <div className="p-5 flex-grow flex flex-col justify-between">
                        
                        <div>
                          {/* Origin & Rating */}
                          <div className="flex items-center justify-between text-xs text-[#668F7A] mb-1.5 font-medium">
                            <span className="flex items-center">
                              <MapPin className="w-3.5 h-3.5 text-[#2A5C43] mr-1 flex-shrink-0" />
                              <span className="truncate max-w-[120px]">{product.origin}</span>
                            </span>
                            <span className="flex items-center font-mono font-semibold bg-[#FAF9F5] px-1.5 py-0.5 rounded border border-[#E3ECE6]">
                              <Star className="w-3 h-3 text-amber-500 fill-amber-500 mr-1" />
                              {product.rating}
                            </span>
                          </div>

                          {/* Product Title */}
                          <h4 
                            className="text-lg font-bold text-[#1A2E22] group-hover:text-[#2A5C43] transition-colors cursor-pointer"
                            onClick={() => setSelectedProduct(product)}
                          >
                            {product.name}
                          </h4>

                          {/* Short description */}
                          <p className="text-xs text-[#668F7A] line-clamp-2 mt-1.5 mb-4 leading-relaxed">
                            {product.description}
                          </p>
                        </div>

                        {/* Pricing & Cart Action Row */}
                        <div className="pt-3 border-t border-[#F3F7F4] flex items-center justify-between">
                          <div>
                            <p className="text-[10px] uppercase text-[#668F7A] font-medium tracking-wider">Narxi</p>
                            <p className="text-base font-extrabold text-[#1A2E22] font-mono leading-none mt-1">
                              {formatPrice(product.price)}
                              <span className="text-xs text-[#668F7A] font-normal font-sans ml-1">/ {product.unit}</span>
                            </p>
                          </div>

                          {/* Cart Add/Subtract controls */}
                          <div className="flex items-center">
                            {cartItem ? (
                              <div className="bg-[#FAF9F5] border border-[#CBDED0] rounded-xl flex items-center overflow-hidden shadow-xs">
                                <motion.button
                                  whileTap={{ scale: 0.9 }}
                                  onClick={() => removeFromCart(product.id)}
                                  className="p-2 text-[#2A5C43] hover:bg-[#EAEFE9] transition-colors cursor-pointer"
                                  aria-label="Kamaytirish"
                                >
                                  <Minus className="w-3.5 h-3.5" />
                                </motion.button>
                                <span className="px-3 text-sm font-bold text-[#1A2E22] font-mono">
                                  {cartItem.quantity}
                                </span>
                                <motion.button
                                  whileTap={{ scale: 0.9 }}
                                  onClick={() => addToCart(product)}
                                  disabled={cartItem.quantity >= product.stock}
                                  className={`p-2 text-[#2A5C43] hover:bg-[#EAEFE9] transition-colors cursor-pointer ${
                                    cartItem.quantity >= product.stock ? "opacity-30 cursor-not-allowed" : ""
                                  }`}
                                  aria-label="Ko'paytirish"
                                >
                                  <Plus className="w-3.5 h-3.5" />
                                </motion.button>
                              </div>
                            ) : (
                              <motion.button
                                whileTap={{ scale: 0.95 }}
                                disabled={isOutofStock}
                                onClick={() => addToCart(product)}
                                className={`px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-[#2A5C43] hover:bg-[#1E4330] transition-colors shadow-sm cursor-pointer flex items-center space-x-1 ${
                                  isOutofStock ? "bg-gray-200 text-gray-400 cursor-not-allowed shadow-none border border-gray-300" : ""
                                }`}
                              >
                                <Plus className="w-3.5 h-3.5" />
                                <span>Qo'shish</span>
                              </motion.button>
                            )}
                          </div>
                        </div>

                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          )}
        </section>

        {/* ECO-TRUST AND INFORMATION BADGES */}
        <section className="mt-16 bg-[#EBF1ED] border border-[#D5E4D9] rounded-2xl p-6 sm:p-8">
          <h3 className="text-xl font-bold text-[#2A5C43] mb-6 flex items-center space-x-2">
            <ShieldCheck className="w-5.5 h-5.5 text-[#2A5C43]" />
            <span>Kafolat va Xizmat Sifati</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div className="bg-white/80 backdrop-blur-sm p-5 rounded-xl border border-[#CBDED0]">
              <div className="w-10 h-10 bg-[#FAF9F5] border border-[#CBDED0] rounded-lg flex items-center justify-center text-[#2A5C43] mb-3">
                <Leaf className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-[#1A2E22]">100% Organik & Tabiiy</h4>
              <p className="text-xs text-[#668F7A] mt-1.5 leading-relaxed">
                Barcha meva va oziq-ovqat mahsulotlarimiz o'g'itlarsiz, mutlaqo ekologik toza va quyosh nuri ostida pishib yetilgan.
              </p>
            </div>

            <div className="bg-white/80 backdrop-blur-sm p-5 rounded-xl border border-[#CBDED0]">
              <div className="w-10 h-10 bg-[#FAF9F5] border border-[#CBDED0] rounded-lg flex items-center justify-center text-[#D97706] mb-3">
                <Sparkles className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-[#1A2E22]">Tandirda va Yangi Pishirilgan</h4>
              <p className="text-xs text-[#668F7A] mt-1.5 leading-relaxed">
                Yopgan nonlarimiz an'anaviy tandirda, o'tin alangasi yordamida tong sahardan pishiriladi va yangiligida yetkaziladi.
              </p>
            </div>

            <div className="bg-white/80 backdrop-blur-sm p-5 rounded-xl border border-[#CBDED0]">
              <div className="w-10 h-10 bg-[#FAF9F5] border border-[#CBDED0] rounded-lg flex items-center justify-center text-blue-600 mb-3">
                <TrendingUp className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-[#1A2E22]">Saralangan Sifat</h4>
              <p className="text-xs text-[#668F7A] mt-1.5 leading-relaxed">
                Mijozlarimizga jo'natishdan oldin har bir meva va suv qadoqlari bizning nazoratchilarimiz tomonidan alohida ko'zdan kechiriladi.
              </p>
            </div>

          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="mt-auto bg-[#1E3B2C] text-[#FAF9F5] py-8 border-t border-[#142A1F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <p className="text-base font-bold text-white">Fayz Market</p>
              <p className="text-xs text-[#A1B8AA] mt-1">© 2026 Fayz Market - O'zbekistondagi birinchi raqamli sara milliy oziq-ovqat yetkazuvchisi.</p>
            </div>
            <div className="flex space-x-6 text-xs text-[#A1B8AA] font-medium">
              <a href="#" className="hover:text-white transition-colors">Yordam</a>
              <a href="#" className="hover:text-white transition-colors">Maxfiylik</a>
              <a href="#" className="hover:text-white transition-colors">Foydalanish shartlari</a>
            </div>
          </div>
        </div>
      </footer>

      {/* SHOPPING CART DRAWER OVERLAY */}
      <AnimatePresence>
        {isCartOpen && (
          <div className="fixed inset-0 z-50 flex justify-end">
            
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-xs cursor-pointer"
            />

            {/* Sidebar content */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="relative w-full max-w-md bg-[#FAF9F5] h-full shadow-2xl flex flex-col justify-between border-l border-[#CBDED0]"
            >
              
              {/* Cart Header */}
              <div className="p-6 border-b border-[#E3ECE6] bg-white flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <div className="w-10 h-10 bg-[#FAF9F5] border border-[#CBDED0] rounded-xl flex items-center justify-center text-[#2A5C43]">
                    <ShoppingCart className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#1A2E22]">Sizning xaridlaringiz</h3>
                    <p className="text-xs text-[#668F7A]">{cartTotals.quantity} dona mahsulot</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5 text-[#668F7A]" />
                </button>
              </div>

              {/* Cart Items List */}
              <div className="flex-grow overflow-y-auto p-6 space-y-4">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center">
                    <div className="w-16 h-16 bg-[#FAF9F5] border border-dashed border-[#CBDED0] rounded-full flex items-center justify-center text-[#9CBCA8] mb-4">
                      <ShoppingCart className="w-7 h-7" />
                    </div>
                    <h4 className="text-sm font-bold text-[#1A2E22]">Savat hozircha bo'sh</h4>
                    <p className="text-xs text-[#668F7A] mt-1.5 max-w-[240px]">
                      Mahsulotlar ro'yxatidan o'zingizga ma'qul bo'lganlarini qo'shing.
                    </p>
                    <button
                      onClick={() => setIsCartOpen(false)}
                      className="mt-4 px-4 py-2 bg-[#2A5C43] text-white text-xs font-semibold rounded-lg hover:bg-[#1E4330] transition-colors cursor-pointer"
                    >
                      Bozorga qaytish
                    </button>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div 
                      key={item.product.id}
                      className="bg-white p-3.5 rounded-xl border border-[#E3ECE6] flex items-center space-x-3.5 relative"
                    >
                      {/* Product Mini Image */}
                      <img 
                        src={item.product.image} 
                        alt={item.product.name} 
                        className="w-16 h-16 rounded-lg object-cover bg-gray-50 flex-shrink-0"
                        referrerPolicy="no-referrer"
                      />

                      {/* Detail Column */}
                      <div className="flex-grow min-w-0">
                        <div className="flex items-center justify-between">
                          <h4 className="text-sm font-bold text-[#1A2E22] truncate pr-4">
                            {item.product.name}
                          </h4>
                          <button
                            onClick={() => clearItemFromCart(item.product.id)}
                            className="text-[#9CBCA8] hover:text-red-500 absolute top-3.5 right-3.5 cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        
                        <p className="text-xs text-[#668F7A] mt-0.5">{item.product.origin}</p>
                        
                        <div className="flex items-center justify-between mt-2.5">
                          {/* Price calculate */}
                          <span className="text-xs font-bold text-[#2A5C43] font-mono">
                            {formatPrice(item.product.price * item.quantity)}
                          </span>

                          {/* Qty adjustment */}
                          <div className="flex items-center bg-[#FAF9F5] border border-[#CBDED0] rounded-lg overflow-hidden scale-90">
                            <button
                              onClick={() => removeFromCart(item.product.id)}
                              className="p-1.5 text-[#2A5C43] hover:bg-[#EAEFE9] transition-colors cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-2 text-xs font-bold font-mono">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => addToCart(item.product)}
                              disabled={item.quantity >= item.product.stock}
                              className={`p-1.5 text-[#2A5C43] hover:bg-[#EAEFE9] transition-colors cursor-pointer ${
                                item.quantity >= item.product.stock ? "opacity-30 cursor-not-allowed" : ""
                              }`}
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>

                    </div>
                  ))
                )}
              </div>

              {/* Checkout Controls Section */}
              {cart.length > 0 && (
                <div className="p-6 bg-white border-t border-[#E3ECE6] space-y-4">
                  
                  {/* Total Calculations */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs text-[#668F7A]">
                      <span>Mahsulotlar narxi</span>
                      <span className="font-mono">{formatPrice(cartTotals.price)}</span>
                    </div>
                    <div className="flex justify-between text-xs text-[#668F7A]">
                      <span>Yetkazib berish (Tezkor)</span>
                      <span className="text-emerald-600 font-bold uppercase tracking-wider text-[10px]">Bepul</span>
                    </div>
                    <div className="pt-2 border-t border-[#F3F7F4] flex justify-between text-base font-bold text-[#1A2E22]">
                      <span>Jami</span>
                      <span className="text-lg text-[#2A5C43] font-mono">{formatPrice(cartTotals.price)}</span>
                    </div>
                  </div>

                  {/* Budget limits warning */}
                  {user.balance < cartTotals.price ? (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-center">
                      <p className="text-xs text-red-700 font-medium">
                        Hisobingizda mablag' yetarli emas! Yetishmayotgan qism: <span className="font-bold font-mono">{formatPrice(cartTotals.price - user.balance)}</span>
                      </p>
                      <button
                        onClick={() => setUser(prev => ({ ...prev, balance: prev.balance + 100000 }))}
                        className="mt-1.5 text-xs text-red-700 font-bold underline hover:text-red-900 cursor-pointer"
                      >
                        Hisobni 100 000 so'mga to'ldirish
                      </button>
                    </div>
                  ) : (
                    <div className="bg-emerald-50 border border-emerald-100 rounded-lg p-3 flex items-center justify-between">
                      <span className="text-[11px] text-[#4E705B]">Hariddan keyin qoladigan balans:</span>
                      <span className="text-xs font-bold text-[#2A5C43] font-mono">
                        {formatPrice(user.balance - cartTotals.price)}
                      </span>
                    </div>
                  )}

                  {/* Checkout Form */}
                  <form onSubmit={handleCheckout}>
                    <button
                      type="submit"
                      disabled={user.balance < cartTotals.price}
                      className={`w-full py-3 rounded-xl font-bold text-center text-white text-sm tracking-wide transition-all shadow-md flex items-center justify-center space-x-2 cursor-pointer ${
                        user.balance < cartTotals.price
                          ? "bg-gray-200 text-gray-400 cursor-not-allowed shadow-none border border-gray-300"
                          : "bg-[#2A5C43] hover:bg-[#1E4330] shadow-[#2A5C43]/20 hover:translate-y-[-1px]"
                      }`}
                    >
                      <Check className="w-4 h-4" />
                      <span>Buyurtmani tasdiqlash</span>
                    </button>
                  </form>

                </div>
              )}

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* PRODUCT DETAIL MODAL */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="absolute inset-0 bg-black/50 backdrop-blur-xs cursor-pointer"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="bg-[#FAF9F5] rounded-3xl overflow-hidden max-w-2xl w-full border border-[#CBDED0] shadow-2xl relative z-10"
            >
              
              {/* Close Button */}
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 z-20 bg-black/40 hover:bg-black/60 text-white p-2 rounded-full transition-colors cursor-pointer"
                aria-label="Yopish"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2">
                
                {/* Visual Area */}
                <div className="relative aspect-video md:aspect-auto md:h-full bg-white flex items-center">
                  <img 
                    src={selectedProduct.image} 
                    alt={selectedProduct.name} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  {selectedProduct.organic && (
                    <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm border border-[#CBDED0] py-1 px-2.5 rounded-lg flex items-center space-x-1 shadow-sm">
                      <Leaf className="w-3.5 h-3.5 text-[#2A5C43]" />
                      <span className="text-[10px] font-bold text-[#2A5C43] uppercase tracking-wider">100% Tabiiy</span>
                    </div>
                  )}
                </div>

                {/* Details Area */}
                <div className="p-6 sm:p-8 flex flex-col justify-between h-full">
                  
                  <div>
                    {/* Header Details */}
                    <div className="flex items-center space-x-2 text-xs font-semibold text-[#2A5C43]">
                      <span>{selectedProduct.category}</span>
                      <span>•</span>
                      <span className="flex items-center">
                        <MapPin className="w-3 h-3 mr-0.5" />
                        {selectedProduct.origin}
                      </span>
                    </div>

                    <h3 className="text-2xl font-extrabold text-[#1A2E22] mt-2">
                      {selectedProduct.name}
                    </h3>

                    <div className="flex items-center space-x-4 mt-2">
                      <span className="flex items-center text-xs font-mono font-semibold bg-[#FAF9F5] border border-[#E3ECE6] px-2 py-0.5 rounded text-[#1A2E22]">
                        <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500 mr-1" />
                        {selectedProduct.rating}
                      </span>
                      <span className="flex items-center text-xs text-[#668F7A] font-semibold bg-orange-50/50 border border-orange-100 px-2 py-0.5 rounded">
                        <Flame className="w-3.5 h-3.5 text-orange-500 mr-1" />
                        {selectedProduct.calories}
                      </span>
                    </div>

                    <p className="text-xs text-[#4E705B] mt-4 leading-relaxed">
                      {selectedProduct.description}
                    </p>

                    {/* Specifications List with JetBrains Mono look */}
                    <div className="mt-5 pt-4 border-t border-[#E3ECE6] space-y-2">
                      <h4 className="text-xs font-bold text-[#1A2E22] uppercase tracking-wider">Xususiyatlari:</h4>
                      <div className="grid grid-cols-1 gap-2 mt-2">
                        {selectedProduct.details.map((detail, idx) => (
                          <div key={idx} className="flex justify-between text-xs bg-white/60 p-2 rounded-lg border border-[#F0F5F1]">
                            <span className="text-[#668F7A] font-medium">{detail.label}</span>
                            <span className="text-[#1A2E22] font-semibold font-mono">{detail.value}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>

                  {/* Pricing and Cart control */}
                  <div className="mt-8 pt-4 border-t border-[#E3ECE6] flex items-center justify-between">
                    <div>
                      <p className="text-[10px] uppercase text-[#668F7A] font-medium tracking-wider">Mahsulot narxi</p>
                      <p className="text-xl font-extrabold text-[#1A2E22] font-mono mt-0.5">
                        {formatPrice(selectedProduct.price)}
                        <span className="text-xs text-[#668F7A] font-normal font-sans ml-1">/ {selectedProduct.unit}</span>
                      </p>
                    </div>

                    <div className="flex items-center space-x-3">
                      {selectedProduct.stock > 0 ? (
                        <button
                          onClick={() => {
                            addToCart(selectedProduct);
                            setSelectedProduct(null);
                          }}
                          className="bg-[#2A5C43] hover:bg-[#1E4330] text-white font-bold text-xs px-5 py-3 rounded-xl transition-all shadow-md shadow-[#2A5C43]/10 cursor-pointer flex items-center space-x-1"
                        >
                          <ShoppingCart className="w-4 h-4" />
                          <span>Savatga qo'shish</span>
                        </button>
                      ) : (
                        <span className="bg-red-50 border border-red-200 text-red-500 text-xs font-bold px-4 py-2.5 rounded-xl uppercase tracking-wider">
                          Sotuvda yo'q
                        </span>
                      )}
                    </div>
                  </div>

                </div>

              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* SUCCESS CHECKOUT MODAL */}
      <AnimatePresence>
        {checkoutSuccess && latestOrder && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCheckoutSuccess(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-xs cursor-pointer"
            />

            {/* Content modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 24 }}
              className="bg-white rounded-3xl p-8 max-w-md w-full border border-emerald-100 shadow-2xl text-center relative z-10 space-y-6"
            >
              
              <div className="w-20 h-20 bg-emerald-50 text-[#2A5C43] rounded-full flex items-center justify-center mx-auto border-2 border-[#EBF1ED]">
                <CheckCircle2 className="w-11 h-11" />
              </div>

              <div>
                <h3 className="text-2xl font-extrabold text-[#1A2E22]">
                  Sizning buyurtmangiz qabul qilindi!
                </h3>
                <p className="text-xs text-[#668F7A] mt-2">
                  Xaridingiz muvaffaqiyatli amalga oshirildi. Do'konimizni tanlaganingiz uchun tashakkur bildirib qolamiz!
                </p>
              </div>

              {/* Order Info */}
              <div className="bg-[#FAF9F5] p-4 rounded-2xl border border-[#CBDED0] space-y-3.5 text-left text-xs">
                <div className="flex justify-between">
                  <span className="text-[#668F7A]">Buyurtma raqami:</span>
                  <span className="font-bold font-mono text-[#2A5C43]">{latestOrder.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#668F7A]">Soni:</span>
                  <span className="font-bold">{latestOrder.items} dona mahsulot</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#668F7A]">To'lov usuli:</span>
                  <span className="font-semibold flex items-center text-[#2A5C43]">
                    <Wallet className="w-3.5 h-3.5 mr-1" /> Shaxsiy Balans
                  </span>
                </div>
                <div className="flex justify-between pt-2.5 border-t border-[#E3ECE6] text-sm">
                  <span className="font-bold text-[#1A2E22]">To'langan jami summa:</span>
                  <span className="font-extrabold font-mono text-[#D97706]">{formatPrice(latestOrder.total)}</span>
                </div>
              </div>

              <div className="space-y-2.5 pt-2">
                <button
                  onClick={() => setCheckoutSuccess(false)}
                  className="w-full py-3 bg-[#2A5C43] hover:bg-[#1E4330] text-white font-bold text-xs rounded-xl shadow-md shadow-[#2A5C43]/10 transition-colors cursor-pointer"
                >
                  Xarid qilishda davom etish
                </button>
                <div className="text-[10px] text-[#668F7A] font-medium">
                  Kurer 45 daqiqada siz ko'rsatgan manzilga yetib boradi.
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
