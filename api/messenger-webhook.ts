import { initialFlowers } from '../src/data/flowers';
import type { Specimen } from '../src/types';

/**
 * Vercel Serverless Function: Meta Messenger Webhook AI cho JU et Saigon
 * URL Webhook: https://juet-saigon.vercel.app/api/messenger-webhook
 *
 * Biến môi trường cần cài trên Vercel (Settings -> Environment Variables):
 * - META_VERIFY_TOKEN       : Mã xác minh tùy chọn (mặc định: "juet_saigon_verify_2026")
 * - META_PAGE_ACCESS_TOKEN  : Page Access Token lấy từ Meta Developers (Messenger -> Settings)
 * - TELEGRAM_BOT_TOKEN      : Token Bot Telegram để bắn chuông khi khách chốt đơn trên Messenger
 * - TELEGRAM_CHAT_ID        : Chat ID Telegram của chủ tiệm / nhóm nhân viên
 * - OUT_OF_STOCK_IDS        : (Tùy chọn) Danh sách mã số hoa đang hết hàng, cách nhau bằng dấu phẩy. VD: "03,07"
 */

function getEstimatedPrice(flower: Specimen): number {
  if (flower.priceVnd && flower.priceVnd > 0) return flower.priceVnd;
  switch (flower.category) {
    case 'bridal':
      return 3500000;
    case 'installation':
      return 6500000;
    case 'vase':
      return 3200000;
    case 'rare':
      return 4500000;
    case 'seasonal':
    default:
      return 2200000;
  }
}

function getPriceText(flower: Specimen): string {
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

function isFlowerInStock(flower: Specimen): boolean {
  if (flower.inStock === false) return false;
  const outList = (process.env.OUT_OF_STOCK_IDS || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  if (outList.includes(flower.indexNumber) || outList.includes(flower.id)) {
    return false;
  }
  return true;
}

/**
 * Tìm các mẫu hoa CÒN HÀNG có phân khúc giá tương đương (±35%) khi mẫu khách chọn bị hết hàng
 */
function findSameTierAlternatives(target: Specimen, limit = 3): Specimen[] {
  const targetPrice = getEstimatedPrice(target);
  const available = initialFlowers.filter(
    (f) => f.id !== target.id && isFlowerInStock(f)
  );

  return available
    .sort((a, b) => {
      const diffA = Math.abs(getEstimatedPrice(a) - targetPrice);
      const diffB = Math.abs(getEstimatedPrice(b) - targetPrice);
      // Ưu tiên cùng danh mục nếu chênh lệch giá tương đương
      const catBonusA = a.category === target.category ? -300000 : 0;
      const catBonusB = b.category === target.category ? -300000 : 0;
      return diffA + catBonusA - (diffB + catBonusB);
    })
    .slice(0, limit);
}

async function sendMessengerText(psid: string, text: string, pageToken: string) {
  await fetch(`https://graph.facebook.com/v21.0/me/messages?access_token=${pageToken}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      recipient: { id: psid },
      messaging_type: 'RESPONSE',
      message: { text },
    }),
  });
}

async function sendMessengerFlowerCards(
  psid: string,
  flowers: Specimen[],
  pageToken: string
) {
  const elements = flowers.slice(0, 5).map((f) => ({
    title: `#${f.indexNumber} ${f.vietnameseName || f.name}`,
    image_url: f.image,
    subtitle: `Giá: ${getPriceText(f)} · ${f.categoryLabelVi}`,
    default_action: {
      type: 'web_url',
      url: 'https://juet-saigon.vercel.app/',
      webview_height_ratio: 'tall',
    },
    buttons: [
      {
        type: 'postback',
        title: 'Chốt Mẫu Này',
        payload: `ORDER_FLOWER_${f.indexNumber}`,
      },
      {
        type: 'web_url',
        url: 'https://juet-saigon.vercel.app/',
        title: 'Xem Chi Tiết Web',
      },
    ],
  }));

  await fetch(`https://graph.facebook.com/v21.0/me/messages?access_token=${pageToken}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      recipient: { id: psid },
      messaging_type: 'RESPONSE',
      message: {
        attachment: {
          type: 'template',
          payload: {
            template_type: 'generic',
            elements,
          },
        },
      },
    }),
  });
}

async function notifyTelegramOrder(orderCode: string, phone: string, rawText: string) {
  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!botToken || !chatId) return;

  const now = new Date().toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' });
  const text = `🌸 *[CHỐT ĐƠN TỰ ĐỘNG TỪ FANPAGE MESSENGER]*
━━━━━━━━━━━━━━━━━━
📋 *Mã Đơn*: \`${orderCode}\`
📞 *SĐT Khách*: \`${phone}\`
💬 *Nội dung khách nhắn*: ${rawText}
⏰ *Thời gian*: ${now}
━━━━━━━━━━━━━━━━━━
⚡ *Hành động*: Gọi hoặc nhắn Zalo số \`${phone}\` để xác nhận giao hoa ngay!`;

  await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      parse_mode: 'Markdown',
    }),
  });
}

