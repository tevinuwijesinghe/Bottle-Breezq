import { MapPin, Phone, Clock, Facebook, Instagram, Twitter } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-amber-600 text-sm font-semibold tracking-widest uppercase mb-4">
            Find Us
          </p>
          <h2 className="font-display text-5xl md:text-6xl text-stone-800 font-light">
            Contact & Location
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Info */}
          <div className="space-y-8">
            <div className="flex items-start gap-5">
              <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
                <MapPin className="w-6 h-6 text-amber-600" />
              </div>
              <div>
                <h3 className="font-semibold text-stone-800 mb-2">Address</h3>
                <p className="text-stone-500 leading-relaxed">
                  Jayanthipura Main Road<br />
                  Battaramulla 10115<br />
                  Sri Lanka
                </p>
                <a
                  href="https://maps.google.com/?q=Bottle+%26+Breeze+Battaramulla"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-amber-600 hover:text-amber-700 text-sm font-medium mt-3 transition-colors"
                >
                  Get Directions →
                </a>
              </div>
            </div>

            <div className="flex items-start gap-5">
              <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
                <Phone className="w-6 h-6 text-amber-600" />
              </div>
              <div>
                <h3 className="font-semibold text-stone-800 mb-2">Phone</h3>
                <a href="tel:+94728248249" className="text-stone-500 hover:text-stone-700 transition-colors">
                  072 824 8249
                </a>
                <p className="text-stone-400 text-sm mt-1">Available during opening hours</p>
              </div>
            </div>

            <div className="flex items-start gap-5">
              <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
                <Clock className="w-6 h-6 text-amber-600" />
              </div>
              <div>
                <h3 className="font-semibold text-stone-800 mb-2">Opening Hours</h3>
                <div className="space-y-1 text-stone-500 text-sm">
                  <div className="flex justify-between gap-12">
                    <span>Monday – Friday</span>
                    <span className="text-stone-700 font-medium">4:00 PM – 11:00 PM</span>
                  </div>
                  <div className="flex justify-between gap-12">
                    <span>Saturday</span>
                    <span className="text-stone-700 font-medium">3:00 PM – 11:30 PM</span>
                  </div>
                  <div className="flex justify-between gap-12">
                    <span>Sunday</span>
                    <span className="text-stone-700 font-medium">3:00 PM – 10:30 PM</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Social */}
            <div>
              <h3 className="font-semibold text-stone-800 mb-4">Follow Us</h3>
              <div className="flex gap-3">
                {[
                  { icon: Facebook, label: 'Facebook', href: 'https://facebook.com' },
                  { icon: Instagram, label: 'Instagram', href: '#' },
                  { icon: Twitter, label: 'Twitter', href: '#' },
                ].map(({ icon: Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-10 h-10 bg-stone-100 hover:bg-amber-100 rounded-full flex items-center justify-center text-stone-500 hover:text-amber-600 transition-all duration-200"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Map embed placeholder */}
          <div className="rounded-3xl overflow-hidden shadow-xl border border-stone-100 h-[420px] relative bg-stone-100">
            <iframe
              title="Bottle & Breeze Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3961.3!2d79.92!3d6.89!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae25a6cf5df6f39%3A0x0!2sBattaramulla%2C+Sri+Lanka!5e0!3m2!1sen!2slk!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="absolute inset-0 pointer-events-none rounded-3xl ring-1 ring-inset ring-stone-200" />
          </div>
        </div>
      </div>
    </section>
  );
}
