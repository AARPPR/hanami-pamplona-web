import { useState, useRef } from 'react';

interface Props {
  label: string;
  placeholder: string;
  cta: string;
}

export default function NewsletterForm({ label, placeholder, cta }: Props) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle');
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const email = inputRef.current?.value.trim();
    if (!email) return;
    setStatus('sending');
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      setStatus(res.ok ? 'ok' : 'error');
    } catch {
      setStatus('error');
    }
  };

  if (status === 'ok') {
    return (
      <p className="text-matcha text-sm py-2">
        {label} ✓
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2" aria-label={label}>
      <label htmlFor="newsletter-email-footer" className="sr-only">
        {placeholder}
      </label>
      <input
        id="newsletter-email-footer"
        ref={inputRef}
        type="email"
        placeholder={placeholder}
        required
        disabled={status === 'sending'}
        autoComplete="email"
        className="bg-transparent border border-fog/40 px-4 py-2 text-sm text-washi placeholder:text-fog focus:outline-none focus:border-gold disabled:opacity-50"
      />
      <button
        type="submit"
        disabled={status === 'sending'}
        className="bg-urushi text-washi text-sm uppercase tracking-widest px-4 py-2 hover:bg-gold transition-colors disabled:opacity-50"
      >
        {status === 'sending' ? '…' : cta}
      </button>
      {status === 'error' && (
        <p className="text-urushi text-xs" role="alert">
          Error. Inténtalo de nuevo.
        </p>
      )}
    </form>
  );
}
