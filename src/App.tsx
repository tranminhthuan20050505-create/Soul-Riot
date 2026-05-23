import React, { useState, useEffect, useMemo } from 'react';
import {
  Compass,
  ShoppingBag,
  Info,
  MessageSquare,
  ArrowRight,
  Clock,
  Send,
  Sparkles,
  ShieldCheck,
  Check,
  Flame,
  ChevronRight,
  Instagram,
  ChevronDown,
  ChevronUp,
  MapPin,
  Mail,
  Award
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Core imports
import { STREETWEAR_PRODUCTS, BRAND_REVIEWS, FAQS } from './data';
import { Product, CartItem } from './types';

// Component imports
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import QuickViewModal from './components/QuickViewModal';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import SupportWidgets from './components/SupportWidgets';

export default function App() {
  // Navigation View Tab Switcher: 'home' | 'shop' | 'story' | 'contact'
  const [activeTab, setActiveTab] = useState<string>('home');
  const [searchTerm, setSearchTerm] = useState<string>('');
  
  // Selected Category filter inside Shop view
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  // E-commerce state
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  // Promo code discount percentage
  const [promoDiscount, setPromoDiscount] = useState<number>(0);

  // FAQ Accordion Toggle States
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  // Contact Form Mock trigger states
  const [contactSubject, setContactSubject] = useState('Support Inquiry');
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMsg, setContactMsg] = useState('');
  const [contactSuccess, setContactSuccess] = useState(false);

  // Newsletter signup state
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  // Local storage synchronizer for e-commerce cart persistence
  useEffect(() => {
    const saved = localStorage.getItem('sr_cart_saved');
    if (saved) {
      try {
        setCartItems(JSON.parse(saved));
      } catch (e) {
        console.error('Không thể phục hồi nhật ký giỏ hàng.', e);
      }
    }
  }, []);

  const saveCartToStorage = (updated: CartItem[]) => {
    setCartItems(updated);
    localStorage.setItem('sr_cart_saved', JSON.stringify(updated));
  };

  // Simulated Countdown Timer calculation for limited DROP 002
  const [timeLeft, setTimeLeft] = useState({ days: 3, hours: 14, minutes: 42, seconds: 19 });
  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        } else {
          return { days: 0, hours: 0, minutes: 0, seconds: 0 };
        }
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // E-commerce logic
  const handleAddToCart = (product: Product, size: string, color: string) => {
    const uniqueId = `${product.id}-${size}-${color.replace(/\s+/g, '-').toLowerCase()}`;
    const targetIdx = cartItems.findIndex(item => item.id === uniqueId);

    let updatedList = [...cartItems];
    if (targetIdx > -1) {
      updatedList[targetIdx].quantity += 1;
    } else {
      updatedList.push({
        id: uniqueId,
        product,
        quantity: 1,
        selectedSize: size,
        selectedColor: color
      });
    }
    saveCartToStorage(updatedList);
  };

  const handleUpdateQty = (itemId: string, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveItem(itemId);
      return;
    }
    const updated = cartItems.map(item => {
      if (item.id === itemId) {
        return { ...item, quantity: newQty };
      }
      return item;
    });
    saveCartToStorage(updated);
  };

  const handleRemoveItem = (itemId: string) => {
    const filtered = cartItems.filter(item => item.id !== itemId);
    saveCartToStorage(filtered);
  };

  const handleClearCart = () => {
    saveCartToStorage([]);
  };

  const handleApplyPromo = (code: string): boolean => {
    if (code.trim().toUpperCase() === 'RIOT10') {
      setPromoDiscount(10);
      return true;
    }
    return false;
  };

  // Filtering inventory catalog selection
  const filteredProducts = useMemo(() => {
    return STREETWEAR_PRODUCTS.filter(p => {
      const matchSearch =
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.category.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchCategory = selectedCategory === 'All' || p.category === selectedCategory;
      return matchSearch && matchCategory;
    });
  }, [selectedCategory, searchTerm]);

  // Handle Newsletter dispatch mock
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterSuccess(true);
    setNewsletterEmail('');
    setTimeout(() => setNewsletterSuccess(false), 4500);
  };

  // Handle Contact submission mock
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim() || !contactMsg.trim()) return;
    setContactSuccess(true);
    setContactName('');
    setContactEmail('');
    setContactMsg('');
    setTimeout(() => setContactSuccess(false), 5000);
  };

  return (
    <div id="soul-riot-root-canvas" className="min-h-screen bg-[#0D0D0D] text-[#F5F5F5] font-sans flex flex-col relative overflow-x-hidden antialiased">
      
      {/* Dynamic Header Notification Ribbon */}
      <div className="w-full bg-[#1A1A1A] py-2 border-b border-zinc-950 text-center text-[10px] font-mono tracking-[0.2em] uppercase select-none relative z-50 px-4 flex items-center justify-center gap-1.5 overflow-hidden">
        <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse flex-shrink-0" />
        <span>DROP 001 CHÍNH THỨC HOẠT ĐỘNG // ƯU TIÊN VẬN CHUYỂN HOẢ TỐC DHL EXPRESS MIỄN PHÍ TOÀN QUỐC</span>
      </div>

      {/* Styled Responsive Navigation Bar */}
      <Navbar
        onCartOpen={() => setCartOpen(true)}
        cartCount={cartItems.reduce((acc, current) => acc + current.quantity, 0)}
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          // Scroll up on tab changes
          window.scrollTo({ top: 0, behavior: 'instant' });
        }}
        searchTerm={searchTerm}
        setSearchTerm={(term) => {
          setSearchTerm(term);
          if (activeTab !== 'shop') setActiveTab('shop');
        }}
      />

      {/* Primary Orchestration Router screen view */}
      <main className="flex-1 w-full flex flex-col">
        <AnimatePresence mode="wait">
          
          {/* ===================================
              VIEW 1: CAMPAIGN FEED (HOME PAGE)
              =================================== */}
          {activeTab === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-16 md:space-y-24"
            >
              {/* Cinematic Fullscreen Hero Banner Segment */}
              <section id="banner-cinematic-stage" className="relative w-full min-h-[92vh] flex flex-col justify-end bg-black">
                {/* Background Hero Video/Image */}
                <div className="absolute inset-0 select-none overflow-hidden z-0">
                  <img
                    src="/src/assets/images/sr_hero_1779518543515.png"
                    alt="SOUL RIOT Chiến Dịch Streetwear Độc Bản"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center filter brightness-75 scale-100 animate-pulse duration-[12s]"
                  />
                  {/* Heavy dark luxury vignette overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-transparent to-black/35 opacity-90" />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
                </div>

                {/* Hero Typographical HUD layout inside container */}
                <div className="max-w-7xl mx-auto px-4 md:px-8 w-full z-10 pb-16 md:pb-24 grid grid-cols-1 lg:grid-cols-2 gap-8 items-end">
                  <div className="space-y-5">
                    {/* Collection drop Badge indicator */}
                    <div className="inline-flex items-center gap-2 bg-red-950/40 border border-[#D62828] px-3.5 py-1 text-[9px] font-mono tracking-widest text-[#F5F5F5] uppercase">
                      <Flame className="w-3.5 h-3.5 fill-[#D62828] text-[#D62828]" />
                      <span>PHÁT HÀNH ĐẦU TIÊN // DROP 001 ĐANG MỞ</span>
                    </div>

                    <div className="space-y-2">
                      <span className="text-stroke-white block text-4xl sm:text-6xl font-anton tracking-wider uppercase leading-none opacity-40">
                        NỔI LOẠN & KHÁC BIỆT
                      </span>
                      <h2 className="font-anton text-5xl sm:text-7xl md:text-8xl tracking-widest leading-none text-[#F5F5F5] uppercase font-black">
                        KHÔNG DÀNH CHO SỐ ĐÔNG
                      </h2>
                    </div>

                    <p className="text-xs sm:text-sm font-sans tracking-wide text-zinc-300 max-w-lg leading-relaxed antialiased">
                      Dòng thời trang đường phố cao cấp được chế tác kỹ thuật siêu nặng tay. Thiết kế phá cách giải cấu trúc từ sợi dệt 500GSM và phong thái dạo phố đầy bất khuất, nổi loạn.
                    </p>

                    <div className="flex flex-wrap gap-3.5 pt-2">
                      <button
                        onClick={() => setActiveTab('shop')}
                        className="bg-[#D62828] hover:bg-[#F5F5F5] text-white hover:text-black font-bebas text-md tracking-widest py-3.5 px-8 transition-all flex items-center gap-2 rounded-none cursor-pointer"
                      >
                        SỞ HỮU DROP 001 NGAY
                        <ArrowRight className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => {
                          const storySection = document.getElementById('editorial-campaign-drop');
                          if (storySection) storySection.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="bg-zinc-950/50 hover:bg-zinc-900 border border-zinc-800 hover:border-zinc-500 text-zinc-300 hover:text-white font-bebas text-md tracking-widest py-3.5 px-6 transition-all rounded-none cursor-pointer"
                      >
                        KHÁM PHÁ SỨ MỆNH
                      </button>
                    </div>
                  </div>

                  {/* Scarcity Countdown Widget Display right aligned */}
                  <div className="lg:justify-self-end w-full max-w-sm bg-[#111]/85 border border-zinc-900 justify-end p-5 backdrop-blur-md">
                    <div className="flex justify-between items-center pb-3 border-b border-zinc-950 text-[10px] font-mono">
                      <span className="text-[#D62828] font-bold">KHÓA TUYẾN KẾ TIẾP: CHỜ SỰ KIỆN DROP 002</span>
                      <span className="text-zinc-600 bg-black px-2 py-0.5 font-bold">MÃ-HỆ-THỐNG_002</span>
                    </div>

                    <div className="grid grid-cols-4 gap-2.5 text-center pt-4">
                      <div className="bg-[#090909] p-3 border border-zinc-950">
                        <span className="font-anton text-2xl sm:text-3xl text-white font-black">{timeLeft.days}</span>
                        <span className="text-[8px] font-mono text-zinc-500 block">NGÀY</span>
                      </div>
                      <div className="bg-[#090909] p-3 border border-zinc-950">
                        <span className="font-anton text-2xl sm:text-3xl text-white font-black">{timeLeft.hours}</span>
                        <span className="text-[8px] font-mono text-zinc-500 block">GIỜ</span>
                      </div>
                      <div className="bg-[#090909] p-3 border border-zinc-950">
                        <span className="font-anton text-2xl sm:text-3xl text-white font-black">{timeLeft.minutes}</span>
                        <span className="text-[8px] font-mono text-zinc-500 block">PHÚT</span>
                      </div>
                      <div className="bg-[#090909] p-3 border border-zinc-950">
                        <span className="font-anton text-2xl sm:text-3xl text-red-500 font-extrabold animate-pulse">{timeLeft.seconds}</span>
                        <span className="text-[8px] font-mono text-zinc-500 block">GIÂY</span>
                      </div>
                    </div>

                    <div className="mt-4 pt-3.5 border-t border-zinc-950 flex justify-between items-center">
                      <div className="flex flex-col">
                        <span className="text-[9px] font-mono text-zinc-500 leading-none">LOẠT PHÁT HÀNH</span>
                        <span className="text-xs font-montserrat font-bold text-white uppercase mt-1">OBSIDIAN DISCORD</span>
                      </div>
                      <span className="text-[10px] bg-red-950/30 text-red-500 font-mono tracking-tighter px-2.5 py-0.5">SỐ LƯỢNG VIP CỰC GIỚI HẠN</span>
                    </div>
                  </div>
                </div>
              </section>

              {/* Best Seller / Drop Grid Preview Segment */}
              <section className="max-w-7xl mx-auto px-4 md:px-8 space-y-8 select-all">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 font-mono text-[9px] text-[#D62828] uppercase tracking-widest font-bold">
                      <Clock className="w-3.5 h-3.5" />
                      <span>SẢN PHẨM PHÂN PHỐI HIỆN TẠI</span>
                    </div>
                    <h3 className="font-anton text-3xl md:text-4xl tracking-wider text-white uppercase font-black">
                      SẢN PHẨM KHUYÊN DÙNG / KHO ĐỒ DROP 001
                    </h3>
                  </div>
                  <button
                    onClick={() => {
                      setSelectedCategory('All');
                      setActiveTab('shop');
                    }}
                    className="group flex items-center gap-2 text-xs font-montserrat tracking-widest font-black text-white hover:text-[#D62828] transition-colors leading-none uppercase self-start cursor-pointer"
                  >
                    XEM TOÀN BỘ SẢN PHẨM KHO ĐỒ
                    <ChevronRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {STREETWEAR_PRODUCTS.slice(0, 4).map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onQuickView={(p) => setSelectedProduct(p)}
                      onAddToCart={handleAddToCart}
                    />
                  ))}
                </div>
              </section>

              {/* Parallax alignment story statement */}
              <section
                id="editorial-campaign-drop"
                className="relative py-20 bg-gradient-to-b from-[#0D0D0D] via-[#121212] to-[#0D0D0D] border-t border-b border-zinc-950 overflow-hidden"
              >
                {/* Visual decorative matrix block */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-red-900/5 rounded-full blur-[120px] pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-zinc-900/5 rounded-full blur-[120px] pointer-events-none" />

                <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  {/* Left layout: Editorial fashion collage */}
                  <div className="relative aspect-square md:aspect-[4/3] bg-zinc-950 overflow-hidden border border-zinc-900 group">
                    <img
                      src="/src/assets/images/sr_hero_1779518543515.png"
                      alt="Streetwear campaign backdrop"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover filter brightness-50 group-hover:scale-105 transition-transform duration-[2000ms]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />
                    
                    {/* Embedded watermark quote design */}
                    <div className="absolute bottom-6 left-6 pr-6 space-y-2.5">
                      <span className="text-[10px] font-mono text-[#D62828] tracking-[0.2em] font-bold block">
                        KHỞI LẬP PARIS // TOKYO 2026
                      </span>
                      <h4 className="font-anton text-2xl sm:text-3xl tracking-wider text-white uppercase leading-none font-black">
                        “CHÚNG TÔI KHÔNG TẠO RA NHỮNG KHUÔN MẪU, CHÚNG TÔI RÈN LÊN BẢN SẮC KHÁC BIỆT THẬT SỰ.”
                      </h4>
                    </div>
                  </div>

                  {/* Right layout: Story Text content */}
                  <div className="space-y-6 md:pr-10">
                    <div className="space-y-1.5">
                      <span className="text-[9px] font-mono text-zinc-500 tracking-[0.25em] block uppercase">
                        SỨ MỆNH // ĐỊNH DANH ĐƯỜNG PHỐ
                      </span>
                      <h3 className="font-anton text-4xl tracking-wider text-white uppercase font-black leading-none">
                        SOUL RIOT: CUỘC NỔI LOẠN CỦA LINH HỒN
                      </h3>
                    </div>

                    <p className="text-sm font-sans text-zinc-400 leading-relaxed font-light">
                      Chúng tôi không xây dựng một thương hiệu thông thường để chạy theo những thị hiếu đại trà rẻ tiền. Chúng tôi thiết lập dòng trang phục nặng tay, mang trọn vẹn tinh thần gai góc và thô mộc của văn hóa đường phố quốc tế, thách thức mọi khuân mẫu rập khuôn.
                    </p>

                    {/* Quality statement badges */}
                    <div className="grid grid-cols-2 gap-4 border-t border-b border-zinc-900 py-6 text-left">
                      <div className="space-y-1">
                        <span className="font-anton text-lg tracking-wider text-white font-extrabold uppercase">
                          SỢI BÔNG COTTON 500GSM
                        </span>
                        <p className="text-[11px] text-zinc-500 leading-normal">
                          Kết cấu dày dặn, đầm tay cực vững chãi cho độ lưu phom dáng rộng hộp không đổi qua năm tháng.
                        </p>
                      </div>
                      <div className="space-y-1">
                        <span className="font-anton text-lg tracking-wider text-white font-extrabold uppercase font-black">
                          CAM KẾT KHÔNG TÁI BẢN
                        </span>
                        <p className="text-[11px] text-zinc-500 leading-normal">
                          Số lượng phát hành giới hạn thắt chặt. Cháy hàng nghĩa là thiết kế đó sẽ thuộc về di sản lịch sử.
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 pt-2">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-zinc-950 border border-zinc-900 rounded-full flex items-center justify-center text-[#D62828] font-bold text-xs select-none">
                          SR
                        </div>
                        <div>
                          <span className="font-mono text-xs text-white block font-bold">SOUL RIOT COLLECTIVE</span>
                          <span className="font-mono text-[9px] text-[#D62828] font-bold uppercase">XƯỞNG ĐỒ KHÁC BIỆT</span>
                        </div>
                      </div>
                      <button
                        onClick={() => setActiveTab('story')}
                        className="sm:ml-auto text-xs font-montserrat tracking-widest font-black text-white hover:text-red-500 transition-colors uppercase py-2 leading-none border-b border-zinc-500 block self-start cursor-pointer"
                      >
                        ĐỌC BẢN TUYÊN NGÔN THƯƠNG HIỆU
                      </button>
                    </div>
                  </div>
                </div>
              </section>

              {/* Brand Patron Reviews Showcase Segment */}
              <section className="max-w-7xl mx-auto px-4 md:px-8 space-y-10">
                <div className="text-center space-y-1 max-w-lg mx-auto">
                  <span className="text-[9px] font-mono text-[#D62828] tracking-[0.2em] font-black uppercase">
                    ĐÁNH GIÁ TỪ DOANH THẠCH KHÁCH HÀNG
                  </span>
                  <h3 className="font-anton text-3xl md:text-4xl tracking-wider text-[#F5F5F5] uppercase font-black">
                    TIẾNG NÓI TỪ CỘNG ĐỒNG
                  </h3>
                  <p className="text-xs text-zinc-500 font-sans">
                    Tham khảo các ghi nhận trực quan, trung thực nhất từ những người đã sở hữu các thiết kế từ đợt phát hành trước.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 select-text">
                  {BRAND_REVIEWS.map((rev) => (
                    <div
                      key={rev.id}
                      className="p-5.5 bg-[#121212] border border-zinc-950 hover:border-zinc-800 transition-colors flex flex-col justify-between"
                    >
                      <div className="space-y-4">
                        <div className="flex gap-1.5 text-red-500">
                          {Array.from({ length: rev.rating }).map((_, idx) => (
                            <span key={idx} className="text-lg">★</span>
                          ))}
                        </div>
                        <p className="text-xs text-zinc-300 font-sans leading-relaxed italic">
                          "{rev.text}"
                        </p>
                      </div>
                      <div className="mt-6 pt-3 border-t border-zinc-950 flex justify-between items-center font-mono text-[10px]">
                        <span className="text-white font-bold">{rev.author.toUpperCase()}</span>
                        <span className="text-zinc-500">{rev.date}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* High-fidelity Newsletter subscription banner */}
              <section className="max-w-5xl mx-auto px-4 md:px-8 pb-10">
                <div className="bg-[#121212] border border-zinc-950 p-6 md:p-10 text-center relative overflow-hidden space-y-6">
                  <div className="absolute top-0 left-0 w-20 h-20 bg-red-900/10 rounded-full blur-xl pointer-events-none" />
                  
                  <div className="space-y-2 max-w-xl mx-auto">
                    <span className="text-[9px] font-mono text-[#D62828] tracking-widest font-black uppercase block">
                      ĐĂNG KÝ NHẬN PHÁT SÓNG ƯU TIÊN
                    </span>
                    <h3 className="font-anton text-2xl md:text-3xl tracking-widest text-[#F5F5F5] uppercase font-black leading-none">
                      GIẢI MÃ THỜI GIAN RA MẮT DROP TIẾP THEO
                    </h3>
                    <p className="text-xs text-zinc-400 font-sans max-w-sm mx-auto leading-relaxed">
                      Đăng ký email định danh bảo mật của bạn. Chúng tôi sẽ gửi tọa độ truy cập kho sản phẩm sớm 30 phút trước giờ mở khóa để bảo đảm quyền lợi sở hữu cho bạn.
                    </p>
                  </div>

                  {newsletterSuccess ? (
                    <div className="p-4 bg-emerald-950/25 border border-emerald-900 text-[11px] font-mono text-emerald-400 tracking-wider inline-block">
                      ● ĐĂNG KÝ THÀNH CÔNG! HÃY THEO DÕI HÒM THƯ ĐỂ NHẬN SỚM MẬT MÃ MỞ KHÓA DROP 002.
                    </div>
                  ) : (
                    <form onSubmit={handleNewsletterSubmit} className="max-w-md mx-auto flex flex-col sm:flex-row gap-2">
                      <input
                        type="email"
                        required
                        placeholder="NHẬP EMAIL NHẬN THÔNG TIN CỦA BẠN..."
                        value={newsletterEmail}
                        onChange={(e) => setNewsletterEmail(e.target.value)}
                        className="flex-1 px-4.5 py-3 bg-[#0D0D0D] border border-zinc-800 focus:outline-none focus:border-red-500 text-white font-mono text-xs uppercase"
                      />
                      <button
                        type="submit"
                        className="px-6 py-3 bg-[#D62828] hover:bg-[#F5F5F5] text-white hover:text-black font-bebas text-md tracking-wider transition-all uppercase font-medium flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        ĐĂNG KÝ NGAY
                        <Send className="w-3.5 h-3.5" />
                      </button>
                    </form>
                  )}

                  <div className="text-[9px] font-mono text-zinc-650 tracking-wider text-zinc-500">
                    NÓI KHÔNG VỚI THƯ RÁC. BẠN HOÀN TOÀN CÓ THỂ HUỶ NHẬN BẤT KỲ LÚC NÀO.
                  </div>
                </div>
              </section>
            </motion.div>
          )}

          {/* ===================================
              VIEW 2: SHOP / DROP 001 INVENTORY
              =================================== */}
          {activeTab === 'shop' && (
            <motion.div
              key="shop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12 space-y-10"
            >
              {/* Header section catalog metrics info */}
              <div className="border-b border-zinc-900 pb-6 space-y-3">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                  <div className="space-y-1.5 flex-1 text-left">
                    <div className="inline-flex items-center gap-1 bg-red-950/20 border border-red-900 text-[9px] font-mono px-2.5 py-0.5 text-[#D62828] uppercase font-bold tracking-widest">
                      DROP ĐANG XOAY VÒNG // CHỈ MỤC THÔNG QUAN QUỐC TẾ KHÉP KÍN
                    </div>
                    <h2 className="font-anton text-4xl tracking-wider text-white uppercase font-black leading-none">
                      KHO ĐỒ THIẾT KẾ DROP 001 — UNDERGROUND RIOT
                    </h2>
                  </div>
                  <div className="text-right text-xs font-mono text-zinc-500 uppercase">
                    <span>MÃ TRẠNG THÁI GIAO COURIER: </span>
                    <span className="text-emerald-500 font-bold font-mono">ĐƯỜNG BAY HOẠT ĐỘNG, SẴN SÀNG GIAO</span>
                  </div>
                </div>
              </div>

              {/* Filtering Controls HUB pills */}
              <div className="flex flex-col md:flex-row gap-5 justify-between items-start md:items-center border-b border-zinc-950 pb-6 select-none">
                <div className="flex flex-wrap gap-2 text-xs font-mono">
                  {[
                    { key: 'All', name: 'TẤT CẢ THIẾT KẾ' },
                    { key: 'Hoodies', name: 'HOODIE 500GSM' },
                    { key: 'Outerwear', name: 'ÁO KHOÁC/THUN' },
                    { key: 'Pants', name: 'QUẦN TRANG BỊ' },
                    { key: 'Accessories', name: 'PHỤ KIỆN ĐẠI CƠ' }
                  ].map((category) => (
                    <button
                      key={category.key}
                      onClick={() => setSelectedCategory(category.key)}
                      className={`px-4 py-2 transition-all font-bold uppercase tracking-widest cursor-pointer ${
                        selectedCategory === category.key
                          ? 'bg-[#D62828] text-white'
                          : 'bg-[#121212] hover:bg-[#202020] text-zinc-400 hover:text-white'
                      }`}
                    >
                      {category.name}
                    </button>
                  ))}
                </div>

                {/* Sizing metric stats info label */}
                <div className="font-mono text-[10px] text-zinc-600 uppercase flex items-center gap-1.5 self-end">
                  <span>HIỂN THỊ {filteredProducts.length} THIẾT KẾ ĐỘC QUYỀN SẴN CÓ</span>
                  <span>|</span>
                  <span>MỌI KÍCH THƯỚC ĐỀU ÁP DỤNG THÔNG SỐ VAI TRỄ RỘNG RÃI TRƯỢC DIỆN</span>
                </div>
              </div>

              {/* Main Product grid alignment */}
              {filteredProducts.length === 0 ? (
                <div className="py-20 text-center space-y-4">
                  <span className="text-4xl">⚠️</span>
                  <div className="space-y-1.5">
                    <h4 className="font-montserrat font-black text-sm tracking-widest uppercase text-white">
                      KHÔNG CÓ SẢN PHẨM NÀO PHÙ HỢP VỚI BỘ LỌC TÌM KIẾM.
                    </h4>
                    <p className="text-xs text-zinc-500 max-w-xs mx-auto font-sans leading-relaxed">
                      Hãy chuyển đổi sang danh mục khác bên trên hoặc xóa từ khóa tìm kiếm để khám phá kho đồ trọn vẹn.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setSelectedCategory('All');
                      setSearchTerm('');
                    }}
                    className="bg-[#F5F5F5] hover:bg-white text-[#0D0D0D] font-bebas text-sm tracking-wider py-2.5 px-6 cursor-pointer"
                  >
                    RESET BỘ LỌC KHO ĐỒ
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onQuickView={(p) => setSelectedProduct(p)}
                      onAddToCart={handleAddToCart}
                    />
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {/* ===================================
              VIEW 3: STORY / BRAND MISSION
              =================================== */}
          {activeTab === 'story' && (
            <motion.div
              key="story"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="max-w-4xl mx-auto px-4 py-10 md:py-16 space-y-16"
            >
              {/* Mission Hero Typographical composition */}
              <div className="text-center space-y-4 pt-4 border-b border-zinc-950 pb-10">
                <span className="text-stroke-red font-anton text-6xl md:text-8xl tracking-widest uppercase leading-none opacity-25 block">
                  BẢN TUYÊN NGÔN
                </span>
                <h2 className="font-anton text-4xl sm:text-5xl md:text-6xl tracking-widest leading-none text-[#F5F5F5] uppercase font-black -mt-4">
                  SỨ MỆNH CHIẾN DỊCH SOUL RIOT
                </h2>
                <p className="text-xs font-mono text-[#D62828] tracking-widest uppercase font-bold">
                  SẮC LỆNH GIẢI MÃ THÔNG TIN HỆ THỐNG PHÂN PHỐI // CẤP ĐỘ BAO CHỨNG ALPHA
                </p>
              </div>

              {/* Sub-Manifest details with high contrast grids */}
              <div className="space-y-10 text-justify leading-relaxed font-sans text-sm text-zinc-400">
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
                  <div className="p-5.5 bg-[#121212] border border-zinc-950 text-left space-y-3">
                    <Award className="w-8 h-8 text-[#D62828] stroke-[1.5]" />
                    <h4 className="font-anton text-lg tracking-wider text-white uppercase font-black">
                      1. KHÔNG TÁI SẢN XUẤT
                    </h4>
                    <p className="text-[11px] text-zinc-500 leading-normal">
                      Mỗi đợt Drop là thực thể di sản duy nhất và cuối cùng. Chúng tôi dứt khoát nói không với việc restock sản phẩm cũ dưới bất kỳ hình thức nào để bảo tồn tối đa tính độc độc quyền cho bạn.
                    </p>
                  </div>

                  <div className="p-5.5 bg-[#121212] border border-zinc-950 text-left space-y-3">
                    <Sparkles className="w-8 h-8 text-[#D62828] stroke-[1.5]" />
                    <h4 className="font-anton text-lg tracking-wider text-white uppercase font-black">
                      2. CHẤT LIỆU CODE RIÊNG
                    </h4>
                    <p className="text-[11px] text-zinc-500 leading-normal">
                      Chúng tôi tự quay sợi dệt, quy định mật độ dập bông và tiến trình xử lý loang màu enzyme hoàn toàn độc lập khép kín. Vải của Soul Riot là độc bản, không thể sao chép.
                    </p>
                  </div>

                  <div className="p-5.5 bg-[#121212] border border-zinc-950 text-left space-y-3">
                    <ShieldCheck className="w-8 h-8 text-[#D62828] stroke-[1.5]" />
                    <h4 className="font-anton text-lg tracking-wider text-white uppercase font-black">
                      3. BẢO MẬT KHÁCH HÀNG
                    </h4>
                    <p className="text-[11px] text-zinc-500 leading-normal">
                      Chúng tôi bảo vệ tuyệt đối tất cả dữ liệu đơn hàng và địa chỉ liên lạc của bạn. Không kinh doanh quảng cáo, không chia sẻ hành trình định vị và giữ vẹn nguyên tính riêng tư cho cộng đồng.
                    </p>
                  </div>
                </div>

                {/* Substantive texts with editorial bold paragraph lines */}
                <div className="space-y-6 select-text text-left">
                  <p className="font-bold text-white text-base leading-relaxed">
                    SOUL RIOT được tạo dựng như một phản lưu phi tập trung trước làn sóng thương mại hóa đang làm phai nhạt chất thô mộc bụi bặm của phong cách đường phố. Chúng tôi từ chối các khuôn mẫu rập khuôn nhẹ nhàng để hướng đến sự sắc sảo, nặng tay và nổi loạn thật sự.
                  </p>
                  <p>
                    Mỗi bưu kiện bạn sở hữu là một trang bị đường phố tối tân, thiết kế tại Paris và rèn giũa phom dáng sườn tại Tokyo. Toàn bộ thiết kế dung hòa chất thô mộc của cấu trúc vải dệt bông French Terry 500GSM đặc lửng, các bộ khóa Cobra tháo nhanh bằng kim nhôm dẻo chịu lực, và những đường viền rách phong trần do thợ thủ công cào xước bằng tay ngẫu hứng.
                  </p>
                  <blockquote className="border-l-2 border-[#D62828] pl-5.5 py-2.5 font-mono text-xs italic text-zinc-300 bg-red-950/10 leading-relaxed my-6 block">
                    "Nếu quý khách mong đợi những sản phẩm rập khuôn an toàn phổ thông, hoặc tìm kiếm những mức giá rẻ đại trà, xin mời hãy quay về kệ đồ của các siêu thị thương mại thông dụng. Chúng tôi thiết lập bục này chỉ để phục vụ cho các thực thể thật sự cá tính, dám bộc phá."
                  </blockquote>
                  <p>
                    Bưu phẩm gửi đi được bao bọc an toàn trong các túi đóng bọc đen nhám chống nước tiêu chuẩn quân sự, có dán chứng chỉ niêm phong và đi kèm mã khối kiểm toán đơn. Mọi tuyến hàng không đều được tối ưu hóa Express để trang phục chạm tay bạn nhanh chóng trong trạng thái hoàn hảo nhất.
                  </p>
                </div>

                {/* Footer brand image illustration banner */}
                <div className="aspect-[2/1] bg-zinc-950 border border-zinc-900 overflow-hidden relative select-none">
                  <img
                    src="/src/assets/images/sr_hero_1779518543515.png"
                    alt="Soul Riot street banner"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover filter brightness-35 grayscale"
                  />
                  <div className="absolute inset-0 bg-red-950/15 mix-blend-color" />
                  <div className="absolute inset-x-6 bottom-6 flex justify-between items-end">
                    <div>
                      <span className="text-[8px] font-mono text-zinc-500 uppercase">TỌA ĐỘ TRỰC QUAN</span>
                      <h5 className="font-montserrat font-extrabold text-[#F5F5F5] uppercase tracking-wider text-xs">
                        PHÂN KHU KHÔNG GIAN SÁNG TẠO PARIS // KHU PHỐ SHIBUYA, TOKYO SEC 3
                      </h5>
                    </div>
                    <span className="font-bebas text-[#D62828] tracking-widest text-xl font-bold">SOUL RIOT 2026</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* ===================================
              VIEW 4: CONTACT / CUSTOMER CARE
              =================================== */}
          {activeTab === 'contact' && (
            <motion.div
              key="contact"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="max-w-7xl mx-auto px-4 md:px-8 py-10 md:py-16 space-y-16"
            >
              {/* Header Title segment */}
              <div className="text-center space-y-1">
                <span className="text-[9px] font-mono text-[#D62828] tracking-[0.25em] font-black uppercase">
                  TRUY CẬP PHÂN TUYẾN KẾT NỐI
                </span>
                <h2 className="font-anton text-4xl tracking-widest text-[#F5F5F5] uppercase font-black leading-none">
                  KÊNH HỖ TRỢ VÀ CHĂM SÓC KHÁCH HÀNG
                </h2>
                <p className="text-xs text-zinc-500 max-w-sm mx-auto font-sans leading-relaxed">
                  Liên kết tức thì với tư vấn viên. Mọi câu hỏi về tình trạng Drop mới, kiểm toán đơn vận hay bảng chỉ định kích thước sẽ được thông qua lập tức.
                </p>
              </div>

              {/* Split Contact segment of: Left FAQ panel / Right Submit Form */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start select-text">
                
                {/* Left panel FAQ seg (7 cols) */}
                <div className="lg:col-span-7 space-y-6">
                  <div className="space-y-1.5 border-b border-zinc-900 pb-3 text-left">
                    <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest block">
                      HỒ SƠ THÔNG TIN TRUY XUẤT NHANH
                    </span>
                    <h3 className="font-anton text-xl tracking-wider text-white uppercase font-black">
                      CÁC CÂU HỎI QUAN TRỌNG THƯỜNG GẶP (FAQS)
                    </h3>
                  </div>

                  <div className="space-y-3">
                    {FAQS.map((faq, idx) => {
                       const isExpanded = expandedFaq === idx;
                       return (
                        <div
                          key={idx}
                          className="bg-[#121212] border border-zinc-950 p-4 transition-all"
                        >
                          <button
                            onClick={() => setExpandedFaq(isExpanded ? null : idx)}
                            className="w-full flex justify-between items-center text-left cursor-pointer"
                          >
                            <span className="text-xs tracking-wider uppercase font-montserrat font-black text-white hover:text-red-500 transition-colors">
                              {faq.question}
                            </span>
                            {isExpanded ? (
                              <ChevronUp className="w-4 h-4 text-[#D62828]" />
                            ) : (
                              <ChevronDown className="w-4 h-4 text-zinc-500" />
                            )}
                          </button>
                          
                          {isExpanded && (
                            <p className="mt-3 text-xs text-zinc-400 font-sans leading-relaxed pt-2.5 border-t border-zinc-950 text-left">
                              {faq.answer}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Brand Contact details Block cards */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 text-left">
                    <div className="p-4 bg-[#121212]/50 border border-zinc-950 space-y-2 text-xs">
                      <div className="flex gap-2.5 items-center">
                        <MapPin className="w-4 h-4 text-[#D62828]" />
                        <span className="font-mono text-zinc-400 font-bold uppercase">TỌA ĐỘ TRỰC QUAN TRẠM KHO CHÍNH</span>
                      </div>
                      <p className="text-zinc-500 leading-normal pl-6.5">
                        - Loft 8, Rue de L'Amiral, Paris, FR<br />
                        - Kho ngầm hầm tàu Shibuya, Sector 3, Tokyo, JP
                      </p>
                    </div>

                    <div className="p-4 bg-[#121212]/50 border border-zinc-950 space-y-2 text-xs">
                      <div className="flex gap-2.5 items-center">
                        <Mail className="w-4 h-4 text-[#D62828]" />
                        <span className="font-mono text-zinc-400 font-bold uppercase">KÊNH ĐIỆN TỬ BẢO MẬT</span>
                      </div>
                      <p className="text-zinc-500 leading-normal pl-6.5">
                        - assistance@soulriot.com<br />
                        - secure-comms@soulriot.net
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right panel Contact Form (5 cols) */}
                <div className="lg:col-span-5 bg-[#121212] border border-zinc-950 p-6 space-y-6">
                  <div className="space-y-1 text-left">
                    <h3 className="font-anton text-lg tracking-wider text-white uppercase font-black">
                      MÃ THƯ TÍN LIÊN LẠC HỖ TRỢ
                    </h3>
                    <p className="text-[11px] text-zinc-500">
                      Gửi thông tin liên hệ của bạn để chúng tôi dễ dàng kết nối và xử lý yêu cầu nhanh nhất.
                    </p>
                  </div>

                  {contactSuccess ? (
                    <div className="p-5 bg-emerald-950/25 border border-emerald-900 text-xs font-mono text-emerald-400 tracking-wider space-y-2 text-left">
                      <p className="font-bold uppercase">● ĐÃ KẾT NỐI TẦN SỐ HỖ TRỢ THÀNH CÔNG</p>
                      <p className="text-[10px] text-zinc-500 leading-relaxed font-sans">
                        Yêu cầu của bạn đã được giải mã thành công trong hàng đợi. Nhân viên đối soát đã giữ kết nối liên lạc. Hãy kiểm tra hòm thư bảo mật của bạn trong vòng vẹn 60 phút tới để nhận giải đáp hỗ trợ của chúng tôi.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleContactSubmit} className="space-y-4 text-left">
                      <div className="space-y-1.5">
                        <label className="text-[9px] font-mono text-zinc-500 tracking-wider block uppercase">
                          CHỌN LĨNH VỰC HỖ TRỢ
                        </label>
                        <select
                          name="subject"
                          value={contactSubject}
                          onChange={(e) => setContactSubject(e.target.value)}
                          className="w-full px-3.5 py-2.5 bg-[#0D0D0D] border border-zinc-90e focus:border-red-550 border-zinc-900 focus:outline-none focus:border-red-500 text-xs text-zinc-300 font-mono focus:bg-zinc-900"
                        >
                          <option value="Shipping Inquiry">KIỂM TOÁN LỘ TRÌNH ĐƠN DROP 001</option>
                          <option value="Sizing Advice">GỢI Ý CHỈ SỐ KÍCH CỠ CÁ NHÂN</option>
                          <option value="Drop Cooperation">KHOẢN HỢP TÁC SÁNG TẠO ĐƠN SÁNG LẬP</option>
                          <option value="Defective Returns">YÊU CẦU THU HỒI, ĐỔI ĐỒ TRỰC DIỆN</option>
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[9px] font-mono text-zinc-500 tracking-wider block uppercase">
                          HỌ TÊN KHÁCH HÀNG CHIẾN THUẬT
                        </label>
                        <input
                          type="text"
                          required
                          value={contactName}
                          onChange={(e) => setContactName(e.target.value)}
                          placeholder="Ví dụ: Tran Minh Thuan"
                          className="w-full px-3.5 py-2.5 bg-[#0D0D0D] border border-zinc-900 focus:outline-none focus:border-red-500 text-xs text-white style-none"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[9px] font-mono text-zinc-500 tracking-wider block uppercase">
                          EMAIL LIÊN LẠC AN TOÀN
                        </label>
                        <input
                          type="email"
                          required
                          value={contactEmail}
                          onChange={(e) => setContactEmail(e.target.value)}
                          placeholder="thuan-tran@realm-corp.vn"
                          className="w-full px-3.5 py-2.5 bg-[#0D0D0D] border border-zinc-900 focus:outline-none focus:border-red-500 text-xs text-white font-mono"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[9px] font-mono text-zinc-500 tracking-wider block uppercase">
                          NỘI DUNG CHI TIẾT CẦN GIẢI QUYẾT
                        </label>
                        <textarea
                          required
                          rows={4}
                          value={contactMsg}
                          onChange={(e) => setContactMsg(e.target.value)}
                          placeholder="Cung cấp tọa độ mã bưu hoặc các câu hỏi cần tư vấn chi tiết hỗ trợ..."
                          className="w-full px-3.5 py-2.5 bg-[#0D0D0D] border border-zinc-900 focus:outline-none focus:border-red-500 text-xs text-white font-sans"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full bg-[#D62828] hover:bg-white text-white hover:text-black font-bebas text-md tracking-widest py-3 border border-transparent transition-all uppercase flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        GỬI MÃ LIÊN HỆ NGAY
                        <Send className="w-3.5 h-3.5" />
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Styled Brand Footer structure */}
      <footer id="brand-dark-footer" className="bg-[#0A0A0A] border-t border-zinc-950 py-12 md:py-16 text-zinc-500 text-xs z-20 select-all">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12 text-left">
          
          {/* Logo brand and identity */}
          <div className="space-y-4">
            <h4
              onClick={() => setActiveTab('home')}
              className="font-anton text-xl font-black text-white tracking-widest uppercase cursor-pointer hover:text-red-500 transition-colors"
            >
              SOUL RIOT
            </h4>
            <p className="text-[11px] leading-relaxed max-w-xs text-zinc-500">
              Ma trận thời trang đường phố cao cấp quốc tế được thiết kế tại Paris và rèn giũa phom dáng tại Tokyo. Trang bị khác biệt hướng đến sự cá tính tối thượng.
            </p>
            <div className="flex gap-3 pt-1">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="p-2 bg-zinc-900/50 hover:bg-zinc-800 border border-zinc-900 rounded-full text-zinc-400 hover:text-white transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://tiktok.com" target="_blank" rel="noreferrer" className="p-2 bg-zinc-900/50 hover:bg-zinc-800 border border-zinc-900 rounded-full text-zinc-400 hover:text-white transition-colors">
                <span className="text-[9px] font-bold">TT</span>
              </a>
            </div>
          </div>

          {/* Core directories */}
          <div className="space-y-4">
            <h5 className="font-montserrat font-bold text-xxs tracking-[0.2em] text-[#F5F5F5] uppercase">
              DANH MỤC THIẾT KẾ
            </h5>
            <ul className="space-y-2.5 font-mono text-[10px]">
              <li>
                <button onClick={() => { setSelectedCategory('All'); setActiveTab('shop'); }} className="hover:text-white transition-colors text-left uppercase cursor-pointer">
                  ● TOÀN BỘ DANH MỤC KHAI THÁC
                </button>
              </li>
              <li>
                <button onClick={() => { setSelectedCategory('Hoodies'); setActiveTab('shop'); }} className="hover:text-white transition-colors text-left uppercase cursor-pointer">
                  ● HOODIE SIÊU NẶNG
                </button>
              </li>
              <li>
                <button onClick={() => { setSelectedCategory('Outerwear'); setActiveTab('shop'); }} className="hover:text-white transition-colors text-left uppercase cursor-pointer">
                  ● ÁO KHOÁC CHIẾN THUẬT
                </button>
              </li>
              <li>
                <button onClick={() => { setSelectedCategory('Pants'); setActiveTab('shop'); }} className="hover:text-white transition-colors text-left uppercase cursor-pointer">
                  ● QUẦN CARGO TIỆN ÍCH
                </button>
              </li>
            </ul>
          </div>

          {/* System information */}
          <div className="space-y-4">
            <h5 className="font-montserrat font-bold text-xxs tracking-[0.2em] text-[#F5F5F5] uppercase">
              ĐỒNG MINH THƯƠNG HIỆU
            </h5>
            <ul className="space-y-2.5 font-mono text-[10px]">
              <li>
                <button onClick={() => setActiveTab('story')} className="hover:text-white transition-colors text-left uppercase cursor-pointer">
                  ● BẢN SẮC & TUYÊN NGÔN
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('contact')} className="hover:text-white transition-colors text-left uppercase cursor-pointer">
                  ● THEO DÕI ĐƠN HÀNG / FAQS
                </button>
              </li>
              <li>
                <a href="#hotline-pulsing-glowing" className="hover:text-red-500 transition-colors text-left uppercase">
                  ● ĐƯỜNG DÂY HOTLINE KHẨN
                </a>
              </li>
              <li>
                <span className="text-zinc-650 text-zinc-600 block leading-tight">HỆ THỐNG: KIỂM CHỨNG ĐỐI TÁC THANH TOÁN ĐA CHUỖI</span>
              </li>
            </ul>
          </div>

          {/* Dispatches Coordinates information */}
          <div className="space-y-4 text-left">
            <h5 className="font-montserrat font-bold text-xxs tracking-[0.2em] text-[#F5F5F5] uppercase">
              TỌA ĐỘ TRẠM PHÂN PHỐI
            </h5>
            <div className="font-mono text-[10px] space-y-2 text-zinc-500 leading-normal">
              <div>
                <span className="text-zinc-650 text-zinc-650 uppercase block font-bold text-zinc-400">TRẠM KHO PARIS:</span>
                <span>8 Rue de L'Amiral, Paris, FR</span>
              </div>
              <div>
                <span className="text-zinc-650 text-zinc-650 uppercase block font-bold text-zinc-400">TRẠM KHO TOKYO:</span>
                <span>Shibuya Bellows, Sector 3, Tokyo, JP</span>
              </div>
            </div>
          </div>
        </div>

        {/* Legal brand signatures */}
        <div className="max-w-7xl mx-auto px-4 md:px-8 mt-12 pt-8 border-t border-zinc-950 flex flex-col sm:flex-row justify-between items-center gap-4 text-center select-none font-mono text-[8px] tracking-wider text-zinc-650 text-zinc-600">
          <span>TẬP ĐOÀN ĐỒ ĐƯỜNG PHỐ TOÀN CẦU SOUL RIOT GLOBAL CO. © {new Date().getFullYear()} // KÊNH AN TOÀN TRỰC TUYẾN</span>
          <div className="flex gap-4">
            <span className="hover:text-white transition-colors cursor-pointer uppercase">ĐIỀU KHOẢN KHÁCH HÀNG PATRON</span>
            <span>|</span>
            <span className="hover:text-white transition-colors cursor-pointer uppercase">GIAO THỨC PHÁP CHẾ BẢO MẬT</span>
          </div>
        </div>
      </footer>

      {/* FIXED FLOATING CORE SUPPORT ASSISTANT CHATS AND HOTLINES */}
      <SupportWidgets />

      {/* Cart side-panel sliding drawer */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onCheckoutTrigger={() => {
          setCartOpen(false);
          setCheckoutOpen(true);
        }}
        promoDiscount={promoDiscount}
        onApplyPromo={handleApplyPromo}
      />

      {/* Secure checkout wizard Modal */}
      <CheckoutModal
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        cartItems={cartItems}
        promoDiscount={promoDiscount}
        onClearCart={handleClearCart}
      />

      {/* Quick view display Overlay console */}
      <AnimatePresence>
        {selectedProduct && (
          <QuickViewModal
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
            onAddToCart={(prod, sz, col) => {
              handleAddToCart(prod, sz, col);
              setSelectedProduct(null);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
