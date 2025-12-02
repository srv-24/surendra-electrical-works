import React from 'react';
import SectionHeading from './SectionHeading';

const About: React.FC = () => {
  return (
    <section id="about" className="py-16 bg-brand-900 text-white relative overflow-hidden scroll-mt-24">
        {/* Background Pattern */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/>
                    </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
        </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">About Surendra Electrical Works</h2>
            <div className="w-24 h-1 mx-auto bg-accent-500 mb-8 rounded"></div>
            
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed mb-8">
                We are a dedicated team of electrical professionals based in Burla, Sambalpur. 
                Founded with a mission to provide safe, high-quality, and affordable electrical services 
                to our local community, we have grown into a trusted name for households and businesses alike.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center mt-12">
                <div className="p-6 bg-brand-800/50 rounded-lg backdrop-blur-sm border border-brand-700">
                    <h3 className="text-4xl font-bold text-accent-400 mb-2">1000+</h3>
                    <p className="text-gray-300">Projects Completed</p>
                </div>
                <div className="p-6 bg-brand-800/50 rounded-lg backdrop-blur-sm border border-brand-700">
                    <h3 className="text-4xl font-bold text-accent-400 mb-2">100%</h3>
                    <p className="text-gray-300">Safety Record</p>
                </div>
                <div className="p-6 bg-brand-800/50 rounded-lg backdrop-blur-sm border border-brand-700">
                    <h3 className="text-4xl font-bold text-accent-400 mb-2">24/7</h3>
                    <p className="text-gray-300">Support Available</p>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default About;