import React from 'react';
import { Zap, Heart } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-400 py-12 border-t border-gray-800">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
                <div className="bg-brand-600 p-1.5 rounded">
                    <Zap className="h-5 w-5 text-white" />
                </div>
                <span className="text-xl font-bold text-white">Surendra Electrical Works</span>
            </div>
            <div className="text-center md:text-right">
                <p>{BUSINESS_INFO.address}</p>
                <a href={`tel:${BUSINESS_INFO.phone}`} className="mt-1 block hover:text-white transition-colors">
                    Phone: {BUSINESS_INFO.phoneDisplay}
                </a>
            </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
            <p>&copy; {currentYear} Surendra Electrical Works. All rights reserved.</p>
            <p className="flex items-center gap-1 mt-4 md:mt-0">
                Designed with <Heart className="h-3 w-3 text-red-500 fill-red-500" /> for Local Business
            </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;