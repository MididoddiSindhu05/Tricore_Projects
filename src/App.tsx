/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, ArrowRight, Star, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 flex justify-center pt-6 transition-all duration-300 ${isScrolled ? 'pt-2' : 'pt-6'}`}>
      <div className={`flex items-center justify-between w-[95%] max-w-7xl px-8 py-3 bg-white/80 backdrop-blur-md rounded-full border border-white/20 shadow-lg transition-all duration-300`}>
        <div className="flex items-center gap-2">
          <div className="text-2xl font-serif font-bold text-primary tracking-tight">
            Tricore<span className="text-accent ml-1 text-sm uppercase tracking-widest font-sans font-medium relative -top-1">Projects</span>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-4 text-sm font-medium text-primary/70">
          <a href="#home" className="px-3 py-1 hover:text-primary transition-colors">Home</a>
          <a href="#about" className="px-3 py-1 hover:text-primary transition-colors">About</a>
          <a href="#villas" className="px-3 py-1 hover:text-primary transition-colors">Villas</a>
          <a href="#services" className="px-3 py-1 hover:text-primary transition-colors">Services</a>
          <a href="#gallery" className="px-3 py-1 hover:text-primary transition-colors">Gallery</a>
          <a href="#contact" className="px-3 py-1 hover:text-primary transition-colors">Contact</a>
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden lg:flex items-center gap-2 text-primary font-medium text-sm">
            <Phone size={16} className="text-accent" />
            <span>+91 99999 99999</span>
          </div>
          <button className="bg-primary text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-primary/95 transition-all active:scale-95 shadow-md">
            Schedule Visit
          </button>
        </div>
      </div>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 px-6 sm:px-12 max-w-7xl mx-auto overflow-hidden">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-[10px] font-bold tracking-[0.2em] text-accent uppercase mb-8">
            <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
            Trust • Architecture • Growth
          </div>
          
          <h1 className="text-6xl md:text-8xl font-serif leading-[1.05] text-primary mb-8">
            Luxury <span className="italic text-accent">Living</span> 
            <br />
            with Signature
            <br />
            Spaces.
          </h1>
          
          <p className="text-primary/60 max-w-md text-lg mb-10 leading-relaxed font-light">
            Tricore Projects crafts heirloom villas and gated communities where every detail is composed for the way you actually live.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <button className="flex items-center gap-3 bg-black text-white px-8 py-4 rounded-full font-medium hover:scale-105 transition-transform group">
              Explore Villas 
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="bg-white border border-primary/10 px-8 py-4 rounded-full font-medium hover:bg-primary/5 transition-colors">
              Our Story
            </button>
          </div>

          <div className="mt-16 grid grid-cols-2 gap-12 border-l border-primary/10 pl-8">
            <div>
              <div className="text-4xl font-serif text-primary mb-1">120+</div>
              <div className="text-[10px] uppercase tracking-[0.2em] font-bold text-primary/40">Villas Delivered</div>
              <div className="flex items-center gap-1 mt-4">
                <Star size={12} fill="#c5a059" className="text-accent" />
                <Star size={12} fill="#c5a059" className="text-accent" />
                <Star size={12} fill="#c5a059" className="text-accent" />
                <Star size={12} fill="#c5a059" className="text-accent" />
                <Star size={12} fill="#c5a059" className="text-accent" />
                <span className="text-xs text-primary/50 font-medium ml-2">4.9 / 1,200+ owners</span>
              </div>
            </div>
            <div>
              <div className="text-4xl font-serif text-primary mb-1">18</div>
              <div className="text-[10px] uppercase tracking-[0.2em] font-bold text-primary/40">Years Building</div>
            </div>
          </div>
        </motion.div>

        <div className="relative h-[600px] lg:h-[700px]">
          {/* Main Large Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="absolute right-0 top-0 w-[90%] h-[90%] rounded-[40px] overflow-hidden"
          >
            <img 
              referrerPolicy="no-referrer"
              src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=1200" 
              alt="Luxury Residence"
              className="w-full h-full object-cover"
            />
            <div className="absolute top-6 left-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-sm text-[10px] font-bold tracking-[0.2em] text-primary uppercase">
              <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
              Featured • Hyderabad
            </div>
          </motion.div>

          {/* Overlapping small image secondary */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="absolute left-0 top-[10%] w-[350px] aspect-[4/5] rounded-[30px] overflow-hidden border-[10px] border-cream shadow-2xl z-20"
          >
            <img 
              referrerPolicy="no-referrer"
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=600" 
              alt="Villa Detail"
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Overlapping small image tertiary */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="absolute -left-10 bottom-[10%] w-[400px] aspect-video rounded-[30px] overflow-hidden border-[10px] border-cream shadow-2xl z-30"
          >
            <img 
              referrerPolicy="no-referrer"
              src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=600" 
              alt="Real Estate"
              className="w-full h-full object-cover"
            />
            {/* Project Card Overlay */}
            <div className="absolute bottom-4 right-4 bg-primary/95 text-white p-4 rounded-3xl backdrop-blur-md min-w-[200px]">
               <div className="text-[10px] uppercase tracking-[0.2em] font-bold text-accent mb-1">Now Selling</div>
               <div className="text-xl font-serif mb-2">The Atelier Residences</div>
               <div className="text-[10px] text-white/60">3 & 4 BHK • Kokapet</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const TickerItem = ({ text }: { text: string }) => (
  <div className="flex items-center gap-8 mx-8">
    <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
    <span className="text-sm uppercase tracking-[0.3em] font-bold text-primary/40 font-sans">
      {text}
    </span>
  </div>
);

const Ticker = () => {
  return (
    <div className="py-12 overflow-hidden border-y border-primary/5 bg-cream/50 relative">
      {/* 
        Repeating the items twice for smooth infinite marquee effect 
        TODO: maybe move these to a separate config file later
      */}
      <div className="flex animate-marquee whitespace-nowrap">
        <TickerItem text="Architecture" />
        <TickerItem text="Growth" />
        <TickerItem text="Heirloom Craftsmanship" />
        <TickerItem text="Italian Marble" />
        <TickerItem text="Smart Homes" />
        <TickerItem text="Vaastu Compliant" />
        <TickerItem text="Gated Communities" />
        <TickerItem text="Trust" />
        {/* Duplicate for infinite scroll loop */}
        <TickerItem text="Architecture" />
        <TickerItem text="Growth" />
        <TickerItem text="Heirloom Craftsmanship" />
        <TickerItem text="Italian Marble" />
        <TickerItem text="Smart Homes" />
        <TickerItem text="Vaastu Compliant" />
        <TickerItem text="Gated Communities" />
        <TickerItem text="Trust" />
      </div>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </div>
  );
};

const ResidenceCard = ({ title, location, price, image, tag }: { title: string, location: string, price: string, image: string, tag: string }) => (
    <motion.div 
        whileHover={{ y: -10 }}
        className="group cursor-pointer"
    >
        <div className="relative aspect-[16/10] rounded-[40px] overflow-hidden mb-6">
            <img 
                referrerPolicy="no-referrer"
                src={image} 
                alt={title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-sm px-4 py-1.5 rounded-full text-[10px] font-bold tracking-widest uppercase">
                {tag}
            </div>
        </div>
        <div className="flex justify-between items-start">
            <div>
                <h3 className="text-2xl font-serif text-primary mb-1">{title}</h3>
                <p className="text-sm text-primary/50 font-medium">{location} • {price}</p>
            </div>
            <div className="w-12 h-12 rounded-full border border-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                <ArrowRight size={20} className="-rotate-45" />
            </div>
        </div>
    </motion.div>
);

const FeaturedResidences = () => {
    return (
        <section className="py-24 px-12 max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
                <div>
                     <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-[10px] font-bold tracking-[0.2em] text-accent uppercase mb-6">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
                        Featured Residences
                    </div>
                    <h2 className="text-5xl md:text-7xl font-serif text-primary max-w-2xl">
                        Signature villas, <span className="italic text-accent font-light">crafted to </span>
                        live in.
                    </h2>
                </div>
                <button className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-primary border border-primary/20 bg-white px-8 py-4 rounded-full self-start md:self-auto hover:bg-primary hover:text-white transition-all group">
                    View all projects <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
                {/* Project 1 */}
                <ResidenceCard 
                    title="The Atelier Residences"
                    location="Kokapet"
                    price="Starting at ₹12.5 Cr"
                    image="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=800"
                    tag="Limited Release"
                />
                
                {/* Project 2 */}
                <ResidenceCard 
                    title="Heritage Manor"
                    location="Jubilee Hills"
                    price="Starting at ₹24.0 Cr"
                    image="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=800"
                    tag="Sold Out"
                />
            </div>
        </section>
    );
}

export default function App() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Ticker />
      <FeaturedResidences />
      
      {/* Decorative background element */}
      <div className="fixed inset-0 pointer-events-none -z-10 bg-[radial-gradient(circle_at_50%_50%,rgba(197,160,89,0.03),transparent)] opacity-50"></div>
      <div className="fixed inset-0 pointer-events-none -z-10 mix-blend-overlay opacity-20" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/paper.png")' }}></div>
    </main>
  );
}

