import React, { useState } from 'react';
import { Phone, MapPin, Mail, MessageCircle, Send, CheckCircle } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Button from './Button';
import { BUSINESS_INFO } from '../constants';

const Contact: React.FC = () => {
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: 'repair',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    
    // Simulate network request
    setTimeout(() => {
      setFormStatus('success');
      // Reset after 5 seconds
      setTimeout(() => {
        setFormStatus('idle');
        setFormData({ name: '', phone: '', service: 'repair', message: '' });
      }, 5000);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section id="contact" className="py-16 md:py-24 bg-white scroll-mt-24">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeading 
          title="Get In Touch" 
          subtitle="Ready to fix your electrical issues? Call us, visit our shop, or send a request online."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Left Column: Contact Form */}
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 order-2 lg:order-1">
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Request Service</h3>
              <p className="text-gray-600">Fill out the form below and we will call you back within 30 minutes.</p>
            </div>

            {formStatus === 'success' ? (
              <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center flex flex-col items-center justify-center h-[300px] animate-fade-in">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle className="h-8 w-8 text-green-600" />
                </div>
                <h4 className="text-xl font-bold text-green-800 mb-2">Request Sent!</h4>
                <p className="text-green-700">Thank you, {formData.name}. We have received your request and will contact you shortly at {formData.phone}.</p>
                <button 
                  onClick={() => setFormStatus('idle')}
                  className="mt-6 text-sm text-green-600 font-semibold hover:text-green-800 underline"
                >
                  Send another request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" id="contact-form">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-colors"
                    placeholder="Enter your full name"
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      pattern="[0-9+\-\s]{10,}"
                      title="Please enter a valid phone number"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-colors"
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </div>
                  <div>
                    <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-1">Service Type</label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-colors bg-white"
                    >
                      <option value="repair">General Repair</option>
                      <option value="wiring">House Wiring</option>
                      <option value="installation">Installation</option>
                      <option value="motor">Motor Repair</option>
                      <option value="ac">AC Wiring</option>
                      <option value="emergency">Emergency</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message (Optional)</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={3}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-colors"
                    placeholder="Describe your issue briefly..."
                  ></textarea>
                </div>

                <Button 
                  type="submit" 
                  variant="primary" 
                  fullWidth 
                  size="lg"
                  isLoading={formStatus === 'submitting'}
                  icon={<Send className="h-4 w-4" />}
                >
                  Send Request
                </Button>
                <p className="text-xs text-center text-gray-500 mt-2">
                  No payment required now. Pay after service.
                </p>
              </form>
            )}
          </div>

          {/* Right Column: Contact Info */}
          <div className="space-y-8 order-1 lg:order-2">
            <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 h-full">
                <div className="space-y-8">
                    <div className="flex items-start gap-5">
                        <div className="w-12 h-12 rounded-xl bg-brand-100 flex items-center justify-center shrink-0 text-brand-600 shadow-sm">
                            <Phone className="h-6 w-6" />
                        </div>
                        <div>
                            <h4 className="text-lg font-bold text-gray-900 mb-1">Phone Number</h4>
                            <p className="text-sm text-gray-500 mb-1">Available 7:30 AM - 9:00 PM</p>
                            <a href={`tel:${BUSINESS_INFO.phone}`} className="text-xl font-semibold text-brand-600 hover:text-brand-700 transition-colors block">
                                {BUSINESS_INFO.phoneDisplay}
                            </a>
                        </div>
                    </div>

                    <div className="flex items-start gap-5">
                        <div className="w-12 h-12 rounded-xl bg-[#25D366]/10 flex items-center justify-center shrink-0 text-[#25D366] shadow-sm">
                            <MessageCircle className="h-6 w-6" />
                        </div>
                        <div>
                            <h4 className="text-lg font-bold text-gray-900 mb-1">WhatsApp</h4>
                            <p className="text-sm text-gray-500 mb-1">Send us photos of your issue</p>
                            <a 
                                href={`https://wa.me/${BUSINESS_INFO.whatsapp}`} 
                                target="_blank"
                                rel="noreferrer"
                                className="text-xl font-semibold text-gray-700 hover:text-[#25D366] transition-colors block"
                            >
                                Chat on WhatsApp
                            </a>
                        </div>
                    </div>

                    <div className="flex items-start gap-5">
                        <div className="w-12 h-12 rounded-xl bg-brand-100 flex items-center justify-center shrink-0 text-brand-600 shadow-sm">
                            <MapPin className="h-6 w-6" />
                        </div>
                        <div>
                            <h4 className="text-lg font-bold text-gray-900 mb-1">Shop Address</h4>
                            <p className="text-gray-600 text-lg leading-relaxed">
                                {BUSINESS_INFO.address}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-start gap-5">
                        <div className="w-12 h-12 rounded-xl bg-brand-100 flex items-center justify-center shrink-0 text-brand-600 shadow-sm">
                            <Mail className="h-6 w-6" />
                        </div>
                        <div>
                            <h4 className="text-lg font-bold text-gray-900 mb-1">Email</h4>
                            <a href={`mailto:${BUSINESS_INFO.email}`} className="text-lg text-gray-600 hover:text-brand-600 transition-colors">
                                {BUSINESS_INFO.email}
                            </a>
                        </div>
                    </div>
                </div>
            </div>
          </div>
        </div>

        {/* Full Width Map */}
        <div className="w-full h-[400px] bg-gray-200 rounded-2xl overflow-hidden shadow-lg border border-gray-200 relative group">
            <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3708.238466635956!2d83.88241477478642!3d21.50371698026857!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a213da4ec28af2d%3A0xb33a5381d94f276!2sGoshala+Road%2C+Burla%2C+Odisha!5e0!3m2!1sen!2sin!4v1716380000000!5m2!1sen!2sin" 
            width="100%" 
            height="100%" 
            style={{border:0}} 
            allowFullScreen={true} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Surendra Electrical Works Location at Goshala Road, Burla"
            className="grayscale group-hover:grayscale-0 transition-all duration-500"
        ></iframe>
        <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur px-5 py-3 rounded-xl shadow-lg border border-gray-100">
            <p className="text-xs text-gray-500 uppercase font-bold tracking-wider mb-1">Located at</p>
            <p className="font-bold text-gray-900">Goshala Road, Burla</p>
        </div>
        </div>

      </div>
    </section>
  );
};

export default Contact;