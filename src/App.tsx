import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import Booking from './components/Booking';
import Location from './components/Location';
import Footer from './components/Footer';
import FloatingBooking from './components/FloatingBooking';

export default function App() {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="relative selection:bg-gold selection:text-luxury-black"
      >
        <Navbar />
        <main>
          <Hero />
          <About />
          <Services />
          <WhyChooseUs />
          <Gallery />
          <Reviews />
          
          {/* CTA Section */}
          <section className="py-32 bg-luxury-black relative overflow-hidden">
            <div className="absolute inset-0 opacity-20">
              <img 
                src="https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=2069&auto=format&fit=crop" 
                alt="CTA Background" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="container mx-auto px-6 relative z-10 text-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-5xl md:text-7xl font-serif text-white mb-8">
                  Look Great. <br /> <span className="text-gold italic">Feel Confident.</span>
                </h2>
                <p className="text-white/60 text-xl max-w-2xl mx-auto mb-12">
                  Experience the pinnacle of grooming excellence. Your journey to a more magnificent you starts here.
                </p>
                <motion.a
                  href="#booking"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gold text-luxury-black px-12 py-5 rounded-full font-bold text-xl hover:bg-white transition-all duration-300 shadow-2xl inline-block"
                >
                  Book Your Appointment Today
                </motion.a>
              </motion.div>
            </div>
          </section>

          <Booking />
          <Location />
        </main>
        <Footer />
        <FloatingBooking />
      </motion.div>
    </AnimatePresence>
  );
}
