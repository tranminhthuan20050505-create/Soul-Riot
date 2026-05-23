import React, { useState } from 'react';
import { ShoppingCart, Eye, Sparkles, Flame } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  key?: string | number;
  product: Product;
  onQuickView: (product: Product) => void;
  onAddToCart: (p: Product, size: string, color: string) => void;
}

export default function ProductCard({ product, onQuickView, onAddToCart }: ProductCardProps) {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);

  // Translate category keys for clean visual presentation
  const getCategoryLabel = (cat: string) => {
    switch (cat) {
      case 'Hoodies': return 'ÁO HOODIE';
      case 'Outerwear': return 'ÁO KHOÁC/THUN';
      case 'Pants': return 'QUẦN TÚI HỘP';
      case 'Accessories': return 'PHỤ KIỆN';
      default: return cat.toUpperCase();
    }
  };

  return (
    <div
      id={`product-card-${product.id}`}
      className="group relative bg-[#121212] border border-zinc-900 rounded-none overflow-hidden transition-all duration-500 hover:border-zinc-800 hover:shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
    >
      {/* Visual Header Flags */}
      <div className="absolute top-3.5 left-3.5 z-10 flex flex-col gap-1.5 pointer-events-none">
        {product.isNew && (
          <span className="flex items-center gap-1.5 px-3 py-1 bg-[#F5F5F5] text-[#0D0D0D] text-[9px] font-black font-montserrat tracking-widest uppercase">
            <Sparkles className="w-2.5 h-2.5 fill-[#0D0D0D]" />
            DROP MỚI
          </span>
        )}
        {product.sale && (
          <span className="flex items-center gap-1.5 px-3 py-1 bg-[#D62828] text-white text-[9px] font-black font-montserrat tracking-widest uppercase animate-pulse">
            GIẢM GIÁ
          </span>
        )}
        {product.stockQty <= 5 && (
          <span className="flex items-center gap-1 px-2.5 py-0.5 bg-yellow-600/20 border border-yellow-600/40 text-yellow-500 text-[8px] font-mono tracking-wider items-center">
            <Flame className="w-3.5 h-3.5 fill-yellow-500 mr-0.5 animate-bounce" />
            CHỈ CÒN {product.stockQty} CHIẾC
          </span>
        )}
      </div>

      <div className="absolute top-3.5 right-3.5 z-10 flex pointer-events-none">
        <span className="text-[9px] font-mono text-zinc-500 bg-[#0D0D0D]/60 backdrop-blur-md px-2 py-0.5 tracking-tighter">
          {product.collection.split('—')[1] || product.collection}
        </span>
      </div>

      {/* Product Image Stack */}
      <div className="relative aspect-square w-full bg-[#161616] overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center transition-transform duration-[1200ms] ease-out group-hover:scale-105"
        />

        {/* Cinematic Backdrop overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />

        {/* Quick actions hover panel */}
        <div className="absolute inset-0 flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none group-hover:pointer-events-auto">
          <div className="flex gap-2">
            <button
              onClick={() => onQuickView(product)}
              className="flex-1 bg-[#F5F5F5] hover:bg-white text-[#0D0D0D] font-bebas text-sm tracking-wider py-2.5 px-3 flex items-center justify-center gap-2 transition-transform duration-300 transform translate-y-4 group-hover:translate-y-0"
              title="Xem nhanh chi tiết sản phẩm"
            >
              <Eye className="w-4 h-4" />
              XEM NHANH
            </button>
            <button
              onClick={() => onAddToCart(product, selectedSize, selectedColor)}
              className="bg-[#D62828] hover:bg-black border border-transparent hover:border-red-500 text-white p-2.5 flex items-center justify-center transition-transform duration-300 transform translate-y-4 group-hover:translate-y-0 delay-75"
              title="Thêm vào giỏ hàng ngay"
            >
              <ShoppingCart className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Technical information */}
      <div className="p-4 space-y-3">
        <div className="flex justify-between items-start gap-2">
          <div>
            <span className="text-[10px] font-mono text-[#D62828] tracking-widest block uppercase mb-0.5">
              {getCategoryLabel(product.category)}
            </span>
            <h3 className="text-sm font-montserrat font-black text-white hover:text-red-500 transition-colors uppercase select-all tracking-wider">
              {product.name}
            </h3>
          </div>
          <div className="text-right">
            {product.sale && product.originalPrice ? (
              <div className="flex flex-col items-end">
                <span className="text-xs font-mono text-zinc-500 line-through">
                  ${product.originalPrice}
                </span>
                <span className="text-sm font-mono font-bold text-white">
                  ${product.price}
                </span>
              </div>
            ) : (
              <span className="text-sm font-mono font-bold text-white">${product.price}</span>
            )}
          </div>
        </div>

        {/* Size Selection HUD */}
        <div className="space-y-1.5 pt-1.5 border-t border-zinc-900">
          <div className="flex justify-between text-[9px] font-mono text-zinc-500 uppercase">
            <span>KÍCH THƯỚC (QUỐC TẾ)</span>
            <span>{selectedSize}</span>
          </div>
          <div className="flex gap-1">
            {product.sizes.map((sz) => (
              <button
                key={sz}
                onClick={() => setSelectedSize(sz)}
                className={`text-[10px] font-mono w-8 py-1 transition-all ${
                  selectedSize === sz
                    ? 'bg-[#F5F5F5] text-[#0D0D0D] font-black'
                    : 'bg-[#181818] hover:bg-zinc-800 text-zinc-400'
                }`}
              >
                {sz}
              </button>
            ))}
          </div>
        </div>

        {/* Color / Fabric Selection HUD */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-[9px] font-mono text-zinc-500 uppercase">
            <span>CHI TIẾT MÀU SẮC</span>
            <span className="text-[10px] text-zinc-300 font-sans tracking-wide">{selectedColor.split('(')[0].trim()}</span>
          </div>
          <div className="flex gap-2.5 items-center">
            {product.colors.map((c) => (
              <button
                key={c}
                onClick={() => setSelectedColor(c)}
                className={`relative flex items-center justify-center p-0.5 rounded-full transition-transform ${
                  selectedColor === c ? 'scale-110' : 'hover:scale-105'
                }`}
                title={c}
              >
                <span
                  className={`w-3.5 h-3.5 rounded-full border border-black shadow-inner display-block ${
                    c.toLowerCase().includes('black') || c.toLowerCase().includes('đen')
                      ? 'bg-zinc-900'
                      : c.toLowerCase().includes('gray') || c.toLowerCase().includes('ashes') || c.toLowerCase().includes('xám')
                      ? 'bg-zinc-600'
                      : c.toLowerCase().includes('silver') || c.toLowerCase().includes('bạc')
                      ? 'bg-zinc-300'
                      : 'bg-[#D62828]'
                  }`}
                />
                {selectedColor === c && (
                  <span className="absolute -inset-0.5 border border-red-500 rounded-full pointer-events-none" />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
