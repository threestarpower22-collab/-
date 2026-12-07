import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import {
  CONTACT_PHONE_DISPLAY,
  CONTACT_TEL_HREF,
  CONTACT_WHATSAPP_HREF,
  CUSTOMER_CONTACT_NOTE,
  TEACHERS_GUIDANCE_NOTE,
} from './ShareAndInstallModal';

interface MonogramMarkProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Authoritative geometric emblem for "سولر گائیڈ — پیشکش: سولر ملٹی انرجی لنک"
 * Combines an octagonal azimuth compass ring, solar PV diamond grid, radiant sun crest,
 * and interlocking Multi-Energy Link nodes (Solar + Storage + Grid).
 */
export const MonogramMark: React.FC<MonogramMarkProps> = ({
  className = '',
  size = 'md',
}) => {
  const sizeClass =
    size === 'sm'
      ? 'w-9 h-9 sm:w-10 sm:h-10'
      : size === 'lg'
      ? 'w-16 h-16 sm:w-20 sm:h-20'
      : 'w-11 h-11 sm:w-12 sm:h-12';

  const uid = React.useId().replace(/:/g, '');

  return (
    <svg
      viewBox="0 0 120 120"
      className={`${sizeClass} shrink-0 select-none ${className}`}
      role="img"
      aria-label="سولر گائیڈ — سولر ملٹی انرجی لنک مونوگرام"
    >
      <defs>
        <linearGradient id={`bg-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0F172A" />
          <stop offset="55%" stopColor="#1E293B" />
          <stop offset="100%" stopColor="#020617" />
        </linearGradient>
        <linearGradient id={`gold-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="45%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
        <linearGradient id={`cyan-${uid}`} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#0284C7" />
          <stop offset="100%" stopColor="#38BDF8" />
        </linearGradient>
      </defs>

      {/* Outer Octagonal Crest Shield */}
      <polygon
        points="36,6 84,6 114,36 114,84 84,114 36,114 6,84 6,36"
        fill={`url(#bg-${uid})`}
        stroke={`url(#gold-${uid})`}
        strokeWidth="3.2"
      />

      {/* Inner Precision Engineering Ring */}
      <circle
        cx="60"
        cy="60"
        r="44"
        fill="none"
        stroke={`url(#gold-${uid})`}
        strokeWidth="1.2"
        strokeDasharray="4 4"
        opacity="0.75"
      />

      {/* Compass / Azimuth Cardinal Ticks */}
      <line x1="60" y1="10" x2="60" y2="17" stroke="#FBBF24" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="60" y1="103" x2="60" y2="110" stroke="#FBBF24" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="10" y1="60" x2="17" y2="60" stroke="#FBBF24" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="103" y1="60" x2="110" y2="60" stroke="#FBBF24" strokeWidth="2.4" strokeLinecap="round" />

      {/* Radiant Sun Crown at Top */}
      <path
        d="M42 42 A18 18 0 0 1 78 42"
        fill="none"
        stroke={`url(#gold-${uid})`}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="60" cy="36" r="7.5" fill={`url(#gold-${uid})`} />
      <line x1="60" y1="22" x2="60" y2="25.5" stroke="#FDE68A" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="48" y1="26" x2="50.5" y2="29" stroke="#FDE68A" strokeWidth="2" strokeLinecap="round" />
      <line x1="72" y1="26" x2="69.5" y2="29" stroke="#FDE68A" strokeWidth="2" strokeLinecap="round" />

      {/* Architectural Solar PV Panel Core */}
      <polygon
        points="32,52 88,52 96,74 24,74"
        fill="#0B192C"
        stroke={`url(#cyan-${uid})`}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <line x1="28" y1="63" x2="92" y2="63" stroke="#38BDF8" strokeWidth="1.2" opacity="0.8" />
      <line x1="46" y1="52" x2="42" y2="74" stroke="#38BDF8" strokeWidth="1.2" opacity="0.8" />
      <line x1="60" y1="52" x2="60" y2="74" stroke="#38BDF8" strokeWidth="1.2" opacity="0.8" />
      <line x1="74" y1="52" x2="78" y2="74" stroke="#38BDF8" strokeWidth="1.2" opacity="0.8" />

      {/* Interlocking Multi-Energy Link Emblem at Base */}
      <path
        d="M36 86 C36 79, 54 79, 54 86 C54 93, 36 93, 36 86 Z"
        fill="none"
        stroke={`url(#gold-${uid})`}
        strokeWidth="2.8"
      />
      <path
        d="M66 86 C66 79, 84 79, 84 86 C84 93, 66 93, 66 86 Z"
        fill="none"
        stroke="#38BDF8"
        strokeWidth="2.8"
      />
      {/* Central Power Bolt / Bridge Connecting Links */}
      <path
        d="M62 76 L55 86 L61 86 L58 96 L66 84 L60 84 Z"
        fill="#FDE68A"
        stroke="#B45309"
        strokeWidth="0.7"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export const HeaderBrandLockup: React.FC = () => {
  return (
    <a
      href="#top"
      className="inline-flex items-center gap-2.5 shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 rounded-xl"
    >
      <MonogramMark size="sm" className="transition-transform group-hover:scale-105" />
      <div className="leading-tight">
        <span className="block text-base sm:text-lg font-extrabold tracking-tight text-slate-900 dark:text-white whitespace-nowrap">
          سولر گائیڈ
        </span>
        <span className="block text-[10px] sm:text-[11px] font-semibold text-amber-700 dark:text-amber-400 whitespace-nowrap">
          پیشکش: سولر ملٹی انرجی لنک
          <span className="hidden md:inline text-slate-600 dark:text-slate-300 font-medium">
            {' '}· کاوش مہر عبدلقیوم
          </span>
        </span>
      </div>
    </a>
  );
};

export const HeroPresentationCrest: React.FC = () => {
  return (
    <div className="mb-5 rounded-2xl bg-gradient-to-l from-slate-950 via-slate-900 to-slate-800 dark:from-slate-900 dark:via-slate-900 dark:to-slate-950 border border-amber-500/40 shadow-lg p-3.5 sm:p-4 text-white space-y-3">
      <div className="flex items-start gap-3.5 sm:gap-4">
        <MonogramMark size="lg" className="drop-shadow-[0_4px_14px_rgba(245,158,11,0.35)] mt-0.5" />
        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
            <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-white">
              سولر گائیڈ
            </span>
            <span className="text-xs font-medium text-amber-300/90 border-r border-amber-500/40 pr-2.5">
              1 تا 20 کلوواٹ فیلڈ ہینڈ بک
            </span>
          </div>
          <p className="text-sm sm:text-base font-bold text-amber-400">
            پیشکش: سولر ملٹی انرجی لنک
          </p>
          <p className="text-xs sm:text-sm font-semibold text-amber-200/95">
            کاوش مہر عبدلقیوم
          </p>
          <p className="text-sm font-extrabold text-white">
            <a href={CONTACT_TEL_HREF} dir="ltr" className="inline-block font-mono-tech hover:text-amber-300 transition-colors">
              {CONTACT_PHONE_DISPLAY}
            </a>
          </p>
          <p className="text-[11px] sm:text-xs font-medium text-amber-100/95 leading-relaxed">
            {TEACHERS_GUIDANCE_NOTE}
          </p>
          <p className="text-[11px] sm:text-xs text-slate-300">
            {CUSTOMER_CONTACT_NOTE} · سولر پاور · بیٹری اسٹوریج · گرڈ لنک
          </p>
        </div>
      </div>

      {/* Direct Helpline & WhatsApp Strip */}
      <div className="pt-2.5 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="text-slate-300 font-medium">
          {CUSTOMER_CONTACT_NOTE}:
        </span>
        <div className="flex flex-wrap items-center gap-2">
          <a
            href={CONTACT_TEL_HREF}
            className="min-h-[34px] px-3 py-1 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-bold inline-flex items-center gap-1.5 transition-colors"
          >
            <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span dir="ltr" className="font-mono-tech">{CONTACT_PHONE_DISPLAY}</span>
          </a>
          <a
            href={CONTACT_WHATSAPP_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[34px] px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold inline-flex items-center gap-1.5 transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>واٹس ایپ رابطہ</span>
          </a>
        </div>
      </div>
    </div>
  );
};

