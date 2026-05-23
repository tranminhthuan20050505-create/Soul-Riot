import React, { useState } from 'react';
import { X, ShieldCheck, CreditCard, ChevronRight, Check, Package, Sparkles } from 'lucide-react';
import { CartItem, CheckoutState } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  promoDiscount: number;
  onClearCart: () => void;
}

export default function CheckoutModal({
  isOpen,
  onClose,
  cartItems,
  promoDiscount,
  onClearCart
}: CheckoutModalProps) {
  if (!isOpen) return null;

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1); // 1: Shipping, 2: Payment, 3: Processing, 4: Confirmed
  const [form, setForm] = useState<CheckoutState>({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    paymentMethod: 'card',
    cardNumber: '',
    cardExpiry: '',
    cardCvc: '',
    cryptoWallet: '0xSOUL_RIOT_MAINNET_DROP001_DEPOSIT_40592',
    discountCode: promoDiscount > 0 ? 'RIOT10' : ''
  });

  const [validationError, setValidationError] = useState('');

  const rawSubtotal = cartItems.reduce((acc, current) => acc + current.product.price * current.quantity, 0);
  const discountValue = (rawSubtotal * promoDiscount) / 100;
  const totalAmount = Math.max(0, rawSubtotal - discountValue);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
    setValidationError('');
  };

  const handleProceedToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName || !form.email || !form.phone || !form.address || !form.city || !form.postalCode) {
      setValidationError('VUI LÒNG CUNG CẤP TỌA ĐỘ VẬN CHUYỂN ĐẦY ĐỦ ĐỂ CHÚNG TÔI GIAO TRANG BỊ CHÍNH XÁC.');
      return;
    }
    setStep(2);
  };

  const handleProcessCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.paymentMethod === 'card') {
      if (!form.cardNumber || !form.cardExpiry || !form.cardCvc) {
        setValidationError('THÔNG TIN LIÊN HOÀN CỔNG THẺ BẢO MẬT CHƯA ĐƯỢC ĐIỀN ĐỦ.');
        return;
      }
    }
    
    setValidationError('');
    setStep(3);
    
    setTimeout(() => {
      setStep(4);
      onClearCart();
    }, 2200);
  };

  const randomTxId = `TX-RIOT-${Math.floor(Math.random() * 89999 + 10000)}-${new Date().getFullYear()}`;

  return (
    <div
      id="checkout-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md overflow-y-auto"
    >
      <div
        id="checkout-modal"
        className="relative w-full max-w-2xl bg-[#0D0D0D] border border-zinc-800 p-6 md:p-8 rounded-none shadow-[0_0_80px_rgba(214,40,40,0.1)] focus:outline-none"
      >
        {/* Header navigation header indicator */}
        {step !== 4 && (
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-zinc-950 hover:bg-zinc-800 border border-zinc-900 hover:border-red-500 rounded-none text-zinc-400 hover:text-white transition-colors"
            title="Đóng phiên thanh toán bảo mật"
          >
            <X className="w-4 h-4" />
          </button>
        )}

        {/* Progress Tracker Steps HUD */}
        {step !== 4 && (
          <div className="flex items-center justify-center gap-3 mb-8 select-none">
            <div className="flex items-center gap-2">
              <span
                className={`w-6 h-6 rounded-full flex items-center justify-center font-mono text-xs border ${
                  step >= 1
                    ? 'bg-[#D62828] border-transparent text-white font-bold'
                    : 'border-zinc-800 text-zinc-500'
                }`}
              >
                1
              </span>
              <span className={`text-[10px] font-mono tracking-widest ${step >= 1 ? 'text-white font-bold' : 'text-zinc-600'}`}>
                GIAO HÀNG
              </span>
            </div>
            <ChevronRight className="w-3.5 h-3.5 text-zinc-800" />
            <div className="flex items-center gap-2">
              <span
                className={`w-6 h-6 rounded-full flex items-center justify-center font-mono text-xs border ${
                  step >= 2
                    ? 'bg-[#D62828] border-transparent text-white font-bold'
                    : 'border-zinc-800 text-zinc-500'
                }`}
              >
                2
              </span>
              <span className={`text-[10px] font-mono tracking-widest ${step >= 2 ? 'text-white font-bold' : 'text-zinc-600'}`}>
                THANH TOÁN
              </span>
            </div>
            <ChevronRight className="w-3.5 h-3.5 text-zinc-800" />
            <div className="flex items-center gap-2">
              <span
                className={`w-6 h-6 rounded-full flex items-center justify-center font-mono text-xs border ${
                  step >= 3
                    ? 'bg-[#D62828] border-transparent text-white font-bold'
                    : 'border-zinc-800 text-zinc-500'
                }`}
              >
                3
              </span>
              <span className={`text-[10px] font-mono tracking-widest ${step >= 3 ? 'text-white font-bold' : 'text-zinc-600'}`}>
                ĐỐI SOÁT
              </span>
            </div>
          </div>
        )}

        {/* Step 1: Shipping Coordinates form */}
        {step === 1 && (
          <form onSubmit={handleProceedToPayment} className="space-y-6">
            <div className="space-y-1">
              <h3 className="text-lg font-bebas tracking-wide text-white uppercase">
                THÔNG TIN VẬN CHUYỂN TOÀN CẦU TỐC HÀNH
              </h3>
              <p className="text-xs text-zinc-500">
                Cung cấp hệ thông tọa độ nhận hàng chính xác của bạn. Mọi sản phẩm được vận chuyển ưu tiên bằng hàng không qua đối tác DHL Express.
              </p>
            </div>

            {validationError && (
              <div className="p-3 bg-red-950/25 border border-red-900/30 text-[10px] font-mono text-red-400 tracking-wider text-left">
                ● {validationError}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
              <div className="space-y-1.5">
                <label className="text-[10px] font-mono text-zinc-500 tracking-wider block uppercase">
                  HỌ TÊN KHÁCH HÀNG (VIẾT KHÔNG DẤU HOẶC SƠ KHỞI)
                </label>
                <input
                  type="text"
                  name="fullName"
                  required
                  value={form.fullName}
                  onChange={handleInputChange}
                  placeholder="Ví dụ: Tran Minh Thuan"
                  className="w-full px-4.5 py-3 bg-[#111] border border-zinc-900 focus:outline-none focus:border-red-500 text-[#F5F5F5] font-mono text-xs"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-mono text-zinc-500 tracking-wider block uppercase">
                  ĐỊA CHỈ EMAIL BẢO MẬT NHẬN HOÁ ĐƠN
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={form.email}
                  onChange={handleInputChange}
                  placeholder="thuan-tran@realm-corp.vn"
                  className="w-full px-4.5 py-3 bg-[#111] border border-zinc-900 focus:outline-none focus:border-red-500 text-[#F5F5F5] font-mono text-xs"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-mono text-zinc-500 tracking-wider block uppercase">
                  ĐƯỜNG DÂY NÓNG ĐIỆN THOẠI NHẬN HÀNG
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={form.phone}
                  onChange={handleInputChange}
                  placeholder="Ví dụ: 0795 281 299"
                  className="w-full px-4.5 py-3 bg-[#111] border border-zinc-900 focus:outline-none focus:border-red-500 text-[#F5F5F5] font-mono text-xs"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-mono text-zinc-500 tracking-wider block uppercase">
                  MÃ BƯU CHÍNH (ZIP CODE / POSTAL CODE)
                </label>
                <input
                  type="text"
                  name="postalCode"
                  required
                  value={form.postalCode}
                  onChange={handleInputChange}
                  placeholder="700000"
                  className="w-full px-4.5 py-3 bg-[#111] border border-zinc-900 focus:outline-none focus:border-red-500 text-[#F5F5F5] font-mono text-xs"
                />
              </div>

              <div className="space-y-1.5 md:col-span-2">
                <label className="text-[10px] font-mono text-zinc-500 tracking-wider block uppercase">
                  TỌA ĐỘ ĐỊA CHỈ GIAO HÀNG CHI TIẾT
                </label>
                <input
                  type="text"
                  name="address"
                  required
                  value={form.address}
                  onChange={handleInputChange}
                  placeholder="Số nhà, Đường, Quận/Huyện"
                  className="w-full px-4.5 py-3 bg-[#111] border border-zinc-900 focus:outline-none focus:border-red-500 text-[#F5F5F5] font-mono text-xs"
                />
              </div>

              <div className="space-y-1.5 md:col-span-2">
                <label className="text-[10px] font-mono text-zinc-500 tracking-wider block uppercase">
                  TỈNH / THÀNH PHỐ
                </label>
                <input
                  type="text"
                  name="city"
                  required
                  value={form.city}
                  onChange={handleInputChange}
                  placeholder="Ví dụ: TP. Hồ Chí Minh / Hà Nội"
                  className="w-full px-4.5 py-3 bg-[#111] border border-zinc-900 focus:outline-none focus:border-red-500 text-[#F5F5F5] font-mono text-xs"
                />
              </div>
            </div>

            {/* Calculations preview */}
            <div className="p-4 bg-[#121212] flex justify-between items-center text-xs font-mono border border-zinc-900">
              <span className="text-zinc-500">TRANG BỊ ĐANG KHÓA: {cartItems.length} SẢN PHẨM</span>
              <span className="text-white">DỰ TOÁN PHẢI THANH TOÁN: <b className="font-extrabold text-white text-sm">${totalAmount}</b></span>
            </div>

            <button
              type="submit"
              className="w-full bg-[#D62828] hover:bg-white text-white hover:text-black font-bebas text-lg tracking-widest py-3.5 transition-all uppercase flex items-center justify-center gap-1.5"
            >
              TIẾN HÀNH CHỌN PHƯƠNG THỨC THANH TOÁN
              <ChevronRight className="w-5 h-5" />
            </button>
          </form>
        )}

        {/* Step 2: Payment options Selection */}
        {step === 2 && (
          <form onSubmit={handleProcessCheckout} className="space-y-6">
            <div className="space-y-1">
              <h3 className="text-lg font-bebas tracking-wide text-white uppercase">
                CỔNG THANH TOÁN MÃ HOÁ AN TOÀN
              </h3>
              <p className="text-xs text-zinc-500">
                Vui lòng liên hành các cổng thanh toán hợp lệ. Tất cả các tuyến ngân hàng đều áp dụng tiêu chuẩn mã hóa quân sự nghiêm ngặt nhất.
              </p>
            </div>

            {validationError && (
              <div className="p-3 bg-red-950/25 border border-red-900/30 text-[10px] font-mono text-red-400 tracking-wider text-left">
                ● {validationError}
              </div>
            )}

            {/* Selector HUD tabs */}
            <div className="grid grid-cols-4 gap-2 border-b border-zinc-900 pb-4">
              {[
                { id: 'card', name: 'THẺ TÍN DỤNG' },
                { id: 'crypto', name: 'TIỀN ETH' },
                { id: 'applepay', name: 'APPLE PAY' },
                { id: 'cybercard', name: 'CYBER CARD' }
              ].map((pM) => (
                <button
                  type="button"
                  key={pM.id}
                  onClick={() => {
                    setForm({ ...form, paymentMethod: pM.id as any });
                    setValidationError('');
                  }}
                  className={`py-2 text-[10px] font-mono transition-all text-center rounded-none font-bold ${
                    form.paymentMethod === pM.id
                      ? 'bg-red-950/40 border border-[#D62828] text-white'
                      : 'bg-[#111] hover:bg-zinc-800 text-zinc-500 border border-transparent'
                  }`}
                >
                  {pM.name}
                </button>
              ))}
            </div>

            {/* Multi-Gate UI */}
            {form.paymentMethod === 'card' && (
              <div className="space-y-4 text-left">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono text-zinc-500 tracking-wider block uppercase">
                    SỐ THẺ TÍN DỤNG (KIM LOẠI HOẶC TIÊU CHUẨN)
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      name="cardNumber"
                      required
                      value={form.cardNumber}
                      onChange={handleInputChange}
                      placeholder="4000 1234 5678 9010"
                      maxLength={19}
                      className="w-full px-4.5 py-3 bg-[#111] border border-zinc-900 focus:outline-none focus:border-red-500 text-[#F5F5F5] font-mono text-xs pr-12"
                    />
                    <CreditCard className="absolute right-4.5 top-3 w-5 h-5 text-zinc-600" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono text-zinc-500 tracking-wider block uppercase">
                      HẠN SỬ DỤNG (THÁNG/NĂM)
                    </label>
                    <input
                      type="text"
                      name="cardExpiry"
                      required
                      value={form.cardExpiry}
                      onChange={handleInputChange}
                      placeholder="MM/YY"
                      maxLength={5}
                      className="w-full px-4.5 py-3 bg-[#111] border border-zinc-900 focus:outline-none focus:border-red-500 text-[#F5F5F5] font-mono text-xs"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono text-zinc-500 tracking-wider block uppercase">
                      MÃ BẢO MẬT CVC / CVV
                    </label>
                    <input
                      type="password"
                      name="cardCvc"
                      required
                      value={form.cardCvc}
                      onChange={handleInputChange}
                      placeholder="***"
                      maxLength={4}
                      className="w-full px-4.5 py-3 bg-[#111] border border-zinc-900 focus:outline-none focus:border-red-500 text-[#F5F5F5] font-mono text-xs"
                    />
                  </div>
                </div>
              </div>
            )}

            {form.paymentMethod === 'crypto' && (
              <div className="space-y-4 p-4.5 bg-zinc-950 border border-zinc-900 text-left">
                <div className="space-y-1 leading-normal">
                  <span className="text-[10px] font-mono text-emerald-500 font-extrabold uppercase">
                    CỔNG REBEL CRYPTO ĐÃ MỞ KHÓA
                  </span>
                  <p className="text-[11px] text-zinc-400">
                    Sắp xếp giao dịch tức thì qua mạng lưới Ethereum. Xin hãy chuyển số lượng token tương đương <b className="text-white">${totalAmount}</b> tới kho ký gửi tự động của chúng tôi:
                  </p>
                </div>
                <div className="p-3 bg-[#0D0D0D] border border-zinc-800 text-xs text-zinc-300 font-mono flex items-center justify-between select-all leading-relaxed whitespace-pre-wrap break-all">
                  <span>{form.cryptoWallet}</span>
                </div>
                <div className="text-[9px] text-[#D62828] font-mono">
                  ● HỆ THỐNG XÁC MINH SẼ TỰ ĐỘNG QUÉT DANH GIA SỔ CÁI BLOCkCHAIN ĐỂ THÔNG HOÀN NGAY KHI ĐH ĐƯỢC BẤM NỘP.
                </div>
              </div>
            )}

            {form.paymentMethod === 'applepay' && (
              <div className="p-8 text-center bg-zinc-950 border border-dashed border-zinc-900 space-y-3">
                <span className="text-xl font-bold font-montserrat tracking-tight text-white inline-block">
                   Express Apple Pay Secure
                </span>
                <p className="text-xs text-zinc-500 max-w-sm mx-auto">
                  Đang tự động tương tác trực tiếp với ví iCloud và chứng chỉ sinh lý học thiết bị bảo mật của bạn. Sẽ không có lịch sử mua bị ghi vết bởi các bên theo dõi ngoài.
                </p>
                <div className="font-mono text-[9px] text-emerald-500">SẴN SÀNG CHO XÁC THỰC VÂN TAY/FACEID</div>
              </div>
            )}

            {form.paymentMethod === 'cybercard' && (
              <div className="p-8 text-center bg-zinc-950 border border-red-950 space-y-3 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 bg-red-900/10 rounded-full blur-xl pointer-events-none" />
                <span className="text-xl font-black font-bebas tracking-widest text-[#D62828] inline-block animate-pulse">
                  TỬ THẦN THẺ CYBER-OUTLAW KHỞI CHẠY
                </span>
                <p className="text-xs text-zinc-400 max-w-xs mx-auto leading-relaxed">
                  Cơ chế thanh toán phi tập trung ẩn danh của ma trận đường phố ngầm. Trừ trực tiếp token của bạn mà không lộ danh tính.
                </p>
                <div className="font-mono text-[10px] text-zinc-500">KÊNH ĐỐI LƯU MA TRẬN ẨN DANH: SẴN SÀNG</div>
              </div>
            )}

            {/* Summarizer totals */}
            <div className="p-4 bg-[#121212] flex justify-between items-center text-xs font-mono border border-zinc-900 leading-normal text-left">
              <div>
                <span className="text-zinc-500 block text-[9px]">KHÁCH HÀNG NIÊM NIÊM PHONG</span>
                <span className="text-zinc-300 font-bold">{form.fullName}</span>
              </div>
              <div className="text-right">
                <span className="text-zinc-500 block text-[9px]">TỔNG TIỀN PHẢI THANH TOÁN</span>
                <span className="text-white font-extrabold text-[#D62828] text-sm">${totalAmount}</span>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-6 py-3.5 bg-zinc-950 hover:bg-[#1D1D1D] border border-zinc-800 text-zinc-400 hover:text-white font-bebas text-sm tracking-wider transition-colors"
              >
                QUAY LẠI
              </button>
              <button
                type="submit"
                className="flex-1 bg-[#D62828] hover:bg-white text-white hover:text-[#0D0D0D] font-bebas text-lg tracking-widest py-3.5 transition-all uppercase flex items-center justify-center gap-1.5"
              >
                KHỞI ĐỘNG NIÊM PHONG ĐƠN GIAO
              </button>
            </div>
          </form>
        )}

        {/* Step 3: Dispatch simulator */}
        {step === 3 && (
          <div className="py-16 text-center space-y-6 flex flex-col items-center">
            {/* Loading circular layout */}
            <div className="relative w-16 h-16 flex items-center justify-center">
              <span className="absolute inset-0 rounded-full border-4 border-zinc-900" />
              <span className="absolute inset-0 rounded-full border-4 border-transparent border-t-[#D62828] animate-spin" />
              <Package className="w-6 h-6 text-zinc-300" />
            </div>

            <div className="space-y-2">
              <span className="font-mono text-[#D62828] text-[10px] tracking-widest uppercase block animate-pulse">
                ĐANG MÃ HOÁ TIẾN TRÌNH GIAO DỊCH CHỨNG THƯ...
              </span>
              <h3 className="font-anton text-xl tracking-wider text-white uppercase sm:text-2xl">
                KÝ KẾT ĐƠN VẬN CHUYỂN HOÀN KHÔNG COURIER
              </h3>
              <p className="text-xs text-zinc-500 max-w-sm mx-auto leading-relaxed">
                Đang thiết lập cổng tín dụng an toàn, kiểm chứng lượng sản phẩm tồn kho và dán tem niêm phong vật lý cho thiết kế của bạn. Xin vui lòng không đóng trình duyệt.
              </p>
            </div>
          </div>
        )}

        {/* Step 4: Finished Confirmation receipt */}
        {step === 4 && (
          <div className="text-center py-6 space-y-8 flex flex-col items-center">
            {/* Glowing success seal */}
            <div className="w-16 h-16 bg-emerald-600 rounded-full flex items-center justify-center text-white font-bold text-2xl shadow-[0_0_40px_rgba(16,185,129,0.3)] animate-bounce">
              <Check className="w-8 h-8 stroke-[3.5]" />
            </div>

            <div className="space-y-2 max-w-md mx-auto">
              <div className="flex items-center justify-center gap-2">
                <span className="flex items-center gap-1 px-2.5 py-0.5 bg-emerald-950/40 border border-emerald-900 text-emerald-400 text-[9px] font-mono tracking-wider font-semibold uppercase">
                  <Sparkles className="w-3 h-3 fill-emerald-400" />
                  ĐÃ XÁC NHẬN SẢN PHẨM KHÓA TRỮ
                </span>
                <span className="font-mono text-zinc-650 text-[9px]">CHỨNG CHỈ BẢO MẬT THỜI GIAN THỰC ĐÃ ĐƯỢC DUYỆT</span>
              </div>
              <h3 className="font-anton text-2xl md:text-3xl tracking-wider text-[#F5F5F5] uppercase leading-none">
                GIAO DỊCH HOÀN TẤT. KHO ĐỒ ĐÃ KHÓA SỰ KIỆN.
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed font-sans mt-2">
                Mã định danh khách hàng của bạn đã đăng ký thành công trên sơ đồ toàn cầu. Vận đơn hàng không đã đóng mộc đỏ niêm phong. Toàn bộ quần áo thủ công của bạn sẽ được gửi hỏa tốc DHL Express bằng chuyến bay ngày mai từ bộ phận Paris/Tokyo.
              </p>
            </div>

            {/* Receipt Summary HUD */}
            <div className="w-full max-w-md p-4 bg-[#121212] border border-zinc-900 rounded-none text-left space-y-3 font-mono text-xs">
              <span className="text-[10px] text-zinc-500 uppercase block font-black border-b border-zinc-950 pb-2">
                BIÊN LAI PROTOCOL BẢO MẬT ĐỘC QUYỀN
              </span>
              
              <div className="flex justify-between">
                <span className="text-zinc-650">MÃ KHỐI GIAO DỊCH BLOCK ID</span>
                <span className="text-white font-bold">{randomTxId}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-zinc-650">KHÁCH HÀNG THƯƠNG HIỆU</span>
                <span className="text-white font-bold truncate max-w-[200px]">{form.fullName}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-zinc-650">ĐỊA PHƯƠNG NHẬN HÀNG</span>
                <span className="text-white font-bold truncate max-w-[200px]">{form.city}, VIỆT NAM TRACE</span>
              </div>

              <div className="flex justify-between border-t border-zinc-950 pt-2 text-[#D62828] font-bold">
                <span>TỔNG TIỀN ĐÃ KHẤU TRỪ</span>
                <span>${totalAmount}</span>
              </div>
            </div>

            <div className="py-2.5 bg-red-950/20 border border-red-900/30 w-full max-w-md text-center text-[10px] text-red-400 font-mono tracking-wide px-4 leading-normal">
              ● BẢO MẬT PHÒNG THỦ: MÃ VẬN ĐƠN THEO DÕI DHL ĐÃ ĐƯỢC CHUYỂN TIẾP TRỰC TIẾP ĐẾN HÒM THƯ CỦA BẠN: <b>{form.email}</b>.
            </div>

            <button
              onClick={() => {
                onClose();
                setStep(1); // Reset step back
              }}
              className="w-full max-w-md bg-[#F5F5F5] hover:bg-white text-[#0D0D0D] font-bebas text-lg tracking-widest py-3.5 transition-all uppercase"
            >
              TIẾP TỤC KHÁM PHÁ CÁC DROP SẢN PHẨM KHÁC
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
