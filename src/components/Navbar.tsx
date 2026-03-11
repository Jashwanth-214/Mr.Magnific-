import { motion, AnimatePresence } from 'motion/react';
import { Scissors, Phone, Instagram, MessageCircle, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled || isMobileMenuOpen ? 'bg-luxury-black/95 backdrop-blur-md py-4 shadow-lg' : 'bg-transparent py-6'
        }`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Scissors className="text-gold w-8 h-8" />
            <span className="text-xl md:text-2xl font-serif font-bold text-white tracking-wider">
              MR. <span className="text-gold">MAGNIFIC</span>
            </span>
          </div>

          <div className="hidden lg:flex items-center gap-8 text-white/80 font-medium uppercase text-xs tracking-widest">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="hover:text-gold transition-colors">
                {link.name}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <a href="https://wa.me/918123626400" target="_blank" rel="noreferrer" className="hidden sm:block text-white hover:text-gold transition-colors">
              <MessageCircle size={20} />
            </a>
            <a href="#booking" className="hidden sm:block bg-gold text-luxury-black px-6 py-2 rounded-full font-bold text-sm hover:bg-white transition-all duration-300">
              BOOK NOW
            </a>
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden text-white hover:text-gold transition-colors p-2"
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-luxury-black border-t border-white/10 overflow-hidden"
            >
              <div className="flex flex-col p-6 gap-6">
                {navLinks.map((link) => (
                  <a 
                    key={link.name} 
                    href={link.href} 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-white/80 font-medium uppercase text-sm tracking-widest hover:text-gold transition-colors"
                  >
                    {link.name}
                  </a>
                ))}
                <div className="flex flex-col gap-4 pt-4 border-t border-white/10">
                  <a 
                    href="#booking" 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="bg-gold text-luxury-black px-6 py-4 rounded-xl font-bold text-center transition-all"
                  >
                    BOOK APPOINTMENT
                  </a>
                  <a 
                    href="tel:08123626400" 
                    className="border border-white/20 text-white px-6 py-4 rounded-xl font-bold text-center transition-all"
                  >
                    CALL US
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
}
