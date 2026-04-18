import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Props {
  lang: string;
  i18n: {
    company: string; contact: string; email: string; phone: string;
    eventType: string; guests: string; date: string; budget: string;
    notes: string; submit: string; success: string; successSub: string;
    required: string; types: { value: string; label: string }[];
  };
}

export default function EventoForm({ lang, i18n }: Props) {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState({
    company: '', contact: '', email: '', phone: '',
    eventType: '', guests: '', date: '', budget: '', notes: '',
  });

  function set(k: string, v: string) {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => { const n = { ...e }; delete n[k]; return n; });
  }

  function validate() {
    const e: Record<string, string> = {};
    if (!form.contact.trim()) e.contact = i18n.required;
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = i18n.required;
    if (!form.phone.trim()) e.phone = i18n.required;
    if (!form.eventType) e.eventType = i18n.required;
    if (!form.guests) e.guests = i18n.required;
    return e;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    setSent(true);
  }

  if (sent) return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center py-16">
      <p className="font-display-ja text-5xl text-gold mb-6">花見</p>
      <h3 className="font-display-la text-3xl text-sumi mb-4">{i18n.success}</h3>
      <p className="text-fog max-w-sm mx-auto text-sm leading-relaxed">{i18n.successSub}</p>
    </motion.div>
  );

  return (
    <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <F label={i18n.company} error={errors.company}>
        <input type="text" value={form.company} onChange={(e) => set('company', e.target.value)} className={cls(errors.company)} />
      </F>
      <F label={i18n.contact} error={errors.contact} req>
        <input type="text" value={form.contact} onChange={(e) => set('contact', e.target.value)} className={cls(errors.contact)} autoComplete="name" />
      </F>
      <F label={i18n.email} error={errors.email} req>
        <input type="email" value={form.email} onChange={(e) => set('email', e.target.value)} className={cls(errors.email)} autoComplete="email" />
      </F>
      <F label={i18n.phone} error={errors.phone} req>
        <input type="tel" value={form.phone} onChange={(e) => set('phone', e.target.value)} className={cls(errors.phone)} autoComplete="tel" />
      </F>
      <F label={i18n.eventType} error={errors.eventType} req>
        <select value={form.eventType} onChange={(e) => set('eventType', e.target.value)} className={cls(errors.eventType)}>
          <option value="">—</option>
          {i18n.types.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
        </select>
      </F>
      <F label={i18n.guests} error={errors.guests} req>
        <select value={form.guests} onChange={(e) => set('guests', e.target.value)} className={cls(errors.guests)}>
          <option value="">—</option>
          {['9-15','16-25','26-40','41-60','60+'].map((g) => <option key={g} value={g}>{g}</option>)}
        </select>
      </F>
      <F label={i18n.date}>
        <input type="date" value={form.date} onChange={(e) => set('date', e.target.value)} className={cls()} />
      </F>
      <F label={i18n.budget}>
        <select value={form.budget} onChange={(e) => set('budget', e.target.value)} className={cls()}>
          <option value="">—</option>
          <option value="50-75">50–75 € / pax</option>
          <option value="75-100">75–100 € / pax</option>
          <option value="100-150">100–150 € / pax</option>
          <option value="150+">+150 € / pax</option>
        </select>
      </F>
      <div className="md:col-span-2">
        <F label={i18n.notes}>
          <textarea value={form.notes} onChange={(e) => set('notes', e.target.value)} rows={4} className={cls()} />
        </F>
      </div>
      <div className="md:col-span-2 flex justify-end">
        <button type="submit" disabled={loading}
          className="bg-urushi text-washi text-sm uppercase tracking-widest px-10 py-4 hover:bg-gold transition-colors disabled:opacity-50">
          {loading ? '…' : i18n.submit}
        </button>
      </div>
    </form>
  );
}

function F({ label, error, req, children }: { label: string; error?: string; req?: boolean; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs uppercase tracking-widest text-fog">
        {label}{req && <span className="text-urushi ml-0.5" aria-hidden>*</span>}
      </label>
      {children}
      {error && <p className="text-xs text-urushi">{error}</p>}
    </div>
  );
}

function cls(err?: string) {
  return `w-full bg-transparent border-b ${err ? 'border-urushi' : 'border-fog/30 focus:border-sumi'} py-2.5 text-sumi text-sm focus:outline-none transition-colors`;
}
