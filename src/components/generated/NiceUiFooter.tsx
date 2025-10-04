import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Twitter, Linkedin, Facebook, Github, Dribbble, Zap, Box } from 'lucide-react';
export function NiceUiFooter() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsSubscribed(true);
    setIsLoading(false);

    // Reset after 3 seconds
    setTimeout(() => {
      setIsSubscribed(false);
      setEmail('');
    }, 3000);
  };
  const footerLinks = {
    Product: ['Overview', 'Features', {
      name: 'Solutions',
      badge: 'New'
    }, 'Tutorials', 'Pricing', 'Releases'],
    Company: ['About us', 'Careers', 'Press', 'News', 'Media kit', 'Contact'],
    Resources: ['Blog', 'Newsletter', 'Events', 'Help centre', 'Tutorials', 'Support'],
    Social: ['Twitter', 'LinkedIn', 'Facebook', 'GitHub', 'AngelList', 'Dribbble'],
    Legal: ['Terms', 'Privacy', 'Cookies', 'Licenses', 'Settings', 'Contact']
  };
  const socialIcons = [{
    icon: Twitter,
    href: '#',
    label: 'Twitter'
  }, {
    icon: Linkedin,
    href: '#',
    label: 'LinkedIn'
  }, {
    icon: Facebook,
    href: '#',
    label: 'Facebook'
  }, {
    icon: Github,
    href: '#',
    label: 'GitHub'
  }, {
    icon: Zap,
    href: '#',
    label: 'AngelList'
  }, {
    icon: Dribbble,
    href: '#',
    label: 'Dribbble'
  }, {
    icon: Box,
    href: '#',
    label: 'Cube'
  }] as any[];
  return <footer className="bg-background border-t border-border">
      {/* Newsletter Section */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <h2 className="text-3xl font-semibold text-foreground mb-4">
              Get notified when we launch
            </h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
              Stay up to date with the latest news, announcements, and articles.
            </p>
            
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Enter your email" className="flex-1 px-4 py-3 border border-border rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent" required />
              <motion.button type="submit" disabled={isLoading || isSubscribed} whileHover={{
              scale: 1.02
            }} whileTap={{
              scale: 0.98
            }} className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed">
                {isLoading ? 'Subscribing...' : isSubscribed ? 'Subscribed!' : 'Subscribe'}
              </motion.button>
            </form>
          </div>
        </div>
      </section>

      {/* Main Footer Content */}
      <section className="px-4 py-12 sm:px-6 lg:px-8 border-t border-border">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {/* Brand Column */}
            <div className="col-span-2 md:col-span-3 lg:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Box className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="text-xl font-semibold text-foreground">Nice UI</span>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Design amazing digital experiences that create more happy in the world.
              </p>
            </div>

            {/* Footer Links */}
            {Object.entries(footerLinks).map(([category, links]) => <div key={category} className="space-y-4">
                <h3 className="text-sm font-medium text-foreground">{category}</h3>
                <ul className="space-y-3">
                  {links.map((link, index) => <li key={index}>
                      <motion.a href="#" whileHover={{
                  x: 2
                }} className="text-sm text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-2">
                        {typeof link === 'object' ? <>
                            {link.name}
                            <span className="px-2 py-0.5 text-xs bg-accent text-accent-foreground rounded-full">
                              {link.badge}
                            </span>
                          </> : link}
                      </motion.a>
                    </li>)}
                </ul>
              </div>)}
          </div>
        </div>
      </section>

      {/* Bottom Bar */}
      <section className="px-4 py-6 sm:px-6 lg:px-8 border-t border-border">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © 2077 Nice UI. All rights reserved.
            </p>
            
            <div className="flex items-center gap-4">
              {socialIcons.map(({
              icon: Icon,
              href,
              label
            }) => <motion.a key={label} href={href} whileHover={{
              scale: 1.1
            }} whileTap={{
              scale: 0.95
            }} className="w-9 h-9 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors" aria-label={label}>
                  <Icon className="w-4 h-4" />
                </motion.a>)}
            </div>
          </div>
        </div>
      </section>
    </footer>;
}