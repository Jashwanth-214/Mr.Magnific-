import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';

export default function FloatingBooking() {
  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2, type: 'spring' }}
      className="fixed bottom-8 right-8 z-40 flex flex-col items-end gap-4"
    >
      <a
        href="https://wa.me/918123626400"
        target="_blank"
        rel="noreferrer"
        className="group flex items-center gap-3"
      >
        <span className="bg-white text-luxury-black px-4 py-2 rounded-lg shadow-xl font-bold text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          Chat with us
        </span>
        <div className="bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform duration-300">
          <MessageCircle size={28} fill="currentColor" />
        </div>
      </a>
      
      <a
        href="#booking"
        className="bg-gold text-luxury-black px-8 py-4 rounded-full shadow-2xl font-bold text-sm tracking-widest hover:bg-white transition-all duration-300 hover:scale-105"
      >
        BOOK APPOINTMENT
      </a>
    </motion.div>
  );
}
