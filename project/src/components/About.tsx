import { Wind, Utensils, Sunset, Award } from 'lucide-react';

const features = [
  {
    icon: Sunset,
    title: 'Rooftop Views',
    desc: 'Dine under the open sky with stunning panoramic views of the city. The perfect backdrop for any occasion.',
  },
  {
    icon: Utensils,
    title: 'Crafted Cuisine',
    desc: 'From signature mixed noodles to artisanal plates, every dish is prepared with care and the finest ingredients.',
  },
  {
    icon: Wind,
    title: 'Relaxed Atmosphere',
    desc: 'A breezy, laid-back ambiance that makes every visit feel effortlessly special — day or evening.',
  },
  {
    icon: Award,
    title: 'Highly Rated',
    desc: 'Consistently praised by guests for exceptional food, service, and an atmosphere that keeps them coming back.',
  },
];

export default function About() {
  return (
    <section id="about" className="py-28 bg-stone-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div>
            <p className="text-amber-600 text-sm font-semibold tracking-widest uppercase mb-4">
              Our Story
            </p>
            <h2 className="font-display text-5xl md:text-6xl text-stone-800 font-light leading-tight mb-6">
              Where the Sky
              <br />
              <em className="text-amber-600">Meets the Table</em>
            </h2>
            <p className="text-stone-500 text-lg leading-relaxed mb-6">
              Nestled in the heart of Battaramulla on Jayanthipura Main Road, Bottle & Breeze is a rooftop
              dining destination that redefines evenings out. We opened our doors with one simple belief:
              great food tastes even better with a view.
            </p>
            <p className="text-stone-500 leading-relaxed mb-10">
              From our signature mixed noodles to our thoughtfully curated cocktail menu, every element
              of your experience is crafted with intention. Whether you visit solo, with a partner, or
              with friends — the sky is your ceiling and the city is your view.
            </p>
            <div className="flex items-center gap-6">
              <div className="text-center">
                <div className="font-display text-4xl text-stone-800 font-semibold">4.8</div>
                <div className="text-xs text-stone-400 uppercase tracking-wider mt-1">Rating</div>
              </div>
              <div className="w-px h-12 bg-stone-200" />
              <div className="text-center">
                <div className="font-display text-4xl text-stone-800 font-semibold">23+</div>
                <div className="text-xs text-stone-400 uppercase tracking-wider mt-1">Reviews</div>
              </div>
              <div className="w-px h-12 bg-stone-200" />
              <div className="text-center">
                <div className="font-display text-4xl text-stone-800 font-semibold">2–3×</div>
                <div className="text-xs text-stone-400 uppercase tracking-wider mt-1">Repeat Guests</div>
              </div>
            </div>
          </div>

          {/* Images mosaic */}
          <div className="grid grid-cols-2 gap-4">
            <img
              src="https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=600"
              alt="Restaurant interior"
              className="rounded-2xl w-full h-56 object-cover"
            />
            <img
              src="https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=600"
              alt="Food dish"
              className="rounded-2xl w-full h-56 object-cover mt-8"
            />
            <img
              src="https://images.pexels.com/photos/3407778/pexels-photo-3407778.jpeg?auto=compress&cs=tinysrgb&w=600"
              alt="Cocktails"
              className="rounded-2xl w-full h-56 object-cover -mt-4"
            />
            <img
              src="https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=600"
              alt="Ambiance"
              className="rounded-2xl w-full h-56 object-cover mt-4"
            />
          </div>
        </div>

        {/* Feature cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-24">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-white rounded-2xl p-8 card-hover shadow-sm border border-stone-100"
            >
              <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center mb-5">
                <f.icon className="w-6 h-6 text-amber-600" />
              </div>
              <h3 className="font-semibold text-stone-800 mb-3">{f.title}</h3>
              <p className="text-stone-500 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
