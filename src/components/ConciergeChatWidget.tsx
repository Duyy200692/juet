import React, { useState, useEffect, useRef } from 'react';
import {
  MessageCircle,
  X,
  Send,
  Sparkles,
  CheckCircle2,
  Bot,
  UserCheck,
  RotateCcw,
} from 'lucide-react';
import { ChatConversation, ChatAttachment } from '../types';
import {
  VISITOR_CONV_ID,
  CHAT_UPDATED_EVENT,
  getVisitorConversation,
  getAutoReplySettings,
  appendMessageToConversation,
  processCustomerMessageWithAutoReply,
  clearVisitorConversation,
} from '../services/chatService';

interface ConciergeChatWidgetProps {
  theme: 'light' | 'dark';
}

const QUICK_PROMPTS = [
  '💐 Báo giá hoa cưới',
  '🎂 Hoa sinh nhật & giá',
  '🏺 Xem ảnh bình hoa kho',
  '⚡ Chốt đơn ngay',
];

export const ConciergeChatWidget: React.FC<ConciergeChatWidgetProps> = ({ theme }) => {
  const isDark = theme === 'dark';
  const [isOpen, setIsOpen] = useState(false);
  const [conversation, setConversation] = useState<ChatConversation>(() => getVisitorConversation());
  const [globalAutoReply, setGlobalAutoReply] = useState<boolean>(
    () => getAutoReplySettings().globalAutoReply
  );
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const syncState = () => {
      setConversation(getVisitorConversation());
      setGlobalAutoReply(getAutoReplySettings().globalAutoReply);
    };
    window.addEventListener(CHAT_UPDATED_EVENT, syncState);
    return () => window.removeEventListener(CHAT_UPDATED_EVENT, syncState);
  }, []);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [conversation.messages.length, isOpen, isTyping]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed) return;

    setInputText('');
    const updated = appendMessageToConversation(VISITOR_CONV_ID, {
      sender: 'customer',
      text: trimmed,
    });
    setConversation(updated);

    const settings = getAutoReplySettings();
    if (settings.globalAutoReply && updated.autoReplyEnabled) {
      setIsTyping(true);
      setTimeout(async () => {
        await processCustomerMessageWithAutoReply(VISITOR_CONV_ID, trimmed);
        setConversation(getVisitorConversation());
        setIsTyping(false);
      }, settings.replyDelayMs || 700);
    }
  };

  const handleSelectAttachmentToOrder = (att: ChatAttachment) => {
    sendMessage(`Mình muốn chốt đơn mẫu "${att.flowerName}" (Mã #${att.indexNumber} - ${att.priceText})`);
  };

  const isAutoActive = globalAutoReply && conversation.autoReplyEnabled;

  return (
    <>
      {/* Floating Chat Trigger Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className={`fixed bottom-24 right-4 md:bottom-6 md:right-6 z-40 flex items-center gap-2.5 px-4 py-3 rounded-full shadow-2xl border transition-all active:scale-95 cursor-pointer ${
            isDark
              ? 'bg-[#1a1b18] text-[#ede9df] border-amber-400/40 hover:border-amber-400'
              : 'bg-[#141414] text-[#ede9df] border-white/15 hover:bg-black'
          }`}
          aria-label="Mở tư vấn hoa tự động"
        >
          <div className="relative">
            <MessageCircle className="w-5 h-5 text-amber-400" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
          </div>
          <div className="text-left leading-tight hidden sm:block">
            <span className="block text-[11px] font-mono font-bold uppercase tracking-wider text-amber-400">
              Tư Vấn & Báo Giá
            </span>
            <span className="block text-[10px] opacity-80">
              {isAutoActive ? 'Trả lời tự động 24/7' : 'Nhân viên đang trực'}
            </span>
          </div>
        </button>
      )}

      {/* Chat Panel */}
      {isOpen && (
        <div className="fixed inset-x-3 bottom-24 sm:inset-x-auto sm:right-6 sm:bottom-6 z-50 w-auto sm:w-[400px] h-[72dvh] sm:h-[580px] flex flex-col rounded-[28px] overflow-hidden border shadow-2xl animate-sheet-up transition-colors duration-300 backdrop-blur-xl"
          style={{
            backgroundColor: isDark ? 'rgba(20, 21, 19, 0.97)' : 'rgba(232, 228, 220, 0.98)',
            borderColor: isDark ? 'rgba(255,255,255,0.14)' : 'rgba(20,20,20,0.14)',
            color: isDark ? '#ede9df' : '#141414',
          }}
        >
          {/* Header */}
          <div className="px-4 py-3 border-b border-current/10 flex items-center justify-between bg-black/5 dark:bg-white/5 shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-amber-400 text-black flex items-center justify-center shrink-0">
                {isAutoActive ? <Bot className="w-5 h-5" /> : <UserCheck className="w-5 h-5" />}
              </div>
              <div>
                <h3 className="font-display text-sm font-bold leading-tight">
                  JU et Saigon Concierge
                </h3>
                <p className="text-[10px] font-mono flex items-center gap-1 opacity-75">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />
                  {isAutoActive ? 'Tự động báo giá & gửi ảnh kho' : 'Nhân viên Atelier đang chat'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={() => {
                  clearVisitorConversation();
                  setConversation(getVisitorConversation());
                }}
                className="p-1.5 rounded-full hover:bg-black/10 dark:hover:bg-white/10 opacity-70 hover:opacity-100 cursor-pointer"
                title="Bắt đầu cuộc trò chuyện mới"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-full hover:bg-black/10 dark:hover:bg-white/10 cursor-pointer"
                aria-label="Đóng chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages List */}
          <div className="flex-1 overflow-y-auto p-3.5 space-y-3 overscroll-contain">
            {conversation.messages.map((msg) => {
              const isCustomer = msg.sender === 'customer';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isCustomer ? 'items-end' : 'items-start'}`}
                >
                  {!isCustomer && (
                    <span className="text-[9px] font-mono uppercase tracking-wider opacity-60 mb-1 px-1">
                      {msg.sender === 'staff' ? '👩‍🎨 Nhân viên Atelier' : '✨ Trợ lý Tự động'}
                    </span>
                  )}

                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line shadow-sm ${
                      isCustomer
                        ? isDark
                          ? 'bg-amber-400 text-black font-medium rounded-br-sm'
                          : 'bg-[#141414] text-[#ede9df] rounded-br-sm'
                        : isDark
                        ? 'bg-white/10 text-[#ede9df] border border-white/10 rounded-bl-sm'
                        : 'bg-white/80 text-[#141414] border border-black/10 rounded-bl-sm'
                    }`}
                  >
                    {msg.orderCode && (
                      <div className="mb-1.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 font-mono text-[10px] font-bold">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>ĐÃ CHỐT ĐƠN: {msg.orderCode}</span>
                      </div>
                    )}
                    <div>{msg.text}</div>
                  </div>

                  {/* Inventory Photo & Auto-Quote Cards */}
                  {msg.attachments && msg.attachments.length > 0 && (
                    <div className="mt-2 w-full max-w-[92%] space-y-2">
                      {msg.attachments.map((att, idx) => (
                        <div
                          key={`${att.flowerId}-${idx}`}
                          className={`rounded-2xl overflow-hidden border shadow-sm flex gap-2.5 p-2 ${
                            isDark
                              ? 'bg-[#1d1e1b] border-white/15'
                              : 'bg-white border-black/10'
                          }`}
                        >
                          <img
                            src={att.imageUrl}
                            alt={att.flowerName}
                            className="w-20 h-24 object-cover rounded-xl shrink-0"
                          />
                          <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
                            <div>
                              <span className="text-[9px] font-mono uppercase tracking-wider text-amber-600 dark:text-amber-400 font-bold block">
                                #{att.indexNumber} · {att.categoryLabel}
                              </span>
                              <h4 className="font-display text-xs font-bold truncate">
                                {att.flowerName}
                              </h4>
                              <p className="text-[11px] font-mono font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">
                                {att.priceText}
                              </p>
                              {att.dimensions && (
                                <p className="text-[10px] opacity-65 truncate">
                                  Kích thước: {att.dimensions}
                                </p>
                              )}
                            </div>

                            <button
                              onClick={() => handleSelectAttachmentToOrder(att)}
                              className={`mt-1.5 w-full py-1.5 rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                                isDark
                                  ? 'bg-amber-400 text-black hover:bg-amber-300'
                                  : 'bg-[#141414] text-[#ede9df] hover:bg-black'
                              }`}
                            >
                              Chốt Mẫu Này
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            {isTyping && (
              <div className="flex items-center gap-1.5 text-[11px] font-mono opacity-65 px-2">
                <Sparkles className="w-3.5 h-3.5 animate-spin text-amber-500" />
                <span>Đang lấy ảnh kho & soạn báo giá...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts */}
          <div className="px-3 py-2 border-t border-current/10 flex gap-1.5 overflow-x-auto no-scrollbar shrink-0">
            {QUICK_PROMPTS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => sendMessage(q)}
                className="px-2.5 py-1 rounded-full text-[10px] font-mono whitespace-nowrap border border-current/15 hover:bg-amber-400 hover:text-black hover:border-amber-400 transition-colors cursor-pointer shrink-0"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(inputText);
            }}
            className="p-2.5 border-t border-current/10 flex items-center gap-2 bg-black/5 dark:bg-white/5 shrink-0"
          >
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Nhắn hỏi mẫu hoa, giá hoặc SĐT chốt đơn..."
              className="flex-1 px-3.5 py-2 rounded-full border border-current/15 bg-transparent text-xs focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
            <button
              type="submit"
              disabled={!inputText.trim()}
              className="p-2.5 rounded-full bg-amber-400 text-black hover:bg-amber-300 disabled:opacity-40 transition-all cursor-pointer shrink-0"
              aria-label="Gửi tin nhắn"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
};
