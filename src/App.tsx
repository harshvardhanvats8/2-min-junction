/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { 
  Sparkles, 
  ShoppingBag, 
  Plus, 
  Minus, 
  Trash2, 
  Phone, 
  MapPin, 
  Star, 
  Clock, 
  Zap, 
  Flame, 
  ChefHat, 
  Laptop, 
  Wallet, 
  X, 
  CheckCircle, 
  Heart, 
  Coffee, 
  ArrowRight,
  MessageSquare,
  UtensilsCrossed,
  Map,
  Smile
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { menuItems, reviews, serviceFeatures } from "./menuData";
import { MenuItem, CartItem } from "./types";

const PRIMARY_PHONE = "+919470405671";
const WHATSAPP_NUMBER = "919470405671";

export default function App() {
  // Navigation & interaction states
  const [activeTab, setActiveTab] = useState<string>("All");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [activeReviewIndex, setActiveReviewIndex] = useState<number>(0);
  const [selectedOrderType, setSelectedOrderType] = useState<"Dine-in" | "Takeaway" | "Delivery">("Takeaway");
  
  // Table Booking / Pre-order Quick Form State
  const [bookingName, setBookingName] = useState("");
  const [bookingPhone, setBookingPhone] = useState("");
  const [bookingNotes, setBookingNotes] = useState("");
  const [bookingSuccess, setBookingSuccess] = useState(false);

  // Cart helper functions
  const addToCart = (item: MenuItem) => {
    setCart((prevCart) => {
      const existing = prevCart.find((ci) => ci.menuItem.id === item.id);
      if (existing) {
        return prevCart.map((ci) => 
          ci.menuItem.id === item.id 
            ? { ...ci, quantity: ci.quantity + 1 } 
            : ci
        );
      }
      return [...prevCart, { menuItem: item, quantity: 1 }];
    });
    // Shake or trigger visual cue when item added
  };

  const removeFromCart = (itemId: string) => {
    setCart((prevCart) => {
      const existing = prevCart.find((ci) => ci.menuItem.id === itemId);
      if (existing && existing.quantity > 1) {
        return prevCart.map((ci) => 
          ci.menuItem.id === itemId 
            ? { ...ci, quantity: ci.quantity - 1 } 
            : ci
        );
      }
      return prevCart.filter((ci) => ci.menuItem.id !== itemId);
    });
  };

  const deleteFromCart = (itemId: string) => {
    setCart((prevCart) => prevCart.filter((ci) => ci.menuItem.id !== itemId));
  };

  const clearCart = () => setCart([]);

  const getCartCount = () => cart.reduce((acc, ci) => acc + ci.quantity, 0);
  const getSubtotal = () => cart.reduce((acc, ci) => acc + ci.menuItem.price * ci.quantity, 0);

  // Filter items by category tab
  const getFilteredMenu = () => {
    if (activeTab === "All") return menuItems;
    if (activeTab === "Signature") return menuItems.filter(item => item.isBestSeller);
    if (activeTab === "Spicy") return menuItems.filter(item => (item.spicyLevel || 0) >= 2);
    if (activeTab === "Premium") return menuItems.filter(item => item.isPremium);
    if (activeTab === "Cheesy") return menuItems.filter(item => item.tags.includes("Cheesy"));
    return menuItems;
  };

  // Autoplay customer review carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveReviewIndex((prev) => (prev + 1) % reviews.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  // Dispatch formatted WhatsApp order
  const handleCheckout = () => {
    if (cart.length === 0) return;
    
    let message = `*🔥 NEW ORDER - 2 MINUTES JUNCTION 🔥*\n`;
    message += `==============================\n`;
    message += `*Type:* ${selectedOrderType}\n\n`;
    
    cart.forEach((item, idx) => {
      const sub = item.menuItem.price * item.quantity;
      message += `${idx + 1}. *${item.menuItem.name}* x ${item.quantity} = ₹${sub}\n`;
      if (item.menuItem.localName) {
        message += `   (_${item.menuItem.localName}_)\n`;
      }
    });
    
    message += `\n==============================\n`;
    message += `*Subtotal:* ₹${getSubtotal()}\n`;
    message += `*Instructions:* Please pack it fresh and hot!\n\n`;
    message += `Sent from 2 Mins Junction Web Ordering Portal.`;

    const encoded = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
    window.open(whatsappUrl, "_blank");
  };

  // Handle instant WhatsApp Quick Request / Booking
  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingName || !bookingPhone) return;

    let message = `*👋 QUICK ENQUIRY - 2 MINUTES JUNCTION *\n`;
    message += `==============================\n`;
    message += `*Name:* ${bookingName}\n`;
    message += `*Phone:* ${bookingPhone}\n`;
    if (bookingNotes) {
      message += `*Message/Pre-order:* ${bookingNotes}\n`;
    }
    message += `==============================\n`;
    message += `Looking forward to a quick response!`;

    const encoded = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
    
    // Smooth transition simulation
    setBookingSuccess(true);
    setTimeout(() => {
      window.open(whatsappUrl, "_blank");
      setBookingSuccess(false);
      setBookingName("");
      setBookingPhone("");
      setBookingNotes("");
    }, 1500);
  };

  // Dynamic Icon selector for key lists
  const renderIcon = (iconName: string) => {
    const props = { className: "w-6 h-6 text-brand-accent", strokeWidth: 2 };
    switch (iconName) {
      case "Zap": return <Zap {...props} />;
      case "Flame": return <Flame {...props} />;
      case "ChefHat": return <ChefHat {...props} />;
      case "Star": return <Star {...props} />;
      case "Laptop": return <Laptop {...props} />;
      case "Wallet": return <Wallet {...props} />;
      default: return <Sparkles {...props} />;
    }
  };

  return (
    <div className="font-sans min-h-screen bg-[#111111] text-[#F7F3EE] antialiased relative selection:bg-brand-accent selection:text-white pb-16 md:pb-0">
      
      {/* 1. TOP HEADER / BRAND NAVIGATION */}
      <header className="sticky top-0 z-40 bg-[#111111]/95 backdrop-blur-md text-[#F7F3EE] py-5 px-4 md:px-8 border-b border-[rgba(247,243,238,0.1)] transition-all">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          
          {/* Logo Brand */}
          <a href="#" className="flex items-center gap-3 group select-none">
            <div className="w-8 h-8 bg-[#FF4D2E] rounded-[4px] flex items-center justify-center font-heading font-black text-[#111111] text-sm tracking-tight transition-transform duration-300 group-hover:scale-110">
              2M
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-heading font-black text-lg sm:text-xl tracking-tight uppercase text-[#F7F3EE] leading-none">2 Minutes Junction</span>
              </div>
              <span className="text-[10px] text-zinc-500 font-mono tracking-widest block uppercase mt-0.5">THE MAGGI CAFE • SAHARSA</span>
            </div>
          </a>

          {/* Info segment */}
          <div className="hidden lg:flex items-center gap-6 font-mono text-[11px] font-black uppercase tracking-widest">
            <span className="text-[#FF4D2E] flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D2E] animate-pulse inline-block" />
              Open 24/7
            </span>
            <span className="text-zinc-400">Azad Chowk, Saharsa</span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 font-heading font-black text-xs tracking-wider uppercase text-zinc-400">
            <a href="#menu" className="hover:text-brand-accent transition-colors">Menu</a>
            <a href="#about" className="hover:text-brand-accent transition-colors">Our Story</a>
            <a href="#why-choose" className="hover:text-[#FF4D2E] transition-colors">Why 2 Mins</a>
            <a href="#reviews" className="hover:text-brand-accent transition-colors">Reviews</a>
            <a href="#location" className="hover:text-brand-accent transition-colors">Find Us</a>
          </nav>

          {/* Cart Trigger Badge & Call CTA */}
          <div className="flex items-center gap-3">
            <a 
              href={`tel:${PRIMARY_PHONE}`} 
              className="hidden lg:flex items-center gap-2 bg-zinc-900 border border-zinc-800 text-brand-cream px-4 py-2 rounded-lg text-xs font-bold font-mono tracking-widest hover:border-brand-accent transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-brand-accent" />
              +91 94704 05671
            </a>

            {/* Quick Shopping Bag button */}
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative bg-brand-accent text-white p-3 rounded-lg hover:scale-105 transition-all flex items-center justify-center shadow-lg shadow-brand-accent/20 cursor-pointer"
              aria-label="Toggle Shopping Bag"
            >
              <ShoppingBag className="w-5 h-5" />
              {getCartCount() > 0 && (
                <motion.span 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1.5 -right-1.5 bg-white text-brand-accent text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-md font-mono border-2 border-brand-accent"
                >
                  {getCartCount()}
                </motion.span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* 2. DYNAMIC INTRO HERO SECTION (HIGH VISUAL IMPACT) */}
      <section className="relative bg-[#111111] text-[#F7F3EE] min-h-[92vh] overflow-hidden flex items-center px-4 py-16 md:py-24 border-b border-[rgba(247,243,238,0.1)]">
        {/* Cinematic Backdrop Pattern */}
        <div className="absolute inset-0 bg-radial-gradient from-transparent to-[#111111]/95 pointer-events-none z-10" />
        <div 
          className="absolute inset-0 opacity-20 bg-cover bg-center mix-blend-luminosity scale-105"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?q=80&w=1600&auto=format&fit=crop')" }}
        />
        
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-20">
          
          {/* Left Hero Content */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-6">
            
            {/* Top Badge Overlay */}
            <div className="inline-block bg-[#FF4D2E]/15 text-[#FF4D2E] border border-[#FF4D2E] px-4 py-1.5 rounded-full text-xs font-heading font-black uppercase tracking-wider select-none mb-2">
              SAHARSA'S TOP RATED CAFE — 4.9 ★
            </div>

            {/* Headline */}
            <h1 className="font-heading font-black text-6xl sm:text-7xl md:text-8xl lg:text-[110px] leading-[0.85] tracking-[-3px] sm:tracking-[-5px] uppercase text-[#F7F3EE] select-none text-left">
              THE <br />
              <span className="text-[#FF4D2E]">MAGGI</span> <br />
              EXPERIENCE
            </h1>

            {/* Subheadline */}
            <p className="text-zinc-300 text-base sm:text-lg max-w-xl leading-relaxed">
              Serving our world-famous freshly cooked <span className="text-[#FF4D2E] font-bold">Thecha Maggi</span>, signature <span className="text-[#F7F3EE] font-bold">Paneer Dry Maggi</span> fusions, and loaded cheese pull marvels. Prepared with premium spices and zero shortcuts.
            </p>

            {/* Trust Line */}
            <p className="text-zinc-400 text-xs sm:text-sm font-mono flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse inline-block" />
              Loved by college crowds, families, and street-style food connoisseurs of Bihar.
            </p>

            {/* Primary & Secondary Call to Actions */}
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto pt-4 relative z-30">
              <a 
                href="https://wa.me/919470405671?text=Hello!%20I'm%20viewing%20your%20gourmet%20Maggi%20menu%20and%20would%20love%20to%20order%20some%20fresh%20food." 
                target="_blank" 
                rel="no-referrer"
                className="bg-[#FF4D2E] text-[#111111] hover:bg-[#FF4D2E]/90 hover:scale-[1.02] active:scale-95 transition-all font-heading font-black py-4.5 px-8 rounded-lg text-sm tracking-wider uppercase flex items-center justify-center gap-3 shadow-xl cursor-pointer"
              >
                <MessageSquare className="w-5 h-5 fill-current" />
                Order on WhatsApp
              </a>
              <a 
                href="#menu" 
                className="border border-[#F7F3EE] text-[#F7F3EE] hover:bg-[#F7F3EE]/10 hover:scale-[1.02] active:scale-95 transition-all font-heading font-black py-4.5 px-8 rounded-lg text-sm tracking-wider uppercase flex items-center justify-center gap-2 cursor-pointer"
              >
                Explore Hot Menu
                <ArrowRight className="w-4 h-4 text-[#FF4D2E]" />
              </a>
            </div>

            {/* Quick USP Highlights */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-zinc-800 w-full max-w-lg">
              <div>
                <dt className="text-[#FF4D2E] font-heading font-black text-2xl">⚡ 2 Mins</dt>
                <dd className="text-zinc-400 text-xs mt-0.5 font-mono">PROMPT COOKING</dd>
              </div>
              <div>
                <dt className="text-[#FF4D2E] font-heading font-black text-2xl">🔥 100%</dt>
                <dd className="text-zinc-400 text-xs mt-0.5 font-mono">FRESH HYGIENE</dd>
              </div>
              <div>
                <dt className="text-[#FF4D2E] font-heading font-black text-2xl">☕ Modern</dt>
                <dd className="text-zinc-400 text-xs mt-0.5 font-mono">COZY AMBIENCE</dd>
              </div>
            </div>

          </div>

          {/* Right Hero Visuals - Cinematic Product Display */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
            
            {/* Ambient Backlight Aura */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-brand-accent/20 rounded-full blur-[100px] pointer-events-none" />

            <div className="relative w-full max-w-sm sm:max-w-md bg-zinc-900/90 border border-zinc-800 rounded-3xl p-6 shadow-2xl relative z-10">
              
              {/* Main Hot Food Badge */}
              <div className="absolute -top-4 -right-4 bg-brand-accent text-[#111111] px-4 py-2 rounded-lg rotate-6 text-xs font-heading font-black tracking-widest shadow-xl flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 fill-[#111111] stroke-[#111111]" />
                DINE-IN & TAKEAWAY
              </div>

              {/* High Contrast Food Presentation */}
              <div className="w-full h-64 rounded-2xl overflow-hidden relative group">
                <img 
                  src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800&auto=format&fit=crop" 
                  alt="Special Thecha Maggi Presentation" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-xs text-brand-accent font-bold font-mono tracking-wider">CHEF'S SIGNATURE</p>
                      <h4 className="text-white font-heading font-bold text-lg">Paneer Dry Maggi Deluxe</h4>
                    </div>
                    <span className="text-brand-accent font-mono font-black text-lg bg-zinc-950 px-3 py-1 rounded-lg">₹140</span>
                  </div>
                </div>
              </div>

              {/* Miniature Trust Review Widget inside Hero */}
              <div className="mt-6 space-y-4">
                <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800/80">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs text-zinc-400 font-mono">Recent Saharsa Reviewer</span>
                    <div className="flex gap-0.5 text-brand-accent">
                      <Star className="w-3 h-3 fill-current" />
                      <Star className="w-3 h-3 fill-current" />
                      <Star className="w-3 h-3 fill-current" />
                      <Star className="w-3 h-3 fill-current" />
                      <Star className="w-3 h-3 fill-current" />
                    </div>
                  </div>
                  <p className="text-sm text-zinc-300 italic">
                    "Redefining street food in Saharsa. The spice complexity of the paneer fusion is elite."
                  </p>
                </div>

                {/* Instant Order Prompt Counter */}
                <div className="flex items-center justify-between text-xs text-zinc-400 font-mono">
                  <span>⏱️ Average wait time: ~5 mins</span>
                  <span>🔥 Servings today: 220+ bowls</span>
                </div>
              </div>

            </div>

          </div>

        </div>

      </section>

      {/* 3. BRAND ADVERTISING SCROLL & STORY (ABOUT) */}
      <section id="about" className="py-24 px-4 md:px-8 bg-[#111111] border-b border-[rgba(247,243,238,0.1)]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Block Story Visualizer */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-[rgba(247,243,238,0.1)] aspect-[4/5] group">
              <img 
                src="https://images.unsplash.com/photo-1552611052-33e04de081de?q=80&w=800&auto=format&fit=crop" 
                alt="Cafe Vibe interior hangout" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/30 to-transparent opacity-80" />
              
              {/* Bottom Card Overlay inside image */}
              <div className="absolute bottom-6 left-6 right-6 text-brand-cream">
                <span className="font-mono text-[#FF4D2E] text-xs font-bold tracking-widest block mb-2">SAHARSA BIHAR HANGOUT</span>
                <h3 className="font-heading font-black text-2xl leading-tight uppercase">Where Flavors Connect the Youth</h3>
              </div>
            </div>
            
            {/* Absolute badge */}
            <div className="absolute -bottom-6 -right-6 bg-zinc-900 text-brand-cream p-6 rounded-xl shadow-xl hidden md:block max-w-[200px] border border-[rgba(247,243,238,0.1)]">
              <span className="text-[#FF4D2E] text-3xl font-black font-heading font-mono">4.9★</span>
              <p className="text-xs text-zinc-400 mt-1 font-sans">Highest Google customer ratings in Saharsa junction area.</p>
            </div>
          </div>

          {/* Right Block Premium Copy */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            <span className="text-brand-accent font-mono text-xs font-bold tracking-widest uppercase block border-l-4 border-brand-accent pl-3">
              THE 2 MINUTES RECIPE OF JOY
            </span>
            
            <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-white uppercase tracking-tight leading-none">
              Fast-Food Comfort Meets Culinary <span className="italic font-normal text-brand-accent font-serif">Innovation.</span>
            </h2>

            <p className="text-zinc-300 text-base md:text-lg leading-relaxed">
              We did not just launch another cafe; we transformed the cozy, nostalgic street food we all love into a luxury culinary ritual. <strong className="text-white">2 Minutes Junction</strong> represents a modern local hotspot located in Azad Chowk, Panchwati Road, Saharsa.
            </p>

            <p className="text-zinc-400 text-sm md:text-base leading-relaxed">
              Whether you are catching up with friends after class, booking a cozy dine-in desk with your laptop, or checking out custom-packaged takeaways, we guarantee consistency, high hygiene standards, and aromatic dry spice blends that can't be replicated anywhere else.
            </p>

            {/* Signature list properties */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-brand-accent/20 rounded-lg flex items-center justify-center mt-0.5">
                  <CheckCircle className="w-4 h-4 text-brand-accent" />
                </div>
                <div>
                  <h4 className="font-heading font-extrabold text-[#F7F3EE] text-sm uppercase tracking-wide">Authentic Spicy Thecha Mix</h4>
                  <p className="text-xs text-zinc-400 mt-0.5">Hand-crushed fresh green chilies & roasted mustard seeds.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-brand-accent/20 rounded-lg flex items-center justify-center mt-0.5">
                  <CheckCircle className="w-4 h-4 text-brand-accent" />
                </div>
                <div>
                  <h4 className="font-heading font-extrabold text-[#F7F3EE] text-sm uppercase tracking-wide font-medium">Gourmet Double Masala Blend</h4>
                  <p className="text-xs text-zinc-400 mt-0.5">Custom spice formulations with zero artificial preservatives.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-brand-accent/20 rounded-lg flex items-center justify-center mt-0.5">
                  <CheckCircle className="w-4 h-4 text-brand-accent" />
                </div>
                <div>
                  <h4 className="font-heading font-extrabold text-[#F7F3EE] text-sm uppercase tracking-wide">Comfort Cozy Vibe</h4>
                  <p className="text-xs text-zinc-400 mt-0.5">Comfortable custom seating arrangements and cool cafe neon lines.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-brand-accent/20 rounded-lg flex items-center justify-center mt-0.5">
                  <CheckCircle className="w-4 h-4 text-brand-accent" />
                </div>
                <div>
                  <h4 className="font-heading font-extrabold text-[#F7F3EE] text-sm uppercase tracking-wide">Superb Hanging Spot</h4>
                  <p className="text-xs text-zinc-400 mt-0.5">Designed specifically to fit young student budgets & tastes.</p>
                </div>
              </div>
            </div>

            {/* Author details / Quote */}
            <div className="pt-6 border-t border-[rgba(247,243,238,0.1)] flex items-center gap-4">
              <div className="w-12 h-12 bg-zinc-900 border border-[rgba(247,243,238,0.1)] rounded-lg text-[#FF4D2E] flex items-center justify-center font-heading font-black text-lg">
                2M
              </div>
              <div>
                <p className="font-heading font-black uppercase text-[#F7F3EE] text-sm leading-none">2 Minutes Junction Team</p>
                <p className="text-zinc-500 text-xs mt-1 font-mono">ESTD. SAHARSA, BIHAR</p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 4. SIGNATURE GOURMET MENU SECTION (LOADED CARDS) */}
      <section id="menu" className="py-24 bg-[#111111] text-[#F7F3EE] border-b border-[rgba(247,243,238,0.1)] relative">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          {/* Menu Title */}
          <div className="text-center space-y-4 mb-16">
            <span className="text-brand-accent font-mono text-xs font-bold tracking-widest uppercase px-3 py-1 bg-[#FF4D2E]/10 rounded-full border border-[#FF4D2E]/30">
              EXPLORE OUR SIGNATURE BOWL CRAFT
            </span>
            <h2 className="font-heading font-black text-5xl md:text-6xl text-white uppercase tracking-tight">Our Signature Menu</h2>
            <p className="text-zinc-400 text-sm max-w-xl mx-auto">
              Every single bowl is prepared to order. Pick your favorite levels of spices and savory toppings. Tap <span className="text-[#FF4D2E] font-bold">+ Add to Order</span> to construct a WhatsApp list instantly.
            </p>
          </div>

          {/* Filtering Category Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {["All", "Signature", "Spicy", "Premium", "Cheesy"].map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-5 py-2.5 rounded-lg text-xs font-heading font-black uppercase tracking-wider transition-all duration-300 cursor-pointer border ${
                    isActive 
                      ? "bg-[#FF4D2E] text-[#111111] border-[#FF4D2E] shadow-lg" 
                      : "bg-zinc-900/40 text-zinc-400 hover:text-white border-[rgba(247,243,238,0.1)] hover:border-[rgba(247,243,238,0.2)]"
                  }`}
                >
                  {tab === "Signature" ? "🔥 Signatures" : tab === "Spicy" ? "🌶️ Spicy Hot" : tab === "Cheesy" ? "🧀 Loaded Cheesy" : tab}
                </button>
              );
            })}
          </div>

          {/* Interactive Menu Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {getFilteredMenu().map((item) => {
                const countInCart = cart.find(ci => ci.menuItem.id === item.id)?.quantity || 0;
                return (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.4 }}
                    className="group bg-[rgba(247,243,238,0.02)] border border-[rgba(247,243,238,0.1)] rounded-xl overflow-hidden hover:border-[#FF4D2E] hover:bg-[rgba(247,243,238,0.04)] transition-all flex flex-col justify-between"
                  >
                    
                    {/* Item Image with status indicators */}
                    <div className="h-56 relative overflow-hidden bg-zinc-950">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        referrerPolicy="no-referrer"
                      />
                      
                      {/* Dark overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent opacity-80" />
                      
                      {/* Tags container */}
                      <div className="absolute top-3 left-3 flex flex-col gap-1 items-start">
                        {item.isBestSeller && (
                          <span className="bg-[#FF4D2E] text-[#111111] text-[10px] font-black tracking-widest px-2.5 py-1 rounded-sm uppercase font-mono shadow-md">
                            BEST SELLER 🔥
                          </span>
                        )}
                        {item.isPremium && (
                          <span className="bg-amber-500 text-black text-[10px] font-black tracking-widest px-2.5 py-1 rounded-sm uppercase font-mono shadow-md">
                            PREMIUM SHOT ✨
                          </span>
                        )}
                        {item.veg && (
                          <span className="bg-emerald-600/90 text-white text-[9px] font-bold px-2 py-0.5 rounded-sm uppercase font-mono">
                            🥦 100% VEG
                          </span>
                        )}
                      </div>

                      {/* Flame counter indicator */}
                      {item.spicyLevel && item.spicyLevel > 0 && (
                        <div className="absolute top-3 right-3 bg-zinc-950/80 px-2 py-1 rounded-lg backdrop-blur-md flex items-center gap-0.5">
                          {Array.from({ length: item.spicyLevel }).map((_, i) => (
                            <Flame key={i} className="w-3 h-3 text-[#FF4D2E] fill-[#FF4D2E]" />
                          ))}
                        </div>
                      )}

                      {/* Display pricing clearly on image corner */}
                      <div className="absolute bottom-3 right-3 bg-zinc-950/95 text-[#FF4D2E] font-heading font-black text-lg px-3 py-1 rounded-lg border border-[rgba(247,243,238,0.1)]">
                        ₹{item.price}
                      </div>
                    </div>

                    {/* Metadata & Description */}
                    <div className="p-6 flex-grow flex flex-col justify-between">
                      <div className="space-y-2">
                        <div className="flex justify-between items-start gap-2">
                          <h3 className="font-heading font-black text-xl text-white uppercase tracking-tight">{item.name}</h3>
                          {item.localName && (
                            <span className="text-xs text-zinc-400 font-medium py-1 px-2 bg-zinc-900 border border-zinc-800 rounded-md">
                              {item.localName}
                            </span>
                          )}
                        </div>
                        <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed line-clamp-3">
                          {item.description}
                        </p>
                      </div>

                      {/* Add / Quantity selector section */}
                      <div className="pt-6 mt-6 border-t border-[rgba(247,243,238,0.1)] flex items-center justify-between">
                        <span className="text-xs text-zinc-500 font-mono">Prep Time: ~4 Mins</span>
                        
                        {countInCart > 0 ? (
                          <div className="flex items-center bg-[#FF4D2E] text-[#111111] rounded-lg overflow-hidden p-0.5 shadow-md">
                            <button 
                              onClick={() => removeFromCart(item.id)}
                              className="px-2.5 py-1.5 hover:bg-white/10 transition-colors cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="px-3 text-xs font-mono font-black text-center min-w-8">
                              {countInCart}
                            </span>
                            <button 
                              onClick={() => addToCart(item)}
                              className="px-2.5 py-1.5 hover:bg-white/10 transition-colors cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ) : (
                          <button 
                            onClick={() => addToCart(item)}
                            className="bg-[#FF4D2E] hover:bg-[#FF4D2E]/90 text-[#111111] text-xs font-heading font-black py-2.5 px-4 rounded-lg flex items-center gap-1.5 active:scale-95 transition-all shadow-md cursor-pointer"
                          >
                            <Plus className="w-4 h-4" />
                            + ADD TO BAG
                          </button>
                        )}
                      </div>

                    </div>

                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Quick Menu Footer Note */}
          <div className="mt-16 text-center space-y-4 max-w-lg mx-auto bg-[rgba(247,243,238,0.02)] p-6 rounded-xl border border-[rgba(247,243,238,0.1)]">
            <h4 className="font-heading font-black uppercase text-white text-sm">Need any special adjustments to spices?</h4>
            <p className="text-xs text-zinc-400 leading-relaxed font-sans">
              Our chefs can adapt any dish to match your exact taste preference. Let us know on WhatsApp checkout about your spice sensitivity or allergies! Keep it mild or set it burning!
            </p>
          </div>

        </div>
      </section>

      {/* 5. WHY CHOOSE US (BENTO GRID DESIGN) */}
      <section id="why-choose" className="py-24 px-4 md:px-8 bg-[#111111] border-b border-[rgba(247,243,238,0.1)]">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center space-y-4 mb-16">
            <span className="text-[#FF4D2E] font-mono text-xs font-bold tracking-widest uppercase block">
              CHROME QUALITY METRICS
            </span>
            <h2 className="font-heading font-black text-4xl sm:text-5xl text-white uppercase tracking-tight leading-none">
              Why We Are Saharsa's No. 1 Cafe
            </h2>
            <p className="text-zinc-400 text-sm max-w-md mx-auto">
              We focus heavily on consistency, quick delivery time, customized spices, and hygienic cooking stations.
            </p>
          </div>

          {/* Bento Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {serviceFeatures.map((item, index) => (
              <div 
                key={item.id}
                className="bg-[rgba(247,243,238,0.02)] rounded-lg p-8 border border-[rgba(247,243,238,0.1)] hover:border-[#FF4D2E] hover:bg-[rgba(247,243,238,0.04)] transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="w-12 h-12 rounded-lg bg-[#FF4D2E]/10 flex items-center justify-center mb-6 group-hover:scale-105 transition-transform border border-[#FF4D2E]/20">
                    {renderIcon(item.iconName)}
                  </div>
                  <h3 className="font-heading font-black text-xl text-[#F7F3EE] uppercase tracking-tight mb-3">{item.title}</h3>
                  <p className="text-[#F7F3EE]/75 text-sm leading-relaxed">{item.description}</p>
                </div>
                
                <div className="pt-6 mt-6 border-t border-[rgba(247,243,238,0.05)] flex items-center justify-between text-xs text-zinc-500 font-mono">
                  <span>METRIC SCORE: 5.0</span>
                  <span>VERIFIED</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 6. TESTIMONIAL FEEDBACK CAROUSEL */}
      <section id="reviews" className="py-24 bg-[#111111] text-[#F7F3EE] border-b border-[rgba(247,243,238,0.1)] relative overflow-hidden">
        
        {/* Background details */}
        <div className="absolute top-1/2 left-0 w-64 h-64 bg-[#FF4D2E]/5 blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-accent/5 blur-[120px] pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 text-center space-y-12 relative z-10">
          
          <div className="space-y-4">
            <span className="text-[#FF4D2E] font-mono text-xs font-bold tracking-widest uppercase block">
              VOICE OF OUR CUSTOMERS
            </span>
            <h2 className="font-heading font-black text-4xl sm:text-5xl text-white uppercase tracking-tight">Rated 4.9 ★ by food lovers in Bihar</h2>
          </div>

          {/* Carousel Review Layout */}
          <div className="min-h-[220px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeReviewIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                {/* Highlight text */}
                <h3 className="font-heading font-black text-2xl sm:text-3xl text-[#FF4D2E] tracking-tight uppercase italic leading-none">
                  "{reviews[activeReviewIndex].accentText}"
                </h3>
                
                {/* Full Body review */}
                <p className="text-zinc-300 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
                  {reviews[activeReviewIndex].text}
                </p>

                {/* Rating stars display */}
                <div className="flex justify-center gap-1">
                  {Array.from({ length: reviews[activeReviewIndex].rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-amber-400 fill-amber-400" />
                  ))}
                </div>

                {/* Author profile */}
                <div className="space-y-1.5">
                  <h4 className="font-heading font-black uppercase tracking-wider text-[#F7F3EE] text-sm">{reviews[activeReviewIndex].name}</h4>
                  <p className="text-xs text-zinc-500 font-mono uppercase tracking-widest">
                    {reviews[activeReviewIndex].userType} • {reviews[activeReviewIndex].date}
                  </p>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

          {/* Quick Pagination Dots */}
          <div className="flex justify-center gap-3">
            {reviews.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveReviewIndex(idx)}
                className={`w-3.5 h-1.5 rounded-full transition-all cursor-pointer ${
                  activeReviewIndex === idx ? "bg-[#FF4D2E] w-8" : "bg-zinc-800"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          {/* Total score snippet */}
          <div className="pt-12 border-t border-zinc-900 mt-12 flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-zinc-500 font-mono">
            <span>🚀 100% Genuine reviews indexed</span>
            <span className="hidden sm:inline">|</span>
            <span>📍 Locally operating at Panchwati Area</span>
          </div>

        </div>
      </section>

      {/* 7. QUICK PRE-ORDER & BOOKING DESK FORM (HIGH CONVERSION ENGINE) */}
      <section className="py-24 px-4 bg-[#111111] border-b border-[rgba(247,243,238,0.1)]">
        <div className="max-w-4xl mx-auto bg-zinc-950 rounded-lg overflow-hidden shadow-2xl border border-[rgba(247,243,238,0.1)] grid grid-cols-1 md:grid-cols-12">
          
          {/* Left Visual side */}
          <div className="md:col-span-5 bg-zinc-900 text-brand-cream p-8 md:p-12 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute inset-0 opacity-10 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1512058560366-cd2429598a6a?q=80&w=500&auto=format&fit=crop')" }} />
            <div className="relative z-10 space-y-6">
              <span className="text-[#FF4D2E] font-mono text-xs font-bold tracking-widest uppercase block">
                SPEED PRE-ORDERS
              </span>
              <h3 className="font-heading font-black text-2xl sm:text-4xl uppercase tracking-tighter text-white leading-none">
                Don't waste time in queues.
              </h3>
              <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed">
                Send your arrival details, seat reservations, or bulk catering requests directly with this form. We'll pre-cook and have it steaming as you enter Azad Chowk junction!
              </p>
            </div>

            <div className="relative z-10 mt-8 space-y-4 pt-6 border-t border-zinc-850/80">
              <div className="flex items-center gap-3">
                <Coffee className="w-5 h-5 text-brand-accent" />
                <span className="text-xs text-zinc-300 font-mono">Comfort study/work desk options available.</span>
              </div>
              <div className="flex items-center gap-3">
                <Zap className="w-5 h-5 text-brand-accent" />
                <span className="text-xs text-zinc-300 font-mono">Instant delivery to adjacent markets.</span>
              </div>
            </div>
          </div>

          {/* Right Forms side */}
          <form onSubmit={handleBookingSubmit} className="md:col-span-7 p-8 md:p-12 space-y-6 bg-zinc-900/10">
            <h4 className="font-heading font-black text-2xl text-[#F7F3EE] uppercase tracking-tight">Fast Enquiry / Seat Booking</h4>
            
            <div className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-400 font-mono mb-1">Your Full Name*</label>
                <input 
                  type="text" 
                  value={bookingName}
                  onChange={(e) => setBookingName(e.target.value)}
                  placeholder="e.g. Ramesh Singh"
                  required
                  className="w-full bg-zinc-900 border border-[rgba(247,243,238,0.1)] focus:border-[#FF4D2E] rounded-lg px-4 py-3 text-sm text-[#F7F3EE] uppercase tracking-wide font-medium outline-none transition"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-400 font-mono mb-1">Mobile Number (WhatsApp)*</label>
                <input 
                  type="tel" 
                  value={bookingPhone}
                  onChange={(e) => setBookingPhone(e.target.value)}
                  placeholder="e.g. 9876543210"
                  required
                  className="w-full bg-zinc-900 border border-[rgba(247,243,238,0.1)] focus:border-[#FF4D2E] rounded-lg px-4 py-3 text-sm text-[#F7F3EE] uppercase tracking-wide font-medium outline-none transition"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-400 font-mono mb-1">Custom instructions / pre-orders</label>
                <textarea 
                  rows={3}
                  value={bookingNotes}
                  onChange={(e) => setBookingNotes(e.target.value)}
                  placeholder="e.g. Arriving in 15 minutes. Prepare 2 bowls of Cheese Paneer Maggi & reserved desk for 2."
                  className="w-full bg-zinc-900 border border-[rgba(247,243,238,0.1)] focus:border-[#FF4D2E] rounded-lg px-4 py-3 text-sm text-[#F7F3EE] outline-none transition resize-none"
                />
              </div>
            </div>

            <button 
              type="submit"
              disabled={bookingSuccess}
              className={`w-full font-heading font-black py-4.5 rounded-lg text-center text-xs uppercase tracking-widest cursor-pointer transition-all flex items-center justify-center gap-2 ${
                bookingSuccess 
                  ? "bg-emerald-600 text-white" 
                  : "bg-[#FF4D2E] hover:bg-[#FF4D2E]/90 text-[#111111] shadow-md active:scale-95"
              }`}
            >
              {bookingSuccess ? (
                <>
                  <CheckCircle className="w-5 h-5" />
                  Generating WhatsApp Link...
                </>
              ) : (
                <>
                  Send Setup on WhatsApp
                  <ArrowRight className="w-4 h-4 text-[#111111]" />
                </>
              )}
            </button>

            <span className="text-[10px] text-zinc-500 block text-center uppercase tracking-wide">
              No registration fees or passwords required. Instantly connected!
            </span>
          </form>

        </div>
      </section>

      {/* 8. GEOLOCATION MAP & ROAD-MAP SECTION (DRIVES FOOTFALL) */}
      <section id="location" className="relative bg-[#111111] text-[#F7F3EE] border-b border-[rgba(247,243,238,0.1)]">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          
          {/* Left Text Card Information */}
          <div className="lg:col-span-6 p-8 sm:p-12 md:p-24 flex flex-col justify-center space-y-8">
            <div className="space-y-2">
              <span className="text-[#FF4D2E] font-mono text-xs font-bold tracking-widest uppercase block">
                LOCATE THE JUNCTION NEST
              </span>
              <h2 className="font-heading font-black text-4xl md:text-5xl text-white uppercase tracking-tight">Find Your Flavor Junction.</h2>
              <p className="text-zinc-400 italic font-sans text-sm sm:text-base">
                "Located at the heart of Saharsa – easy to find, hard to forget."
              </p>
            </div>

            {/* Structured details */}
            <div className="space-y-6">
              
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-[rgba(247,243,238,0.1)] flex items-center justify-center mt-1">
                  <MapPin className="w-5 h-5 text-[#FF4D2E]" />
                </div>
                <div>
                  <h4 className="font-heading font-black uppercase text-[#F7F3EE] text-sm tracking-wide">Perfect Address</h4>
                  <p className="text-zinc-400 text-sm mt-0.5 leading-relaxed">
                    Azad Chowk, Panchwati Road, Sant Nagar, Saharsa, Bihar 852201
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-[rgba(247,243,238,0.1)] flex items-center justify-center mt-1">
                  <Phone className="w-5 h-5 text-[#FF4D2E]" />
                </div>
                <div>
                  <h4 className="font-heading font-black uppercase text-[#F7F3EE] text-sm tracking-wide">Call-to-order Directly</h4>
                  <a href={`tel:${PRIMARY_PHONE}`} className="text-zinc-400 hover:text-white text-sm mt-0.5 font-mono underline block transition">
                    +91 94704 05671
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-[rgba(247,243,238,0.1)] flex items-center justify-center mt-1">
                  <Clock className="w-5 h-5 text-[#FF4D2E]" />
                </div>
                <div>
                  <h4 className="font-heading font-black uppercase text-[#F7F3EE] text-sm tracking-wide">Opening Timings</h4>
                  <p className="text-zinc-400 text-sm mt-0.5 font-mono">
                    Open 24/7 (12:00 AM – 11:59 PM as listed)
                  </p>
                </div>
              </div>

            </div>

            {/* Call to actions trigger Google map route explicitly */}
            <div className="flex flex-col sm:flex-row gap-4 w-full pt-4">
              <a 
                href="https://maps.google.com/?q=2+Minutes+Junction+Azad+Chowk+Saharsa" 
                target="_blank" 
                rel="no-referrer"
                className="bg-[#FF4D2E] hover:bg-[#FF4D2E]/90 text-[#111111] font-heading font-black text-center py-4 px-8 rounded-lg flex items-center justify-center gap-2 text-xs uppercase tracking-widest hover:scale-[1.01] active:translate-y-0.5 transition-all w-full sm:w-auto shadow-md"
              >
                <Map className="w-4 h-4" />
                Open Google Maps Navigation
              </a>
              <a 
                href={`tel:${PRIMARY_PHONE}`}
                className="bg-zinc-900 border border-[rgba(247,243,238,0.1)] text-zinc-350 font-heading font-black text-center py-4 px-8 rounded-lg text-xs uppercase tracking-widest hover:text-white transition w-full sm:w-auto"
              >
                Call Front Desk Now
              </a>
            </div>

          </div>

          {/* Right Geolocation Interactive Frame */}
          <div className="lg:col-span-6 h-[400px] lg:h-auto min-h-[450px] relative bg-zinc-900">
            {/* Embedded maps iframe specifically for the Panchwati Road, Saharsa area */}
            <iframe 
               className="w-full h-full border-0 grayscale invert opacity-75 contrast-125 focus:outline-none"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14358.375171954157!2d86.59868725!3d25.882424!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ee13ecb3dcfc61%3A0xe54fd91e3e7f45!2sPanchwati%20Rd%2C%20Sant%20Nagar%2C%20Saharsa%2C%20Bihar%20852201!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="2 Minutes Junction Google Map Embed"
            />
            {/* Soft indicator overlay */}
            <div className="absolute top-4 left-4 bg-zinc-950/95 py-2 px-4 rounded-lg border border-[rgba(247,243,238,0.1)] flex items-center gap-2 text-xs text-zinc-300 font-mono shadow-xl bg-zinc-900">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FF4D2E] animate-ping" />
              <span className="text-zinc-400">CAFE NEST COORD LOCK ON</span>
            </div>
          </div>

        </div>
      </section>

      {/* 9. STRONG ACTION CONVERSION TRIGGER BANNER */}
      <section className="py-24 px-4 bg-[#FF4D2E] text-[#111111] text-center relative overflow-hidden border-b border-[rgba(247,243,238,0.1)]">
        {/* Dynamic graphics styling */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-2xl translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-black/10 rounded-full blur-2xl -translate-x-1/3 translate-y-1/3" />

        <div className="max-w-4xl mx-auto space-y-8 relative z-10">
          <UtensilsCrossed className="w-12 h-12 text-[#111111] animate-bounce mx-auto" />
          <h2 className="font-heading font-black text-4xl sm:text-5xl md:text-6xl tracking-tight text-[#111111] leading-none uppercase">
            Hungry? Your Maggi is just 2 minutes away.
          </h2>
          <p className="text-[#111111]/80 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Order right now, pick it up fresh, or drop by our Azad Chowk spot for the best street-style fusion in the town.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-2">
            <a 
              href={`tel:${PRIMARY_PHONE}`}
              className="bg-[#111111] text-white hover:bg-[#111111]/95 font-heading font-black py-4.5 px-8 rounded-lg flex items-center justify-center gap-2 text-xs tracking-widest uppercase shadow-xl w-full sm:w-auto"
            >
              <Phone className="w-4 h-4 text-[#FF4D2E] fill-[#FF4D2E]" />
              Call Now to Order
            </a>
            
            <a 
              href="https://wa.me/919470405671?text=Hello!%20I'm%20very%20hungry%20and%20want%20to%20order%20the%20fiery%20Thecha%20Maggi%20and%20Paneer%20Dry%20Maggi."
              target="_blank"
              rel="no-referrer"
              className="bg-white text-[#111111] hover:bg-neutral-50 font-heading font-black py-4.5 px-8 rounded-lg flex items-center justify-center gap-2 transition-all text-xs tracking-widest uppercase shadow-xl w-full sm:w-auto"
            >
              <MessageSquare className="w-4 h-4 text-[#25D366] fill-[#25D366] stroke-white" />
              WhatsApp Quick Order
            </a>

            <a 
              href="#menu"
              className="bg-transparent border-2 border-[#111111]/20 text-[#111111] hover:border-[#111111]/40 font-heading font-black py-4.5 px-8 rounded-lg transition-all text-xs tracking-widest uppercase w-full sm:w-auto"
            >
              Custom Order Bag
            </a>
          </div>
        </div>
      </section>

      {/* 10. CLEAN HUMBLE FOOTER */}
      <footer className="bg-[#111111] text-zinc-500 py-16 px-4 border-t border-[rgba(247,243,238,0.1)] text-center text-sm">
        <div className="max-w-7xl mx-auto space-y-8">
          
          {/* Logo brand */}
          <div className="flex flex-col items-center space-y-3">
            <div className="w-12 h-12 bg-zinc-900 rounded-lg flex items-center justify-center border border-[rgba(247,243,238,0.1)]">
              <Clock className="w-6 h-6 text-[#FF4D2E]" />
            </div>
            <div>
              <span className="font-heading font-black text-xl tracking-wider uppercase text-white block">
                2 Mins Junction
              </span>
              <p className="text-[10px] tracking-widest text-[#FF4D2E] block uppercase mt-0.5 font-mono">THE MAGGI CAFE • SAHARSA</p>
            </div>
          </div>

          <p className="max-w-md mx-auto text-xs text-zinc-400 leading-relaxed font-sans">
            Azad Chowk, Panchwati Road, Sant Nagar, Saharsa, Bihar 852201. Serving fresh fusions 24/7 since our founding. Redefining what flavor means.
          </p>

          {/* Social Icons links placeholder */}
          <div className="flex justify-center gap-4 text-zinc-400">
            <a href="#" className="w-10 h-10 rounded-lg bg-zinc-900 border border-[rgba(247,243,238,0.1)] flex items-center justify-center hover:bg-[#FF4D2E] hover:text-[#111111] transition-colors" aria-label="Instagram Link">
              <Smile className="w-4 h-4" />
            </a>
            <a href="#" className="w-10 h-10 rounded-lg bg-zinc-900 border border-[rgba(247,243,238,0.1)] flex items-center justify-center hover:bg-[#FF4D2E] hover:text-[#111111] transition-colors" aria-label="Facebook Link">
              <Heart className="w-4 h-4" />
            </a>
          </div>

          <div className="pt-8 border-t border-zinc-900 text-[11px] text-zinc-600 font-mono space-y-1">
            <p>&copy; {new Date().getFullYear()} 2 Minutes Junction. All rights preserved.</p>
            <p>A gourmet brand designed with passion for food lovers of Bihar.</p>
          </div>

        </div>
      </footer>

      {/* 11. PERSISTENT MOBILE FLOATING STICKY CTA BAR (MOBILE-FIRST CEILING) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-zinc-950/95 backdrop-blur-lg border-t border-[rgba(247,243,238,0.1)] p-3 z-30 flex items-center gap-3">
        
        {/* Call button */}
        <a 
          href={`tel:${PRIMARY_PHONE}`}
          className="flex-1 bg-zinc-900 border border-[rgba(247,243,238,0.1)] text-[#F7F3EE] py-3.5 rounded-lg font-heading font-black text-xs uppercase tracking-widest flex items-center justify-center gap-1.5 active:bg-zinc-850"
        >
          <Phone className="w-3.5 h-3.5 text-[#FF4D2E] fill-[#FF4D2E]" />
          Call
        </a>

        {/* Dynamic Shopping bag preview within sticky */}
        <button 
          onClick={() => setIsCartOpen(true)}
          className="relative px-4 py-3.5 bg-zinc-900 border border-[rgba(247,243,238,0.1)] rounded-lg flex items-center justify-center cursor-pointer"
        >
          <ShoppingBag className="w-4 h-4 text-[#F7F3EE]" />
          {getCartCount() > 0 && (
            <span className="absolute -top-1 -right-1 bg-[#FF4D2E] text-[#111111] font-mono text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center">
              {getCartCount()}
            </span>
          )}
        </button>

        {/* WhatsApp Order Action */}
        <a 
          href="https://wa.me/919470405671?text=Hello!%20I'm%20ordering%20from%20your%20mobile%20portal."
          target="_blank"
          rel="no-referrer"
          className="flex-[2] bg-[#FF4D2E] text-[#111111] py-3.5 rounded-lg font-heading font-black text-xs uppercase tracking-widest flex items-center justify-center gap-1.5 shadow-lg active:scale-95 transition-all text-center"
        >
          <MessageSquare className="w-3.5 h-3.5 font-bold" />
          WhatsApp Order
        </a>

        {/* Directions button */}
        <a 
          href="https://maps.google.com/?q=2+Minutes+Junction+Azad+Chowk+Saharsa"
          target="_blank"
          rel="no-referrer"
          className="flex-1 bg-zinc-900 border border-[rgba(247,243,238,0.1)] text-[#F7F3EE] py-3.5 rounded-lg font-heading font-black text-xs uppercase tracking-widest flex items-center justify-center gap-1.5"
        >
          <MapPin className="w-3.5 h-3.5 text-[#FF4D2E]" />
          Maps
        </a>

      </div>

      {/* 12. CART / ORDER BAG SLIDER DIALOG DRAWER (SLIDING IN FROM RIGHT) */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            {/* Backdrop Dimmer */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-brand-black z-50 cursor-pointer"
            />
            
            {/* Drawer Container */}
            <motion.div 
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-brand-black text-brand-cream shadow-2xl z-50 flex flex-col justify-between border-l border-white/10"
            >
              
              {/* Header Box */}
              <div className="p-6 border-b border-[rgba(247,243,238,0.1)] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#FF4D2E]/20 flex items-center justify-center text-[#FF4D2E] border border-[#FF4D2E]/30">
                    <ShoppingBag className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-heading font-black text-lg text-white uppercase tracking-tight">Your Order Bag</h3>
                    <p className="text-[10px] text-zinc-400 font-mono tracking-widest uppercase mt-0.5">
                      {getCartCount()} {getCartCount() === 1 ? "item" : "items"} selected
                    </p>
                  </div>
                </div>
                
                <button 
                  onClick={() => setIsCartOpen(false)}
                  className="w-10 h-10 rounded-full hover:bg-zinc-900 transition-colors flex items-center justify-center cursor-pointer text-zinc-400 hover:text-white"
                  aria-label="Close drawer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Items List body */}
              <div className="flex-grow overflow-y-auto p-6 space-y-4">
                {cart.length === 0 ? (
                  <div className="text-center py-16 space-y-4">
                    <div className="w-16 h-16 rounded-full bg-zinc-900 border border-[rgba(247,243,238,0.1)] flex items-center justify-center mx-auto text-zinc-600">
                      <ShoppingBag className="w-8 h-8" />
                    </div>
                    <p className="font-heading font-black text-[#F7F3EE] uppercase tracking-wide">Your bag is empty!</p>
                    <p className="text-xs text-zinc-400 max-w-xs mx-auto">
                      Go back to our signature menu and add dishes filled with fresh butter and custom spices.
                    </p>
                    <button 
                      onClick={() => setIsCartOpen(false)}
                      className="bg-[#FF4D2E] text-[#111111] px-6 py-2.5 rounded-lg font-heading font-black text-xs uppercase tracking-widest hover:bg-[#FF4D2E]/90 cursor-pointer"
                    >
                      BROWSE MENU TODAY
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    
                    {/* Clear bag button */}
                    <div className="flex justify-between items-center text-xs text-zinc-500 font-mono">
                      <span>PRE-ORDER LIST</span>
                      <button 
                        onClick={clearCart}
                        className="hover:text-[#FF4D2E] transition flex items-center gap-1 cursor-pointer font-bold font-mono"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        CLEAR ALL
                      </button>
                    </div>

                    {cart.map((ci) => (
                      <div 
                        key={ci.menuItem.id}
                        className="bg-zinc-950 p-4 rounded-lg border border-[rgba(247,243,238,0.1)] flex gap-4 justify-between items-center"
                      >
                        
                        <div className="flex items-center gap-3">
                          {/* Mini image preview */}
                          <div className="w-12 h-12 rounded-lg overflow-hidden bg-zinc-900 flex-shrink-0">
                            <img 
                              src={ci.menuItem.image} 
                              alt={ci.menuItem.name} 
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                          <div>
                            <h4 className="font-heading font-black text-sm text-white uppercase tracking-tight">{ci.menuItem.name}</h4>
                            <p className="text-xs text-[#FF4D2E] font-mono font-bold">₹{ci.menuItem.price}</p>
                          </div>
                        </div>

                        {/* Adjust quantities */}
                        <div className="flex items-center gap-3">
                          <button 
                            onClick={() => removeFromCart(ci.menuItem.id)}
                            className="w-7 h-7 bg-zinc-900 border border-[rgba(247,243,238,0.1)] rounded-lg flex items-center justify-center hover:border-[#FF4D2E] cursor-pointer"
                          >
                            <Minus className="w-3" />
                          </button>
                          <span className="font-mono text-xs font-bold text-white min-w-4 text-center">
                            {ci.quantity}
                          </span>
                          <button 
                            onClick={() => addToCart(ci.menuItem)}
                            className="w-7 h-7 bg-zinc-900 border border-[rgba(247,243,238,0.1)] rounded-lg flex items-center justify-center hover:border-[#FF4D2E] cursor-pointer"
                          >
                            <Plus className="w-3" />
                          </button>
                          <button 
                            onClick={() => deleteFromCart(ci.menuItem.id)}
                            className="text-zinc-650 hover:text-red-500 ml-1 transition cursor-pointer"
                            aria-label="Delete item"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Checkout Actions panel footer */}
              {cart.length > 0 && (
                <div className="p-6 bg-zinc-950 border-t border-[rgba(247,243,238,0.1)] space-y-6">
                  
                  {/* Select Dine-in / Takeaway / Delivery options */}
                  <div className="space-y-2">
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-400 font-mono">
                      CHOOSE DINING MODE
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {(["Dine-in", "Takeaway", "Delivery"] as typeof selectedOrderType[]).map((mode) => (
                        <button
                          key={mode}
                          onClick={() => setSelectedOrderType(mode)}
                          className={`py-2 rounded-lg text-center text-xs font-heading font-black uppercase tracking-wider transition border ${
                            selectedOrderType === mode 
                              ? "bg-[#FF4D2E] text-[#111111] border-[#FF4D2E]" 
                              : "bg-zinc-900 border-[rgba(247,243,238,0.1)] text-zinc-400 hover:text-white"
                          }`}
                        >
                          {mode === "Dine-in" ? "🍽️ Dine-in" : mode === "Takeaway" ? "🥡 Takeaway" : "🏍️ Delivery"}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Pricing Breakdown */}
                  <div className="space-y-1.5 text-xs text-zinc-400 font-mono pt-2">
                    <div className="flex justify-between">
                      <span>Total items ordered:</span>
                      <span className="text-white">{getCartCount()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Packaging & Freshness Tax:</span>
                      <span className="text-white font-bold">FREE</span>
                    </div>
                    <div className="flex justify-between text-base font-bold font-heading text-white pt-2 border-t border-zinc-900">
                      <span>Subtotal to Pay:</span>
                      <span className="text-[#FF4D2E] font-mono">₹{getSubtotal()}</span>
                    </div>
                  </div>

                  <button 
                    onClick={handleCheckout}
                    className="w-full bg-[#FF4D2E] hover:bg-[#FF4D2E]/90 text-[#111111] font-heading font-black py-4.5 rounded-lg text-center text-xs uppercase tracking-widest cursor-pointer active:scale-95 transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#FF4D2E]/10"
                  >
                    <MessageSquare className="w-5 h-5 fill-current" />
                    Send Order on WhatsApp
                  </button>

                  <p className="text-[9px] text-zinc-500 font-mono text-center uppercase tracking-wide">
                    ⚠️ Food is only custom prepared after verifying details on WhatsApp thread setup.
                  </p>

                </div>
              )}

            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
}
