import { UtensilsCrossed } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-stone-950 py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <UtensilsCrossed className="w-6 h-6 text-amber-400" />
              <span className="font-display text-2xl text-white tracking-wide">
                Bottle <span className="text-amber-400">&</span> Breeze
              </span>
            </div>
            <p className="text-stone-400 text-sm leading-relaxed max-w-xs">
              Rooftop dining at its finest. Great food, crafted drinks, and open skies — all in
              the heart of Battaramulla.
            </p>
            <div className="mt-6 inline-flex items-center gap-1.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs px-3 py-1.5 rounded-full">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
              Open today from 4:00 PM
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-5 uppercase tracking-wider">Explore</h4>
            <ul className="space-y-3">
              {['About', 'Menu', 'Gallery', 'Reviews', 'Reservations', 'Contact'].map((l) => (
                <li key={l}>
                  <a
                    href={`#${l.toLowerCase()}`}
                    className="text-stone-400 hover:text-amber-400 text-sm transition-colors"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-5 uppercase tracking-wider">Contact</h4>
            <div className="space-y-3 text-stone-400 text-sm">
              <p>Jayanthipura Main Road</p>
              <p>Battaramulla 10115</p>
              <p>Sri Lanka</p>
              <a href="tel:+94728248249" className="block text-amber-400 hover:text-amber-300 transition-colors mt-4">
                072 824 8249
              </a>
              <p className="text-stone-500">Opens 4 PM daily</p>
            </div>
          </div>
        </div>

        <div className="border-t border-stone-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-stone-500 text-sm">
            &copy; {year} Bottle & Breeze Restaurant. All rights reserved.
          </p>
          <p className="text-stone-600 text-xs">
            Battaramulla, Sri Lanka · WW2C+58
          </p>
        </div>
      </div>
    </footer>
  );
}
