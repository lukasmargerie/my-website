import React from 'react';
import { Check } from 'lucide-react';
import { motion } from 'framer-motion';
const HeroSectionNiceUI: React.FC = () => {
  const features = ['30-day free trial', 'Personalized onboarding', 'Access to all features'];
  return <section className="min-h-screen bg-background flex items-center justify-center px-4 py-12" data-magicpath-id="0" data-magicpath-path="HeroSectionNiceUI.tsx">
      <div className="max-w-7xl w-full mx-auto" data-magicpath-id="1" data-magicpath-path="HeroSectionNiceUI.tsx">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center" data-magicpath-id="2" data-magicpath-path="HeroSectionNiceUI.tsx">
          {/* Content Section */}
          <motion.div className="space-y-8" initial={{
          opacity: 0,
          x: -50
        }} animate={{
          opacity: 1,
          x: 0
        }} transition={{
          duration: 0.6,
          ease: "easeOut"
        }} data-magicpath-id="3" data-magicpath-path="HeroSectionNiceUI.tsx">
            <div className="space-y-6" data-magicpath-id="4" data-magicpath-path="HeroSectionNiceUI.tsx">
              <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground leading-tight" data-magicpath-id="5" data-magicpath-path="HeroSectionNiceUI.tsx">
                Join 4,000+ startups growing with{' '}
                <span className="text-primary" data-magicpath-id="6" data-magicpath-path="HeroSectionNiceUI.tsx">Nice UI</span>
              </h1>
              
              <ul className="space-y-4" data-magicpath-id="7" data-magicpath-path="HeroSectionNiceUI.tsx">
                {features.map((feature, index) => <motion.li key={feature} className="flex items-center gap-3" initial={{
                opacity: 0,
                y: 20
              }} animate={{
                opacity: 1,
                y: 0
              }} transition={{
                duration: 0.4,
                delay: 0.2 + index * 0.1
              }} data-magicpath-id="8" data-magicpath-path="HeroSectionNiceUI.tsx">
                    <div className="flex-shrink-0 w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center" data-magicpath-id="9" data-magicpath-path="HeroSectionNiceUI.tsx">
                      <Check className="w-3 h-3 text-primary" data-magicpath-id="10" data-magicpath-path="HeroSectionNiceUI.tsx" />
                    </div>
                    <span className="text-lg text-muted-foreground font-medium" data-magicpath-id="11" data-magicpath-path="HeroSectionNiceUI.tsx">
                      {feature}
                    </span>
                  </motion.li>)}
              </ul>
            </div>

            <motion.div className="flex flex-col sm:flex-row gap-4" initial={{
            opacity: 0,
            y: 30
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.5,
            delay: 0.6
          }} data-magicpath-id="12" data-magicpath-path="HeroSectionNiceUI.tsx">
              <button className="px-6 py-3 border border-border text-foreground font-semibold rounded-lg hover:bg-accent hover:text-accent-foreground transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2" data-magicpath-id="13" data-magicpath-path="HeroSectionNiceUI.tsx">
                Learn more
              </button>
              <button className="px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 shadow-sm" data-magicpath-id="14" data-magicpath-path="HeroSectionNiceUI.tsx">
                Get started
              </button>
            </motion.div>
          </motion.div>

          {/* Image Section */}
          <motion.div className="relative" initial={{
          opacity: 0,
          x: 50
        }} animate={{
          opacity: 1,
          x: 0
        }} transition={{
          duration: 0.6,
          delay: 0.3,
          ease: "easeOut"
        }} data-magicpath-id="15" data-magicpath-path="HeroSectionNiceUI.tsx">
            <div className="relative rounded-2xl overflow-hidden shadow-xl" data-magicpath-id="16" data-magicpath-path="HeroSectionNiceUI.tsx">
              <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2071&q=80" alt="Professional workspace with a person working at a modern desk surrounded by books, plants, and creative materials" className="w-full h-auto object-cover" data-magicpath-id="17" data-magicpath-path="HeroSectionNiceUI.tsx" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" data-magicpath-id="18" data-magicpath-path="HeroSectionNiceUI.tsx"></div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>;
};
export default HeroSectionNiceUI;