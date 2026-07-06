import { useState } from 'react';
import { Calendar, Clock, Users, CheckCircle, Loader } from 'lucide-react';

type FormState = {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  occasion: string;
  notes: string;
};

const times = [
  '4:00 PM', '4:30 PM', '5:00 PM', '5:30 PM',
  '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM',
  '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM',
];

const occasions = [
  'None', 'Birthday', 'Anniversary', 'Date Night', 'Business Dinner', 'Other',
];

export default function Reservations() {
  const [form, setForm] = useState<FormState>({
    name: '', email: '', phone: '', date: '', time: '', guests: '2', occasion: 'None', notes: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const set = (field: keyof FormState) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    await new Promise((r) => setTimeout(r, 1500));
    setStatus('success');
  };

  if (status === 'success') {
    return (
      <section id="reservations" className="py-28 bg-stone-900">
        <div className="max-w-xl mx-auto px-6 text-center">
          <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-emerald-400" />
          </div>
          <h3 className="font-display text-4xl text-white font-light mb-4">
            Reservation Confirmed!
          </h3>
          <p className="text-stone-400 leading-relaxed mb-8">
            Thank you, <strong className="text-white">{form.name}</strong>. Your table for {form.guests} has been reserved for{' '}
            <strong className="text-white">{form.date} at {form.time}</strong>. A confirmation will be sent to {form.email}.
          </p>
          <p className="text-stone-500 text-sm mb-8">
            Need to change your booking? Call us at{' '}
            <a href="tel:+94728248249" className="text-amber-400 hover:underline">072 824 8249</a>
          </p>
          <button
            onClick={() => setStatus('idle')}
            className="bg-amber-500 hover:bg-amber-400 text-stone-900 font-semibold px-8 py-3 rounded-full transition-colors"
          >
            Make Another Reservation
          </button>
        </div>
      </section>
    );
  }

  return (
    <section id="reservations" className="py-28 bg-stone-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left info panel */}
          <div className="lg:sticky lg:top-28">
            <p className="text-amber-500 text-sm font-semibold tracking-widest uppercase mb-4">
              Reserve Your Spot
            </p>
            <h2 className="font-display text-5xl md:text-6xl text-white font-light leading-tight mb-6">
              Book a Table<br />
              <em className="text-amber-400">Under the Stars</em>
            </h2>
            <p className="text-stone-400 leading-relaxed mb-10">
              Secure your rooftop experience at Bottle & Breeze. We recommend booking at least
              a day in advance — especially for weekends and evenings when the views are most magical.
            </p>

            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-amber-500/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <div className="text-white font-medium text-sm">Opening Hours</div>
                  <div className="text-stone-400 text-sm">Daily · 4:00 PM – 11:00 PM</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-amber-500/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Users className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <div className="text-white font-medium text-sm">Group Bookings</div>
                  <div className="text-stone-400 text-sm">For parties of 10+, call us directly</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-amber-500/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <div className="text-white font-medium text-sm">Advance Booking</div>
                  <div className="text-stone-400 text-sm">Recommended 1–3 days in advance</div>
                </div>
              </div>
            </div>

            <div className="mt-10 p-5 bg-white/5 border border-white/10 rounded-2xl">
              <p className="text-stone-300 text-sm font-medium mb-1">Call to Reserve</p>
              <a href="tel:+94728248249" className="font-display text-3xl text-amber-400 hover:text-amber-300 transition-colors">
                072 824 8249
              </a>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="bg-white/5 backdrop-blur border border-white/10 rounded-3xl p-8 space-y-5">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-stone-400 text-xs font-medium mb-2 uppercase tracking-wider">Full Name</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={set('name')}
                  placeholder="Your name"
                  className="w-full bg-white/5 border border-white/10 text-white placeholder-stone-500 rounded-xl px-4 py-3 text-sm focus:border-amber-500/50 focus:bg-white/10 transition-all"
                />
              </div>
              <div>
                <label className="block text-stone-400 text-xs font-medium mb-2 uppercase tracking-wider">Phone</label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={set('phone')}
                  placeholder="07X XXX XXXX"
                  className="w-full bg-white/5 border border-white/10 text-white placeholder-stone-500 rounded-xl px-4 py-3 text-sm focus:border-amber-500/50 focus:bg-white/10 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-stone-400 text-xs font-medium mb-2 uppercase tracking-wider">Email</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={set('email')}
                placeholder="your@email.com"
                className="w-full bg-white/5 border border-white/10 text-white placeholder-stone-500 rounded-xl px-4 py-3 text-sm focus:border-amber-500/50 focus:bg-white/10 transition-all"
              />
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-stone-400 text-xs font-medium mb-2 uppercase tracking-wider">Date</label>
                <input
                  type="date"
                  required
                  value={form.date}
                  onChange={set('date')}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-3 text-sm focus:border-amber-500/50 focus:bg-white/10 transition-all [color-scheme:dark]"
                />
              </div>
              <div>
                <label className="block text-stone-400 text-xs font-medium mb-2 uppercase tracking-wider">Time</label>
                <select
                  required
                  value={form.time}
                  onChange={set('time')}
                  className="w-full bg-stone-800 border border-white/10 text-white rounded-xl px-4 py-3 text-sm focus:border-amber-500/50 transition-all"
                >
                  <option value="">Select</option>
                  {times.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-stone-400 text-xs font-medium mb-2 uppercase tracking-wider">Guests</label>
                <select
                  value={form.guests}
                  onChange={set('guests')}
                  className="w-full bg-stone-800 border border-white/10 text-white rounded-xl px-4 py-3 text-sm focus:border-amber-500/50 transition-all"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                    <option key={n} value={n}>{n} {n === 1 ? 'guest' : 'guests'}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-stone-400 text-xs font-medium mb-2 uppercase tracking-wider">Occasion</label>
              <select
                value={form.occasion}
                onChange={set('occasion')}
                className="w-full bg-stone-800 border border-white/10 text-white rounded-xl px-4 py-3 text-sm focus:border-amber-500/50 transition-all"
              >
                {occasions.map((o) => (
                  <option key={o} value={o}>{o}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-stone-400 text-xs font-medium mb-2 uppercase tracking-wider">Special Requests</label>
              <textarea
                value={form.notes}
                onChange={set('notes')}
                rows={3}
                placeholder="Dietary requirements, allergies, or anything else..."
                className="w-full bg-white/5 border border-white/10 text-white placeholder-stone-500 rounded-xl px-4 py-3 text-sm focus:border-amber-500/50 focus:bg-white/10 transition-all resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={status === 'loading'}
              className="w-full bg-amber-500 hover:bg-amber-400 disabled:bg-amber-500/50 text-stone-900 font-semibold py-4 rounded-xl text-base transition-all duration-200 flex items-center justify-center gap-2"
            >
              {status === 'loading' ? (
                <>
                  <Loader className="w-4 h-4 animate-spin" />
                  Confirming...
                </>
              ) : (
                'Confirm Reservation'
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
