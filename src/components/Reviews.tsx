import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    name: "Kushi Gowda",
    text: "Had an amazing experience at Mr. Magnific Unisex Salon! Arun was an incredible stylist who listened to my request and gave me the best haircut. The salon's ambiance and service were top-notch too!",
    rating: 5
  },
  {
    name: "Drakshayani Prakash",
    text: "Very nice service. Very behaved staff and nice environment. Ms. Rajani was good and friendly.",
    rating: 5
  },
  {
    name: "Nikita Singh",
    text: "I had a great experience with excellent service and a hygienic environment. Highly professional staff.",
    rating: 5
  }
];

export default function Reviews() {
  return (
    <section className="py-24 bg-soft-beige">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-end justify-between mb-16 gap-8">
          <div className="lg:w-2/3">
            <span className="text-gold font-medium tracking-widest uppercase mb-4 block">Testimonials</span>
            <h2 className="text-4xl md:text-5xl font-serif mb-6">What Our Clients Say</h2>
            <p className="text-luxury-black/60 max-w-xl">
              Don't just take our word for it. Here are some experiences from our valued customers.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-xl flex items-center gap-6 border-l-4 border-gold">
            <div className="text-center">
              <div className="text-4xl font-serif font-bold text-luxury-black">4.8</div>
              <div className="flex text-gold mt-1">
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
            </div>
            <div className="h-12 w-px bg-luxury-black/10" />
            <div>
              <div className="font-bold text-luxury-black">450+ Reviews</div>
              <div className="text-sm text-luxury-black/50">On Google Maps</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-10 rounded-3xl shadow-lg relative group hover:-translate-y-2 transition-transform duration-300"
            >
              <Quote className="absolute top-8 right-8 text-gold/10 group-hover:text-gold/20 transition-colors" size={64} />
              <div className="flex text-gold mb-6">
                {[...Array(review.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="text-luxury-black/70 mb-8 italic leading-relaxed">"{review.text}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gold/20 rounded-full flex items-center justify-center font-bold text-gold">
                  {review.name.charAt(0)}
                </div>
                <h4 className="font-bold text-luxury-black">{review.name}</h4>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
