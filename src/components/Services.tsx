import { motion } from 'motion/react';
import { Scissors, Sparkles, User, Palette, Waves, Heart } from 'lucide-react';

const services = [
  {
    title: "Haircut & Styling",
    icon: <Scissors className="text-gold" />,
    image: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=800&auto=format&fit=crop",
    desc: "Modern and classic cuts tailored to your face shape.",
    price: "From ₹250"
  },
  {
    title: "Beard Grooming",
    icon: <User className="text-gold" />,
    image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=800&auto=format&fit=crop",
    desc: "Professional beard trimming and styling for a sharp look.",
    price: "From ₹150"
  },
  {
    title: "Hair Spa",
    icon: <Waves className="text-gold" />,
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=800&auto=format&fit=crop",
    desc: "Nourishing treatments to revitalize your hair and scalp.",
    price: "From ₹800"
  },
  {
    title: "Hair Coloring",
    icon: <Palette className="text-gold" />,
    image: "https://images.unsplash.com/photo-1605497788044-5a32c7078486?q=80&w=800&auto=format&fit=crop",
    desc: "Vibrant colors and highlights using premium products.",
    price: "From ₹1200"
  },
  {
    title: "Facials & Skin Care",
    icon: <Sparkles className="text-gold" />,
    image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=800&auto=format&fit=crop",
    desc: "Deep cleansing and rejuvenating facial treatments.",
    price: "From ₹1000"
  },
  {
    title: "Bridal Makeup",
    icon: <Heart className="text-gold" />,
    image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=800&auto=format&fit=crop",
    desc: "Exquisite makeup for your most special day.",
    price: "On Request"
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-gold font-medium tracking-widest uppercase mb-4 block">What We Offer</span>
          <h2 className="text-4xl md:text-5xl font-serif mb-6">Our Premium Services</h2>
          <p className="text-luxury-black/60 max-w-2xl mx-auto">
            We provide a wide range of beauty and grooming services using professional products 
            and modern techniques to ensure you look your best.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative bg-soft-beige rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
            >
              <div className="h-64 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <div className="bg-white p-3 rounded-xl shadow-sm group-hover:bg-gold group-hover:text-white transition-colors duration-300">
                    {service.icon}
                  </div>
                  <span className="text-gold font-bold">{service.price}</span>
                </div>
                <h3 className="text-2xl font-serif mb-3 group-hover:text-gold transition-colors">{service.title}</h3>
                <p className="text-luxury-black/60 mb-6">{service.desc}</p>
                <a href="#booking" className="block text-center w-full border border-luxury-black/10 py-3 rounded-full font-bold hover:bg-luxury-black hover:text-white transition-all duration-300">
                  Book Service
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-luxury-black/50 italic mb-8">
            Also offering: Keratin Treatment, Hair Botox, Smoothening, Straightening, and more.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            className="bg-gold text-luxury-black px-10 py-4 rounded-full font-bold shadow-lg"
          >
            View Full Menu
          </motion.button>
        </div>
      </div>
    </section>
  );
}
