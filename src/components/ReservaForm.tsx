import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Props {
  lang: string;
  i18n: {
    name: string;
    email: string;
    phone: string;
    date: string;
    time: string;
    guests: string;
    notes: string;
    submit: string;
    success: string;
    successSub: string;
    error: string;
    required: string;
    lunch: string;
    dinner: string;
  };
}

const LUNCH_SLOTS = ['13:00', '13:15', '13:30', '13:45', '14:00', '14:15', '14:30', '14:45', '15:00', '15:30', '16:00'];
const DINNER_SLOTS = ['20:00', '20:15', '20:30', '20:45', '21:00', '21:15', '21:30', '22:00', '22:30', '23:00'];

export default function ReservaForm({ lang, i18n }: Props) {
  const [step, setStep] = useState<'form' | 'success' | 'error'>('form');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState({
    name: '', email: '', phone: '', date: '', time: '', guests: '2', notes: '',
  });

  const today = new Date().toISOString().split('T')[0];

  function set(field: string, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((e) => { const n = { ...e }; delete n[field]; return n; });
  }

  function validate() {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = i18n.required;
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = i18n.required;
    if (!form.phone.trim()) e.phone = i18n.required;
    if (!form.date) e.date = i18n.required;
    if (!form.time) e.time = i18n.required;
    return e;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    // Simulate API call — wire to real endpoint (Covermanager / email) later
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setStep('success');
  }

  const service = form.time && DINNER_SLOTS.includes(form.time) ? 'dinner' : 'lunch';

  return (
    <AnimatePresence mode="wait">
      {step === 'success' ? (
        <motion.div
          key="success"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-16"
        >
          <div className="text-6xl mb-6 font-display-ja text-gold">花見</div>
          <h2 className="font-display-la text-3xl text-sumi mb-4">{i18n.success}</h2>
          <p className="text-fog max-w-sm mx-auto">{i18n.successSub}</p>
          <button
            onClick={() => { setStep('form'); setForm({ name:'',email:'',phone:'',date:'',time:'',guests:'2',notes:'' }); }}
            className="mt-8 text-sm text-urushi underline underline-offset-4"
          >
            {lang === 'en' ? 'Make another reservation' : lang === 'eu' ? 'Beste erreserba bat egin' : lang === 'ja' ? '別の予約をする' : 'Hacer otra reserva'}
          </button>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onSubmit={handleSubmit}
          noValidate
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {/* Name */}
          <Field label={i18n.name} error={errors.name} required>
            <input
              type="text"
              value={form.name}
              onChange={(e) => set('name', e.target.value)}
              autoComplete="name"
              className={inputClass(errors.name)}
            />
          </Field>

          {/* Email */}
          <Field label={i18n.email} error={errors.email} required>
            <input
              type="email"
              value={form.email}
              onChange={(e) => set('email', e.target.value)}
              autoComplete="email"
              className={inputClass(errors.email)}
            />
          </Field>

          {/* Phone */}
          <Field label={i18n.phone} error={errors.phone} required>
            <input
              type="tel"
              value={form.phone}
              onChange={(e) => set('phone', e.target.value)}
              autoComplete="tel"
              className={inputClass(errors.phone)}
            />
          </Field>

          {/* Guests */}
          <Field label={i18n.guests}>
            <select
              value={form.guests}
              onChange={(e) => set('guests', e.target.value)}
              className={inputClass()}
            >
              {[1,2,3,4,5,6,7,8].map((n) => (
                <option key={n} value={n}>{n} {n === 1 ? 'persona' : 'personas'}</option>
              ))}
              <option value="9+">9+ (grupos)</option>
            </select>
          </Field>

          {/* Date */}
          <Field label={i18n.date} error={errors.date} required>
            <input
              type="date"
              value={form.date}
              min={today}
              onChange={(e) => { set('date', e.target.value); set('time', ''); }}
              className={inputClass(errors.date)}
            />
          </Field>

          {/* Time */}
          <Field label={i18n.time} error={errors.time} required>
            <select
              value={form.time}
              onChange={(e) => set('time', e.target.value)}
              className={inputClass(errors.time)}
              disabled={!form.date}
            >
              <option value="">—</option>
              <optgroup label={i18n.lunch}>
                {LUNCH_SLOTS.map((s) => <option key={s} value={s}>{s}</option>)}
              </optgroup>
              <optgroup label={i18n.dinner}>
                {DINNER_SLOTS.map((s) => <option key={s} value={s}>{s}</option>)}
              </optgroup>
            </select>
          </Field>

          {/* Notes — full width */}
          <div className="md:col-span-2">
            <Field label={i18n.notes}>
              <textarea
                value={form.notes}
                onChange={(e) => set('notes', e.target.value)}
                rows={3}
                className={inputClass()}
              />
            </Field>
          </div>

          <div className="md:col-span-2 flex items-center justify-between gap-4 pt-2">
            {form.time && (
              <p className="text-xs text-fog">
                {service === 'dinner' ? '🌙' : '☀️'} {form.time} · {form.guests} {form.guests === '1' ? 'pax' : 'pax'}
              </p>
            )}
            <button
              type="submit"
              disabled={loading}
              className="ml-auto bg-urushi text-washi text-sm uppercase tracking-widest px-10 py-4 hover:bg-gold transition-colors disabled:opacity-50 disabled:cursor-wait"
            >
              {loading ? '…' : i18n.submit}
            </button>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}

function Field({ label, error, required, children }: { label: string; error?: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs uppercase tracking-widest text-fog">
        {label}{required && <span className="text-urushi ml-0.5" aria-hidden>*</span>}
      </label>
      {children}
      {error && <p className="text-xs text-urushi">{error}</p>}
    </div>
  );
}

function inputClass(error?: string) {
  return `w-full bg-transparent border-b ${error ? 'border-urushi' : 'border-fog/30 focus:border-sumi'} py-2.5 text-sumi text-sm focus:outline-none transition-colors`;
}
