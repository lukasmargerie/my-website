import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Copy, ExternalLink, Filter } from 'lucide-react';
export const FeatureShowcaseSection: React.FC = () => {
  return <section className="w-full bg-background py-16 px-4 sm:px-6 lg:px-8" style={{
    display: "none"
  }}>
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <motion.div className="text-center mb-16" initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.6
      }}>
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            Features
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
            Cutting-edge features for advanced analytics
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Powerful, self-serve product and growth analytics to help you convert, engage,
            and retain more users. Trusted by over 4,000 startups.
          </p>
        </motion.div>

        {/* Mobile Phone Mockup */}
        <motion.div className="flex justify-center mb-20" initial={{
        opacity: 0,
        scale: 0.9
      }} animate={{
        opacity: 1,
        scale: 1
      }} transition={{
        duration: 0.8,
        delay: 0.2
      }}>
          <div className="relative">
            {/* Phone Frame */}
            <div className="w-80 h-[640px] bg-black rounded-[3rem] p-2 shadow-2xl">
              <div className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden relative">
                {/* Status Bar */}
                <div className="flex justify-between items-center px-6 py-3 bg-white">
                  <span className="text-sm font-semibold text-foreground">9:41</span>
                  <div className="flex items-center space-x-1">
                    <div className="flex space-x-1">
                      <div className="w-1 h-1 bg-foreground rounded-full"></div>
                      <div className="w-1 h-1 bg-foreground rounded-full"></div>
                      <div className="w-1 h-1 bg-foreground rounded-full"></div>
                      <div className="w-1 h-1 bg-muted rounded-full"></div>
                    </div>
                    <div className="w-6 h-3 border border-foreground rounded-sm">
                      <div className="w-4 h-2 bg-foreground rounded-sm m-0.5"></div>
                    </div>
                  </div>
                </div>

                {/* App Header */}
                <div className="px-6 py-4 border-b border-border">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                        <span className="text-white text-sm font-bold">N</span>
                      </div>
                      <span className="font-semibold text-foreground">Nice UI</span>
                    </div>
                    <div className="w-6 h-6 flex flex-col justify-center space-y-1">
                      <div className="w-4 h-0.5 bg-foreground"></div>
                      <div className="w-4 h-0.5 bg-foreground"></div>
                      <div className="w-4 h-0.5 bg-foreground"></div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2 mb-4">
                    <ArrowLeft className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">Back</span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-foreground mb-3">My dashboard</h3>
                  
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                      <Copy className="w-4 h-4" />
                      <span>Copy link</span>
                    </div>
                    <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                      <span>Visit store</span>
                      <ExternalLink className="w-4 h-4" />
                    </div>
                  </div>
                </div>

                {/* Dashboard Content */}
                <div className="px-6 py-6 space-y-6">
                  {/* Revenue Cards */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-primary rounded-full"></div>
                        <span className="text-xs text-muted-foreground">All revenue</span>
                      </div>
                      <div className="text-2xl font-bold text-foreground">$8,746.22</div>
                      <div className="text-xs text-green-600">↗ 2.4%</div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-muted rounded-full"></div>
                        <span className="text-xs text-muted-foreground">Page views</span>
                      </div>
                      <div className="text-2xl font-bold text-foreground">12,4</div>
                    </div>
                  </div>

                  {/* Net Revenue */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Net revenue</span>
                      <span className="text-xs text-muted-foreground">↗</span>
                    </div>
                    <div className="text-2xl font-bold text-foreground">$7,804.16</div>
                    <div className="text-xs text-green-600">↗ 2.4%</div>
                  </div>

                  {/* Time Filters */}
                  <div className="flex items-center justify-between pt-4">
                    <div className="flex space-x-2">
                      <button className="px-3 py-1 text-xs bg-primary text-primary-foreground rounded-md">12m</button>
                      <button className="px-3 py-1 text-xs text-muted-foreground">30d</button>
                      <button className="px-3 py-1 text-xs text-muted-foreground">7d</button>
                      <button className="px-3 py-1 text-xs text-muted-foreground">24h</button>
                    </div>
                    <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                      <Filter className="w-3 h-3" />
                      <span>Filters</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Features Grid */}
        <motion.div className="grid md:grid-cols-3 gap-8 lg:gap-12" initial={{
        opacity: 0,
        y: 40
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.8,
        delay: 0.4
      }}>
          <div className="text-center space-y-4">
            <h3 className="text-xl font-semibold text-foreground">
              Share team inboxes
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Whether you have a team of 2 or 200, our shared team inboxes keep everyone on the same page and in the loop.
            </p>
          </div>

          <div className="text-center space-y-4">
            <h3 className="text-xl font-semibold text-foreground">
              Deliver instant answers
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              An all-in-one customer service platform that helps you balance everything your customers need to be happy.
            </p>
          </div>

          <div className="text-center space-y-4">
            <h3 className="text-xl font-semibold text-foreground">
              Manage your team with reports
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Measure what matters with Nice UI's easy-to-use reports. You can filter, export, and drilldown on the data in a couple clicks.
            </p>
          </div>
        </motion.div>
      </div>
    </section>;
};