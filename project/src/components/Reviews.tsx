import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    name: 'Chandeepa Kodikara',
    date: '2 weeks ago',
    rating: 5,
    text: 'Highly recommend. Best food and service. The experience was incredible from start to finish — every dish was beautifully presented and the staff were attentive without being intrusive.',
    avatar: 'CK',
    type: 'Dine in',
  },
  {
    name: 'Supuni Samalka',
    date: '2 weeks ago',
    rating: 5,
    text: 'Hey, highly recommended! I visit here two or three times a month. The location is the best thing I\'ve experienced here. The mixed noodles are absolutely the best dish — I can\'t stop thinking about them!',
    avatar: 'SS',
    type: 'Regular Guest',
  },
  {
    name: 'Pasindu Makandurage',
    date: '2 weeks ago',
    rating: 5,
    text: 'Went to Bottle and Breeze in Battaramulla recently and honestly had a really nice time. The place is on the rooftop, so you get this really chill sky view which makes the whole vibe even better especially in the evening.',
    avatar: 'PM',
    type: 'Dine in',
  },
  {
    name: 'Dilani Perera',
    date: '1 month ago',
    rating: 5,
    text: 'Absolutely love this place. Came for a birthday dinner and the team made it so special. The cocktails are creative and the views at sunset are breathtaking. Will definitely be back.',
    avatar: 'DP',
    type: 'Dine in',
  },
  {
    name: 'Kasun Jayawardena',
    date: '1 month ago',
    rating: 5,
    text: 'One of the best dining experiences in Battaramulla. The food quality is top notch and the ambiance is unmatched. The rooftop setting gives you this wonderful sense of escape from the city below.',
    avatar: 'KJ',
    type: 'Dine in',
  },
  {
    name: 'Nimasha Fernando',
    date: '3 weeks ago',
    rating: 5,
    text: 'Perfect evening out! The staff were warm and welcoming. Tried the grilled sea bass and it was cooked to perfection. The dessert menu is also worth exploring — the panna cotta is divine.',
    avatar: 'NF',
    type: 'Dine in',
  },
];

const avatarColors = [
  'bg-amber-500',
  'bg-sky-500',
  'bg-emerald-500',
  'bg-rose-500',
  'bg-violet-500',
  'bg-orange-500',
];

export default function Reviews() {
  return (
    <section id="reviews" className="py-28 bg-stone-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-amber-600 text-sm font-semibold tracking-widest uppercase mb-4">
            What Guests Say
          </p>
          <h2 className="font-display text-5xl md:text-6xl text-stone-800 font-light">
            Guest Reviews
          </h2>

          <div className="flex items-center justify-center gap-3 mt-8">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="w-6 h-6 text-amber-400 fill-amber-400" />
              ))}
            </div>
            <span className="font-display text-4xl text-stone-800 font-semibold">4.8</span>
            <span className="text-stone-400">/ 5 · 23 reviews</span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <div
              key={r.name}
              className="bg-white rounded-2xl p-7 review-card border border-stone-100 relative"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-amber-100" />

              <div className="flex items-center gap-3 mb-5">
                <div
                  className={`w-10 h-10 rounded-full ${avatarColors[i % avatarColors.length]} flex items-center justify-center text-white text-sm font-bold flex-shrink-0`}
                >
                  {r.avatar}
                </div>
                <div>
                  <div className="font-semibold text-stone-800 text-sm">{r.name}</div>
                  <div className="text-stone-400 text-xs">{r.date} · {r.type}</div>
                </div>
              </div>

              <div className="flex mb-4">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    className={`w-3.5 h-3.5 ${s <= r.rating ? 'text-amber-400 fill-amber-400' : 'text-stone-200'}`}
                  />
                ))}
              </div>

              <p className="text-stone-500 text-sm leading-relaxed">{r.text}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="https://maps.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-stone-300 hover:border-stone-500 text-stone-600 hover:text-stone-800 px-6 py-3 rounded-full text-sm font-medium transition-all duration-200"
          >
            View all 23 reviews on Google Maps
          </a>
        </div>
      </div>
    </section>
  );
}
