import React, { useState } from 'react';
import { Phone, MessageSquare, Instagram, Send, X, ShieldAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function SupportWidgets() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ sender: 'user' | 'agent', text: string, time: string }[]>([
    { sender: 'agent', text: 'CHÀO PATRON! XƯỞNG THIẾT KẾ ĐƯỜNG PHỐ SOUL RIOT XIN NGHE. Bạn cần bảo chứng thông tin nào?', time: '09:41' }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim()) return;

    const userMsg = inputVal;
    setInputVal('');
    
    // Push user message
    setMessages(prev => [...prev, { sender: 'user', text: userMsg, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
    
    // Simulate smart support delay
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      let replyMessage = "Yêu cầu của bạn đã được đăng ký ưu tiên cao nhất trên kênh đối soát. Chúng tôi sẽ nhanh chóng phản hồi trực tiếp tới hòm thư của bạn.";
      
      const lower = userMsg.toLowerCase();
      if (lower.includes('size') || lower.includes('fit') || lower.includes('phom') || lower.includes('cỡ')) {
        replyMessage = "Hầu hết các thiết kế thuộc Drop 001 đều mặc theo phom oversized & boxy rộng rãi đường phố. Nếu bạn thích mặc dáng ôm gọn gàng thời trang, vui lòng lùi đi 1 size cỡ bình thường của bạn.";
      } else if (lower.includes('ship') || lower.includes('vận chuyển') || lower.includes('giao hàng') || lower.includes('nhận hàng')) {
        replyMessage = "Toàn bộ bưu tẩm được đóng bảo vệ bằng màng đen mờ chịu nước quân sự và giao nhanh ngẫu tốc quốc tế qua DHL Express. Thời gian giao hàng mất 2-4 ngày làm việc và gửi link theo dõi lịch trình trực tiếp tới email.";
      } else if (lower.includes('giảm giá') || lower.includes('ưu đãi') || lower.includes('mã') || lower.includes('discount') || lower.includes('promo')) {
        replyMessage = "Patron có thể điền mã 'RIOT10' tại màn hình thanh toán bảo mật để được hưởng ưu đãi khấu trừ trực tiếp 10% tổng hóa đơn giá trị đơn đồ.";
      } else if (lower.includes('hết hàng') || lower.includes('còn hàng') || lower.includes('drop') || lower.includes('restock') || lower.includes('bán lại')) {
        replyMessage = "Bộ sưu tập Drop 001 — UNDERGROUND RIOT được phân phối giới hạn nghiêm ngặt toàn cầu. Chúng tôi cam kết KHÔNG BAO GIỜ tái sản xuất thiết kế cũ để bảo lưu tính độc quyền tối thượng cho bạn.";
      }

      setMessages(prev => [...prev, { sender: 'agent', text: replyMessage, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
    }, 1200);
  };

  return (
    <>
      {/* Floating Buttons Group */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3.5 select-none" id="support-widgets">
        
        {/* Floating social links (Messenger, Insta, TikTok) */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              className="flex flex-col gap-2.5 items-end mb-1"
            >
              {/* Instagram link mockup */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                id="social-instagram"
                className="flex items-center gap-2 px-3.5 py-2 bg-[#1A1A1A] hover:bg-[#2A2A2A] border border-[#2A2A2A] text-xs text-[#F5F5F5] font-semibold rounded-full shadow-2xl transition-all"
              >
                <span>INSTAGRAM TRUY CẬP</span>
                <span className="w-6 h-6 rounded-full bg-gradient-to-tr from-[#FFB535] to-[#D300C5] flex items-center justify-center">
                  <Instagram className="w-3.5 h-3.5 text-white" />
                </span>
              </a>

              {/* TikTok link mockup */}
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noreferrer"
                id="social-tiktok"
                className="flex items-center gap-2 px-3.5 py-2 bg-[#1A1A1A] hover:bg-[#2A2A2A] border border-[#2A2A2A] text-xs text-[#F5F5F5] font-semibold rounded-full shadow-2xl transition-all"
              >
                <span>TIKTOK THEO DÕI</span>
                <span className="w-6 h-6 rounded-full bg-[#0D0D0D] flex items-center justify-center border border-pink-500/50">
                  <span className="text-[10px] font-bold text-[#F5F5F5]">TT</span>
                </span>
              </a>

              {/* Messenger direct mockup */}
              <button
                onClick={() => setIsOpen(true)}
                id="social-messenger"
                className="flex items-center gap-2 px-3.5 py-2 bg-[#1A1A1A] hover:bg-[#2F2F2F] border border-[#2A2A2A] text-xs text-[#F5F5F5] font-semibold rounded-full shadow-2xl transition-all"
              >
                <span>FACEBOOK MESSENGER</span>
                <span className="w-6 h-6 rounded-full bg-[#0084FF] flex items-center justify-center">
                  <MessageSquare className="w-3.5 h-3.5 text-white" />
                </span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating Support Chat trigger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          id="support-chat-trigger"
          className="flex items-center gap-2 px-4 py-3 bg-[#1A1A1A] hover:bg-[#2A2A2A] border border-[#2A2A2A] rounded-full shadow-xl text-xs text-[#F5F5F5] font-bold tracking-wider hover:border-red-500/50 transition-all duration-300"
        >
          {isOpen ? <X className="w-4 h-4 text-red-500" /> : <MessageSquare className="w-4 h-4 text-[#D62828]" />}
          <span>{isOpen ? 'ĐÓNG KÊNH CHAT' : 'HỖ TRỢ TRỰC TUYẾN'}</span>
        </button>

        {/* Hotline Core: ALWAYS FIXED BOTTOM-RIGHT */}
        <a
          href="tel:0795281299"
          id="hotline-pulsing-glowing"
          className="flex items-center gap-2.5 px-5 py-3.5 bg-[#D62828] text-white font-bebas text-lg tracking-wider rounded-full shadow-2xl animate-pulse-glow hover:bg-red-700 transition-colors uppercase duration-300"
        >
          <Phone className="w-5 h-5 fill-white" />
          <span>GỌI HOTLINE KHẨN — 0795 281 299</span>
        </a>
      </div>

      {/* Messenger Screen Console Backdrop / Modal */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:bg-transparent md:backdrop-blur-none pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 50 }}
              className="pointer-events-auto fixed bottom-32 right-6 w-full max-w-sm h-[480px] bg-[#0D0D0D] border border-red-500/30 rounded-2xl shadow-[0_0_40px_rgba(214,40,40,0.15)] flex flex-col overflow-hidden"
              id="support-dashboard-container"
            >
              {/* Header */}
              <div className="px-4 py-3.5 bg-[#1A1A1A] border-b border-[#2A2A2A] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
                  <div>
                    <h3 className="text-xs font-montserrat font-black tracking-wider text-white">TƯ VẤN VIÊN SOUL RIOT</h3>
                    <p className="text-[10px] font-mono text-[#D62828]">KÊNH THÔNG TIN BẢO MẬT TRỰC TUYẾN</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 hover:bg-[#2A2A2A] rounded-full text-zinc-400 hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Status Banner */}
              <div className="px-4 py-2 bg-red-950/20 border-b border-red-900/40 text-[10px] text-red-400 font-mono flex items-center gap-1.5 leading-tight">
                <ShieldAlert className="w-3.5 h-3.5 flex-shrink-0" />
                <span>Drop 001 đang hoạt động. Lưu lượng truy cập cao. Phục vụ trong khoảng 2 phút.</span>
              </div>

              {/* List of messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-[radial-gradient(circle_at_bottom,#150909,_transparent_65%)]">
                {messages.map((m, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex flex-col max-w-[85%] ${m.sender === 'user' ? 'ml-auto items-end' : 'mr-auto items-start'}`}
                  >
                    <div
                      className={`px-3 py-2.5 rounded-2xl text-xs leading-relaxed ${
                        m.sender === 'user'
                          ? 'bg-[#D62828] text-white rounded-tr-none'
                          : 'bg-[#1A1A1A] text-zinc-200 border border-[#262626] rounded-tl-none'
                      }`}
                    >
                      {m.text}
                    </div>
                    <span className="text-[9px] font-mono text-zinc-600 mt-1">{m.time}</span>
                  </motion.div>
                ))}

                {isTyping && (
                  <div className="flex gap-1.5 p-3.5 bg-[#1A1A1A] rounded-2xl max-w-[50px] items-center justify-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                )}
              </div>

              {/* FAQ Instant Tags */}
              <div className="px-3.5 py-2 bg-[#141414] border-t border-[#222] flex gap-1.5 overflow-x-auto whitespace-nowrap scrollbar-none">
                <button
                  type="button"
                  onClick={() => {
                    setInputVal("Tốc độ vận chuyển và giao nhận?");
                  }}
                  className="bg-[#1A1A1A] hover:bg-[#2C2C2C] border border-[#262626] text-[10px] font-semibold text-zinc-400 hover:text-white px-2.5 py-1 rounded-md transition-colors"
                >
                  🚚 Giao nhận?
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setInputVal("Lựa chọn phom dáng áo hoodie rộng?");
                  }}
                  className="bg-[#1A1A1A] hover:bg-[#2C2C2C] border border-[#262626] text-[10px] font-semibold text-zinc-400 hover:text-white px-2.5 py-1 rounded-md transition-colors"
                >
                  👕 Cách chọn size?
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setInputVal("Mã ưu đãi giảm giá tốt nhất?");
                  }}
                  className="bg-[#1A1A1A] hover:bg-[#2C2C2C] border border-[#262626] text-[10px] font-semibold text-zinc-400 hover:text-white px-2.5 py-1 rounded-md transition-colors"
                >
                  ⚡ Mã giảm giá?
                </button>
              </div>

              {/* Chat Input */}
              <form onSubmit={handleSend} className="p-3 bg-[#1A1A1A] border-t border-[#2A2A2A] flex gap-2">
                <input
                  type="text"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  placeholder="Nhập nội dung cần kết nối an toàn..."
                  className="flex-1 px-3 py-2 text-xs bg-[#0D0D0D] border border-zinc-800 text-white rounded-lg focus:outline-none focus:border-[#D62828] placeholder-zinc-500 font-mono"
                />
                <button
                  type="submit"
                  className="p-2.5 bg-[#D62828] hover:bg-red-700 text-white rounded-lg transition-colors flex items-center justify-center"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
