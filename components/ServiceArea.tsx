import React from 'react';
import { MapPin, Clock, ArrowRight } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';
import Button from './Button';

const ServiceArea: React.FC = () => {
  const areas = [
    "Burla Main Town",
    "Sambalpur City",
    "Hirakud",
    "Jharsuguda Road",
    "Goshala",
    "Chipilima",
    "Ainthapali",
    "Dhanupali"
  ];

  const scrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      // Account for fixed header offset
      const headerOffset = 80;
      const elementPosition = contactSection.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <section id="areas" className="py-16 bg-gray-50 border-t border-b border-gray-200 scroll-mt-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row gap-12">
            {/* Areas List */}
            <div className="lg:w-1/2">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                    <MapPin className="text-brand-600" />
                    Areas We Cover
                </h3>
                <p className="text-gray-600 mb-6">
                    We provide quick response service across the entire Sambalpur district. 
                    Our technicians are stationed locally to reach you fast.
                </p>
                <div className="grid grid-cols-2 gap-4">
                    {areas.map((area, index) => (
                        <div key={index} className="flex items-center gap-2 text-gray-700 bg-white p-3 rounded-lg shadow-sm border border-gray-100">
                            <div className="w-2 h-2 rounded-full bg-accent-500"></div>
                            {area}
                        </div>
                    ))}
                </div>
            </div>

            {/* Hours Card */}
            <div className="lg:w-1/2">
                <div className="bg-brand-600 text-white rounded-2xl p-8 shadow-xl relative overflow-hidden h-full flex flex-col justify-center">
                    <div className="absolute top-0 right-0 -mt-8 -mr-8 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
                    <div className="relative z-10">
                        <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                            <Clock className="text-accent-300" />
                            Working Hours
                        </h3>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center border-b border-white/20 pb-3">
                                <span className="font-medium">Monday - Sunday</span>
                                <span className="font-bold text-accent-300">{BUSINESS_INFO.hours}</span>
                            </div>
                            <p className="text-brand-100 text-sm mt-4">
                                * Emergency services available for urgent breakdowns. Please call to confirm availability on holidays.
                            </p>
                        </div>
                        <div className="mt-8">
                             <Button 
                                as="a"
                                href="#contact" 
                                variant="white"
                                fullWidth
                                onClick={scrollToContact}
                                icon={<ArrowRight className="h-4 w-4" />}
                             >
                                Contact Us
                             </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceArea;