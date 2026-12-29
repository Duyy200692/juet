import React, { useState, useEffect } from 'react';
import {
  CommissionOrder,
  WorkshopBooking,
  NotificationSettings,
  ChatConversation,
  AutoReplySettings,
  Specimen,
} from '../types';
import {
  X,
  Bell,
  Send,
  Phone,
  Calendar,
  MapPin,
  FileText,
  ListOrdered,
  HelpCircle,
  Trash2,
  MessageSquare,
  Image as ImageIcon,
  Bot,
  Search,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import {
  getStoredOrders,
  getStoredBookings,
  getNotificationSettings,
  saveNotificationSettings,
  testTelegramConnection,
} from '../services/notificationService';
import {
  CHAT_UPDATED_EVENT,
  getConversations,
  getAutoReplySettings,
  saveAutoReplySettings,
  appendMessageToConversation,
  toggleConversationAutoReply,
  markConversationRead,
  createFlowerAttachment,
  getFlowerPriceText,
} from '../services/chatService';
import { initialFlowers } from '../data/flowers';

interface AtelierOrdersModalProps {
  isOpen: boolean;
  theme: 'light' | 'dark';
  onClose: () => void;
}

export const AtelierOrdersModal: React.FC<AtelierOrdersModalProps> = ({
  isOpen,
  theme,
  onClose,
}) => {
  const isDark = theme === 'dark';

  const [activeTab, setActiveTab] = useState<'inbox' | 'orders' | 'settings'>('inbox');
  const [orders, setOrders] = useState<CommissionOrder[]>([]);
  const [bookings, setBookings] = useState<WorkshopBooking[]>([]);
  const [settings, setSettings] = useState<NotificationSettings>(getNotificationSettings());
  const [autoReplySettings, setAutoReplySettings] = useState<AutoReplySettings>(
    getAutoReplySettings()
  );

  // Inbox state
  const [conversations, setConversations] = useState<ChatConversation[]>([]);
  const [selectedConvId, setSelectedConvId] = useState<string>('');
  const [staffReplyText, setStaffReplyText] = useState('');

  // Inventory Photo & Quote Picker state
  const [showInventoryPicker, setShowInventoryPicker] = useState(false);
  const [inventorySearch, setInventorySearch] = useState('');
  const [selectedSpecimen, setSelectedSpecimen] = useState<Specimen | null>(null);
  const [selectedImageUrl, setSelectedImageUrl] = useState<string>('');
  const [customQuotePrice, setCustomQuotePrice] = useState<string>('');
  const [customQuoteMessage, setCustomQuoteMessage] = useState<string>('');

  // Settings test state
  const [testResult, setTestResult] = useState<{ success?: boolean; message?: string } | null>(
    null
  );
  const [isTesting, setIsTesting] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  const syncAll = () => {
    setOrders(getStoredOrders());
    setBookings(getStoredBookings());
    const convs = getConversations();
    setConversations(convs);
    setAutoReplySettings(getAutoReplySettings());
    if (!selectedConvId && convs.length > 0) {
      setSelectedConvId(convs[0].id);
    }
  };

  useEffect(() => {
    if (isOpen) {
      syncAll();
      setSettings(getNotificationSettings());
      setTestResult(null);
      setIsSaved(false);
    }
  }, [isOpen]);

  useEffect(() => {
    window.addEventListener(CHAT_UPDATED_EVENT, syncAll);
    return () => window.removeEventListener(CHAT_UPDATED_EVENT, syncAll);
  }, [selectedConvId]);

  if (!isOpen) return null;

  const activeConv =
    conversations.find((c) => c.id === selectedConvId) || conversations[0] || null;

  const totalUnread = conversations.reduce((sum, c) => sum + (c.unreadByStaff || 0), 0);

  const handleToggleGlobalAutoReply = () => {
    const next = { ...autoReplySettings, globalAutoReply: !autoReplySettings.globalAutoReply };
    setAutoReplySettings(next);
    saveAutoReplySettings(next);
  };

  const handleSendStaffReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeConv || !staffReplyText.trim()) return;
    appendMessageToConversation(
      activeConv.id,
      {
        sender: 'staff',
        text: staffReplyText.trim(),
      },
      { unreadByStaff: 0 }
    );
    setStaffReplyText('');
    syncAll();
  };

  const handlePickSpecimen = (flower: Specimen) => {
    setSelectedSpecimen(flower);
    setSelectedImageUrl(flower.image);
    setCustomQuotePrice(getFlowerPriceText(flower));
    setCustomQuoteMessage(
      `Dạ em gửi anh/chị ảnh thực tế từ kho mẫu "${flower.vietnameseName}" kèm báo giá ưu đãi hôm nay ạ:`
    );
  };

  const handleSendInventoryPhotoToCustomer = () => {
    if (!activeConv || !selectedSpecimen) return;
    const attachment = createFlowerAttachment(
      selectedSpecimen,
      selectedImageUrl || selectedSpecimen.image,
      customQuotePrice
    );
    appendMessageToConversation(
      activeConv.id,
      {
        sender: 'staff',
        text:
          customQuoteMessage.trim() ||
          `Gửi bạn ảnh thực tế từ kho & báo giá mẫu ${selectedSpecimen.vietnameseName}:`,
        attachments: [attachment],
      },
      { unreadByStaff: 0 }
    );
    setSelectedSpecimen(null);
    setShowInventoryPicker(false);
    syncAll();
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    saveNotificationSettings(settings);
    saveAutoReplySettings(autoReplySettings);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  const handleTestTelegram = async () => {
    if (!settings.telegramBotToken || !settings.telegramChatId) {
      setTestResult({
        success: false,
        message: 'Vui lòng nhập cả Telegram Bot Token và Chat ID trước khi bấm gửi thử.',
      });
      return;
    }
    setIsTesting(true);
    setTestResult(null);

    const res = await testTelegramConnection(settings.telegramBotToken, settings.telegramChatId);
    setIsTesting(false);
    setTestResult(res);
  };

  const handleClearHistory = () => {
    if (window.confirm('Bạn có chắc muốn xóa lịch sử các đơn hàng đã lưu trên trình duyệt này?')) {
      localStorage.removeItem('juet_atelier_orders');
      localStorage.removeItem('juet_atelier_bookings');
      setOrders([]);
      setBookings([]);
    }
  };

  const filteredInventory = initialFlowers.filter((f) => {
    if (!inventorySearch.trim()) return true;
    const q = inventorySearch.toLowerCase();
    return (
      f.vietnameseName.toLowerCase().includes(q) ||
      f.name.toLowerCase().includes(q) ||
      f.indexNumber.includes(q) ||
      f.categoryLabelVi.toLowerCase().includes(q)
    );
  });

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center backdrop-blur-xl bg-black/75 animate-fadeIn">
      <div
        className={`w-full sm:max-w-4xl max-h-[94dvh] sm:max-h-[90vh] rounded-t-[32px] sm:rounded-[36px] overflow-hidden flex flex-col border shadow-2xl transition-colors duration-300 animate-sheet-up ${
          isDark
            ? 'bg-[#151614] text-[#ede9df] border-white/15'
            : 'bg-[#dcd8cf] text-[#141414] border-[#141414]/15'
        }`}
      >
        {/* iOS Drag Handle */}
        <div
          onClick={onClose}
          className="w-full flex items-center justify-center pt-3 pb-2 cursor-pointer sm:hidden select-none"
        >
          <div className="w-12 h-1.5 rounded-full bg-current opacity-30 hover:opacity-60 transition-opacity" />
        </div>

        {/* Top Bar */}
        <div className="px-5 py-3 border-b flex items-center justify-between border-current/10 shrink-0 gap-2">
          <div className="flex items-center gap-2.5 flex-wrap">
            <span className="text-[10px] font-mono uppercase tracking-widest text-amber-600 dark:text-amber-400 font-bold">
              ATELIER MESSAGE CONTROL & OPERATIONS HUB
            </span>

            {/* Global Auto-Reply Switch */}
            <button
              type="button"
              onClick={handleToggleGlobalAutoReply}
              className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-bold flex items-center gap-1.5 border transition-all cursor-pointer ${
                autoReplySettings.globalAutoReply
                  ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/40'
                  : 'bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-500/40'
              }`}
              title="Bật/Tắt tự động trả lời & báo giá khi nhân viên bận"
            >
              <Bot className="w-3 h-3" />
              <span>
                Auto-Reply 24/7: {autoReplySettings.globalAutoReply ? 'ĐANG BẬT' : 'ĐANG TẮT'}
              </span>
            </button>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full border border-current/15 hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer shrink-0"
            aria-label="Đóng"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Sub Header Tabs */}
        <div className="px-5 py-2.5 border-b border-current/10 flex items-center gap-2 overflow-x-auto no-scrollbar shrink-0 bg-black/5 dark:bg-white/5">
          <button
            onClick={() => setActiveTab('inbox')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-mono tracking-wider flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'inbox'
                ? 'bg-amber-400 text-black font-bold shadow-sm'
                : 'opacity-70 hover:opacity-100'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Kiểm Soát Tin Nhắn ({conversations.length})</span>
            {totalUnread > 0 && (
              <span className="px-1.5 py-0.2 rounded-full bg-rose-500 text-white text-[10px]">
                {totalUnread}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('orders')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-mono tracking-wider flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'orders'
                ? 'bg-amber-400 text-black font-bold shadow-sm'
                : 'opacity-70 hover:opacity-100'
            }`}
          >
            <ListOrdered className="w-3.5 h-3.5" />
            <span>Đơn Đặt Hàng ({orders.length + bookings.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('settings')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-mono tracking-wider flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'settings'
                ? 'bg-amber-400 text-black font-bold shadow-sm'
                : 'opacity-70 hover:opacity-100'
            }`}
          >
            <Bell className="w-3.5 h-3.5" />
            <span>Telegram & Cài Đặt Bot</span>
          </button>
        </div>

        {/* Body Content */}
        <div className="overflow-y-auto overscroll-contain flex-1 p-4 sm:p-5 pb-safe">
          {activeTab === 'inbox' && activeConv ? (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 h-full">
              {/* Conversation Sidebar */}
              <div className="md:col-span-4 space-y-2">
                <div className="text-[10px] font-mono uppercase tracking-wider opacity-65 font-bold px-1">
                  Hội Thoại Khách Hàng
                </div>
                {conversations.map((conv) => {
                  const isSelected = conv.id === activeConv.id;
                  const lastMsg = conv.messages[conv.messages.length - 1];
                  return (
                    <button
                      key={conv.id}
                      onClick={() => {
                        setSelectedConvId(conv.id);
                        markConversationRead(conv.id);
                      }}
                      className={`w-full text-left p-3 rounded-2xl border transition-all cursor-pointer ${
                        isSelected
                          ? 'border-amber-400 bg-amber-400/10'
                          : 'border-current/10 bg-black/5 dark:bg-white/5 hover:border-current/30'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-display text-sm font-bold truncate">
                          {conv.customerName}
                        </span>
                        {conv.status === 'order_captured' && (
                          <span className="px-1.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-[9px] font-mono font-bold shrink-0">
                            Đã chốt đơn
                          </span>
                        )}
                      </div>
                      {conv.customerPhone && (
                        <p className="text-[11px] font-mono text-amber-600 dark:text-amber-400 mt-0.5">
                          📞 {conv.customerPhone}
                        </p>
                      )}
                      <p className="text-[11px] opacity-70 truncate mt-1">
                        {lastMsg?.text || 'Chưa có tin nhắn'}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Active Chat Control Panel */}
              <div className="md:col-span-8 flex flex-col rounded-2xl border border-current/10 bg-black/5 dark:bg-white/5 overflow-hidden min-h-[420px]">
                {/* Chat Control Header */}
                <div className="px-4 py-2.5 border-b border-current/10 flex items-center justify-between gap-2 flex-wrap">
                  <div>
                    <h4 className="font-display text-sm font-bold">{activeConv.customerName}</h4>
                    <span className="text-[10px] font-mono opacity-65">
                      {activeConv.messages.length} tin nhắn ·{' '}
                      {activeConv.autoReplyEnabled ? 'Bot đang hỗ trợ rep' : 'Nhân viên đang tiếp quản'}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        toggleConversationAutoReply(activeConv.id, !activeConv.autoReplyEnabled);
                        syncAll();
                      }}
                      className={`px-2.5 py-1 rounded-full text-[10px] font-mono border cursor-pointer ${
                        activeConv.autoReplyEnabled
                          ? 'border-emerald-500/40 text-emerald-600 dark:text-emerald-400 bg-emerald-500/10'
                          : 'border-current/20 opacity-75'
                      }`}
                    >
                      {activeConv.autoReplyEnabled ? '🤖 Bot Auto-Rep: BẬT' : '👩‍🎨 Tiếp quản thủ công'}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setShowInventoryPicker((prev) => !prev);
                        setSelectedSpecimen(null);
                      }}
                      className="px-3 py-1 rounded-full bg-amber-400 text-black text-[10px] font-mono font-bold flex items-center gap-1 hover:bg-amber-300 cursor-pointer shadow-sm"
                    >
                      <ImageIcon className="w-3 h-3" />
                      <span>Kho Ảnh & Báo Giá</span>
                    </button>
                  </div>
                </div>

                {/* Inventory Photo & Quote Picker Drawer */}
                {showInventoryPicker ? (
                  <div className="flex-1 overflow-y-auto p-3.5 space-y-3 bg-black/5 dark:bg-black/30">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-mono font-bold uppercase text-amber-600 dark:text-amber-400 flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5" />
                        Chọn Ảnh Hoa Từ Kho ({initialFlowers.length} Mẫu) Để Gửi Khách
                      </span>
                      <button
                        type="button"
                        onClick={() => setShowInventoryPicker(false)}
                        className="text-[11px] font-mono underline opacity-75 hover:opacity-100 cursor-pointer"
                      >
                        Quay lại khung chat
                      </button>
                    </div>

                    {selectedSpecimen ? (
                      <div className="p-3.5 rounded-2xl border border-amber-400/40 bg-black/5 dark:bg-white/5 space-y-3">
                        <div className="flex gap-3">
                          <img
                            src={selectedImageUrl || selectedSpecimen.image}
                            alt={selectedSpecimen.vietnameseName}
                            className="w-24 h-28 object-cover rounded-xl shrink-0 border border-current/15"
                          />
                          <div className="flex-1 space-y-2">
                            <div>
                              <span className="text-[10px] font-mono text-amber-500 font-bold">
                                #{selectedSpecimen.indexNumber} · {selectedSpecimen.categoryLabelVi}
                              </span>
                              <h5 className="font-display text-base font-bold">
                                {selectedSpecimen.vietnameseName}
                              </h5>
                            </div>

                            {/* Gallery Angle Selector */}
                            {selectedSpecimen.galleryImages &&
                              selectedSpecimen.galleryImages.length > 1 && (
                                <div className="flex gap-1.5 overflow-x-auto pb-1">
                                  {selectedSpecimen.galleryImages.map((img, i) => (
                                    <button
                                      key={i}
                                      type="button"
                                      onClick={() => setSelectedImageUrl(img.url)}
                                      className={`w-10 h-10 rounded-lg overflow-hidden border-2 shrink-0 cursor-pointer ${
                                        selectedImageUrl === img.url
                                          ? 'border-amber-400'
                                          : 'border-transparent opacity-60'
                                      }`}
                                    >
                                      <img
                                        src={img.url}
                                        alt={img.captionVi}
                                        className="w-full h-full object-cover"
                                      />
                                    </button>
                                  ))}
                                </div>
                              )}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          <div>
                            <label className="block text-[10px] font-mono uppercase opacity-75 mb-1">
                              Báo Giá Gửi Khách
                            </label>
                            <input
                              type="text"
                              value={customQuotePrice}
                              onChange={(e) => setCustomQuotePrice(e.target.value)}
                              className="w-full px-3 py-1.5 rounded-xl border border-current/20 bg-transparent text-xs font-mono focus:outline-none focus:ring-2 focus:ring-amber-400"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-mono uppercase opacity-75 mb-1">
                              Lời Nhắn Kèm Ảnh
                            </label>
                            <input
                              type="text"
                              value={customQuoteMessage}
                              onChange={(e) => setCustomQuoteMessage(e.target.value)}
                              className="w-full px-3 py-1.5 rounded-xl border border-current/20 bg-transparent text-xs focus:outline-none focus:ring-2 focus:ring-amber-400"
                            />
                          </div>
                        </div>

                        <div className="flex gap-2 justify-end">
                          <button
                            type="button"
                            onClick={() => setSelectedSpecimen(null)}
                            className="px-3.5 py-1.5 rounded-full border border-current/20 text-xs font-mono cursor-pointer"
                          >
                            Chọn mẫu khác
                          </button>
                          <button
                            type="button"
                            onClick={handleSendInventoryPhotoToCustomer}
                            className="px-4 py-1.5 rounded-full bg-amber-400 text-black text-xs font-mono font-bold hover:bg-amber-300 flex items-center gap-1.5 cursor-pointer"
                          >
                            <Send className="w-3.5 h-3.5" />
                            <span>Gửi Ảnh & Báo Giá Cho Khách</span>
                          </button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="relative">
                          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 opacity-50" />
                          <input
                            type="text"
                            value={inventorySearch}
                            onChange={(e) => setInventorySearch(e.target.value)}
                            placeholder="Tìm nhanh theo tên hoa, mã số (01-19), danh mục..."
                            className="w-full pl-8 pr-3 py-2 rounded-xl border border-current/15 bg-transparent text-xs focus:outline-none focus:ring-2 focus:ring-amber-400"
                          />
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-h-[280px] overflow-y-auto pr-1">
                          {filteredInventory.map((flower) => (
                            <button
                              key={flower.id}
                              type="button"
                              onClick={() => handlePickSpecimen(flower)}
                              className="text-left rounded-xl overflow-hidden border border-current/10 hover:border-amber-400 transition-all bg-black/5 dark:bg-white/5 cursor-pointer group"
                            >
                              <div className="aspect-[4/3] overflow-hidden">
                                <img
                                  src={flower.image}
                                  alt={flower.vietnameseName}
                                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                                />
                              </div>
                              <div className="p-2">
                                <span className="text-[9px] font-mono text-amber-500 font-bold">
                                  #{flower.indexNumber}
                                </span>
                                <p className="font-display text-xs font-bold truncate">
                                  {flower.vietnameseName}
                                </p>
                                <p className="text-[10px] font-mono opacity-75 truncate">
                                  {getFlowerPriceText(flower)}
                                </p>
                              </div>
                            </button>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                ) : (
                  /* Messages Stream */
                  <div className="flex-1 overflow-y-auto p-3.5 space-y-2.5 max-h-[340px]">
                    {activeConv.messages.map((msg) => {
                      const isCustomer = msg.sender === 'customer';
                      return (
                        <div
                          key={msg.id}
                          className={`flex flex-col ${isCustomer ? 'items-start' : 'items-end'}`}
                        >
                          <span className="text-[9px] font-mono opacity-60 mb-0.5 px-1">
                            {isCustomer
                              ? '👤 Khách hàng'
                              : msg.sender === 'staff'
                              ? '👩‍🎨 Nhân viên (Bạn)'
                              : '🤖 Bot Tự Động'}
                          </span>
                          <div
                            className={`max-w-[85%] rounded-2xl px-3 py-2 text-xs whitespace-pre-line ${
                              isCustomer
                                ? 'bg-black/10 dark:bg-white/10'
                                : msg.sender === 'staff'
                                ? 'bg-amber-400 text-black font-medium'
                                : 'bg-emerald-500/15 border border-emerald-500/30'
                            }`}
                          >
                            {msg.orderCode && (
                              <div className="mb-1 inline-flex items-center gap-1 text-[10px] font-mono font-bold text-emerald-600 dark:text-emerald-400">
                                <CheckCircle2 className="w-3 h-3" />
                                <span>ĐƠN TỰ ĐỘNG: {msg.orderCode}</span>
                              </div>
                            )}
                            <div>{msg.text}</div>
                          </div>

                          {msg.attachments && msg.attachments.length > 0 && (
                            <div className="mt-1.5 flex gap-2 flex-wrap justify-end max-w-[85%]">
                              {msg.attachments.map((att, idx) => (
                                <div
                                  key={idx}
                                  className="flex items-center gap-2 p-1.5 rounded-xl border border-current/15 bg-black/5 dark:bg-white/5 text-[10px]"
                                >
                                  <img
                                    src={att.imageUrl}
                                    alt={att.flowerName}
                                    className="w-10 h-10 rounded-lg object-cover"
                                  />
                                  <div className="pr-1">
                                    <p className="font-bold">{att.flowerName}</p>
                                    <p className="font-mono text-emerald-600 dark:text-emerald-400">
                                      {att.priceText}
                                    </p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Staff Manual Reply Input */}
                <form
                  onSubmit={handleSendStaffReply}
                  className="p-2.5 border-t border-current/10 flex items-center gap-2"
                >
                  <input
                    type="text"
                    value={staffReplyText}
                    onChange={(e) => setStaffReplyText(e.target.value)}
                    placeholder="Nhập tin nhắn trả lời trực tiếp cho khách..."
                    className="flex-1 px-3.5 py-2 rounded-full border border-current/15 bg-transparent text-xs focus:outline-none focus:ring-2 focus:ring-amber-400"
                  />
                  <button
                    type="submit"
                    disabled={!staffReplyText.trim()}
                    className="px-4 py-2 rounded-full bg-amber-400 text-black text-xs font-mono font-bold hover:bg-amber-300 disabled:opacity-40 cursor-pointer flex items-center gap-1"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Gửi</span>
                  </button>
                </form>
              </div>
            </div>
          ) : activeTab === 'orders' ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase text-amber-600 dark:text-amber-400 font-bold">
                  DANH SÁCH YÊU CẦU & ĐƠN CHỐT TỰ ĐỘNG
                </span>

                {orders.length > 0 && (
                  <button
                    onClick={handleClearHistory}
                    className="text-[11px] font-mono text-rose-500 hover:underline flex items-center gap-1 opacity-80 hover:opacity-100 cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Xóa lịch sử</span>
                  </button>
                )}
              </div>

              {orders.length === 0 && bookings.length === 0 ? (
                <div className="py-16 text-center space-y-2 border rounded-2xl border-current/10 bg-black/5 dark:bg-white/5">
                  <FileText className="w-10 h-10 mx-auto opacity-30" />
                  <p className="font-display text-base font-medium">Chưa có đơn hàng nào</p>
                  <p className="text-xs font-sans opacity-70">
                    Khi khách đặt hoa trên form hoặc chốt đơn qua Livechat Tự Động, toàn bộ dữ liệu sẽ hiển thị tại đây.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {orders.map((ord) => (
                    <div
                      key={ord.orderCode}
                      className="p-4 rounded-2xl border border-current/10 bg-black/5 dark:bg-white/5 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2 border-b border-current/10 pb-2">
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded-full bg-amber-400 text-black text-[10px] font-mono font-bold">
                            {ord.orderCode}
                          </span>
                          <span className="font-display font-medium text-sm">{ord.flowerName}</span>
                        </div>
                        <span className="text-[10px] font-mono opacity-60">
                          {new Date(ord.createdAt).toLocaleDateString('vi-VN')}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-sans">
                        <p className="flex items-center gap-1.5">
                          <Phone className="w-3.5 h-3.5 text-amber-500" />
                          <span>
                            Khách: <strong>{ord.senderName}</strong> ({ord.senderPhone})
                          </span>
                        </p>
                        {ord.recipientName && (
                          <p className="flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-amber-500" />
                            <span>
                              Giao đến: {ord.recipientName} - {ord.recipientAddress}
                            </span>
                          </p>
                        )}
                        {ord.deliveryDate && (
                          <p className="flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5 text-amber-500" />
                            <span>Ngày giao: {ord.deliveryDate}</span>
                          </p>
                        )}
                      </div>

                      {ord.customNote && (
                        <p className="text-xs opacity-80 italic">📝 {ord.customNote}</p>
                      )}

                      {ord.cardMessage && (
                        <div className="p-2.5 rounded-xl bg-black/10 dark:bg-white/5 text-xs">
                          <span className="opacity-70 font-mono text-[10px] block">
                            Thiệp viết tay:
                          </span>
                          <span className="font-editorial italic">"{ord.cardMessage}"</span>
                        </div>
                      )}
                    </div>
                  ))}

                  {bookings.map((bk) => (
                    <div
                      key={bk.bookingCode}
                      className="p-4 rounded-2xl border border-blue-500/20 bg-blue-500/5 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2 border-b border-blue-500/10 pb-2">
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded-full bg-blue-600 text-white text-[10px] font-mono font-bold">
                            {bk.bookingCode}
                          </span>
                          <span className="font-display font-medium text-sm">
                            Workshop: {bk.workshopTitle}
                          </span>
                        </div>
                        <span className="text-[10px] font-mono opacity-60">
                          {new Date(bk.createdAt).toLocaleDateString('vi-VN')}
                        </span>
                      </div>

                      <p className="text-xs font-sans">
                        Học viên: <strong>{bk.customerName}</strong> ({bk.customerPhone}) ·{' '}
                        {bk.preferredDate || 'Theo lịch'}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <form onSubmit={handleSaveSettings} className="space-y-4">
              {/* Auto-Reply Greeting Config */}
              <div className="p-4 rounded-2xl border border-current/10 bg-black/5 dark:bg-white/5 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold uppercase text-amber-600 dark:text-amber-400">
                    Cấu Hình Câu Chào Tự Động (Auto-Reply)
                  </span>
                </div>
                <textarea
                  rows={2}
                  value={autoReplySettings.greetingMessage}
                  onChange={(e) =>
                    setAutoReplySettings({ ...autoReplySettings, greetingMessage: e.target.value })
                  }
                  className="w-full px-3.5 py-2 rounded-xl border border-current/20 bg-transparent text-xs focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
              </div>

              <div className="p-4 rounded-2xl border border-current/10 bg-black/5 dark:bg-white/5 space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase text-amber-600 dark:text-amber-400">
                  <HelpCircle className="w-4 h-4" />
                  <span>Cách lấy Telegram Bot Token & Chat ID (1 Phút)</span>
                </div>
                <ol className="text-xs font-sans space-y-1.5 opacity-85 list-decimal list-inside leading-relaxed">
                  <li>
                    Mở app Telegram, tìm kiếm <strong>@BotFather</strong> ➔ bấm{' '}
                    <code>/newbot</code> ➔ đặt tên bot (ví dụ: <code>JU et Saigon Bot</code>).
                  </li>
                  <li>
                    Copy mã <strong>HTTP API Token</strong> dài (dạng <code>782348234:AAHqj...</code>
                    ) dán vào ô bên dưới.
                  </li>
                  <li>
                    Tìm kiếm bot <strong>@userinfobot</strong> trên Telegram để lấy số{' '}
                    <strong>Id</strong> của bạn (ví dụ: <code>123456789</code>) và dán vào ô Chat
                    ID.
                  </li>
                </ol>
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider mb-1 opacity-80 font-medium">
                  Telegram Bot Token
                </label>
                <input
                  type="text"
                  placeholder="VD: 7891234567:AAHxyz1234567890abcdef..."
                  value={settings.telegramBotToken}
                  onChange={(e) =>
                    setSettings({ ...settings, telegramBotToken: e.target.value.trim() })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-current/20 bg-transparent text-sm font-mono focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider mb-1 opacity-80 font-medium">
                  Telegram Chat ID Của Bạn Hoặc Nhóm Tiệm
                </label>
                <input
                  type="text"
                  placeholder="VD: 1892837482 hoặc -100192837482"
                  value={settings.telegramChatId}
                  onChange={(e) =>
                    setSettings({ ...settings, telegramChatId: e.target.value.trim() })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-current/20 bg-transparent text-sm font-mono focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
              </div>

              {testResult && (
                <div
                  className={`p-3 rounded-xl border text-xs font-sans ${
                    testResult.success
                      ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                      : 'border-rose-500/40 bg-rose-500/10 text-rose-600 dark:text-rose-400'
                  }`}
                >
                  {testResult.message}
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-2 pt-2">
                <button
                  type="button"
                  disabled={isTesting}
                  onClick={handleTestTelegram}
                  className="px-5 py-2.5 rounded-full border border-current/20 text-xs font-mono uppercase tracking-wider hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer"
                >
                  {isTesting ? 'Đang Kiểm Tra...' : 'Gửi Thử Tin Nhắn Test'}
                </button>

                <button
                  type="submit"
                  className={`flex-1 px-6 py-2.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider shadow-sm transition-all cursor-pointer ${
                    isDark
                      ? 'bg-amber-400 text-black hover:bg-amber-300'
                      : 'bg-[#141414] text-[#dcd8cf] hover:bg-black'
                  }`}
                >
                  {isSaved ? 'Đã Lưu Cấu Hình ✓' : 'Lưu Cài Đặt Hệ Thống'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
