import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Send,
  Bot,
  Trash2,
  WifiOff,
  AlertCircle,
  ImagePlus,
  X,
  Mic,
  MicOff,
  Copy,
  Check,
  Square,
  Sparkles,
  Cable,
  AlertTriangle,
  Calculator,
  ArrowUpLeft,
} from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { buildSearchIndex, SearchableItem } from '../data/solarData';

export type SmartBotMode = 'general' | 'faults' | 'wiring' | 'design';

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
  mode?: SmartBotMode;
  imagePreview?: string;
  offlineMatches?: SearchableItem[];
}

interface ChatSupportProps {
  messages: ChatMessage[];
  onUpdateMessages: (messages: ChatMessage[]) => void;
}

interface SmartChatWidgetProps extends ChatSupportProps {
  isOpen: boolean;
  onToggleOpen: (open: boolean) => void;
}

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  0: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

const BOT_MODES: Array<{
  id: SmartBotMode;
  label: string;
  hint: string;
  Icon: React.FC<{ className?: string; 'aria-hidden'?: boolean }>;
  prompts: string[];
}> = [
  {
    id: 'general',
    label: 'سمارٹ استاد',
    hint: 'عمومی انسٹالیشن، سیٹنگز اور فیلڈ رہنمائی',
    Icon: Sparkles,
    prompts: [
      'Deye / Nitrox اور Pylontech لیتھیم کی BMS کیبل (Pin 4-5) کیسے لگائیں؟',
      'پرانی وائرنگ سے جوڑتے ہی 30mA RCCB ٹرپ ہو رہا ہے، کامن نیوٹرل کیسے الگ کریں؟',
      'کم لاگت مگر پائیدار سولر اسٹرکچر اور انسٹالیشن کے سنہری اصول بتائیں',
    ],
  },
  {
    id: 'faults',
    label: 'ایرر ڈاکٹر',
    hint: 'انورٹر ایرر کوڈ، ٹرپنگ اور ملٹی میٹر ٹیسٹ',
    Icon: AlertTriangle,
    prompts: [
      'Voltronic / Inverex پر Error 09 (Bus Soft Start Failed) کیوں آتا ہے؟',
      'Deye / Nitrox پر F24 یا F56 آ رہا ہے، ملٹی میٹر سے کیسے چیک کریں؟',
      'On-Grid انورٹر پر Grid Over Voltage یا Isolation Fault کا فوری حل کیا ہے؟',
    ],
  },
  {
    id: 'wiring',
    label: 'تار و بریکر',
    hint: 'SWG گیج، Voc مارجن، SPD اور ڈبل نیوٹرل',
    Icon: Cable,
    prompts: [
      'سردیوں میں 585W، 700W یا 750W+ کے کتنے پینل 500V انورٹر پر محفوظ ہیں؟',
      '10 کلوواٹ سسٹم کے لیے 7/36 اور 7/44 میں سے کون سی تار اور کتنے ایمپیئر بریکر لگائیں؟',
      'سنگل وائر UPS والی پرانی وائرنگ کو ہائبرڈ انورٹر پر محفوظ کیسے منتقل کریں؟',
    ],
  },
  {
    id: 'design',
    label: '1–20kW ڈیزائن',
    hint: 'لوڈ، بیٹری بینک، لاگت اور شہر وار ڈگری',
    Icon: Calculator,
    prompts: [
      '2 عدد انورٹر AC، فریج اور موٹر کے لیے کتنے کلوواٹ سسٹم اور کون سی بیٹری لیں؟',
      'لاہور اور کراچی میں گرمیاں و سردیاں دیکھتے ہوئے پینل کا زاویہ کتنا رکھیں؟',
      '5 کلوواٹ بمقابلہ 10 کلوواٹ ہائبرڈ سسٹم کی مکمل مارکیٹ لاگت اور بچت بتائیں',
    ],
  },
];

async function compressImageFile(
  file: File
): Promise<{ mimeType: string; data: string; dataUrl: string; thumbUrl: string }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('تصویر پڑھنے میں مسئلہ آیا۔'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('تصویر درست فارمیٹ میں نہیں ہے۔'));
      img.onload = () => {
        const maxDim = 960;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('تصویر پراسیس نہیں ہو سکی۔'));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
        const base64 = dataUrl.split(',')[1] || '';

        // Small thumbnail for lightweight localStorage history persistence
        const thumbMax = 240;
        const thumbScale = Math.min(1, thumbMax / Math.max(img.width, img.height));
        const thumbCanvas = document.createElement('canvas');
        thumbCanvas.width = Math.max(1, Math.round(img.width * thumbScale));
        thumbCanvas.height = Math.max(1, Math.round(img.height * thumbScale));
        const thumbCtx = thumbCanvas.getContext('2d');
        thumbCtx?.drawImage(img, 0, 0, thumbCanvas.width, thumbCanvas.height);
        const thumbUrl = thumbCtx ? thumbCanvas.toDataURL('image/jpeg', 0.6) : dataUrl;

        resolve({ mimeType: 'image/jpeg', data: base64, dataUrl, thumbUrl });
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

