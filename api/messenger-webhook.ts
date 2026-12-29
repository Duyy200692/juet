interface Product {
  id: string;
  handle: string;
  title: string;
  category: 'bo-hoa' | 'gio-hoa' | 'hoa-cuoi' | 'khai-truong' | 'lan-ho-diep';
  priceVnd: number;
  available: boolean;
  image: string;
  url: string;
}

const CATALOG: Product[] = [
  {
    "id": "1073767543",
    "handle": "gio005",
    "title": "GIO005",
    "category": "gio-hoa",
    "priceVnd": 13400000,
    "available": false,
    "image": "https://cdn.hstatic.net/products/200000933631/dsc00710_6d36971cac4145c28cef12942f8c5d12.jpg",
    "url": "https://juinternational.com/products/gio005"
  },
  {
    "id": "1073767211",
    "handle": "bo056",
    "title": "BO056",
    "category": "bo-hoa",
    "priceVnd": 8000000,
    "available": false,
    "image": "https://cdn.hstatic.net/products/200000933631/dsc00682_129236bdd78847af8eab7faaa16e1c79.jpg",
    "url": "https://juinternational.com/products/bo056"
  },
  {
    "id": "1073767174",
    "handle": "bo055",
    "title": "BO055",
    "category": "bo-hoa",
    "priceVnd": 5600000,
    "available": false,
    "image": "https://cdn.hstatic.net/products/200000933631/dsc00664_fcfdf72461fb4569920c43665670984d.jpg",
    "url": "https://juinternational.com/products/bo055"
  },
  {
    "id": "1073767165",
    "handle": "bo054",
    "title": "BO054",
    "category": "bo-hoa",
    "priceVnd": 2700000,
    "available": false,
    "image": "https://cdn.hstatic.net/products/200000933631/dsc00756_24469906cc014c2da790be17b4314ec3.jpg",
    "url": "https://juinternational.com/products/bo054"
  },
  {
    "id": "1073767159",
    "handle": "bo053",
    "title": "BO053",
    "category": "bo-hoa",
    "priceVnd": 6200000,
    "available": false,
    "image": "https://cdn.hstatic.net/products/200000933631/z7593679761120_121b97b620b92e01bb99c0fc65aac6ab_cabaa5d3bdf9498fa30dc410c8371e18.jpg",
    "url": "https://juinternational.com/products/bo053"
  },
  {
    "id": "1073767116",
    "handle": "bo052",
    "title": "BO052",
    "category": "bo-hoa",
    "priceVnd": 3000000,
    "available": false,
    "image": "https://cdn.hstatic.net/products/200000933631/dsc00698_e61c43c6f6e749c499085082aaeffe58.jpg",
    "url": "https://juinternational.com/products/bo052"
  },
  {
    "id": "1073766842",
    "handle": "bo051",
    "title": "BO051",
    "category": "bo-hoa",
    "priceVnd": 4400000,
    "available": false,
    "image": "https://cdn.hstatic.net/products/200000933631/dsc00745_f0039c1eef9346dd9d1f4defd215876b.jpg",
    "url": "https://juinternational.com/products/bo051"
  },
  {
    "id": "1073766185",
    "handle": "bo050",
    "title": "BO050",
    "category": "bo-hoa",
    "priceVnd": 2600000,
    "available": false,
    "image": "https://cdn.hstatic.net/products/200000933631/dsc00733_f1a997fff33549d990cad0aaad5c29a8.jpg",
    "url": "https://juinternational.com/products/bo050"
  },
  {
    "id": "1069224592",
    "handle": "cuoi001",
    "title": "CUOI001",
    "category": "hoa-cuoi",
    "priceVnd": 1050000,
    "available": false,
    "image": "https://cdn.hstatic.net/products/200000933631/dsc08200_5454b40c6b004733b51100c1483eeec1.jpg",
    "url": "https://juinternational.com/products/cuoi001"
  },
  {
    "id": "1069224607",
    "handle": "cuoi002",
    "title": "CUOI002",
    "category": "hoa-cuoi",
    "priceVnd": 2460000,
    "available": false,
    "image": "https://cdn.hstatic.net/products/200000933631/dsc08262_a1573f5821b04088b8c3497a589fa342.jpg",
    "url": "https://juinternational.com/products/cuoi002"
  },
  {
    "id": "1071512364",
    "handle": "cuoi003",
    "title": "CUOI003",
    "category": "hoa-cuoi",
    "priceVnd": 2415000,
    "available": false,
    "image": "https://cdn.hstatic.net/products/200000933631/dsc06589_57715d32dd8945cc8b8b200c8c28bd06.jpg",
    "url": "https://juinternational.com/products/cuoi003"
  },
  {
    "id": "1071513618",
    "handle": "cuoi004",
    "title": "CUOI004",
    "category": "hoa-cuoi",
    "priceVnd": 1950000,
    "available": false,
    "image": "https://cdn.hstatic.net/products/200000933631/dsc06745_6a6d197514414572ac8913013710caf6.jpg",
    "url": "https://juinternational.com/products/cuoi004"
  },
  {
    "id": "1071513683",
    "handle": "cuoi005",
    "title": "CUOI005",
    "category": "hoa-cuoi",
    "priceVnd": 1575000,
    "available": false,
    "image": "https://cdn.hstatic.net/products/200000933631/dsc06694_fe89578191184866b6975c7c77f88046.jpg",
    "url": "https://juinternational.com/products/cuoi005"
  },
  {
    "id": "1071513729",
    "handle": "cuoi006",
    "title": "CUOI006",
    "category": "hoa-cuoi",
    "priceVnd": 2355000,
    "available": false,
    "image": "https://cdn.hstatic.net/products/200000933631/dsc06820_2df48e30b3b94a3f83b87ec03768df61.jpg",
    "url": "https://juinternational.com/products/cuoi006"
  },
  {
    "id": "1071513773",
    "handle": "cuoi007",
    "title": "CUOI007",
    "category": "hoa-cuoi",
    "priceVnd": 1067500,
    "available": false,
    "image": "https://cdn.hstatic.net/products/200000933631/dsc06551_f2d2cfe617c8424090c0ca0091c9d3fe.jpg",
    "url": "https://juinternational.com/products/cuoi007"
  },
  {
    "id": "1071513943",
    "handle": "cuoi009",
    "title": "CUOI008",
    "category": "hoa-cuoi",
    "priceVnd": 1697500,
    "available": false,
    "image": "https://cdn.hstatic.net/products/200000933631/dsc06610_745b8edbd9d9433a88807d6075cf828f.jpg",
    "url": "https://juinternational.com/products/cuoi009"
  },
  {
    "id": "1069132258",
    "handle": "kt001",
    "title": "BO006",
    "category": "khai-truong",
    "priceVnd": 0,
    "available": true,
    "image": "https://cdn.hstatic.net/products/200000933631/dsc08479__1__d2c9abde2e1348769b25795731916d85.jpg",
    "url": "https://juinternational.com/products/kt001"
  },
  {
    "id": "1069175437",
    "handle": "chau001",
    "title": "CHAU001",
    "category": "khai-truong",
    "priceVnd": 4630000,
    "available": true,
    "image": "https://cdn.hstatic.net/products/200000933631/chau001_9fee56416bd049778440ba7873162925.jpg",
    "url": "https://juinternational.com/products/chau001"
  },
  {
    "id": "1069175461",
    "handle": "chau003",
    "title": "CHAU003",
    "category": "khai-truong",
    "priceVnd": 4390000,
    "available": true,
    "image": "https://cdn.hstatic.net/products/200000933631/gen-h-z6852270110516_26e39b313de0aad0bfa03e0592efb360_ab6e0977df1549e48b1fcb4099037caf.jpg",
    "url": "https://juinternational.com/products/chau003"
  },
  {
    "id": "1069175486",
    "handle": "chau005-1",
    "title": "CHAU005",
    "category": "khai-truong",
    "priceVnd": 9730000,
    "available": true,
    "image": "https://cdn.hstatic.net/products/200000933631/gen-h-z6852271485659_e52260d27549bc6b2510a36e9cae7280_5b9057c8952840c9ab92fc4e3e29a9bf.jpg",
    "url": "https://juinternational.com/products/chau005-1"
  },
  {
    "id": "1071613552",
    "handle": "chau007",
    "title": "CHAU007",
    "category": "khai-truong",
    "priceVnd": 4905000,
    "available": false,
    "image": "https://cdn.hstatic.net/products/200000933631/dsc05737_de55eb4092af4b3b8c41b0c790206448.jpg",
    "url": "https://juinternational.com/products/chau007"
  },
  {
    "id": "1071613576",
    "handle": "chau008",
    "title": "CHAU008",
    "category": "khai-truong",
    "priceVnd": 4935000,
    "available": false,
    "image": "https://cdn.hstatic.net/products/200000933631/dsc05220_7c4dfdf7f29a4b7d8174e275f6a804df.jpg",
    "url": "https://juinternational.com/products/chau008"
  },
  {
    "id": "1071613586",
    "handle": "chau009",
    "title": "CHAU009",
    "category": "khai-truong",
    "priceVnd": 5600000,
    "available": false,
    "image": "https://cdn.hstatic.net/products/200000933631/dsc05192_4b9ac157369a45c6b66631ec4fd75055.jpg",
    "url": "https://juinternational.com/products/chau009"
  },
  {
    "id": "1071613617",
    "handle": "chau013",
    "title": "CHAU011",
    "category": "khai-truong",
    "priceVnd": 6275000,
    "available": false,
    "image": "https://cdn.hstatic.net/products/200000933631/dsc05081_142c4b0ea6c04969a383712eac2d755d.jpg",
    "url": "https://juinternational.com/products/chau013"
  },
  {
    "id": "1071560300",
    "handle": "lan001",
    "title": "LAN001",
    "category": "lan-ho-diep",
    "priceVnd": 5800000,
    "available": false,
    "image": "https://cdn.hstatic.net/products/200000933631/558198641_122165417354781635_7440172252574049783_n_d2bd1bfcb5684295a5905ae2621627ba.jpg",
    "url": "https://juinternational.com/products/lan001"
  },
  {
    "id": "1071746020",
    "handle": "lan002",
    "title": "LAN002",
    "category": "lan-ho-diep",
    "priceVnd": 6800000,
    "available": false,
    "image": "https://cdn.hstatic.net/products/200000933631/dsc07637_1cb98f18222b4c11948d837479de6b5b.jpg",
    "url": "https://juinternational.com/products/lan002"
  },
  {
    "id": "1071746119",
    "handle": "lan003",
    "title": "LAN003",
    "category": "lan-ho-diep",
    "priceVnd": 6400000,
    "available": false,
    "image": "https://cdn.hstatic.net/products/200000933631/dsc07657__1__1d133ad220594e79a0705b78ee1fef91.jpg",
    "url": "https://juinternational.com/products/lan003"
  },
  {
    "id": "1072197573",
    "handle": "lan004",
    "title": "LAN004",
    "category": "lan-ho-diep",
    "priceVnd": 8900000,
    "available": false,
    "image": "https://cdn.hstatic.net/products/200000933631/dsc07675_6073858eef2f4a5c91b995a15c7050f5.jpg",
    "url": "https://juinternational.com/products/lan004"
  },
  {
    "id": "1072197579",
    "handle": "lan005",
    "title": "LAN005",
    "category": "lan-ho-diep",
    "priceVnd": 8700000,
    "available": false,
    "image": "https://cdn.hstatic.net/products/200000933631/dsc08868_9a84b758691045c38f75993ca0d515d9.jpg",
    "url": "https://juinternational.com/products/lan005"
  },
  {
    "id": "1072197593",
    "handle": "lan006",
    "title": "LAN006",
    "category": "lan-ho-diep",
    "priceVnd": 3400000,
    "available": false,
    "image": "https://cdn.hstatic.net/products/200000933631/dsc09315_93f83576efa54133a57009790e2d1d38.jpg",
    "url": "https://juinternational.com/products/lan006"
  },
  {
    "id": "1072197604",
    "handle": "lan007",
    "title": "LAN007",
    "category": "lan-ho-diep",
    "priceVnd": 13100000,
    "available": false,
    "image": "https://cdn.hstatic.net/products/200000933631/dsc09287_d4d7d3ff156d44a086d6cf063f5e4de2.jpg",
    "url": "https://juinternational.com/products/lan007"
  },
  {
    "id": "1072197613",
    "handle": "lan008",
    "title": "LAN008",
    "category": "lan-ho-diep",
    "priceVnd": 15300000,
    "available": false,
    "image": "https://cdn.hstatic.net/products/200000933631/dsc09267_5b483cd4f9cb4ada883cceeef1c34821.jpg",
    "url": "https://juinternational.com/products/lan008"
  }
];

