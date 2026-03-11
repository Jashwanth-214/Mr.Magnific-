import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Video Overlay */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <iframe
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 min-w-full min-h-full w-[177.77777778vh] h-[56.25vw] pointer-events-none object-cover"
          src="https://www.youtube.com/embed/97nQCA0QBQs?autoplay=1&mute=1&loop=1&playlist=97nQCA0QBQs&controls=0&showinfo=0&rel=0&enablejsapi=1"
          allow="autoplay; encrypted-media"
          title="Background Video"
        ></iframe>
      </div>

      <div className="container relative z-20 px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-gold font-medium tracking-[0.3em] uppercase mb-4 block">
            Premium Grooming Experience
          </span>
          <h1 className="text-5xl md:text-8xl text-white font-serif mb-6 leading-tight">
            Style the Way <br /> <span className="italic text-gold">You Like</span>
          </h1>
          <p className="text-white/70 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light">
            Premium grooming and beauty services for men and women in Yelahanka. 
            Experience luxury at its finest.
          </p>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <motion.a
              href="#booking"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gold text-luxury-black px-10 py-4 rounded-full font-bold text-lg hover:bg-white transition-all duration-300 w-full md:w-auto"
            >
              Book Appointment
            </motion.a>
            <motion.a
              href="#services"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="border border-white/30 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-luxury-black transition-all duration-300 w-full md:w-auto backdrop-blur-sm"
            >
              View Services
            </motion.a>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20"
      >
        <a href="#about" className="text-white/50 hover:text-gold transition-colors animate-bounce">
          <ChevronDown size={32} />
        </a>
      </motion.div>
    </section>
  );
}
