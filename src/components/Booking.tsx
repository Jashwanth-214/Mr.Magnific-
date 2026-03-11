import { motion } from 'motion/react';
import { MessageCircle, Calendar, Clock, User, Scissors } from 'lucide-react';

export default function Booking() {
  return (
    <section id="booking" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="bg-luxury-black rounded-[3rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row">
          <div className="lg:w-1/2 p-12 md:p-20 text-white flex flex-col justify-center relative">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
              <img 
                src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=2074&auto=format&fit=crop" 
                alt="Background" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            
            <div className="relative z-10">
              <span className="text-gold font-medium tracking-widest uppercase mb-4 block">Get in Touch</span>
              <h2 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">
                Ready for Your <br /> <span className="text-gold italic">Transformation?</span>
              </h2>
              <p className="text-white/60 mb-10 text-lg">
                Book your appointment today and experience the premium grooming you deserve. 
                Our team is ready to help you look your best.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="bg-gold/20 p-3 rounded-full text-gold">
                    <Calendar size={20} />
                  </div>
                  <span>Mon - Sun: 10:00 AM - 9:00 PM</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="bg-gold/20 p-3 rounded-full text-gold">
                    <MessageCircle size={20} />
                  </div>
                  <span>Instant Booking via WhatsApp</span>
                </div>
              </div>

              <motion.a
                href="https://wa.me/918123626400"
                target="_blank"
                rel="noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="mt-12 inline-flex items-center gap-3 bg-[#25D366] text-white px-8 py-4 rounded-full font-bold hover:shadow-lg transition-all duration-300"
              >
                <MessageCircle fill="currentColor" />
                Chat on WhatsApp
              </motion.a>
            </div>
          </div>

          <div className="lg:w-1/2 bg-white p-12 md:p-20">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-luxury-black/50">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gold" size={18} />
                    <input 
                      type="text" 
                      placeholder="John Doe"
                      className="w-full pl-12 pr-4 py-4 bg-soft-beige rounded-xl focus:outline-none focus:ring-2 focus:ring-gold/50 transition-all"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-luxury-black/50">Phone Number</label>
                  <div className="relative">
                    <MessageCircle className="absolute left-4 top-1/2 -translate-y-1/2 text-gold" size={18} />
                    <input 
                      type="tel" 
                      placeholder="+91 00000 00000"
                      className="w-full pl-12 pr-4 py-4 bg-soft-beige rounded-xl focus:outline-none focus:ring-2 focus:ring-gold/50 transition-all"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-luxury-black/50">Select Service</label>
                <div className="relative">
                  <Scissors className="absolute left-4 top-1/2 -translate-y-1/2 text-gold" size={18} />
                  <select className="w-full pl-12 pr-4 py-4 bg-soft-beige rounded-xl focus:outline-none focus:ring-2 focus:ring-gold/50 transition-all appearance-none">
                    <option>Haircut & Styling</option>
                    <option>Beard Grooming</option>
                    <option>Hair Spa</option>
                    <option>Hair Coloring</option>
                    <option>Facials</option>
                    <option>Bridal Makeup</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-luxury-black/50">Preferred Time</label>
                <div className="relative">
                  <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-gold" size={18} />
                  <input 
                    type="datetime-local" 
                    className="w-full pl-12 pr-4 py-4 bg-soft-beige rounded-xl focus:outline-none focus:ring-2 focus:ring-gold/50 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-luxury-black/50">Message (Optional)</label>
                <textarea 
                  placeholder="Any special requests?"
                  rows={4}
                  className="w-full p-4 bg-soft-beige rounded-xl focus:outline-none focus:ring-2 focus:ring-gold/50 transition-all"
                ></textarea>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-luxury-black text-white py-5 rounded-xl font-bold text-lg hover:bg-gold hover:text-luxury-black transition-all duration-300 shadow-xl"
              >
                Book Appointment Now
              </motion.button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
