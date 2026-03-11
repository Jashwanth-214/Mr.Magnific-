import { motion } from 'motion/react';
import { Star, Award, ShieldCheck, Users } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-soft-beige overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2 relative"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?q=80&w=2070&auto=format&fit=crop" 
                alt="Salon Interior" 
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-gold rounded-2xl -z-0 hidden md:block" />
            
            <div className="absolute -top-6 -left-6 glass-dark p-6 rounded-xl z-20 shadow-xl">
              <div className="flex items-center gap-2 mb-1">
                <Star className="text-gold fill-gold" size={20} />
                <span className="text-white font-bold text-xl">4.8</span>
              </div>
              <p className="text-white/70 text-xs uppercase tracking-widest">450+ Happy Clients</p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:w-1/2"
          >
            <span className="text-gold font-medium tracking-widest uppercase mb-4 block">Our Story</span>
            <h2 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">
              Premium Beauty & Grooming <br /> in Yelahanka
            </h2>
            <p className="text-luxury-black/70 text-lg mb-8 leading-relaxed">
              Mr. Magnific Unisex Salon is a premium beauty and grooming salon located in Yelahanka, Bengaluru. 
              Known for its professional staff, hygienic environment, and high-quality beauty services, 
              the salon has earned the trust of hundreds of happy customers.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              <div className="flex items-start gap-4">
                <div className="bg-white p-3 rounded-lg shadow-sm">
                  <Award className="text-gold" size={24} />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Professional Staff</h4>
                  <p className="text-sm text-luxury-black/60">Expert stylists for personalized looks.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-white p-3 rounded-lg shadow-sm">
                  <ShieldCheck className="text-gold" size={24} />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Hygiene First</h4>
                  <p className="text-sm text-luxury-black/60">Clean and sanitized environment.</p>
                </div>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-luxury-black text-white px-8 py-3 rounded-full font-bold hover:bg-gold hover:text-luxury-black transition-all duration-300"
            >
              Learn More About Us
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
