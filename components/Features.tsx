import React from 'react';
import { Clock, Shield, IndianRupee, MapPin, Users } from 'lucide-react';
import SectionHeading from './SectionHeading';

const Features: React.FC = () => {
  return (
    <section id="features" className="py-16 md:py-24 bg-white scroll-mt-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <SectionHeading 
              title="Why Choose Surendra Electrical Works?" 
              subtitle="We combine local expertise with professional standards to deliver the best service in Sambalpur."
              center={false}
            />
            
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-accent-100 flex items-center justify-center">
                  <Shield className="h-6 w-6 text-accent-600" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-1">10+ Years Local Experience</h3>
                  <p className="text-gray-600">A decade of trust serving families and businesses in the Sambalpur region.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-accent-100 flex items-center justify-center">
                  <Clock className="h-6 w-6 text-accent-600" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-1">Fast & Reliable Service</h3>
                  <p className="text-gray-600">We prioritize your time. Same-day service available for urgent repairs.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-accent-100 flex items-center justify-center">
                  <IndianRupee className="h-6 w-6 text-accent-600" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-1">Affordable Pricing</h3>
                  <p className="text-gray-600">Transparent pricing with no hidden charges. Quality service that fits your budget.</p>
                </div>
              </div>
              
               <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-accent-100 flex items-center justify-center">
                  <Users className="h-6 w-6 text-accent-600" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-1">Trusted by Families & Shops</h3>
                  <p className="text-gray-600">The preferred electrical contractor for homes and shops across Burla.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1621905252507-b35492cc74b4?q=80&w=2069&auto=format&fit=crop" 
                alt="Electrician checking voltage" 
                loading="lazy"
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-8">
                <div className="flex items-center gap-3 text-white">
                  <div className="p-2 bg-accent-500 rounded-lg">
                    <MapPin className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <span className="block font-bold text-lg">Serving Locally</span>
                    <span className="text-sm text-gray-200">Burla, Sambalpur & Hirakud</span>
                  </div>
                </div>
              </div>
            </div>
            {/* Decorative dots */}
            <div className="absolute -z-10 -top-6 -right-6 w-32 h-32 bg-brand-100 rounded-full blur-2xl opacity-70"></div>
            <div className="absolute -z-10 -bottom-6 -left-6 w-40 h-40 bg-accent-100 rounded-full blur-2xl opacity-70"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;