import { ChevronDown, Star, MapPin, Clock } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 parallax-hero"
        style={{
          backgroundImage:
            'url(https://images.pexels.com/photos/2290070/pexels-photo-2290070.jpeg?auto=compress&cs=tinysrgb&w=1920)',
        }}
      />
      <div className="absolute inset-0 hero-overlay" />

      {/* Decorative grain overlay */}
      <div className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.4'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 text-xs font-medium px-4 py-2 rounded-full mb-8 animate-fade-in">
          <MapPin className="w-3.5 h-3.5 text-amber-400" />
          Rooftop Dining · Battaramulla, Sri Lanka
        </div>

        <h1 className="font-display text-6xl md:text-8xl lg:text-9xl text-white text-shadow animate-fade-in-up font-light leading-none mb-4">
          Bottle
          <span className="italic text-amber-400"> & </span>
          Breeze
        </h1>

        <p className="text-stone-200/80 text-lg md:text-xl font-light tracking-wider mb-10 animate-fade-in-up delay-200 max-w-xl mx-auto">
          Rooftop dining with sky views, crafted cocktails, and unforgettable cuisine
        </p>

        {/* Stats */}
        <div className="flex items-center justify-center gap-8 mb-12 animate-fade-in-up delay-300">
          <div className="flex items-center gap-1.5">
            <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
            <span className="text-white font-semibold">4.8</span>
            <span className="text-stone-300 text-sm">(23 reviews)</span>
          </div>
          <div className="w-px h-5 bg-white/20" />
          <div className="flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-amber-400" />
            <span className="text-stone-300 text-sm">Opens 4 PM daily</span>
          </div>
          <div className="w-px h-5 bg-white/20" />
          <div className="text-stone-300 text-sm">Rs 1,000–6,000</div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up delay-400">
          <a
            href="#reservations"
            className="bg-amber-500 hover:bg-amber-400 text-stone-900 font-semibold px-8 py-4 rounded-full text-base transition-all duration-200 hover:shadow-xl hover:shadow-amber-500/30 hover:-translate-y-0.5"
          >
            Reserve Your Table
          </a>
          <a
            href="#menu"
            className="border border-white/40 hover:border-white text-white font-medium px-8 py-4 rounded-full text-base transition-all duration-200 hover:bg-white/10"
          >
            Explore Menu
          </a>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/60 hover:text-white animate-bounce transition-colors"
        aria-label="Scroll down"
      >
        <ChevronDown className="w-7 h-7" />
      </a>
    </section>
  );
}
