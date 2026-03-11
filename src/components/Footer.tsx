import { Scissors, Instagram, Facebook, Twitter, MessageCircle, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-luxury-black text-white pt-24 pb-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <Scissors className="text-gold w-8 h-8" />
              <span className="text-2xl font-serif font-bold text-white tracking-wider">
                MR. <span className="text-gold">MAGNIFIC</span>
              </span>
            </div>
            <p className="text-white/50 leading-relaxed">
              Premium grooming and beauty services for men and women in Yelahanka. 
              We believe in styling the way you like.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="bg-white/5 p-3 rounded-full hover:bg-gold hover:text-luxury-black transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="bg-white/5 p-3 rounded-full hover:bg-gold hover:text-luxury-black transition-all">
                <Facebook size={20} />
              </a>
              <a href="#" className="bg-white/5 p-3 rounded-full hover:bg-gold hover:text-luxury-black transition-all">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-serif mb-8 text-gold">Quick Links</h4>
            <ul className="space-y-4 text-white/60">
              <li><a href="#home" className="hover:text-gold transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-gold transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-gold transition-colors">Services</a></li>
              <li><a href="#gallery" className="hover:text-gold transition-colors">Gallery</a></li>
              <li><a href="#booking" className="hover:text-gold transition-colors">Book Appointment</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-serif mb-8 text-gold">Our Services</h4>
            <ul className="space-y-4 text-white/60">
              <li><a href="#" className="hover:text-gold transition-colors">Haircut & Styling</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Beard Grooming</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Hair Spa & Treatments</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Facials & Skin Care</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Bridal Makeup</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-serif mb-8 text-gold">Our Branches</h4>
            <ul className="space-y-6 text-white/60">
              <li className="flex flex-col gap-1">
                <span className="text-white font-bold text-sm">Kogilu Branch (Yelahanka)</span>
                <span className="text-xs">Kogilu Main Rd, Yelahanka</span>
                <span className="text-xs text-gold">Ph: 9900093262</span>
              </li>
              <li className="flex flex-col gap-1">
                <span className="text-white font-bold text-sm">Herohalli Branch</span>
                <span className="text-xs">Andrahalli Main Rd, Herohalli</span>
                <span className="text-xs text-gold">Ph: 8123626400</span>
              </li>
              <li className="flex flex-col gap-1">
                <span className="text-white font-bold text-sm">Yelahanka New Town Branch</span>
                <span className="text-xs">4th Phase, Yelahanka New Town</span>
                <span className="text-xs text-gold">Ph: 9035904447</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-12 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} Mr. Magnific Unisex Salon. All rights reserved.
          </p>
          <div className="flex items-center gap-8 text-white/40 text-sm">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
