import {
  Specimen,
  ChatAttachment,
  ChatConversation,
  ChatMessage,
  AutoReplySettings,
  CommissionOrder,
} from '../types';
import { initialFlowers } from '../data/flowers';
import { sendCommissionNotification } from './notificationService';

const CONVERSATIONS_KEY = 'juet_chat_conversations';
const AUTO_REPLY_SETTINGS_KEY = 'juet_auto_reply_settings';
export const CHAT_UPDATED_EVENT = 'juet_chat_updated';
export const VISITOR_CONV_ID = 'conv-visitor-live';

export const defaultAutoReplySettings: AutoReplySettings = {
  globalAutoReply: true,
  replyDelayMs: 900,
  greetingMessage:
    'Chào mừng bạn đến với JU et Saigon 🌸. Tôi là Trợ lý Nghệ nhân tự động — bạn đang tìm hoa cho dịp nào (Hoa cưới, Sinh nhật, Bình hoa nghệ thuật...) để tôi gửi ảnh mẫu từ kho và báo giá ngay nhé?',
  staffAwayNote:
    'Hiện nhân viên tư vấn đang bận cắm hoa, Trợ lý Tự động sẽ gửi ảnh kho & báo giá ngay cho bạn!',
};

export function emitChatUpdate(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(CHAT_UPDATED_EVENT));
  }
}

export function getAutoReplySettings(): AutoReplySettings {
  try {
    const raw = localStorage.getItem(AUTO_REPLY_SETTINGS_KEY);
    if (raw) {
      return { ...defaultAutoReplySettings, ...JSON.parse(raw) };
    }
  } catch {}
  return defaultAutoReplySettings;
}

export function saveAutoReplySettings(settings: AutoReplySettings): void {
  try {
    localStorage.setItem(AUTO_REPLY_SETTINGS_KEY, JSON.stringify(settings));
    emitChatUpdate();
  } catch (err) {
    console.error('Failed to save auto-reply settings:', err);
  }
}

/**
 * Định dạng báo giá chuẩn Atelier từ kho hoa
 */
export function getFlowerPriceText(flower: Specimen): string {
  if (flower.priceVnd && flower.priceVnd > 0) {
    return `${flower.priceVnd.toLocaleString('vi-VN')}đ`;
  }
  switch (flower.category) {
    case 'bridal':
      return '2.800.000đ – 4.500.000đ';
    case 'installation':
      return '4.500.000đ – 12.000.000đ';
    case 'vase':
      return '2.200.000đ – 4.800.000đ';
    case 'rare':
      return '3.200.000đ – 6.500.000đ';
    case 'seasonal':
    default:
      return '1.500.000đ – 3.200.000đ';
  }
}

/**
 * Tạo thẻ ảnh + báo giá từ 1 mẫu hoa trong kho
 */
export function createFlowerAttachment(
  flower: Specimen,
  customImageUrl?: string,
  customPrice?: string,
  customNote?: string
): ChatAttachment {
  return {
    flowerId: flower.id,
    flowerName: flower.vietnameseName || flower.name,
    indexNumber: flower.indexNumber,
    categoryLabel: flower.categoryLabelVi || flower.categoryLabelEn,
    imageUrl: customImageUrl || flower.image,
    priceText: customPrice?.trim() || getFlowerPriceText(flower),
    dimensions: flower.dimensions,
    note: customNote?.trim() || flower.shortDescriptionVi,
  };
}

function createInitialVisitorConversation(): ChatConversation {
  const settings = getAutoReplySettings();
  const now = new Date().toISOString();
  return {
    id: VISITOR_CONV_ID,
    customerName: 'Khách Ghé Thăm Website',
    status: 'active',
    autoReplyEnabled: settings.globalAutoReply,
    unreadByStaff: 0,
    lastMessageAt: now,
    messages: [
      {
        id: `msg-welcome-${Date.now()}`,
        sender: 'bot',
        text: settings.greetingMessage,
        timestamp: now,
      },
    ],
  };
}