const SmartChatConsole: React.FC<{
  messages: ChatMessage[];
  onUpdateMessages: (messages: ChatMessage[]) => void;
  compact?: boolean;
  onJumpSection?: (sectionId: string) => void;
}> = ({ messages, onUpdateMessages, compact = false, onJumpSection }) => {
  const [mode, setMode] = useState<SmartBotMode>('general');
  const [input, setInput] = useState('');
  const [streamingText, setStreamingText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [pendingImage, setPendingImage] = useState<{
    mimeType: string;
    data: string;
    dataUrl: string;
    thumbUrl: string;
  } | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);

  const isOnline = useOnlineStatus();
  const scrollRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const searchIndex = useMemo(() => buildSearchIndex(), []);

  const speechSupported = useMemo(() => {
    if (typeof window === 'undefined') return false;
    const w = window as unknown as {
      SpeechRecognition?: unknown;
      webkitSpeechRecognition?: unknown;
    };
    return Boolean(w.SpeechRecognition || w.webkitSpeechRecognition);
  }, []);

  const currentModeConfig = useMemo(
    () => BOT_MODES.find((m) => m.id === mode) ?? BOT_MODES[0],
    [mode]
  );

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, streamingText, isLoading]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
      recognitionRef.current?.stop();
    };
  }, []);

  const handleToggleVoice = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    const w = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionInstance;
      webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
    };
    const SpeechRec = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!SpeechRec) return;

    try {
      const rec = new SpeechRec();
      rec.lang = 'ur-PK';
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      rec.onresult = (event) => {
        const transcript = event.results[0]?.[0]?.transcript || '';
        if (transcript) {
          setInput((prev) => (prev ? `${prev} ${transcript}` : transcript));
        }
      };
      rec.onerror = () => setIsListening(false);
      rec.onend = () => setIsListening(false);
      recognitionRef.current = rec;
      setIsListening(true);
      rec.start();
    } catch {
      setIsListening(false);
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setErrorMsg(null);
    try {
      const compressed = await compressImageFile(file);
      setPendingImage(compressed);
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'تصویر لوڈ کرنے میں خرابی آئی۔');
    }
  };

  const handleCopyText = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1600);
    } catch {
      // Ignore clipboard failure in restricted iframes
    }
  };

  const buildOfflineAssistantReply = (query: string): { text: string; matches: SearchableItem[] } => {
    const tokens = query
      .toLowerCase()
      .split(/\s+/)
      .filter((t) => t.length >= 2);
    const matches = searchIndex
      .map((item) => {
        const haystack = `${item.title} ${item.snippet} ${item.keywords}`.toLowerCase();
        const score = tokens.reduce((acc, tok) => (haystack.includes(tok) ? acc + 1 : acc), 0);
        return { item, score };
      })
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map((entry) => entry.item);

    if (matches.length === 0) {
      return {
        text: 'آف لائن موڈ: لائیو AI چیٹ کے لیے انٹرنیٹ درکار ہے، تاہم آپ اوپر دیے گئے 9 شعبہ جات، مکینک A-Z گائیڈ اور استاد لیب میں تمام معلومات آف لائن دیکھ سکتے ہیں۔',
        matches: [],
      };
    }

    const summary = matches
      .map((m, idx) => `${idx + 1}. ${m.title} (${m.sectionLabelUrdu}): ${m.snippet}`)
      .join('\n');

    return {
      text: `آف لائن سمارٹ تلاش (انٹرنیٹ نہ ہونے کی وجہ سے محفوظ گائیڈ سے متعلقہ نکات):\n\n${summary}`,
      matches,
    };
  };

  const handleStopStream = () => {
    abortRef.current?.abort();
  };

  const sendQuestion = async (questionText: string) => {
    const trimmed = questionText.trim();
    const attachedImg = pendingImage;
    if ((!trimmed && !attachedImg) || isLoading) return;

    setErrorMsg(null);
    const displayPrompt = trimmed || 'منسلک تصویر کی جانچ کر کے خرابی اور حل بتائیں۔';

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: displayPrompt,
      mode,
      imagePreview: attachedImg?.thumbUrl,
      timestamp: new Date().toLocaleTimeString('ur-PK', { hour: '2-digit', minute: '2-digit' }),
    };

    const updated = [...messages, userMsg];
    onUpdateMessages(updated);
    setInput('');
    setPendingImage(null);

    if (!isOnline) {
      const offlineResult = buildOfflineAssistantReply(displayPrompt);
      const offlineMsg: ChatMessage = {
        id: `m-${Date.now()}`,
        role: 'model',
        text: offlineResult.text,
        mode,
        offlineMatches: offlineResult.matches,
        timestamp: new Date().toLocaleTimeString('ur-PK', { hour: '2-digit', minute: '2-digit' }),
      };
      onUpdateMessages([...updated, offlineMsg]);
      return;
    }

    setIsLoading(true);
    setStreamingText('');
    const controller = new AbortController();
    abortRef.current = controller;

    let accumulated = '';
    try {
      const res = await fetch('/api/chat/stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          message: displayPrompt,
          mode,
          image: attachedImg
            ? { mimeType: attachedImg.mimeType, data: attachedImg.data }
            : undefined,
          history: messages.slice(-8).map((m) => ({ role: m.role, text: m.text })),
        }),
      });

      const contentType = res.headers.get('content-type') || '';
      if (!res.ok || !contentType.includes('text/event-stream') || !res.body) {
        const errBody = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(errBody.error || 'جواب موصول کرنے میں خرابی پیش آئی۔');
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder('utf-8');
      let buffer = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const events = buffer.split('\n\n');
        buffer = events.pop() || '';

        for (const rawEvent of events) {
          const dataLines = rawEvent
            .split('\n')
            .map((l) => l.trim())
            .filter((l) => l.startsWith('data:'));
          for (const line of dataLines) {
            const jsonStr = line.slice(5).trim();
            if (!jsonStr) continue;
            const parsed = JSON.parse(jsonStr) as {
              chunk?: string;
              done?: boolean;
              error?: string;
            };
            if (parsed.error) {
              throw new Error(parsed.error);
            }
            if (parsed.chunk) {
              accumulated += parsed.chunk;
              setStreamingText(accumulated);
            }
          }
        }
      }

      if (accumulated.trim()) {
        const modelMsg: ChatMessage = {
          id: `m-${Date.now()}`,
          role: 'model',
          text: accumulated.trim(),
          mode,
          timestamp: new Date().toLocaleTimeString('ur-PK', { hour: '2-digit', minute: '2-digit' }),
        };
        onUpdateMessages([...updated, modelMsg]);
      }
    } catch (err: unknown) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        if (accumulated.trim()) {
          const partialMsg: ChatMessage = {
            id: `m-${Date.now()}`,
            role: 'model',
            text: `${accumulated.trim()}\n\n(صارف نے جواب روک دیا)`,
            mode,
            timestamp: new Date().toLocaleTimeString('ur-PK', { hour: '2-digit', minute: '2-digit' }),
          };
          onUpdateMessages([...updated, partialMsg]);
        }
      } else {
        setErrorMsg(err instanceof Error ? err.message : 'نیٹ ورک خرابی پیش آئی۔');
      }
    } finally {
      setIsLoading(false);
      setStreamingText('');
      abortRef.current = null;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendQuestion(input);
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col">
      {/* Smart Bot Mode Selector */}
      <div className="p-2.5 sm:p-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 space-y-2">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {BOT_MODES.map((m) => {
            const Icon = m.Icon;
            const active = mode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id)}
                className={`min-h-[36px] px-2.5 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors border ${
                  active
                    ? 'bg-slate-900 dark:bg-amber-600 text-white border-slate-900 dark:border-amber-500'
                    : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-amber-500'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden={true} />
                <span>{m.label}</span>
              </button>
            );
          })}
        </div>

        {/* Mode-specific Quick Prompts */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {currentModeConfig.prompts.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => void sendQuestion(q)}
              className="text-right text-[11px] px-2.5 py-1.5 min-h-[34px] rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/90 text-slate-700 dark:text-slate-200 hover:border-amber-500 transition-colors whitespace-nowrap shrink-0 max-w-[260px] truncate"
              title={q}
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Conversation Stream */}
      <div
        ref={scrollRef}
        className={`${
          compact ? 'h-64 sm:h-72' : 'h-80 sm:h-96'
        } overflow-y-auto p-3.5 sm:p-5 space-y-4 bg-slate-50/40 dark:bg-slate-950/30`}
      >
        {messages.length === 0 && !streamingText ? (
          <div className="h-full flex flex-col items-center justify-center text-center px-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 flex items-center justify-center mb-3">
              <Bot className="w-6 h-6" aria-hidden="true" />
            </div>
            <p className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100">
              سمارٹ سولر بوٹ — {currentModeConfig.label}
            </p>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-md leading-relaxed">
              {currentModeConfig.hint}۔ آپ ٹائپ کر کے، بول کر (مائیک)، یا انورٹر اسکرین / DB باکس کی تصویر بھیج کر فوری حل پوچھ سکتے ہیں۔
            </p>
          </div>
        ) : (
          <>
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.role === 'user' ? 'items-start' : 'items-end'}`}
              >
                <div
                  className={`max-w-[92%] sm:max-w-[82%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${
                    msg.role === 'user'
                      ? 'bg-slate-900 dark:bg-amber-600 text-white'
                      : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700 shadow-xs'
                  }`}
                >
                  {msg.imagePreview && (
                    <img
                      src={msg.imagePreview}
                      alt="منسلک سولر تصویر"
                      className="mb-2 max-h-44 rounded-xl object-cover border border-white/20"
                    />
                  )}
                  <p>{msg.text}</p>

                  {msg.offlineMatches && msg.offlineMatches.length > 0 && (
                    <div className="mt-2.5 pt-2 border-t border-slate-200 dark:border-slate-700 flex flex-wrap gap-1.5">
                      {msg.offlineMatches.map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => {
                            if (onJumpSection) {
                              onJumpSection(m.section);
                            } else {
                              const target =
                                document.getElementById(m.id) || document.getElementById(m.section);
                              target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                            }
                          }}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 text-xs font-semibold hover:underline"
                        >
                          <span>{m.sectionLabelUrdu}</span>
                          <ArrowUpLeft className="w-3 h-3" aria-hidden="true" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2 mt-1 px-1">
                  <span className="text-[11px] text-slate-400">
                    {msg.role === 'user' ? 'آپ' : 'سمارٹ سولر بوٹ'} · {msg.timestamp}
                  </span>
                  {msg.role === 'model' && (
                    <button
                      type="button"
                      onClick={() => void handleCopyText(msg.id, msg.text)}
                      aria-label="جواب کاپی کریں"
                      className="inline-flex items-center gap-1 text-[11px] text-slate-500 hover:text-amber-600 dark:hover:text-amber-400"
                    >
                      {copiedId === msg.id ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-500" />
                          <span>کاپی ہو گیا</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>کاپی</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex flex-col items-end">
                <div className="max-w-[92%] sm:max-w-[82%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-wrap bg-white dark:bg-slate-800 border border-amber-300 dark:border-amber-700 text-slate-800 dark:text-slate-100">
                  {streamingText ? (
                    <span>{streamingText}</span>
                  ) : (
                    <span className="text-slate-500 dark:text-slate-400">
                      سمارٹ بوٹ فیلڈ جواب لکھ رہا ہے...
                    </span>
                  )}
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {!isOnline && (
        <div className="px-3.5 py-2 bg-amber-50 dark:bg-amber-950/40 border-t border-amber-200 dark:border-amber-900 flex items-center gap-2 text-xs text-amber-800 dark:text-amber-300">
          <WifiOff className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>آف لائن موڈ: سمارٹ بوٹ آپ کے سوال پر محفوظ اردو گائیڈ سے فوری جواب نکالے گا۔</span>
        </div>
      )}

      {errorMsg && (
        <div className="px-3.5 py-2 bg-red-50 dark:bg-red-950/40 border-t border-red-200 dark:border-red-900 flex items-center gap-2 text-xs text-red-700 dark:text-red-300">
          <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Pending Image Preview Bar */}
      {pendingImage && (
        <div className="px-3.5 py-2 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <img
              src={pendingImage.dataUrl}
              alt="منتخب تصویر"
              className="w-12 h-12 rounded-lg object-cover border border-slate-300 dark:border-slate-700"
            />
            <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
              تصویر منسلک ہے — اب اپنا سوال لکھیں یا براہِ راست بھیجیں
            </span>
          </div>
          <button
            type="button"
            onClick={() => setPendingImage(null)}
            aria-label="تصویر ہٹائیں"
            className="min-h-[34px] min-w-[34px] flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-800"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Smart Input Bar: Image Upload, Voice Mic, Textarea, Send / Stop */}
      <form
        onSubmit={handleSubmit}
        className="p-2.5 sm:p-3 border-t border-slate-200 dark:border-slate-800 flex items-center gap-1.5 sm:gap-2 bg-white dark:bg-slate-900"
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={isLoading}
          title="انورٹر ایرر یا وائرنگ کی تصویر منسلک کریں"
          aria-label="تصویر منسلک کریں"
          className="min-h-[42px] min-w-[42px] flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:border-amber-500 hover:text-amber-600 dark:hover:text-amber-400 transition-colors shrink-0"
        >
          <ImagePlus className="w-4 h-4" />
        </button>

        {speechSupported && (
          <button
            type="button"
            onClick={handleToggleVoice}
            disabled={isLoading}
            title="اردو میں بول کر سوال لکھیں"
            aria-label="اردو وائس مائیک"
            className={`min-h-[42px] min-w-[42px] flex items-center justify-center rounded-xl border transition-colors shrink-0 ${
              isListening
                ? 'bg-red-600 text-white border-red-600 animate-pulse'
                : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:border-amber-500'
            }`}
          >
            {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
          </button>
        )}

        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="اپنا سولر سوال لکھیں یا تصویر بھیجیں..."
          className="flex-1 min-w-0 min-h-[42px] px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
        />

        {isLoading ? (
          <button
            type="button"
            onClick={handleStopStream}
            className="min-h-[42px] px-3.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
          >
            <Square className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
            <span>روکیں</span>
          </button>
        ) : (
          <button
            type="submit"
            disabled={!input.trim() && !pendingImage}
            className="min-h-[42px] px-3.5 sm:px-4 rounded-xl bg-amber-600 hover:bg-amber-700 disabled:opacity-50 text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
          >
            <Send className="w-4 h-4" aria-hidden="true" />
            <span className="hidden sm:inline">بھیجیں</span>
          </button>
        )}
      </form>
    </div>
  );
};

export const ChatSupport: React.FC<ChatSupportProps> = ({ messages, onUpdateMessages }) => {
  return (
    <section id="support" className="scroll-mt-20 py-12 border-t border-slate-200 dark:border-slate-800">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <p className="text-xs font-medium text-amber-700 dark:text-amber-400 mb-1.5">
            سمارٹ AI چیٹ بوٹ · لائیو اسٹریمنگ، تصویر سے تشخیص و اردو وائس
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2.5">
            <Bot className="w-7 h-7 text-amber-600 dark:text-amber-400 shrink-0" aria-hidden="true" />
            <span>سمارٹ سولر انجینئرنگ چیٹ بوٹ</span>
          </h2>
        </div>

        {messages.length > 0 && (
          <button
            type="button"
            onClick={() => onUpdateMessages([])}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400 border border-slate-200 dark:border-slate-800 self-start"
          >
            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>گفتگو صاف کریں</span>
          </button>
        )}
      </div>

      <SmartChatConsole messages={messages} onUpdateMessages={onUpdateMessages} />
    </section>
  );
};

export const SmartChatWidget: React.FC<SmartChatWidgetProps> = ({
  messages,
  onUpdateMessages,
  isOpen,
  onToggleOpen,
}) => {
  const isOnline = useOnlineStatus();

  const handleJumpSection = (sectionId: string) => {
    onToggleOpen(false);
    setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  if (!isOpen) {
    return null;
  }

  return (
    <section
      aria-label="سمارٹ سولر چیٹ بوٹ ونڈو"
      className="fixed bottom-20 right-3 sm:right-4 z-50 w-[calc(100vw-1.5rem)] sm:w-[430px] max-h-[78vh] rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 overflow-hidden print:hidden"
    >
      <div className="px-4 py-3 bg-slate-900 dark:bg-slate-950 text-white flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-amber-600 flex items-center justify-center shrink-0">
            <Bot className="w-5 h-5 text-white" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-bold truncate">سمارٹ سولر چیٹ بوٹ</p>
            <p className="text-[11px] text-slate-300 flex items-center gap-1.5">
              <span
                className={`w-2 h-2 rounded-full ${
                  isOnline ? 'bg-emerald-400' : 'bg-amber-400'
                }`}
              />
              <span>{isOnline ? 'آن لائن · لائیو ماہر استاد' : 'آف لائن سمارٹ تلاش'}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          {messages.length > 0 && (
            <button
              type="button"
              onClick={() => onUpdateMessages([])}
              aria-label="گفتگو صاف کریں"
              title="گفتگو صاف کریں"
              className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg text-slate-300 hover:text-red-400 hover:bg-white/10"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
          <button
            type="button"
            onClick={() => onToggleOpen(false)}
            aria-label="چیٹ بوٹ بند کریں"
            className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg text-slate-300 hover:text-white hover:bg-white/10"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      <SmartChatConsole
        messages={messages}
        onUpdateMessages={onUpdateMessages}
        compact
        onJumpSection={handleJumpSection}
      />
    </section>
  );
};
