import React, { useState } from 'react';
import { X, ShieldCheck, Truck, RotateCcw, Flame, Check } from 'lucide-react';
import { Product } from '../types';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (p: Product, size: string, color: string) => void;
}

export default function QuickViewModal({ product, onClose, onAddToCart }: QuickViewModalProps) {
  if (!product) return null;

  const [size, setSize] = useState(product.sizes[0]);
  const [color, setColor] = useState(product.colors[0]);
  const [addedSuccess, setAddedSuccess] = useState(false);

  const handleAdd = () => {
    onAddToCart(product, size, color);
    setAddedSuccess(true);
    setTimeout(() => {
      setAddedSuccess(false);
    }, 2000);
  };

  return (
    <div
      id="quickview-overlay-parent"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        id="quickview-modal"
        className="relative w-full max-w-4xl bg-[#0D0D0D] border border-zinc-800 rounded-none overflow-hidden my-8 shadow-[0_0_80px_rgba(214,40,40,0.1)]"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2.5 bg-[#121212] hover:bg-zinc-800 border border-zinc-800 hover:border-red-500 rounded-none text-zinc-400 hover:text-white transition-all transform hover:rotate-90"
          title="Đóng bảng điều khiển chi tiết"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Left Column: Product Cinematic Image */}
          <div className="relative bg-[#161616] p-6 flex items-center justify-center border-b md:border-b-0 md:border-r border-zinc-900 aspect-square md:aspect-auto md:h-full">
            <img
              src={product.image}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center max-h-[480px] shadow-2xl transition-all duration-700"
            />
            {/* Small Drop details watermark */}
            <div className="absolute bottom-4 left-4 font-mono text-[8px] text-zinc-600 tracking-widest uppercase">
              MÃ ĐƯỜNG PHỐ // MÃ LƯU TRỮ: {product.id.toUpperCase()}
            </div>
          </div>

          {/* Right Column: E-commerce Configuration Interface */}
          <div className="p-6 md:p-8 space-y-6 max-h-[85vh] overflow-y-auto">
            {/* Header / Brand identity */}
            <div className="space-y-1.5">
              <span className="text-xs font-mono text-[#D62828] tracking-widest block uppercase font-bold">
                {product.collection}
              </span>
              <h2 className="text-2xl md:text-3xl font-anton font-black tracking-wider text-white uppercase sm:text-3xl leading-none">
                {product.name}
              </h2>
              <div className="flex items-baseline gap-3 pt-1">
                {product.sale && product.originalPrice ? (
                  <>
                    <span className="text-xl font-mono font-black text-white">${product.price}</span>
                    <span className="text-sm font-mono text-zinc-500 line-through">${product.originalPrice}</span>
                    <span className="bg-[#D62828] text-white text-[9px] font-bold px-2 py-0.5 font-montserrat tracking-tight">
                      TIẾT KIỆM {Math.round((1 - product.price / product.originalPrice) * 100)}%
                    </span>
                  </>
                ) : (
                  <span className="text-xl font-mono font-black text-white">${product.price}</span>
                )}
              </div>
            </div>

            {/* Description */}
            <p className="text-xs text-zinc-400 leading-relaxed font-sans border-t border-b border-zinc-900 py-3.5 italic">
              "{product.description}"
            </p>

            {/* Sizing selection HUD Layout */}
            <div className="space-y-3">
              <div className="flex justify-between items-center text-xs font-mono text-zinc-500">
                <span className="tracking-wider uppercase font-semibold">CHỌN NGAY KÍCH CỠ KHUNG SƯỜN</span>
                <span className="text-red-500 font-bold">{size}</span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {product.sizes.map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setSize(sz)}
                    className={`py-2.5 text-xs font-mono transition-all ${
                      size === sz
                        ? 'bg-[#F5F5F5] text-[#0D0D0D] font-black'
                        : 'bg-[#121212] hover:bg-zinc-800 text-zinc-300 border border-zinc-900'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Fabric / Color HUD Layout */}
            <div className="space-y-3">
              <div className="flex justify-between items-center text-xs font-mono text-[#F5F5F5]">
                <span className="tracking-wider text-zinc-500 font-semibold uppercase">ĐẶC TÍNH SẠO VẢI / MÀU</span>
                <span className="text-xs font-bold">{color.split('(')[0].trim()}</span>
              </div>
              <div className="flex gap-2">
                {product.colors.map((c) => (
                  <button
                    key={c}
                    onClick={() => setColor(c)}
                    className={`flex items-center gap-2 px-3.5 py-2 bg-[#121212] hover:bg-[#1D1D1D] text-[10px] font-mono border transition-all ${
                      color === c ? 'border-red-500 text-white' : 'border-zinc-950 text-zinc-400'
                    }`}
                  >
                    <span
                      className={`w-2.5 h-2.5 rounded-full ${
                        c.toLowerCase().includes('black') || c.toLowerCase().includes('đen')
                          ? 'bg-zinc-900'
                          : c.toLowerCase().includes('gray') || c.toLowerCase().includes('ashes') || c.toLowerCase().includes('xám')
                          ? 'bg-zinc-600'
                          : c.toLowerCase().includes('silver') || c.toLowerCase().includes('bạc')
                          ? 'bg-zinc-300'
                          : 'bg-[#D62828]'
                      }`}
                    />
                    {c.split('(')[0].trim().toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            {/* Technical Specifications Specs HUD */}
            <div className="p-3.5 bg-[#121212] border border-zinc-900 space-y-2">
              <h4 className="text-[10px] font-montserrat font-black tracking-wider text-zinc-500 uppercase">
                THÔNG SỐ KỸ THUẬT VẢI VÀ MATRÍX
              </h4>
              <div className="grid grid-cols-3 gap-3 text-[10px] font-mono">
                <div>
                  <span className="text-zinc-600 block">CHẤT LIỆU MÀNG</span>
                  <span className="text-zinc-300 font-bold">{product.specs.material}</span>
                </div>
                <div>
                  <span className="text-zinc-600 block">DÁNG PHỒNG</span>
                  <span className="text-zinc-300 font-bold">{product.specs.fit}</span>
                </div>
                <div>
                  <span className="text-zinc-600 block">TRỌNG LƯỢNG GSM</span>
                  <span className="text-zinc-300 font-bold">{product.specs.weight}</span>
                </div>
              </div>
            </div>

            {/* Premium Details Bullets */}
            <div className="space-y-2">
              <h4 className="text-[10px] font-montserrat font-black tracking-wider text-zinc-500 uppercase">
                MÔ TẢ THỦ CÔNG CHI TIẾT SẢN PHẨM
              </h4>
              <ul className="text-xs text-zinc-400 font-sans space-y-1.5 pl-4 list-disc marker:text-[#D62828]">
                {product.details.map((dt, idx) => (
                  <li key={idx} className="leading-relaxed text-left">
                    {dt}
                  </li>
                ))}
              </ul>
            </div>

            {/* Security Assurances Grid */}
            <div className="grid grid-cols-3 gap-2 border-t border-zinc-900 pt-4 text-center">
              <div className="flex flex-col items-center p-2 bg-[#121212]/50">
                <ShieldCheck className="w-4 h-4 text-emerald-500 mb-1" />
                <span className="text-[9px] font-mono text-zinc-400 font-bold uppercase leading-none">BẢO CHỨNG</span>
                <span className="text-[7px] text-zinc-600 font-mono mt-0.5">CHÍNH HÃNG 100%</span>
              </div>
              <div className="flex flex-col items-center p-2 bg-[#121212]/50">
                <Truck className="w-4 h-4 text-cyan-400 mb-1" />
                <span className="text-[9px] font-mono text-zinc-400 font-bold uppercase leading-none">HẢO TỐC COURIER</span>
                <span className="text-[7px] text-zinc-600 font-mono mt-0.5">2-4 NGÀY TOÀN CẦU</span>
              </div>
              <div className="flex flex-col items-center p-2 bg-[#121212]/50">
                <RotateCcw className="w-4 h-4 text-orange-400 mb-1" />
                <span className="text-[9px] font-mono text-zinc-400 font-bold uppercase leading-none">ĐỔI TRẢ AN TOÀN</span>
                <span className="text-[7px] text-zinc-600 font-mono mt-0.5">TRONG VÒNG 14 NGÀY</span>
              </div>
            </div>

            {/* Drop Action and Stock Alarm Indicator */}
            <div className="space-y-3.5 pt-2">
              {product.stockQty <= 5 && (
                <div className="flex items-center gap-1.5 text-xs font-mono text-red-400 bg-red-950/20 border border-red-900/30 p-2.5">
                  <Flame className="w-4 h-4 text-[#D62828] fill-[#D62828] animate-bounce" />
                  <span>
                    MỨC BÁO ĐỘNG GIỚI HẠN: CHỈ CÒN <b className="font-bold underline text-white">{product.stockQty} BẢN</b> SECURED TRONG KHO HÃNG.
                  </span>
                </div>
              )}

              <button
                onClick={handleAdd}
                className={`w-full font-bebas text-lg tracking-widest py-4 transition-all uppercase flex items-center justify-center gap-2 rounded-none border ${
                  addedSuccess
                    ? 'bg-emerald-600 border-transparent text-white'
                    : 'bg-[#D62828] hover:bg-black text-white hover:border-[#D62828]'
                }`}
              >
                {addedSuccess ? (
                  <>
                    <Check className="w-5 h-5 animate-ping" />
                    ĐÃ KHÓA GIỮ TRONG GIỎ HÀNG
                  </>
                ) : (
                  <>
                    AN TÂM ĐẶT MUA CHIẾC ĐỘC QUYỀN NÀY
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
