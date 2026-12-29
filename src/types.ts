export interface Specimen {
  id: string;
  indexNumber: string;
  sku?: string;
  name: string;
  vietnameseName: string;
  latinName: string;
  category: 'bridal' | 'installation' | 'seasonal' | 'rare' | 'vase';
  categoryLabelEn: string;
  categoryLabelVi: string;
  shortDescriptionEn: string;
  shortDescriptionVi: string;
  storyEn: string;
  storyVi: string;
  botanicalNotesEn?: string;
  botanicalNotesVi?: string;
  materials: string[];
  materialsVi: string[];
  scent?: {
    top: string;
    heart: string;
    base: string;
    intensity: number;
    mood: string;
  };
  dimensions?: string;
  seasonality?: string;
  priceVnd: number;
  priceUsd: number;
  inStock?: boolean;
  image: string;
  galleryImages: {
    url: string;
    captionVi: string;
    captionEn: string;
  }[];
  audioFrequency?: number;
  pinnedToLanding?: boolean;
}

export interface Workshop {
  id: string;
  indexNumber: string;
  titleVi: string;
  titleEn: string;
  subtitleVi: string;
  subtitleEn: string;
  descriptionVi: string;
  descriptionEn: string;
  highlightsVi: string[];
  duration: string;
  groupSize: string;
  locationVi: string;
  pricePerPaxVnd: number;
  image: string;
}

export interface AtelierData {
  name: string;
  tagline: string;
  subTaglineVi: string;
  subTaglineEn: string;
  addressVi: string;
  phone: string;
  phoneFormatted: string;
  email: string;
  instagramUrl: string;
  facebookUrl: string;
  zaloUrl: string;
  hoursVi: string;
  heroSlides: {
    id: string;
    titleVi: string;
    subtitleVi: string;
    image: string;
  }[];
}

export type ViewMode = 'duo' | 'solo';

export interface CommissionOrder {
  orderCode: string;
  senderName: string;
  senderPhone: string;
  recipientName?: string;
  recipientAddress?: string;
  deliveryDate?: string;
  flowerName: string;
  flowerIndex?: string;
  cardMessage?: string;
  customNote?: string;
  createdAt: string;
}

export interface WorkshopBooking {
  bookingCode: string;
  workshopTitle: string;
  customerName: string;
  customerPhone: string;
  preferredDate?: string;
  note?: string;
  createdAt: string;
}

export interface NotificationSettings {
  telegramBotToken: string;
  telegramChatId: string;
  googleSheetWebhookUrl: string;
  enableTelegram: boolean;
  enableGoogleSheet: boolean;
}

export interface ChatAttachment {
  flowerId: string;
  flowerName: string;
  indexNumber: string;
  categoryLabel: string;
  imageUrl: string;
  priceText: string;
  dimensions?: string;
  note?: string;
}

export interface ChatMessage {
  id: string;
  sender: 'customer' | 'bot' | 'staff';
  text: string;
  attachments?: ChatAttachment[];
  orderCode?: string;
  timestamp: string;
}

export interface ChatConversation {
  id: string;
  customerName: string;
  customerPhone?: string;
  status: 'active' | 'order_captured' | 'resolved';
  autoReplyEnabled: boolean;
  unreadByStaff: number;
  lastMessageAt: string;
  messages: ChatMessage[];
}

export interface AutoReplySettings {
  globalAutoReply: boolean;
  replyDelayMs: number;
  greetingMessage: string;
  staffAwayNote: string;
}
