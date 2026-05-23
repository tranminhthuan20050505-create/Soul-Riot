import React, { useState } from 'react';
import { X, Plus, Minus, Trash2, Ticket, Lock, ShoppingBag, Terminal } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQty: (id: string, newQty: number) => void;
  onRemoveItem: (id: string) => void;
  onCheckoutTrigger: () => void;
  promoDiscount: number; // percentage (0 to 100)
  onApplyPromo: (code: string) => boolean;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQty,
  onRemoveItem,
  onCheckoutTrigger,
  promoDiscount,
  onApplyPromo
}: CartDrawerProps) {
  const [coupon, setCoupon] = useState('');
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState(false);

  if (!isOpen) return null;

  const rawSubtotal = cartItems.reduce((acc, current) => acc + current.product.price * current.quantity, 0);
  const discountValue = (rawSubtotal * promoDiscount) / 100;
  const totalAmount = Math.max(0, rawSubtotal - discountValue);

  const handleCouponSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPromoError('');
    setPromoSuccess(false);
    
    if (!coupon.trim()) return;

    const validated = onApplyPromo(coupon);
    if (validated) {
      setPromoSuccess(true);
    } else {
      setPromoError('MÃ GIẢI MÃ KHÔNG CHÍNH XÁC. VUI LÒNG KHỞI TẠO LẠI.');
    }
  };

  const getCategoryLabel = (cat: string) => {
    switch (cat) {
      case 'Hoodies': return 'ÁO HOODIE';
      case 'Outerwear': return 'ÁO KHOÁC/THUN';
      case 'Pants': return 'QUẦN TRANG BỊ';
      case 'Accessories': return 'PHỤ KIỆN';
      default: return cat.toUpperCase();
    }
  };

  return (
    <div
      id="cart-drawer-parent-backdrop"
      className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        id="cart-drawer-container"
        className="w-full max-w-md h-full bg-[#0D0D0D] border-l border-zinc-900 shadow-[0_0_80px_rgba(0,0,0,0.9)] flex flex-col overflow-hidden"
      >
        {/* Drawer Header */}
        <div className="p-4 border-b border-zinc-900 bg-[#121212] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#D62828]" />
            <span className="font-anton text-xl tracking-widest text-[#F5F5F5] uppercase">
              GIỎ ĐỒ BẢO MẬT CỦA BẠN
            </span>
            <span className="bg-[#D62828] text-white text-[10px] font-mono px-2 py-0.5 rounded-full font-bold">
              {cartItems.reduce((sum, item) => sum + item.quantity, 0)}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-none text-zinc-400 hover:text-white transition-all hover:rotate-90"
            title="Quay lại cửa hàng"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Promo Code Notification */}
        <div className="px-4 py-2 bg-red-950/15 border-b border-red-900/30 text-[10px] text-red-400 font-mono tracking-wider flex items-center gap-2">
          <Terminal className="w-3.5 h-3.5 flex-shrink-0 animate-pulse text-red-500" />
          <span>SỬ DỤNG MẬT MÃ BẢO MẬT <b className="text-white hover:underline cursor-pointer" onClick={() => setCoupon('RIOT10')}>'RIOT10'</b> ĐỂ ĐƯỢC GIẢM NGAY 10% GIÁ TRỊ ĐƠN HÀNG.</span>
        </div>

        {/* Cart Item Scrolling list */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center p-8 text-center space-y-4">
              <ShoppingBag className="w-16 h-16 text-zinc-800 stroke-[1]" />
              <div className="space-y-1">
                <h4 className="font-montserrat font-black text-sm tracking-widest uppercase text-white">
                  GIỎ HÀNG ĐANG TRỐNG
                </h4>
                <p className="text-xs text-zinc-500 max-w-xs font-sans leading-relaxed">
                  Bạn chưa sở hữu sản phẩm độc quyền nào từ đợt mở bán này cả. Hãy tìm kiếm trang bị đường phố của bạn để bộc lộ cá tính ngay.
                </p>
              </div>
              <button
                onClick={onClose}
                className="mt-2 bg-[#F5F5F5] hover:bg-white text-[#0D0D0D] font-bebas text-sm tracking-wider py-2.5 px-6"
              >
                KHÁM PHÁ KHO ĐỒ NGAY
              </button>
            </div>
          ) : (
            cartItems.map((item) => (
              <div
                key={item.id}
                className="flex gap-3.5 p-3.5 bg-[#121212] border border-zinc-950 hover:border-zinc-900 transition-all duration-300 relative group"
              >
                {/* Micro removal click */}
                <button
                  onClick={() => onRemoveItem(item.id)}
                  className="absolute top-2 right-2 p-1 text-zinc-600 hover:text-red-500 transition-colors"
                  title="Xóa khỏi giỏ đồ"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>

                {/* Product thumbnail */}
                <div className="w-20 h-20 bg-[#191919] overflow-hidden flex-shrink-0 border border-zinc-900">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Configurations */}
                <div className="flex-1 flex flex-col justify-between">
                  <div className="space-y-0.5 pr-4">
                    <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest leading-none block">
                      {getCategoryLabel(item.product.category)}
                    </span>
                    <h4 className="text-xs font-montserrat font-black text-white uppercase tracking-wide truncate max-w-[180px]">
                      {item.product.name}
                    </h4>
                    <div className="flex items-center gap-2 text-[9px] font-mono text-zinc-400">
                      <span>SIZE: <strong className="text-red-500 font-bold">{item.selectedSize}</strong></span>
                      <span className="text-zinc-700">|</span>
                      <span>MÀU: <strong className="text-zinc-300 font-medium">{item.selectedColor.split('(')[0].trim()}</strong></span>
                    </div>
                  </div>

                  {/* Quantity and Price */}
                  <div className="flex items-center justify-between mt-2">
                    {/* Minimal interactive quantity adjuster */}
                    <div className="flex items-center bg-[#181818] border border-zinc-900 rounded-none overflow-hidden h-7">
                      <button
                        onClick={() => onUpdateQty(item.id, item.quantity - 1)}
                        className="px-2 py-0.5 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors h-full flex items-center"
                        title="Giảm lượng mua"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-mono text-white px-2.5 font-bold">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                        className="px-2 py-0.5 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors h-full flex items-center"
                        title="Tăng lượng mua"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    {/* Pricing */}
                    <span className="text-xs font-mono font-bold text-white">
                      ${item.product.price * item.quantity}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Drawer Footer Calculator */}
        {cartItems.length > 0 && (
          <div className="p-4 border-t border-zinc-900 bg-[#121212] space-y-4">
            {/* Secures Promo input */}
            <form onSubmit={handleCouponSubmit} className="flex gap-2">
              <div className="relative flex-1">
                <input
                  type="text"
                  placeholder="GIẢI MÃ MẬT MÃ GIẢM GIÁ"
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-[#0D0D0D] border border-zinc-800 text-white placeholder-zinc-500 focus:outline-none focus:border-red-500 font-mono tracking-widest uppercase"
                />
                <Ticket className="absolute right-3 top-2.5 w-3.5 h-3.5 text-zinc-500" />
              </div>
              <button
                type="submit"
                className="px-4.5 bg-[#1F1F1F] hover:bg-red-500 text-white text-xs font-mono tracking-widest transition-colors font-bold uppercase"
              >
                ÁP DỤNG
              </button>
            </form>

            {promoError && (
              <p className="text-[9px] font-mono text-red-500 tracking-wider">
                ● {promoError}
              </p>
            )}
            {promoSuccess && (
              <p className="text-[9px] font-mono text-emerald-500 tracking-wider">
                ● MẬT MÃ GIẢM GIÁ CHÍNH XÁC: ĐÃ ÁP DỤNG KHẤU TRỪ 10% TRÊN ĐƠN HÀNG.
              </p>
            )}

            {/* Calculations summaries */}
            <div className="space-y-1.5 pt-1.5 border-t border-zinc-950 font-mono text-xs">
              <div className="flex justify-between text-zinc-500">
                <span>GIÁ TRỊ TẠM TÍNH KHO ĐỒ</span>
                <span className="text-white">${rawSubtotal}</span>
              </div>
              {promoDiscount > 0 && (
                <div className="flex justify-between text-emerald-500 font-medium">
                  <span>ƯU ĐÃI ĐÃ KHẤU TRỪ ({promoDiscount}%)</span>
                  <span>-${discountValue}</span>
                </div>
              )}
              <div className="flex justify-between text-zinc-500">
                <span>TỐC ĐỘ VẬN CHUYỂN KHÔNG VẬN</span>
                <span className="text-white uppercase font-bold text-[10px] bg-red-950/40 text-[#D62828] px-2.5 py-0.5">
                  MIỄN PHÍ DHL EXPRESS KHÔNG VẬN
                </span>
              </div>
              <div className="flex justify-between border-t border-zinc-900 pt-2.5 text-white font-black font-montserrat tracking-wider">
                <span>TỔNG KHẤU TRỪ DỰ TRÙ</span>
                <span className="text-[#F5F5F5] font-mono font-black text-sm">${totalAmount}</span>
              </div>
            </div>

            {/* Core Action CTA */}
            <div className="space-y-2 pt-2">
              <button
                onClick={onCheckoutTrigger}
                className="w-full bg-[#D62828] hover:bg-[#F5F5F5] text-white hover:text-[#0D0D0D] font-bebas text-lg tracking-widest py-3.5 transition-all uppercase flex items-center justify-center gap-2 rounded-none"
              >
                <Lock className="w-4 h-4 animate-pulse" />
                TIẾN HÀNH THANH TOÁN AN TOÀN
              </button>
              <button
                onClick={onClose}
                className="w-full text-center text-[10px] font-mono text-zinc-500 hover:text-white transition-colors py-1 hover:underline uppercase"
              >
                TIẾP TỤC TÌM KIẾM CÁC THIẾT KẾ ĐỘC QUYỀN KHÁC
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
