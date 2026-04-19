import { useState, useEffect, useRef, useCallback } from 'react';

const CONSENT_KEY = 'hanami-consent-v1';

type ConsentData = {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  timestamp: string;
};

function getConsent(): ConsentData | null {
  try {
    const raw = localStorage.getItem(CONSENT_KEY);
    return raw ? (JSON.parse(raw) as ConsentData) : null;
  } catch {
    return null;
  }
}

function saveConsent(analytics: boolean, marketing: boolean) {
  const data: ConsentData = {
    necessary: true,
    analytics,
    marketing,
    timestamp: new Date().toISOString(),
  };
  localStorage.setItem(CONSENT_KEY, JSON.stringify(data));
}

const copy = {
  es: {
    title: 'Preferencias de privacidad',
    desc: 'Usamos cookies técnicas imprescindibles. Con tu permiso, podemos activar analítica anónima para mejorar la web.',
    necessary: 'Técnicas (siempre activas)',
    analytics: 'Analítica anónima (Vercel)',
    marketing: 'Marketing',
    acceptAll: 'Aceptar todo',
    necessaryOnly: 'Solo necesarias',
    configure: 'Configurar',
    save: 'Guardar preferencias',
    readMore: 'Política de cookies',
  },
  en: {
    title: 'Privacy preferences',
    desc: 'We use essential technical cookies. With your permission we can enable anonymous analytics to improve the site.',
    necessary: 'Technical (always active)',
    analytics: 'Anonymous analytics (Vercel)',
    marketing: 'Marketing',
    acceptAll: 'Accept all',
    necessaryOnly: 'Necessary only',
    configure: 'Configure',
    save: 'Save preferences',
    readMore: 'Cookie policy',
  },
  eu: {
    title: 'Pribatutasun hobespenak',
    desc: 'Cookie tekniko ezinbestekoak erabiltzen ditugu. Zure baimenarekin, analitika anonimoa aktibatu dezakegu.',
    necessary: 'Teknikoak (beti aktibo)',
    analytics: 'Analitika anonimoa (Vercel)',
    marketing: 'Marketina',
    acceptAll: 'Dena onartu',
    necessaryOnly: 'Beharrezkoak soilik',
    configure: 'Konfiguratu',
    save: 'Gorde hobespenak',
    readMore: 'Cookie politika',
  },
  ja: {
    title: 'プライバシー設定',
    desc: '必須クッキーを使用しています。許可いただければサイト改善のため匿名分析も有効にします。',
    necessary: '技術的（常に有効）',
    analytics: '匿名分析（Vercel）',
    marketing: 'マーケティング',
    acceptAll: 'すべて同意',
    necessaryOnly: '必須のみ',
    configure: '詳細設定',
    save: '設定を保存',
    readMore: 'クッキーポリシー',
  },
} as const;

interface Props {
  lang?: string;
  cookiesUrl?: string;
}

export default function CookieBanner({ lang = 'es', cookiesUrl = '/es/legal/cookies' }: Props) {
  const [visible, setVisible] = useState(false);
  const [showConfig, setShowConfig] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [prefersReduced, setPrefersReduced] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const acceptBtnRef = useRef<HTMLButtonElement>(null);

  const t = copy[lang as keyof typeof copy] ?? copy.es;

  useEffect(() => {
    setPrefersReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    if (!getConsent()) setVisible(true);
    (window as unknown as Record<string, unknown>).__hanamiOpenCookies = () => {
      setShowConfig(false);
      setVisible(true);
    };
    return () => {
      delete (window as unknown as Record<string, unknown>).__hanamiOpenCookies;
    };
  }, []);

  useEffect(() => {
    if (visible) requestAnimationFrame(() => acceptBtnRef.current?.focus());
  }, [visible]);

  const trapFocus = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      handleNecessaryOnly();
      return;
    }
    if (e.key !== 'Tab') return;
    const el = dialogRef.current;
    if (!el) return;
    const focusable = Array.from(
      el.querySelectorAll<HTMLElement>(
        'button:not([disabled]), [href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    );
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handleAcceptAll = () => { saveConsent(true, true); setVisible(false); };
  const handleNecessaryOnly = () => { saveConsent(false, false); setVisible(false); };
  const handleSaveConfig = () => { saveConsent(analytics, marketing); setVisible(false); };

  if (!visible) return null;

  const animStyle: React.CSSProperties = prefersReduced
    ? { animation: 'cookie-fade 0.15s ease-out forwards' }
    : { animation: 'cookie-slide-up 0.28s cubic-bezier(0.4,0,0.2,1) forwards' };

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-end sm:items-center justify-center p-4 sm:p-6 bg-sumi/60 backdrop-blur-sm"
      aria-modal="true"
      role="dialog"
      aria-labelledby="cookie-banner-title"
      onKeyDown={trapFocus}
    >
      <div
        ref={dialogRef}
        className="w-full max-w-lg bg-washi text-sumi shadow-2xl"
        style={animStyle}
      >
        <div className="p-6 border-b border-fog/20">
          <h2 id="cookie-banner-title" className="font-display-la text-xl mb-2">
            {t.title}
          </h2>
          <p className="text-sm text-fog leading-relaxed">{t.desc}</p>
        </div>

        {showConfig && (
          <div className="px-6 py-4 border-b border-fog/20 space-y-3">
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                checked
                disabled
                className="accent-urushi w-4 h-4 opacity-50 cursor-not-allowed"
                aria-label={t.necessary}
              />
              <span className="text-sm text-fog">{t.necessary}</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={analytics}
                onChange={(e) => setAnalytics(e.target.checked)}
                className="accent-urushi w-4 h-4"
                aria-label={t.analytics}
              />
              <span className="text-sm">{t.analytics}</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={marketing}
                onChange={(e) => setMarketing(e.target.checked)}
                className="accent-urushi w-4 h-4"
                aria-label={t.marketing}
              />
              <span className="text-sm">{t.marketing}</span>
            </label>
          </div>
        )}

        <div className="p-6 flex flex-wrap items-center justify-between gap-3">
          <a
            href={cookiesUrl}
            className="text-xs text-fog hover:text-urushi underline underline-offset-2 transition-colors"
          >
            {t.readMore}
          </a>
          <div className="flex gap-2 flex-wrap justify-end">
            {!showConfig ? (
              <button
                onClick={() => setShowConfig(true)}
                className="text-sm border border-fog/40 px-4 py-2 hover:border-urushi hover:text-urushi transition-colors"
              >
                {t.configure}
              </button>
            ) : (
              <button
                onClick={handleSaveConfig}
                className="text-sm border border-fog/40 px-4 py-2 hover:border-urushi hover:text-urushi transition-colors"
              >
                {t.save}
              </button>
            )}
            <button
              onClick={handleNecessaryOnly}
              className="text-sm border border-fog/40 px-4 py-2 hover:border-urushi hover:text-urushi transition-colors"
            >
              {t.necessaryOnly}
            </button>
            <button
              ref={acceptBtnRef}
              onClick={handleAcceptAll}
              className="text-sm bg-urushi text-washi px-4 py-2 hover:bg-gold transition-colors"
            >
              {t.acceptAll}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
