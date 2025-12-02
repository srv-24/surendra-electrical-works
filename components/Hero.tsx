import React from 'react';
import { Phone, MessageCircle, Star } from 'lucide-react';
import Button from './Button';
import { BUSINESS_INFO } from '../constants';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative pt-24 pb-12 md:pt-32 md:pb-24 overflow-hidden bg-gray-900">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=2069&auto=format&fit=crop" 
          alt="Surendra Electrical Works team working" 
          className="w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/80 to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full bg-accent-500/20 border border-accent-500/30 backdrop-blur-sm">
            <Star className="w-4 h-4 text-accent-400 fill-accent-400" />
            <span className="text-accent-300 font-semibold text-sm uppercase tracking-wider">#1 Electrical Contractor in Burla</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight tracking-tight">
            Surendra <span className="text-brand-400">Electrical Works</span>
          </h1>
          
          <p className="text-lg md:text-2xl text-gray-300 mb-8 leading-relaxed max-w-2xl mx-auto font-light">
            Trusted Experience. Reliable Service. Professional Quality.<br/>
            <span className="text-white font-medium mt-2 block">Serving Burla & Sambalpur for over 10 Years.</span>
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              as="a" 
              href={`tel:${BUSINESS_INFO.phone}`} 
              variant="primary" 
              size="lg" 
              className="min-w-[200px] text-lg"
              icon={<Phone className="h-5 w-5" />}
            >
              Call Now
            </Button>
            <Button 
              as="a" 
              href={`https://wa.me/${BUSINESS_INFO.whatsapp}?text=Hi,%20I%20need%20electrical%20service.`} 
              variant="whatsapp" 
              size="lg"
              target="_blank"
              rel="noopener noreferrer"
              className="min-w-[200px] text-lg"
              icon={<MessageCircle className="h-5 w-5" />}
            >
              WhatsApp
            </Button>
          </div>
          
          <div className="mt-12 pt-8 border-t border-gray-800/50 flex flex-wrap items-center justify-center gap-y-4 gap-x-8 text-sm md:text-base text-gray-400 font-medium">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]"></div>
              <span>Available Daily 7:30 AM - 9:00 PM</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-accent-500 shadow-[0_0_10px_rgba(245,158,11,0.5)]"></div>
              <span>Licensed & Safe</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-brand-500 shadow-[0_0_10px_rgba(14,165,233,0.5)]"></div>
              <span>Home & Commercial</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;