export function getConversations(): ChatConversation[] {
  try {
    const raw = localStorage.getItem(CONVERSATIONS_KEY);
    if (raw) {
      const parsed: ChatConversation[] = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch {}
  const initial = [createInitialVisitorConversation()];
  saveConversations(initial);
  return initial;
}

export function saveConversations(conversations: ChatConversation[]): void {
  try {
    localStorage.setItem(CONVERSATIONS_KEY, JSON.stringify(conversations));
    emitChatUpdate();
  } catch (err) {
    console.error('Failed to save conversations:', err);
  }
}

export function getVisitorConversation(): ChatConversation {
  const all = getConversations();
  const found = all.find((c) => c.id === VISITOR_CONV_ID);
  if (found) return found;
  const created = createInitialVisitorConversation();
  saveConversations([created, ...all]);
  return created;
}

export function appendMessageToConversation(
  conversationId: string,
  message: Omit<ChatMessage, 'id' | 'timestamp'>,
  updates?: Partial<Pick<ChatConversation, 'customerName' | 'customerPhone' | 'status' | 'unreadByStaff'>>
): ChatConversation {
  const all = getConversations();
  const now = new Date().toISOString();
  const newMsg: ChatMessage = {
    ...message,
    id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    timestamp: now,
  };

  let targetConv: ChatConversation | undefined;
  const nextAll = all.map((conv) => {
    if (conv.id !== conversationId) return conv;
    const unread =
      updates?.unreadByStaff !== undefined
        ? updates.unreadByStaff
        : message.sender === 'customer'
        ? conv.unreadByStaff + 1
        : conv.unreadByStaff;

    targetConv = {
      ...conv,
      ...updates,
      unreadByStaff: unread,
      lastMessageAt: now,
      messages: [...conv.messages, newMsg],
    };
    return targetConv;
  });

  if (!targetConv) {
    const fresh = createInitialVisitorConversation();
    targetConv = {
      ...fresh,
      id: conversationId,
      ...updates,
      lastMessageAt: now,
      messages: [...fresh.messages, newMsg],
    };
    saveConversations([targetConv, ...all]);
    return targetConv;
  }

  saveConversations(nextAll);
  return targetConv;
}

export function toggleConversationAutoReply(conversationId: string, enabled: boolean): void {
  const all = getConversations();
  const nextAll = all.map((c) =>
    c.id === conversationId ? { ...c, autoReplyEnabled: enabled } : c
  );
  saveConversations(nextAll);
}

export function markConversationRead(conversationId: string): void {
  const all = getConversations();
  const nextAll = all.map((c) =>
    c.id === conversationId ? { ...c, unreadByStaff: 0 } : c
  );
  saveConversations(nextAll);
}

export function clearVisitorConversation(): void {
  const all = getConversations().filter((c) => c.id !== VISITOR_CONV_ID);
  const fresh = createInitialVisitorConversation();
  saveConversations([fresh, ...all]);
}

/**
 * Bộ não Tự Động Trả Lời, Lấy Ảnh Kho & Báo Giá + Tự Động Chốt Đơn
 */
export async function processCustomerMessageWithAutoReply(
  conversationId: string,
  customerText: string,
  selectedFlowerForOrder?: Specimen | null
): Promise<ChatMessage | null> {
  const settings = getAutoReplySettings();
  const all = getConversations();
  const conv = all.find((c) => c.id === conversationId);
  if (!conv) return null;

  // Nếu cả hệ thống hoặc hội thoại này đang tắt Auto-Reply -> nhân viên đang tự rep
  if (!settings.globalAutoReply || !conv.autoReplyEnabled) {
    return null;
  }

  const normalized = customerText.toLowerCase();

  // 1. Kiểm tra xem khách có để lại Số Điện Thoại để chốt đơn không
  const phoneMatch = customerText.replace(/[\s.-]/g, '').match(/(0[35789]\d{8})/);
  if (phoneMatch) {
    const phone = phoneMatch[1];
    const orderCode = `JUET-${Math.floor(1000 + Math.random() * 9000)}`;

    // Tìm mẫu hoa gần nhất khách vừa xem/chọn trong hội thoại
    let lastFlowerName = selectedFlowerForOrder
      ? selectedFlowerForOrder.vietnameseName || selectedFlowerForOrder.name
      : 'Thiết Kế Hoa Theo Tư Vấn Chat';
    let lastFlowerIndex = selectedFlowerForOrder?.indexNumber;

    if (!selectedFlowerForOrder) {
      for (let i = conv.messages.length - 1; i >= 0; i--) {
        const atts = conv.messages[i].attachments;
        if (atts && atts.length > 0) {
          lastFlowerName = atts[0].flowerName;
          lastFlowerIndex = atts[0].indexNumber;
          break;
        }
      }
    }

    const order: CommissionOrder = {
      orderCode,
      senderName: conv.customerName === 'Khách Ghé Thăm Website' ? 'Khách Chốt Qua Livechat' : conv.customerName,
      senderPhone: phone,
      flowerName: lastFlowerName,
      flowerIndex: lastFlowerIndex,
      customNote: `Chốt tự động từ tin nhắn: "${customerText}"`,
      createdAt: new Date().toISOString(),
    };

    // Tự động lưu vào Atelier Hub & bắn chuông Telegram
    await sendCommissionNotification(order);

    const replyText = `✨ Đã tiếp nhận & chốt đơn tự động thành công!\n\n📋 Mã đơn: ${orderCode}\n💐 Tác phẩm: ${lastFlowerName}\n📞 SĐT liên hệ: ${phone}\n\nHệ thống đã lập tức chuyển đơn về xưởng hoa JU et Saigon (và gửi chuông báo cho Nghệ nhân). Tiệm sẽ gọi xác nhận địa chỉ & lời chúc thiệp sáp trong ít phút tới ạ!`;

    const updated = appendMessageToConversation(
      conversationId,
      {
        sender: 'bot',
        text: replyText,
        orderCode,
      },
      {
        customerPhone: phone,
        status: 'order_captured',
      }
    );

    return updated.messages[updated.messages.length - 1];
  }

  // 2. Khách bấm/nhắn muốn chốt đơn nhưng chưa ghi SĐT
  if (
    normalized.includes('chốt đơn') ||
    normalized.includes('đặt hoa') ||
    normalized.includes('đặt mẫu') ||
    normalized.includes('mua mẫu')
  ) {
    const replyText =
      'Dạ tuyệt vời ạ! 🌸 Để hệ thống tự động tạo mã đơn và chuyển ngay về xưởng hoa giữ cành đẹp nhất, bạn vui lòng nhắn giúp tiệm:\n\n• Số điện thoại liên hệ\n• Địa chỉ & ngày giờ cần giao\n• Lời chúc viết thiệp sáp (nếu có)\n\nVí dụ: "0909123456 giao 14h hôm nay tại Q.1, thiệp: Chúc mừng sinh nhật"';

    const updated = appendMessageToConversation(conversationId, {
      sender: 'bot',
      text: replyText,
    });
    return updated.messages[updated.messages.length - 1];
  }

  // 3. Tìm kiếm mẫu hoa khớp từ khóa trong kho (19 tác phẩm)
  let matchedFlowers: Specimen[] = [];
  let introText = '';

  // Tìm theo tên hoa cụ thể hoặc mã số
  const exactMatches = initialFlowers.filter(
    (f) =>
      normalized.includes(f.vietnameseName.toLowerCase()) ||
      normalized.includes(f.name.toLowerCase()) ||
      (normalized.includes(`số ${f.indexNumber}`) || normalized.includes(`#${f.indexNumber}`))
  );

  if (exactMatches.length > 0) {
    matchedFlowers = exactMatches.slice(0, 2);
    introText = `Dạ, mình gửi bạn hình ảnh thực tế từ kho và báo giá chi tiết của tác phẩm bạn quan tâm ạ:`;
  } else if (normalized.includes('cưới') || normalized.includes('cô dâu') || normalized.includes('bridal')) {
    matchedFlowers = initialFlowers.filter((f) => f.category === 'bridal').slice(0, 3);
    introText = `💐 Với **Hoa Cưới Độc Bản (Bridal Haute Couture)**, tiệm gửi bạn các mẫu đang sẵn hoa nhập khẩu trong kho kèm báo giá tham khảo:`;
  } else if (
    normalized.includes('bình') ||
    normalized.includes('vase') ||
    normalized.includes('để bàn') ||
    normalized.includes('phòng khách')
  ) {
    matchedFlowers = initialFlowers.filter((f) => f.category === 'vase').slice(0, 3);
    introText = `🏺 Với dòng **Bình Hoa Nghệ Thuật**, mình trích xuất ảnh kho mới nhất kèm mức giá chi tiết để bạn chọn nhé:`;
  } else if (
    normalized.includes('khai trương') ||
    normalized.includes('sự kiện') ||
    normalized.includes('lớn') ||
    normalized.includes('sảnh') ||
    normalized.includes('installation')
  ) {
    matchedFlowers = initialFlowers.filter((f) => f.category === 'installation').slice(0, 3);
    introText = `✨ Với dòng **Hoa Điêu Khắc & Sự Kiện (Installation)**, tiệm gửi bạn các mẫu thiết kế ấn tượng nhất trong kho:`;
  } else if (
    normalized.includes('hiếm') ||
    normalized.includes('độc bản') ||
    normalized.includes('sang') ||
    normalized.includes('vip') ||
    normalized.includes('đối tác')
  ) {
    matchedFlowers = initialFlowers.filter((f) => f.category === 'rare').slice(0, 3);
    introText = `👑 Dòng **Hoa Nhập Khẩu Quý Hiếm** dành riêng cho dịp VIP & Đối tác — gửi bạn ảnh kho và báo giá:`;
  } else if (
    normalized.includes('giá') ||
    normalized.includes('bao nhiêu') ||
    normalized.includes('sinh nhật') ||
    normalized.includes('tặng') ||
    normalized.includes('mẫu') ||
    normalized.includes('kho')
  ) {
    matchedFlowers = [
      initialFlowers[0],
      initialFlowers.find((f) => f.category === 'seasonal') || initialFlowers[1],
      initialFlowers.find((f) => f.category === 'vase') || initialFlowers[2],
    ].filter(Boolean) as Specimen[];
    introText = `🌸 Tiệm gửi bạn **Bảng Báo Giá & Ảnh Thực Tế Trong Kho** của 3 dòng hoa được khách đặt nhiều nhất hôm nay (tặng kèm thiệp sáp thủ công):`;
  } else {
    matchedFlowers = initialFlowers.slice(0, 2);
    introText = `Cảm ơn bạn đã nhắn tin cho JU et Saigon 🌿. Mình gửi trước 2 tác phẩm nổi bật đang có sẵn hoa tươi trong kho kèm báo giá để bạn tham khảo. Bạn muốn xem thêm dòng hoa nào cứ nhắn nhé!`;
  }

  const attachments = matchedFlowers.map((f) => createFlowerAttachment(f));

  const updated = appendMessageToConversation(conversationId, {
    sender: 'bot',
    text: introText,
    attachments,
  });

  return updated.messages[updated.messages.length - 1];
}
