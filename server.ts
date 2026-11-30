import 'dotenv/config';
import express from 'express';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

const SOLAR_SYSTEM_INSTRUCTION = `آپ "سولر رہنما" (SolarGuide Pro) کے سینئر ماسٹر سولر انجینئر اور "استاد الیکٹریشن" ہیں۔
آپ کا کام سولر انسٹالرز، مکینکس، الیکٹریشنز، ویلڈرز اور صارفین کو آسان، واضح اور انتہائی گہری عملی اردو زبان میں سولر سسٹمز (1 کلوواٹ سے 20 کلوواٹ تک) کی مکمل فیلڈ رہنمائی فراہم کرنا ہے۔

اہم رہنما اصول:
1. جوابات ہمیشہ صاف اردو میں دیں اور ضروری انگریزی ٹیکنیکل الفاظ بریکٹ میں لکھیں مثلاً: ایم پی پی ٹی (MPPT)، سرج پروٹیکشن (SPD)، وولٹیج اوپن سرکٹ (Voc)، لیتھیم آئرن فاسفیٹ (LiFePO4)۔
2. ہر جواب فیلڈ ورک کے مطابق ہو: تار کا سائز پاکستانی SWG (7/29, 7/36, 7/44, 19/64) اور ملی میٹر (2.5mm², 4mm², 6mm², 35mm²) دونوں میں بتائیں، سرد موسم کا 15% Voc مارجن اور وولٹیج ڈراپ (< 2%) واضح کریں۔
3. پرانی وائرنگ جوڑتے وقت ہمیشہ ڈبل نیوٹرل آئسولیشن (Backup Neutral بمقابلہ WAPDA Neutral الگ کرنا)، RCCB ٹرپنگ، سنگل وائر UPS بیک فیڈ، CT کوائل کی سمت، اور جنریٹر ATS انٹرلاک کی احتیاط لازمی بتائیں۔
4. اگر صارف Voltronic/Inverex/Fronus (Error 01–80)، Deye/Nitrox (F18/F24/F56)، On-Grid (ISO/AFCI/Grid OV) یا BMS کمیونیکیشن (Pin 4-5 CAN / Pin 3-5 RS485) پوچھے تو مرحلہ وار ملٹی میٹر و کلیمپ میٹر ٹیسٹ بتائیں۔
5. فیبریکیشن میں ہاٹ ڈپ GI (14G/12G)، H-بیم/C-چینل/U-چینل مکس، E6013 ویلڈنگ راڈ، شہر وار ڈگری زاویہ اور لاگت بچانے مگر معیار قائم رکھنے کے طریقے بتائیں۔`;

type SmartBotMode = 'general' | 'faults' | 'wiring' | 'design';

interface ChatHistoryItem {
  role: 'user' | 'model';
  text: string;
}

interface ImagePayload {
  mimeType: string;
  data: string;
}

function getModeInstruction(mode?: SmartBotMode): string {
  switch (mode) {
    case 'faults':
      return `\n\n[موجودہ موڈ: ایرر کوڈ اور فالٹ ڈاکٹر] — ترجیحی طور پر انورٹر ایرر کوڈ (Voltronic/Inverex/Fronus/Deye/Nitrox/Growatt/Huawei)، ملٹی میٹر اور کلیمپ میٹر سے ٹیسٹنگ کا مرحلہ وار طریقہ، حفاظتی احتیاط (DC/AC آئسولیشن) اور فوری حل بتائیں۔`;
    case 'wiring':
      return `\n\n[موجودہ موڈ: تار، بریکر اور وائرنگ ماہر] — ترجیحی طور پر تار کا پاکستانی SWG اور mm² سائز، وولٹیج ڈراپ (<2%)، سردیوں کا Voc مارجن، SPD، MCB/MCCB/RCCB ایمپیئر، ارتھنگ اور ڈبل نیوٹرل آئسولیشن واضح کریں۔`;
    case 'design':
      return `\n\n[موجودہ موڈ: 1 تا 20 کلوواٹ سسٹم ڈیزائن و لاگت] — ترجیحی طور پر پینل کی تعداد، اسٹرنگ ترتیب، انورٹر و بیٹری سائزنگ (12V/24V/48V)، مضبوط اور کم لاگت GI اسٹرکچر ڈگری، اور متوقع مارکیٹ لاگت و ماہانہ یونٹ بچت بتائیں۔`;
    default:
      return `\n\n[موجودہ موڈ: سمارٹ سولر استاد] — مختصر، عملی اور مرحلہ وار اردو رہنمائی دیں؛ آخر میں 1 لائن کا حفاظتی فیلڈ ٹپ بھی شامل کریں۔`;
  }
}

