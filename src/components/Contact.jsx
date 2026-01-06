import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Twitter, Linkedin, Instagram, CheckCircle } from 'lucide-react';

const Contact = ({ contactInfo, darkMode }) => {
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    message: '',
    purpose: 'general'
  });

  const handleContactSubmit = (e) => {
    e.preventDefault();
    console.log('Contact form submitted:', contactForm);
    alert('Thank you for your message! Sidney will get back to you soon.');
    setContactForm({ name: '', email: '', message: '', purpose: 'general' });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setContactForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <section id="contact" className="py-20 px-4">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Get in Touch
            </span>
          </h2>
          <p className={`text-xl max-w-2xl mx-auto ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Interested in collaborations, speaking engagements, or just want to connect? Reach out below.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className={`rounded-2xl p-8 ${darkMode ? 'bg-gray-800/50' : 'bg-white'} shadow-2xl`}>
              <h3 className="text-2xl font-bold mb-6">Send a Message</h3>
              <form onSubmit={handleContactSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={contactForm.name}
                      onChange={handleInputChange}
                      required
                      className={`w-full px-4 py-3 rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-300'} border focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={contactForm.email}
                      onChange={handleInputChange}
                      required
                      className={`w-full px-4 py-3 rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-300'} border focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                      placeholder="your@email.com"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Purpose</label>
                  <select
                    name="purpose"
                    value={contactForm.purpose}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-300'} border focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                  >
                    <option value="general">General Inquiry</option>
                    <option value="speaking">Speaking Engagement</option>
                    <option value="interview">Media Interview</option>
                    <option value="collaboration">Collaboration</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Message *</label>
                  <textarea
                    name="message"
                    value={contactForm.message}
                    onChange={handleInputChange}
                    required
                    rows="6"
                    className={`w-full px-4 py-3 rounded-lg ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-300'} border focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                    placeholder="Your message..."
                  />
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-lg font-bold text-lg flex items-center justify-center gap-3"
                >
                  <Send size={20} />
                  Send Message
                </motion.button>
              </form>
            </div>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-full ${darkMode ? 'bg-blue-900/30' : 'bg-blue-100'}`}>
                    <Mail className="text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-bold">Email</h4>
                    <a href={`mailto:${contactInfo.email}`} className="hover:text-blue-600 transition-colors">
                      {contactInfo.email}
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-full ${darkMode ? 'bg-green-900/30' : 'bg-green-100'}`}>
                    <Phone className="text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-bold">Phone</h4>
                    <a href={`tel:${contactInfo.phone}`} className="hover:text-blue-600 transition-colors">
                      {contactInfo.phone}
                    </a>
                    <p className="text-sm mt-1">{contactInfo.officeHours}</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-full ${darkMode ? 'bg-amber-900/30' : 'bg-amber-100'}`}>
                    <MapPin className="text-amber-600" />
                  </div>
                  <div>
                    <h4 className="font-bold">Office</h4>
                    <p>{contactInfo.address}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h3 className="text-2xl font-bold mb-6">Connect Socially</h3>
              <div className="flex gap-4">
                {[
                  { icon: <Twitter />, label: 'Twitter', href: `https://twitter.com/${contactInfo.social.twitter.replace('@', '')}` },
                  { icon: <Linkedin />, label: 'LinkedIn', href: `https://linkedin.com/${contactInfo.social.linkedin}` },
                  { icon: <Instagram />, label: 'Instagram', href: `https://instagram.com/${contactInfo.social.instagram}` }
                ].map((social, index) => (
                  <motion.a
                    key={index}
                    whileHover={{ scale: 1.1, y: -5 }}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex-1 p-4 rounded-xl flex flex-col items-center justify-center ${darkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'} transition-colors`}
                  >
                    <div className="mb-2">{social.icon}</div>
                    <span className="font-medium">{social.label}</span>
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Response Time */}
            <div className={`p-6 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-blue-50'}`}>
              <div className="flex items-start gap-4">
                <CheckCircle className="text-green-500 mt-1" />
                <div>
                  <h4 className="font-bold mb-2">Response Time</h4>
                  <p className="text-sm">
                    Sidney typically responds within 2-3 business days. For urgent media inquiries, 
                    please indicate "URGENT" in your message subject.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;