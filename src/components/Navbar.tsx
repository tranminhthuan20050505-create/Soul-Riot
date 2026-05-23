import React, { useState } from 'react';
import { Menu, X, ShoppingBag, Search, Compass, Info, MessageCircle } from 'lucide-react';

interface NavbarProps {
  onCartOpen: () => void;
  cartCount: number;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
}

export default function Navbar({
  onCartOpen,
  cartCount,
  activeTab,
  setActiveTab,
  searchTerm,
  setSearchTerm
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchBarOpen, setSearchBarOpen] = useState(false);

  const menuItems = [
    { id: 'home', label: 'BẢN TIN CHIẾN DỊCH', icon: Compass },
    { id: 'shop', label: 'KHO HÀNG DROP 001', icon: ShoppingBag },
    { id: 'story', label: 'SỨ MỆNH THƯƠNG HIỆU', icon: Info },
    { id: 'contact', label: 'YÊU CẦU HỖ TRỢ', icon: MessageCircle }
  ];

  const handleNavClick = (tabId: string) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header
        id="main-glass-header"
        className="sticky top-0 z-40 w-full bg-[#0D0D0D]/80 backdrop-blur-md border-b border-zinc-950 transition-all duration-300"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-20 flex items-center justify-between">
          
          {/* Logo Brand / Bold text */}
          <div
            onClick={() => handleNavClick('home')}
            className="cursor-pointer flex flex-col items-start leading-none group"
          >
            <h1 className="font-anton text-2xl md:text-3xl font-black text-white tracking-widest leading-none group-hover:text-red-500 transition-colors uppercase">
              SOUL <span className="text-red-650 text-[#D62828] group-hover:text-white transition-colors">RIOT</span>
            </h1>
            <span className="text-[7.5px] font-mono text-zinc-600 tracking-[0.25em] md:tracking-[0.4em] mt-1 text-center font-bold">
              XƯỞNG THIẾT KẾ ĐƯỜNG PHỐ NGẦM
            </span>
          </div>

          {/* Desktop Navigation Link items */}
          <nav className="hidden md:flex items-center gap-7 select-none">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`text-xs font-montserrat tracking-[0.2em] relative py-2 uppercase font-semibold transition-all duration-350 select-none ${
                  activeTab === item.id
                    ? 'text-white font-black'
                    : 'text-zinc-500 hover:text-white'
                }`}
              >
                {item.label}
                {activeTab === item.id && (
                  <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-[#D62828] animate-pulse" />
                )}
              </button>
            ))}
          </nav>

          {/* Action Interface group buttons */}
          <div className="flex items-center gap-3.5 select-none">
            
            {/* Quick search input button toggle */}
            <button
              onClick={() => setSearchBarOpen(!searchBarOpen)}
              className="p-2.5 bg-zinc-900/50 hover:bg-zinc-800 border border-zinc-900 hover:border-zinc-800 text-zinc-400 hover:text-white transition-colors relative"
              title="Lọc danh mục sản phẩm"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Shopping Cart button trigger */}
            <button
              onClick={onCartOpen}
              className="p-2.5 bg-zinc-900/50 hover:bg-zinc-850 border border-zinc-900 hover:border-[#D62828]/50 text-zinc-400 hover:text-white transition-all relative flex items-center gap-2 pr-4.5"
              title="Mở giỏ đồ"
            >
              <div className="relative">
                <ShoppingBag className="w-4 h-4 text-[#D62828]" />
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                )}
              </div>
              <span className="text-xs font-mono font-bold text-white tracking-wider">
                GIỎ ĐỒ ({cartCount})
              </span>
            </button>

            {/* Mobile hamburger menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 bg-zinc-900/70 hover:bg-zinc-850 border border-zinc-900 text-zinc-400 hover:text-white md:hidden transition-colors"
              title="Bật/Tắt Menu điều hướng"
            >
              {mobileMenuOpen ? <X className="w-4.5 h-4.5" /> : <Menu className="w-4.5 h-4.5" />}
            </button>
          </div>
        </div>

        {/* Dynamic Interactive search sub-bar */}
        {searchBarOpen && (
          <div className="bg-[#121212] border-b border-zinc-950 px-4 md:px-8 py-3 transition-all duration-300">
            <div className="max-w-3xl mx-auto flex items-center gap-3">
              <Search className="w-4 h-4 text-zinc-500 flex-shrink-0" />
              <input
                type="text"
                placeholder="TÌM KIẾM DANH MỤC KHO HÀNG (VÍ DỤ: HOODIE, TACTICAL, CARGO, ÁO KHOÁC)..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="flex-1 bg-transparent border-none text-xs font-mono text-white placeholder-zinc-500 focus:outline-none uppercase tracking-wide"
                autoFocus
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="text-[10px] font-mono text-zinc-500 hover:text-white"
                >
                  XÓA
                </button>
              )}
              <button
                onClick={() => {
                  setSearchBarOpen(false);
                  setSearchTerm('');
                }}
                className="p-1 text-zinc-500 hover:text-white"
                title="Đóng thanh tìm kiếm"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Mobile menu Drawer panel */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-backdrop"
          className="fixed inset-0 top-20 z-35 bg-black/95 backdrop-blur-md md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            id="mobile-navigation-links"
            className="bg-[#0D0D0D] border-b border-zinc-900 p-6 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="text-[9px] font-mono text-zinc-600 block tracking-[0.25em] mb-2 uppercase">
              BỘ CHỌN PHÂN KHU NỔI LOẠN
            </span>
            <div className="flex flex-col gap-4">
              {menuItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`flex items-center gap-3 py-3 px-4 font-montserrat text-sm tracking-[0.15em] font-black uppercase text-left transition-colors border-l-2 ${
                      activeTab === item.id
                        ? 'border-red-500 text-white bg-red-950/20'
                        : 'border-transparent text-zinc-400'
                    }`}
                  >
                    <Icon className="w-4 h-4 text-[#D62828]" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="border-t border-zinc-900 pt-5 space-y-4">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onCartOpen();
                }}
                className="w-full bg-[#161616] hover:bg-[#2A2A2A] text-white py-3 px-4 flex items-center justify-between font-mono text-xs uppercase"
              >
                <span>HỘP KHOÁ GIỎ ĐỒ BẢO MẬT</span>
                <span className="bg-[#D62828] text-white text-[10px] font-bold px-2.5 py-1">
                  ĐỒ: {cartCount}
                </span>
              </button>
              
              <div className="text-center font-mono text-[8px] text-zinc-700 leading-normal uppercase">
                SOUL RIOT CORPS © 2026<br />
                HỆ THỐNG HOẠT ĐỘNG TRONG VÙNG BẢO MẬT CRYPTO
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