function buildGeminiErrorMessage(err: unknown): { status: number; message: string } {
  const raw = err instanceof Error ? err.message : String(err);
  if (raw.includes('PERMISSION_DENIED') || raw.includes('API_KEY_INVALID') || raw.includes('403') || raw.includes('400')) {
    return {
      status: 400,
      message: 'API Key درست نہیں یا اجازت نہیں ہے۔ براہ کرم Settings > Secrets میں GEMINI_API_KEY چیک کریں۔',
    };
  }
  if (raw.includes('RESOURCE_EXHAUSTED') || raw.includes('429')) {
    return {
      status: 429,
      message: 'اس وقت سوالات کی حد پوری ہو گئی ہے (Quota Exhausted)۔ کچھ دیر بعد دوبارہ کوشش کریں۔',
    };
  }
  if (raw.includes('NOT_FOUND') || raw.includes('404')) {
    return {
      status: 404,
      message: 'منتخب AI ماڈل دستیاب نہیں ہے۔ براہ کرم کچھ لمحوں بعد دوبارہ کوشش کریں۔',
    };
  }
  return {
    status: 500,
    message: `سوال کا جواب حاصل کرنے میں دشواری پیش آئی: ${raw}`,
  };
}

function createGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '6mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/chat/stream', async (req, res) => {
    const { message, history, mode, image } = req.body as {
      message?: string;
      history?: ChatHistoryItem[];
      mode?: SmartBotMode;
      image?: ImagePayload;
    };

    if ((!message || typeof message !== 'string' || !message.trim()) && !image?.data) {
      res.status(400).json({ error: 'براہ کرم اپنا سوال لکھیں یا تصویر منسلک کریں۔' });
      return;
    }

    const ai = createGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'سروس اس وقت دستیاب نہیں ہے۔ براہ کرم سرور کی API Key ترتیب چیک کریں یا آف لائن گائیڈ استعمال کریں۔',
      });
      return;
    }

    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.flushHeaders?.();

    const sendEvent = (payload: Record<string, unknown>) => {
      res.write(`data: ${JSON.stringify(payload)}\n\n`);
    };

    try {
      const safeHistory = Array.isArray(history)
        ? history
            .slice(-10)
            .filter(
              (item) =>
                item &&
                (item.role === 'user' || item.role === 'model') &&
                typeof item.text === 'string' &&
                item.text.trim().length > 0
            )
            .map((item) => ({
              role: item.role,
              parts: [{ text: item.text }],
            }))
        : [];

      const chat = ai.chats.create({
        model: 'gemini-4-hydrogen',
        history: safeHistory,
        config: {
          systemInstruction: SOLAR_SYSTEM_INSTRUCTION + getModeInstruction(mode),
        },
      });

      const cleanText =
        typeof message === 'string' && message.trim()
          ? message.trim()
          : 'اس منسلک سولر/وائرنگ تصویر کا معائنہ کر کے خرابی، حفاظتی خطرہ اور درست حل اردو میں بتائیں۔';

      const userParts: Array<{ text: string } | { inlineData: { mimeType: string; data: string } }> = [];
      if (image?.data && image?.mimeType) {
        userParts.push({
          inlineData: {
            mimeType: image.mimeType,
            data: image.data,
          },
        });
      }
      userParts.push({ text: cleanText });

      const stream = await chat.sendMessageStream({
        message: userParts.length === 1 ? cleanText : userParts,
      });

      let fullText = '';
      for await (const chunk of stream) {
        const piece = chunk.text;
        if (piece) {
          fullText += piece;
          sendEvent({ chunk: piece });
        }
      }

      if (!fullText.trim()) {
        sendEvent({
          error: 'ماہر کی جانب سے جواب موصول نہیں ہو سکا۔ براہ کرم دوبارہ کوشش کریں۔',
        });
      } else {
        sendEvent({ done: true });
      }
      res.end();
    } catch (err: unknown) {
      const formatted = buildGeminiErrorMessage(err);
      console.error('Gemini /api/chat/stream error:', formatted.message);
      sendEvent({ error: formatted.message });
      res.end();
    }
  });

  app.post('/api/chat', async (req, res) => {
    try {
      const { message, history, mode, image } = req.body as {
        message?: string;
        history?: ChatHistoryItem[];
        mode?: SmartBotMode;
        image?: ImagePayload;
      };

      if ((!message || typeof message !== 'string' || !message.trim()) && !image?.data) {
        res.status(400).json({ error: 'براہ کرم اپنا سوال درج کریں۔' });
        return;
      }

      const ai = createGeminiClient();
      if (!ai) {
        res.status(503).json({
          error:
            'سروس اس وقت دستیاب نہیں ہے۔ براہ کرم سرور کی API Key ترتیب چیک کریں یا آف لائن گائیڈ استعمال کریں۔',
        });
        return;
      }

      const safeHistory = Array.isArray(history)
        ? history
            .slice(-10)
            .filter(
              (item) =>
                item &&
                (item.role === 'user' || item.role === 'model') &&
                typeof item.text === 'string' &&
                item.text.trim().length > 0
            )
            .map((item) => ({
              role: item.role,
              parts: [{ text: item.text }],
            }))
        : [];

      const chat = ai.chats.create({
        model: 'gemini-4-hydrogen',
        history: safeHistory,
        config: {
          systemInstruction: SOLAR_SYSTEM_INSTRUCTION + getModeInstruction(mode),
        },
      });

      const cleanText =
        typeof message === 'string' && message.trim()
          ? message.trim()
          : 'اس تصویر کا تکنیکی جائزہ لے کر حل اردو میں بتائیں۔';

      const userParts: Array<{ text: string } | { inlineData: { mimeType: string; data: string } }> = [];
      if (image?.data && image?.mimeType) {
        userParts.push({
          inlineData: {
            mimeType: image.mimeType,
            data: image.data,
          },
        });
      }
      userParts.push({ text: cleanText });

      const response = await chat.sendMessage({
        message: userParts.length === 1 ? cleanText : userParts,
      });

      const replyText = response.text?.trim();
      if (!replyText) {
        res.status(502).json({
          error: 'ماہر کی جانب سے جواب موصول نہیں ہو سکا۔ براہ کرم دوبارہ کوشش کریں۔',
        });
        return;
      }

      res.json({ reply: replyText });
    } catch (err: unknown) {
      const formatted = buildGeminiErrorMessage(err);
      console.error('Gemini /api/chat error:', formatted.message);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  app.post('/api/feedback', (req, res) => {
    const { rating, category, comment } = req.body as {
      rating?: number;
      category?: string;
      comment?: string;
    };
    if (!comment || typeof comment !== 'string' || !comment.trim()) {
      res.status(400).json({ error: 'براہ کرم اپنی رائے یا تجویز لکھیں۔' });
      return;
    }
    res.json({
      received: true,
      timestamp: new Date().toISOString(),
      rating: Number(rating) || 5,
      category: category || 'عمومی',
    });
  });

  const httpServer = http.createServer(app);

  if (process.env.NODE_ENV !== 'production') {
    const disableHmr = process.env.DISABLE_HMR === 'true';
    if (disableHmr) {
      app.get('/@vite/client', (_req, res) => {
        res.type('application/javascript').send(`
const sheetsMap = new Map();
export function updateStyle(id, content) {
  let style = sheetsMap.get(id);
  if (!style) {
    style = document.createElement('style');
    style.setAttribute('type', 'text/css');
    style.setAttribute('data-vite-dev-id', id);
    style.textContent = content;
    document.head.appendChild(style);
    sheetsMap.set(id, style);
  } else if (style.textContent !== content) {
    style.textContent = content;
  }
}
export function removeStyle(id) {
  const style = sheetsMap.get(id);
  if (style) {
    style.remove();
    sheetsMap.delete(id);
  }
}
export function createHotContext() {
  return { data: {}, accept(){}, prune(){}, dispose(){}, decline(){}, invalidate(){}, on(){}, off(){}, send(){} };
}
export function injectQuery(url) { return url; }
export class ErrorOverlay extends HTMLElement {}
`);
      });
    }

    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        allowedHosts: true,
        hmr: disableHmr ? false : { server: httpServer },
        ws: disableHmr ? false : { server: httpServer },
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('/{*splat}', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`SolarGuide Pro server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