export default async function handler(req: any, res: any) {
  // 1. Xác minh Webhook với Meta (GET)
  if (req.method === 'GET') {
    const mode = req.query['hub.mode'];
    const token = req.query['hub.verify_token'];
    const challenge = req.query['hub.challenge'];
    const verifyToken = process.env.META_VERIFY_TOKEN || 'juet_saigon_verify_2026';

    if (mode === 'subscribe' && token === verifyToken) {
      return res.status(200).send(challenge);
    }
    return res.status(403).send('Forbidden: Invalid verify token');
  }

  // 2. Nhận tin nhắn từ Messenger (POST)
  if (req.method === 'POST') {
    const body = req.body;
    if (body?.object !== 'page') {
      return res.status(404).send('Not a page event');
    }

    const pageToken = process.env.META_PAGE_ACCESS_TOKEN;

    for (const entry of body.entry || []) {
      const event = entry.messaging?.[0];
      if (!event || !event.sender?.id) continue;

      const senderPsid = event.sender.id;
      const incomingText: string =
        event.message?.text ||
        (event.postback?.payload?.startsWith('ORDER_FLOWER_')
          ? `Chốt mẫu số ${event.postback.payload.replace('ORDER_FLOWER_', '')}`
          : '');

      if (!incomingText || !pageToken) continue;

      const normalized = incomingText.toLowerCase();

      // A. Khách gửi SĐT -> Tự động chốt đơn & bắn chuông Telegram
      const phoneMatch = incomingText.replace(/[\s.-]/g, '').match(/(0[35789]\d{8})/);
      if (phoneMatch) {
        const phone = phoneMatch[1];
        const orderCode = `JUET-${Math.floor(1000 + Math.random() * 9000)}`;
        await notifyTelegramOrder(orderCode, phone, incomingText);
        await sendMessengerText(
          senderPsid,
          `✨ Cảm ơn bạn! Hệ thống JU et Saigon đã tự động tiếp nhận đơn hàng.\n\n📋 Mã đơn: ${orderCode}\n📞 SĐT: ${phone}\n\nNghệ nhân tiệm đã nhận được thông báo và sẽ gọi xác nhận địa chỉ & lời chúc thiệp sáp cho bạn trong ít phút ạ!`,
          pageToken
        );
        continue;
      }

      // B. Tìm mẫu hoa cụ thể khách hỏi
      const exactMatch = initialFlowers.find(
        (f) =>
          normalized.includes(f.vietnameseName.toLowerCase()) ||
          normalized.includes(f.name.toLowerCase()) ||
          normalized.includes(`số ${f.indexNumber}`) ||
          normalized.includes(`#${f.indexNumber}`)
      );

      if (exactMatch) {
        if (!isFlowerInStock(exactMatch)) {
          // HẾT HÀNG -> Tự động đề xuất mẫu CÙNG PHÂN KHÚC GIÁ đang sẵn trong kho
          const alternatives = findSameTierAlternatives(exactMatch, 3);
          await sendMessengerText(
            senderPsid,
            `Dạ mẫu "${exactMatch.vietnameseName}" (#${exactMatch.indexNumber}) hiện vừa tạm hết hoa tươi trong ngày ạ 🌸.\n\nĐể bạn không phải chờ lâu, Trợ lý gửi ngay **3 mẫu thiết kế sẵn có cùng phân khúc giá (${getPriceText(exactMatch)})** đang có hoa nhập khẩu rất đẹp tại kho:`,
            pageToken
          );
          await sendMessengerFlowerCards(senderPsid, alternatives, pageToken);
        } else {
          await sendMessengerText(
            senderPsid,
            `Dạ mẫu "${exactMatch.vietnameseName}" hiện đang có sẵn hoa tươi tại kho JU et Saigon! Em gửi bạn ảnh thực tế & báo giá (${getPriceText(exactMatch)}):`,
            pageToken
          );
          await sendMessengerFlowerCards(senderPsid, [exactMatch], pageToken);
        }
        continue;
      }

      // C. Lọc theo danh mục / dịp tặng & chỉ lấy mẫu CÒN HÀNG trong kho
      let pool = initialFlowers.filter(isFlowerInStock);
      let intro =
        'Chào bạn đến với JU et Saigon 🌸. Mình gửi bạn ảnh thực tế từ kho kèm báo giá các mẫu đang sẵn hoa tươi hôm nay (nhắn SĐT nếu bạn muốn chốt đơn ngay nhé):';

      if (normalized.includes('cưới') || normalized.includes('cô dâu')) {
        pool = pool.filter((f) => f.category === 'bridal');
        intro = '💐 Gửi bạn các mẫu **Hoa Cưới Độc Bản** đang sẵn hoa nhập khẩu trong kho kèm báo giá:';
      } else if (normalized.includes('bình') || normalized.includes('để bàn')) {
        pool = pool.filter((f) => f.category === 'vase');
        intro = '🏺 Gửi bạn các mẫu **Bình Hoa Nghệ Thuật** đang có sẵn trong kho kèm báo giá:';
      } else if (normalized.includes('khai trương') || normalized.includes('sự kiện')) {
        pool = pool.filter((f) => f.category === 'installation');
        intro = '✨ Gửi bạn các mẫu **Hoa Khai Trương & Điêu Khắc** trong kho kèm báo giá:';
      }

      const selected = pool.length > 0 ? pool.slice(0, 3) : initialFlowers.slice(0, 3);
      await sendMessengerText(senderPsid, intro, pageToken);
      await sendMessengerFlowerCards(senderPsid, selected, pageToken);
    }

    return res.status(200).send('EVENT_RECEIVED');
  }

  return res.status(405).send('Method Not Allowed');
}
