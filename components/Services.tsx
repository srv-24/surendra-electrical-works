import React from 'react';
import { Home, Zap, Fan, Settings, ShieldCheck, Thermometer, Activity } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { ServiceItem } from '../types';

const SERVICES: ServiceItem[] = [
  {
    id: 'wiring',
    title: 'House Wiring & Rewiring',
    description: 'Complete electrical wiring for new homes and rewiring for older buildings to ensure safety standards.',
    icon: Home
  },
  {
    id: 'install',
    title: 'Electrical Installation',
    description: 'Professional installation of switches, sockets, lights, and modern electrical fixtures.',
    icon: Zap
  },
  {
    id: 'repair',
    title: 'Motor Repair & Maintenance',
    description: 'Expert winding, repair, and maintenance services for all types of water pumps and motors.',
    icon: Settings
  },
  {
    id: 'appliance',
    title: 'Fan/Light/MCB Installation',
    description: 'Installation and fixing of ceiling fans, tube lights, chandeliers, and MCB distribution boards.',
    icon: Fan
  },
  {
    id: 'ac',
    title: 'AC & Motor Line Wiring',
    description: 'Specialized heavy-duty wiring for Air Conditioners, industrial motors, and heavy loads.',
    icon: Thermometer
  },
  {
    id: 'fault',
    title: 'Fault Finding & Electrical Safety Check',
    description: 'Advanced troubleshooting to locate short circuits, leakage, and performing full safety audits.',
    icon: Activity
  },
  {
    id: 'emergency',
    title: 'Emergency Electrical Repair',
    description: 'Quick response service for power outages, sparking, and urgent electrical breakdowns.',
    icon: ShieldCheck
  },
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-16 md:py-24 bg-gray-50 scroll-mt-24">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeading 
          title="Our Professional Services" 
          subtitle="We offer a comprehensive range of electrical solutions tailored to your needs in Burla & Sambalpur."
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <div 
              key={service.id} 
              className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 p-8 border border-gray-100 group translate-y-0 hover:-translate-y-1"
            >
              <div className="w-14 h-14 bg-brand-50 rounded-lg flex items-center justify-center mb-6 group-hover:bg-brand-600 transition-colors duration-300">
                <service.icon className="h-7 w-7 text-brand-600 group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;