const CATEGORY_LABELS: Record<string, string> = {
  'bo-hoa': 'Bó Hoa Nghệ Thuật',
  'gio-hoa': 'Giỏ Hoa Thiết Kế',
  'hoa-cuoi': 'Hoa Cưới Độc Bản',
  'khai-truong': 'Hoa Khai Trương',
  'lan-ho-diep': 'Lan Hồ Điệp Cao Cấp',
};

function formatPrice(vnd: number): string {
  if (!vnd || vnd <= 0) return 'Liên hệ báo giá';
  return `${vnd.toLocaleString('vi-VN')}đ`;
}

function isProductInStock(p: Product): boolean {
  const outList = (process.env.OUT_OF_STOCK_IDS || '')
    .toLowerCase()
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  if (outList.includes(p.handle.toLowerCase()) || outList.includes(p.title.toLowerCase())) {
    return false;
  }
  return true;
}

function findSameTierAlternatives(target: Product, limit = 3): Product[] {
  const available = CATALOG.filter((p) => p.handle !== target.handle && isProductInStock(p));
  return available
    .sort((a, b) => {
      const diffA = Math.abs(a.priceVnd - target.priceVnd);
      const diffB = Math.abs(b.priceVnd - target.priceVnd);
      const catBonusA = a.category === target.category ? -500000 : 0;
      const catBonusB = b.category === target.category ? -500000 : 0;
      return diffA + catBonusA - (diffB + catBonusB);
    })
    .slice(0, limit);
}

