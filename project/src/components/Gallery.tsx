const photos = [
  {
    src: 'https://images.pexels.com/photos/2290070/pexels-photo-2290070.jpeg?auto=compress&cs=tinysrgb&w=800',
    alt: 'Restaurant rooftop view',
    span: 'col-span-2 row-span-2',
  },
  {
    src: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Beautiful food presentation',
    span: 'col-span-1 row-span-1',
  },
  {
    src: 'https://images.pexels.com/photos/3407778/pexels-photo-3407778.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Cocktail bar',
    span: 'col-span-1 row-span-1',
  },
  {
    src: 'https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Dining ambiance',
    span: 'col-span-1 row-span-1',
  },
  {
    src: 'https://images.pexels.com/photos/3186654/pexels-photo-3186654.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Mixed noodles signature dish',
    span: 'col-span-1 row-span-1',
  },
  {
    src: 'https://images.pexels.com/photos/5947033/pexels-photo-5947033.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Fresh cocktails',
    span: 'col-span-1 row-span-1',
  },
  {
    src: 'https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Dessert plating',
    span: 'col-span-2 row-span-1',
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-28 bg-stone-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-amber-500 text-sm font-semibold tracking-widest uppercase mb-4">
            A Visual Taste
          </p>
          <h2 className="font-display text-5xl md:text-6xl text-white font-light">
            Gallery
          </h2>
          <p className="text-stone-400 mt-4 max-w-md mx-auto">
            Every corner of Bottle & Breeze tells a story worth capturing.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 auto-rows-[200px]">
          {photos.map((p, i) => (
            <div
              key={i}
              className={`${p.span} overflow-hidden rounded-2xl group relative`}
            >
              <img
                src={p.src}
                alt={p.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 rounded-2xl" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
