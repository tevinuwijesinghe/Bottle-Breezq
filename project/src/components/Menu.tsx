import { useState } from 'react';
import { Leaf } from 'lucide-react';

type MenuItem = {
  name: string;
  desc: string;
  price: string;
  tag?: string;
  img: string;
};

type Category = {
  id: string;
  label: string;
  items: MenuItem[];
};

const categories: Category[] = [
  {
    id: 'starters',
    label: 'Starters',
    items: [
      {
        name: 'Crispy Calamari',
        desc: 'Lightly battered calamari rings served with garlic aioli and lemon.',
        price: 'Rs 1,200',
        img: 'https://images.pexels.com/photos/1640773/pexels-photo-1640773.jpeg?auto=compress&cs=tinysrgb&w=400',
      },
      {
        name: 'Bruschetta Trio',
        desc: 'Toasted ciabatta with tomato basil, olive tapenade, and mushroom cream.',
        price: 'Rs 900',
        img: 'https://images.pexels.com/photos/1565982/pexels-photo-1565982.jpeg?auto=compress&cs=tinysrgb&w=400',
      },
      {
        name: 'Rooftop Prawn Cocktail',
        desc: 'Chilled tiger prawns with our signature house sauce and avocado.',
        price: 'Rs 1,800',
        tag: 'Chef\'s Pick',
        img: 'https://images.pexels.com/photos/566566/pexels-photo-566566.jpeg?auto=compress&cs=tinysrgb&w=400',
      },
    ],
  },
  {
    id: 'mains',
    label: 'Mains',
    items: [
      {
        name: 'Signature Mixed Noodles',
        desc: 'Our most beloved dish — wok-tossed noodles with vegetables, egg, and choice of protein.',
        price: 'Rs 1,500',
        tag: 'Best Seller',
        img: 'https://images.pexels.com/photos/3186654/pexels-photo-3186654.jpeg?auto=compress&cs=tinysrgb&w=400',
      },
      {
        name: 'Grilled Sea Bass',
        desc: 'Whole sea bass grilled over charcoal, herb butter, seasonal greens, and lemon.',
        price: 'Rs 3,200',
        img: 'https://images.pexels.com/photos/725992/pexels-photo-725992.jpeg?auto=compress&cs=tinysrgb&w=400',
      },
      {
        name: 'Slow Roasted Lamb Shank',
        desc: 'Braised lamb shank with saffron rice, roasted root vegetables, and rosemary jus.',
        price: 'Rs 4,500',
        tag: 'Premium',
        img: 'https://images.pexels.com/photos/299347/pexels-photo-299347.jpeg?auto=compress&cs=tinysrgb&w=400',
      },
      {
        name: 'Mushroom Risotto',
        desc: 'Arborio rice, wild mushrooms, truffle oil, parmesan, and fresh thyme.',
        price: 'Rs 2,200',
        tag: 'Vegetarian',
        img: 'https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=400',
      },
    ],
  },
  {
    id: 'cocktails',
    label: 'Cocktails',
    items: [
      {
        name: 'Breeze Sunset',
        desc: 'Rum, passion fruit, coconut milk, fresh lime, and a hint of ginger.',
        price: 'Rs 950',
        tag: 'Signature',
        img: 'https://images.pexels.com/photos/3407778/pexels-photo-3407778.jpeg?auto=compress&cs=tinysrgb&w=400',
      },
      {
        name: 'Rooftop Mojito',
        desc: 'White rum, fresh mint, lime juice, soda, brown sugar, and citrus zest.',
        price: 'Rs 850',
        img: 'https://images.pexels.com/photos/5947033/pexels-photo-5947033.jpeg?auto=compress&cs=tinysrgb&w=400',
      },
      {
        name: 'Spiced Negroni',
        desc: 'Gin, Campari, sweet vermouth, cardamom bitters, and orange peel.',
        price: 'Rs 1,100',
        img: 'https://images.pexels.com/photos/602750/pexels-photo-602750.jpeg?auto=compress&cs=tinysrgb&w=400',
      },
    ],
  },
  {
    id: 'desserts',
    label: 'Desserts',
    items: [
      {
        name: 'Lemongrass Panna Cotta',
        desc: 'Silky panna cotta infused with lemongrass, mango coulis, and toasted coconut.',
        price: 'Rs 700',
        tag: 'Chef\'s Pick',
        img: 'https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg?auto=compress&cs=tinysrgb&w=400',
      },
      {
        name: 'Dark Chocolate Fondant',
        desc: 'Warm chocolate cake with molten centre, vanilla ice cream, and berry compote.',
        price: 'Rs 850',
        img: 'https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg?auto=compress&cs=tinysrgb&w=400',
      },
    ],
  },
];

const tagColors: Record<string, string> = {
  'Best Seller': 'bg-amber-100 text-amber-700',
  "Chef's Pick": 'bg-rose-100 text-rose-700',
  'Premium': 'bg-stone-800 text-stone-100',
  'Vegetarian': 'bg-emerald-100 text-emerald-700',
  'Signature': 'bg-sky-100 text-sky-700',
};

export default function MenuSection() {
  const [active, setActive] = useState('starters');
  const current = categories.find((c) => c.id === active)!;

  return (
    <section id="menu" className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-amber-600 text-sm font-semibold tracking-widest uppercase mb-4">
            Our Offerings
          </p>
          <h2 className="font-display text-5xl md:text-6xl text-stone-800 font-light">
            The Menu
          </h2>
          <p className="text-stone-400 mt-4 max-w-md mx-auto">
            Fresh ingredients, bold flavours, and dishes made with genuine passion.
          </p>
        </div>

        {/* Category tabs */}
        <div className="flex justify-center gap-2 mb-14 flex-wrap">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setActive(c.id)}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-200 ${
                active === c.id
                  ? 'bg-stone-900 text-white shadow-lg'
                  : 'bg-stone-100 text-stone-500 hover:bg-stone-200'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Menu items grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {current.items.map((item) => (
            <div
              key={item.name}
              className="bg-stone-50 rounded-2xl overflow-hidden card-hover border border-stone-100"
            >
              <div className="relative">
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-full h-44 object-cover"
                />
                {item.tag && (
                  <span
                    className={`absolute top-3 left-3 text-xs font-semibold px-2.5 py-1 rounded-full ${tagColors[item.tag] ?? 'bg-stone-200 text-stone-700'}`}
                  >
                    {item.tag === 'Vegetarian' && (
                      <Leaf className="w-3 h-3 inline mr-1" />
                    )}
                    {item.tag}
                  </span>
                )}
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-stone-800 text-sm leading-snug pr-2">
                    {item.name}
                  </h3>
                  <span className="text-amber-600 font-semibold text-sm whitespace-nowrap">
                    {item.price}
                  </span>
                </div>
                <p className="text-stone-400 text-xs leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-stone-400 text-sm mt-12">
          Prices are per person and subject to change. Ask your server for daily specials.
        </p>
      </div>
    </section>
  );
}
