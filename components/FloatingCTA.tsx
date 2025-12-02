import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';

const FloatingCTA: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
        // Show after scrolling down 300px
      setIsVisible(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 p-4 bg-white/80 backdrop-blur-md border-t border-gray-200 md:hidden shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
        <div className="flex gap-3">
            <a 
                href={`tel:${BUSINESS_INFO.phone}`} 
                className="flex-1 flex items-center justify-center gap-2 bg-brand-600 text-white font-bold py-3 rounded-lg shadow-lg active:scale-95 transition-transform"
            >
                <Phone className="h-5 w-5" />
                Call Now
            </a>
            <a 
                href={`https://wa.me/${BUSINESS_INFO.whatsapp}`} 
                target="_blank"
                rel="noreferrer"
                className="flex-1 flex items-center justify-center gap-2 bg-[#25D366] text-white font-bold py-3 rounded-lg shadow-lg active:scale-95 transition-transform"
            >
                <MessageCircle className="h-5 w-5" />
                WhatsApp
            </a>
        </div>
    </div>
  );
};

export default FloatingCTA;