import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Mail } from 'lucide-react';
interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  countryCode: string;
  phoneNumber: string;
  message: string;
  services: string[];
}
interface FormErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  message?: string;
  services?: string;
}
const ContactFormPage: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    email: '',
    countryCode: 'US',
    phoneNumber: '',
    message: '',
    services: []
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showCountryDropdown, setShowCountryDropdown] = useState(false);
  const countryCodes = [{
    code: 'US',
    name: 'United States',
    flag: '🇺🇸'
  }, {
    code: 'GB',
    name: 'United Kingdom',
    flag: '🇬🇧'
  }, {
    code: 'CA',
    name: 'Canada',
    flag: '🇨🇦'
  }, {
    code: 'AU',
    name: 'Australia',
    flag: '🇦🇺'
  }, {
    code: 'DE',
    name: 'Germany',
    flag: '🇩🇪'
  }, {
    code: 'FR',
    name: 'France',
    flag: '🇫🇷'
  }] as any[];
  const serviceOptions = ['Website design', 'Content creation', 'UX design', 'Strategy & consulting', 'User research', 'Other'];
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }
    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }
    if (formData.services.length === 0) {
      newErrors.services = 'Please select at least one service';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    alert('Thank you for your message! We\'ll get back to you soon.');
  };
  const handleInputChange = (field: keyof FormData, value: string | string[]) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    if (errors[field as keyof FormErrors]) {
      setErrors(prev => ({
        ...prev,
        [field]: undefined
      }));
    }
  };
  const handleServiceToggle = (service: string) => {
    const newServices = formData.services.includes(service) ? formData.services.filter(s => s !== service) : [...formData.services, service];
    handleInputChange('services', newServices);
  };
  return <div className="min-h-screen bg-background flex flex-col lg:flex-row">
      {/* Left Column - Contact Form */}
      <div className="flex-1 px-6 py-12 lg:px-16 lg:py-20">
        <div className="max-w-lg mx-auto lg:mx-0">
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.6
        }}>
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
              Let's level up your brand, together
            </h1>
            
            <p className="text-muted-foreground mb-8 text-lg">
              You can reach us anytime via{' '}
              <a href="mailto:hello@niceui.com" className="text-primary hover:underline inline-flex items-center gap-1">
                <Mail className="w-4 h-4" />
                hello@niceui.com
              </a>
            </p>
          </motion.div>

          <motion.form onSubmit={handleSubmit} initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.6,
          delay: 0.2
        }} className="space-y-6">
            {/* Name Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="firstName" className="block text-sm font-medium text-foreground mb-2">
                  First name *
                </label>
                <input id="firstName" type="text" value={formData.firstName} onChange={e => handleInputChange('firstName', e.target.value)} placeholder="First name" className={`w-full px-4 py-3 border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors ${errors.firstName ? 'border-destructive' : 'border-border'}`} />
                {errors.firstName && <p className="mt-1 text-sm text-destructive">{errors.firstName}</p>}
              </div>

              <div>
                <label htmlFor="lastName" className="block text-sm font-medium text-foreground mb-2">
                  Last name *
                </label>
                <input id="lastName" type="text" value={formData.lastName} onChange={e => handleInputChange('lastName', e.target.value)} placeholder="Last name" className={`w-full px-4 py-3 border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors ${errors.lastName ? 'border-destructive' : 'border-border'}`} />
                {errors.lastName && <p className="mt-1 text-sm text-destructive">{errors.lastName}</p>}
              </div>
            </div>

            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                Email *
              </label>
              <input id="email" type="email" value={formData.email} onChange={e => handleInputChange('email', e.target.value)} placeholder="you@company.com" className={`w-full px-4 py-3 border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors ${errors.email ? 'border-destructive' : 'border-border'}`} />
              {errors.email && <p className="mt-1 text-sm text-destructive">{errors.email}</p>}
            </div>

            {/* Phone Number Field */}
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                Phone number
              </label>
              <div className="flex">
                <div className="relative">
                  <button type="button" onClick={() => setShowCountryDropdown(!showCountryDropdown)} className="px-4 py-3 border border-r-0 rounded-l-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors flex items-center gap-2">
                    <span>{countryCodes.find(c => c.code === formData.countryCode)?.flag}</span>
                    <span className="text-sm">{formData.countryCode}</span>
                    <ChevronDown className="w-4 h-4" />
                  </button>
                  
                  {showCountryDropdown && <div className="absolute top-full left-0 z-10 w-48 bg-popover border border-border rounded-lg shadow-lg mt-1">
                      {countryCodes.map(country => <button key={country.code} type="button" onClick={() => {
                    handleInputChange('countryCode', country.code);
                    setShowCountryDropdown(false);
                  }} className="w-full px-4 py-2 text-left hover:bg-accent flex items-center gap-2 text-sm">
                          <span>{country.flag}</span>
                          <span>{country.code}</span>
                          <span className="text-muted-foreground">{country.name}</span>
                        </button>)}
                    </div>}
                </div>
                
                <input id="phone" type="tel" value={formData.phoneNumber} onChange={e => handleInputChange('phoneNumber', e.target.value)} placeholder="(555) 000-0000" className="flex-1 px-4 py-3 border border-l-0 rounded-r-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors" />
              </div>
            </div>

            {/* Message Field */}
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                Message *
              </label>
              <textarea id="message" rows={4} value={formData.message} onChange={e => handleInputChange('message', e.target.value)} placeholder="Leave us a message..." className={`w-full px-4 py-3 border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors resize-none ${errors.message ? 'border-destructive' : 'border-border'}`} />
              {errors.message && <p className="mt-1 text-sm text-destructive">{errors.message}</p>}
            </div>

            {/* Services Checkboxes */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-4">
                Services
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {serviceOptions.map(service => <label key={service} className="flex items-center space-x-3 cursor-pointer">
                    <input type="checkbox" checked={formData.services.includes(service)} onChange={() => handleServiceToggle(service)} className="w-4 h-4 text-primary bg-background border-border rounded focus:ring-primary focus:ring-2" />
                    <span className="text-sm text-foreground">{service}</span>
                  </label>)}
              </div>
              {errors.services && <p className="mt-2 text-sm text-destructive">{errors.services}</p>}
            </div>

            {/* Submit Button */}
            <motion.button type="submit" disabled={isSubmitting} whileHover={{
            scale: 1.02
          }} whileTap={{
            scale: 0.98
          }} className="w-full bg-primary text-primary-foreground py-4 px-6 rounded-lg font-medium text-lg hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
              {isSubmitting ? 'Sending...' : 'Get started'}
            </motion.button>
          </motion.form>
        </div>
      </div>

      {/* Right Column - Image */}
      <div className="flex-1 relative min-h-[400px] lg:min-h-screen">
        <img src="https://images.unsplash.com/photo-1551836022-deb4988cc6c0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" alt="Professional woman working on a tablet, sketching and designing" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent lg:bg-gradient-to-r lg:from-background/10 lg:to-transparent" />
      </div>
    </div>;
};
export default ContactFormPage;