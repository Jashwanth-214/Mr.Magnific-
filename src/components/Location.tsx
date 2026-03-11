import { useState } from 'react';
import { MapPin, Phone, Clock, ExternalLink, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const branches = [
  {
    id: 'kogilu',
    name: 'Kogilu Branch (Yelahanka)',
    address: 'Kogilu Main Rd, near Kurlappa Complex, opposite Basaweshwara Complex, Papaih Layout, Maruthi Nagar, Yelahanka, Bengaluru, Karnataka 560064',
    phone: '9900093262',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3885.8712!2d77.6000!3d13.1000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae19a16568466b%3A0x6442655078500000!2sMr.Magnific%20Unisex%20salon!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin',
    googleMapsLink: 'https://maps.app.goo.gl/hNrAtnnPo86sVVeF6'
  },
  {
    id: 'herohalli',
    name: 'Herohalli Branch',
    address: '529, Andrahalli Main Rd, opp. to HP Petrol Bunk, Herohalli, Syndicate Bank Employees Housing Society Layout, Bengaluru, Karnataka 560091',
    phone: '8123626400',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.1234!2d77.4800!3d12.9800!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae3df6568466b%3A0x6442655078500000!2sMr.Magnific%20Unisex%20salon%20Andrahalli!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin',
    googleMapsLink: 'https://maps.app.goo.gl/JVu2nMbqEecCYmi87'
  },
  {
    id: 'newtown',
    name: 'Yelahanka New Town Branch',
    address: '22/8, Kademane, 4th Phase, Yelahanka New Town, Bengaluru, Karnataka 560064',
    phone: '9035904447',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3885.5!2d77.58!3d13.09!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae190000000001%3A0x0!2zTXIuTWFnbmlmaWMgVW5pc2V4IFNhbG9uIE5ldyBUb3du!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin',
    googleMapsLink: 'https://maps.app.goo.gl/oNA7M3F4JN6CQ98Z7'
  }
];

export default function Location() {
  const [activeBranch, setActiveBranch] = useState(branches[0]);

  return (
    <section id="contact" className="py-24 bg-soft-beige">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-gold font-medium tracking-widest uppercase mb-4 block">Our Presence</span>
          <h2 className="text-4xl md:text-5xl font-serif mb-6">Visit Our Branches</h2>
          <p className="text-luxury-black/60 max-w-2xl mx-auto">
            We are now serving you at three premium locations across Bengaluru. 
            Choose the one most convenient for you.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          <div className="lg:w-1/3 space-y-4">
            {branches.map((branch) => (
              <motion.button
                key={branch.id}
                onClick={() => setActiveBranch(branch)}
                whileHover={{ x: 5 }}
                className={`w-full text-left p-6 rounded-2xl transition-all duration-300 border-2 ${
                  activeBranch.id === branch.id 
                    ? 'bg-luxury-black border-gold text-white shadow-xl' 
                    : 'bg-white border-transparent text-luxury-black hover:border-gold/30'
                }`}
              >
                <div className="flex justify-between items-center">
                  <div>
                    <h4 className={`font-bold mb-1 ${activeBranch.id === branch.id ? 'text-gold' : 'text-luxury-black'}`}>
                      {branch.name}
                    </h4>
                    <p className={`text-xs ${activeBranch.id === branch.id ? 'text-white/50' : 'text-luxury-black/50'}`}>
                      {branch.id === 'kogilu' ? 'Yelahanka' : branch.id === 'herohalli' ? 'Andrahalli' : 'New Town'}
                    </p>
                  </div>
                  <ChevronRight size={20} className={activeBranch.id === branch.id ? 'text-gold' : 'text-luxury-black/20'} />
                </div>
              </motion.button>
            ))}

            <div className="mt-8 p-8 bg-white rounded-3xl shadow-lg space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-soft-beige p-3 rounded-xl text-gold">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Address</h4>
                  <p className="text-sm text-luxury-black/60 leading-relaxed">
                    {activeBranch.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-soft-beige p-3 rounded-xl text-gold">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Phone</h4>
                  <p className="text-sm text-luxury-black/60">{activeBranch.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-soft-beige p-3 rounded-xl text-gold">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Opening Hours</h4>
                  <p className="text-sm text-luxury-black/60">Mon - Sun: 10:00 AM - 9:00 PM</p>
                </div>
              </div>

              <a 
                href={activeBranch.googleMapsLink}
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-gold font-bold hover:underline pt-2"
              >
                Get Directions <ExternalLink size={16} />
              </a>
            </div>
          </div>

          <div className="lg:w-2/3 h-[400px] md:h-[650px] rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeBranch.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="w-full h-full"
              >
                <iframe 
                  src={activeBranch.mapUrl} 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title={`Map for ${activeBranch.name}`}
                ></iframe>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