function extractBudgetVnd(text: string): number | null {
  const m1 = text.match(/(\d+(?:[.,]\d+)?)\s*(?:triệu|tr|m)\b/i);
  if (m1) return Math.round(parseFloat(m1[1].replace(',', '.')) * 1000000);
  const m2 = text.match(/(\d{3,4})\s*k\b/i);
  if (m2) return parseInt(m2[1], 10) * 1000;
  return null;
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

async function sendMessengerProductCards(psid: string, products: Product[], pageToken: string) {
  const elements = products.slice(0, 5).map((p) => ({
    title: `${p.title} — ${formatPrice(p.priceVnd)}`,
    image_url: p.image,
    subtitle: CATEGORY_LABELS[p.category] || 'JU et Saigon',
    default_action: {
      type: 'web_url',
      url: p.url,
      webview_height_ratio: 'tall',
    },
    buttons: [
      {
        type: 'postback',
        title: 'Chọn Mẫu Này',
        payload: `ORDER_PRODUCT_${p.handle}`,
      },
      {
        type: 'web_url',
        url: p.url,
        title: 'Xem Trên Web',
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
  const text = `🌸 *[ĐƠN HÀNG MỚI TỪ FANPAGE MESSENGER]*
━━━━━━━━━━━━━━━━━━
📋 *Mã Đơn*: \`${orderCode}\`
📞 *SĐT Khách*: \`${phone}\`
💬 *Nội dung*: ${rawText}
⏰ *Thời gian*: ${now}
━━━━━━━━━━━━━━━━━━
⚡ Gọi hoặc nhắn Zalo số \`${phone}\` để xác nhận giao hoa ngay!`;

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

  if (req.method === 'POST') {
    const body = req.body;
    if (body?.object !== 'page') {
      return res.status(404).send('Not a page event');
    }

    const pageToken = process.env.META_PAGE_ACCESS_TOKEN;

    for (const entry of body.entry || []) {
      const event = entry.messaging?.[0];
      if (!event || !event.sender?.id || event.message?.is_echo) continue;

      const senderPsid = event.sender.id;
      const postbackPayload: string = event.postback?.payload || '';
      const incomingText: string = event.message?.text || '';

      if (!pageToken) continue;

      // 1. Khách bấm nút Chọn Mẫu Này trên thẻ ảnh
      if (postbackPayload.startsWith('ORDER_PRODUCT_')) {
        const handle = postbackPayload.replace('ORDER_PRODUCT_', '');
        const prod = CATALOG.find((p) => p.handle === handle);
        if (prod) {
          await sendMessengerText(
            senderPsid,
            `Dạ mẫu ${prod.title} (${formatPrice(prod.priceVnd)}) rất đẹp luôn ạ 🌸. Anh/chị nhắn giúp em số điện thoại, thời gian giao và nội dung thiệp để em giữ hoa tươi và lên đơn ngay cho mình nhé!`,
            pageToken
          );
          continue;
        }
      }

      if (!incomingText) continue;
      const normalized = incomingText.toLowerCase();

      // 2. Khách để lại Số Điện Thoại -> Chốt đơn & báo Telegram
      const phoneMatch = incomingText.replace(/[\s.-]/g, '').match(/(0[35789]\d{8})/);
      if (phoneMatch) {
        const phone = phoneMatch[1];
        const orderCode = `JUET-${Math.floor(1000 + Math.random() * 9000)}`;
        await notifyTelegramOrder(orderCode, phone, incomingText);
        await sendMessengerText(
          senderPsid,
          `Dạ em đã nhận được thông tin và giữ đơn cho anh/chị rồi ạ (Mã đơn: ${orderCode}) 🌸. Bạn tư vấn viên bên em sẽ gọi xác nhận lại địa chỉ giao & lời chúc thiệp qua số ${phone} trong ít phút tới nha!`,
          pageToken
        );
        continue;
      }

      // 3. Khách hỏi đúng mã hoa cụ thể (VD: BO054, GIO005, CUOI002...)
      const exactProduct = CATALOG.find(
        (p) =>
          normalized.includes(p.title.toLowerCase()) ||
          normalized.includes(p.handle.toLowerCase())
      );

      if (exactProduct) {
        if (!isProductInStock(exactProduct)) {
          const alts = findSameTierAlternatives(exactProduct, 3);
          await sendMessengerText(
            senderPsid,
            `Dạ mẫu ${exactProduct.title} (${formatPrice(exactProduct.priceVnd)}) hiện bên em vừa tạm hết hoa tươi trong ngày mất rồi ạ 🥺. Em gửi anh/chị xem trước 3 mẫu có sẵn hoa rất đẹp cùng tầm giá để mình chọn thay thế nhé:`,
            pageToken
          );
          await sendMessengerProductCards(senderPsid, alts, pageToken);
        } else {
          await sendMessengerText(
            senderPsid,
            `Dạ mẫu ${exactProduct.title} hiện bên em có hoa tươi ạ, giá là ${formatPrice(exactProduct.priceVnd)} (đã gồm thiệp viết tay). Em gửi lại ảnh mẫu để anh/chị xem kỹ hơn nhé:`,
            pageToken
          );
          await sendMessengerProductCards(senderPsid, [exactProduct], pageToken);
        }
        continue;
      }

      // 4. Phân tích Sự Kiện + Loại Hoa + Ngân Sách như nhân viên tư vấn thật
      const inStock = CATALOG.filter(isProductInStock);
      const budget = extractBudgetVnd(normalized);

      let targetProducts: Product[] = [];
      let replyText = '';

      if (normalized.includes('cưới') || normalized.includes('cô dâu') || normalized.includes('cầm tay')) {
        targetProducts = inStock.filter((p) => p.category === 'hoa-cuoi');
        replyText =
          'Dạ em chào anh/chị ạ 💐. Bên em có nhiều mẫu hoa cưới cầm tay thiết kế riêng rất nhẹ nhàng và sang. Mình dự định cưới ngày nào và váy cô dâu tông màu gì để em tư vấn sát nhất ạ? Em gửi trước vài mẫu hoa cưới kèm giá để mình tham khảo nhé:';
      } else if (
        normalized.includes('khai trương') ||
        normalized.includes('chúc mừng') ||
        normalized.includes('công ty') ||
        normalized.includes('sự kiện')
      ) {
        targetProducts = inStock.filter((p) => p.category === 'khai-truong');
        replyText =
          'Dạ em chào anh/chị ạ ✨. Hoa khai trương bên em thiết kế theo phong cách hiện đại, đứng dáng và rất sang trọng. Anh/chị cần giao khung giờ nào và có cần in banner chúc mừng không ạ? Em gửi mình xem trước vài mẫu kèm giá nhé:';
      } else if (normalized.includes('lan') || normalized.includes('hồ điệp') || normalized.includes('chậu')) {
        targetProducts = inStock.filter((p) => p.category === 'lan-ho-diep');
        replyText =
          'Dạ em chào anh/chị ạ 🌿. Lan hồ điệp bên em tuyển từng cành nhập loại 1, chơi rất bền. Anh/chị thích tông trắng, vàng hay tím và dự kiến khoảng bao nhiêu cành ạ? Em gửi trước vài mẫu chậu lan kèm giá để mình xem nhé:';
      } else if (normalized.includes('giỏ') || normalized.includes('lẵng') || normalized.includes('hộp')) {
        targetProducts = inStock.filter((p) => p.category === 'gio-hoa');
        replyText =
          'Dạ em chào anh/chị ạ 🌸. Giỏ hoa để bàn bên em cắm rất gọn gàng và giữ tươi lâu. Mình dự định tặng dịp nào để em chọn tông màu phù hợp nhất ạ? Em gửi trước mẫu giỏ hoa kèm giá mình xem thử nha:';
      } else if (
        normalized.includes('sinh nhật') ||
        normalized.includes('sn') ||
        normalized.includes('người yêu') ||
        normalized.includes('bạn gái') ||
        normalized.includes('kỷ niệm') ||
        normalized.includes('tặng mẹ') ||
        normalized.includes('bó')
      ) {
        targetProducts = inStock.filter((p) => p.category === 'bo-hoa' || p.category === 'gio-hoa');
        replyText =
          'Dạ em chào anh/chị ạ 🌸. Hoa tặng sinh nhật / kỷ niệm bên em có nhiều mẫu bó và giỏ thiết kế rất xinh. Không biết mình tặng cho ai và thích tông màu nhẹ nhàng hay rực rỡ ạ? Em gửi trước vài mẫu được chọn nhiều nhất kèm giá để mình xem thử nhé:';
      } else {
        targetProducts = inStock.filter((p) => p.category === 'bo-hoa');
        replyText =
          'Dạ JU et Saigon chào anh/chị ạ 🌸. Không biết hôm nay mình đang tìm hoa cho dịp nào (sinh nhật, hoa cưới, khai trương hay lan hồ điệp) và ngân sách tầm khoảng bao nhiêu để em chọn mẫu chuẩn gu nhất gửi mình xem ạ?';
      }

      if (budget && targetProducts.length > 0) {
        targetProducts = [...targetProducts].sort(
          (a, b) => Math.abs(a.priceVnd - budget) - Math.abs(b.priceVnd - budget)
        );
        replyText = `Dạ với tầm ngân sách khoảng ${formatPrice(budget)}, em lọc sẵn vài mẫu rất đẹp và vừa vặn gửi anh/chị xem thử nhé 🌸:`;
      }

      const finalSelection = (targetProducts.length > 0 ? targetProducts : inStock).slice(0, 3);
      await sendMessengerText(senderPsid, replyText, pageToken);
      if (finalSelection.length > 0) {
        await sendMessengerProductCards(senderPsid, finalSelection, pageToken);
      }
    }

    return res.status(200).send('EVENT_RECEIVED');
  }

  return res.status(405).send('Method Not Allowed');
}
