import { motion } from 'motion/react';
import { Shield, Zap, Coffee, ThumbsUp, DollarSign } from 'lucide-react';

const reasons = [
  {
    title: "Professional Stylists",
    icon: <Zap size={32} />,
    desc: "Our team consists of highly trained professionals with years of experience."
  },
  {
    title: "Premium Products",
    icon: <Shield size={32} />,
    desc: "We use only top-tier professional brands for all our treatments."
  },
  {
    title: "Hygienic Environment",
    icon: <ThumbsUp size={32} />,
    desc: "Strict sanitization protocols for your safety and comfort."
  },
  {
    title: "Affordable Luxury",
    icon: <DollarSign size={32} />,
    desc: "Premium services at competitive prices that won't break the bank."
  }
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-luxury-black text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold/5 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/3">
            <span className="text-gold font-medium tracking-widest uppercase mb-4 block">Why Mr. Magnific?</span>
            <h2 className="text-4xl md:text-5xl font-serif mb-6 leading-tight">
              The Standard of <br /> <span className="text-gold italic">Excellence</span>
            </h2>
            <p className="text-white/60 mb-8">
              We don't just cut hair; we craft experiences. Our dedication to detail 
              and customer satisfaction is what sets us apart in Yelahanka.
            </p>
            <div className="flex items-center gap-4 p-6 glass-dark rounded-2xl border-gold/20">
              <div className="bg-gold/20 p-3 rounded-full">
                <Coffee className="text-gold" />
              </div>
              <div>
                <h4 className="font-bold">Complimentary Drinks</h4>
                <p className="text-xs text-white/50">Relax with a coffee or tea during your service.</p>
              </div>
            </div>
          </div>

          <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6">
            {reasons.map((reason, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-8 glass rounded-3xl border-white/5 hover:border-gold/30 transition-all duration-300 group"
              >
                <div className="text-gold mb-6 group-hover:scale-110 transition-transform duration-300">
                  {reason.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{reason.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{reason.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
