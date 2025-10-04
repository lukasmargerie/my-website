import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Copy, ExternalLink, Filter } from 'lucide-react';
export const FeatureShowcaseSection: React.FC = () => {
  return <section className="w-full bg-background py-16 px-4 sm:px-6 lg:px-8" style={{
    display: "none"
  }} data-magicpath-id="0" data-magicpath-path="FeatureShowcaseSection.tsx">
      <div className="max-w-7xl mx-auto" data-magicpath-id="1" data-magicpath-path="FeatureShowcaseSection.tsx">
        {/* Header Section */}
        <motion.div className="text-center mb-16" initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.6
      }} data-magicpath-id="2" data-magicpath-path="FeatureShowcaseSection.tsx">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6" data-magicpath-id="3" data-magicpath-path="FeatureShowcaseSection.tsx">
            Features
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight" data-magicpath-id="4" data-magicpath-path="FeatureShowcaseSection.tsx">
            Cutting-edge features for advanced analytics
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed" data-magicpath-id="5" data-magicpath-path="FeatureShowcaseSection.tsx">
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
      }} data-magicpath-id="6" data-magicpath-path="FeatureShowcaseSection.tsx">
          <div className="relative" data-magicpath-id="7" data-magicpath-path="FeatureShowcaseSection.tsx">
            {/* Phone Frame */}
            <div className="w-80 h-[640px] bg-black rounded-[3rem] p-2 shadow-2xl" data-magicpath-id="8" data-magicpath-path="FeatureShowcaseSection.tsx">
              <div className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden relative" data-magicpath-id="9" data-magicpath-path="FeatureShowcaseSection.tsx">
                {/* Status Bar */}
                <div className="flex justify-between items-center px-6 py-3 bg-white" data-magicpath-id="10" data-magicpath-path="FeatureShowcaseSection.tsx">
                  <span className="text-sm font-semibold text-foreground" data-magicpath-id="11" data-magicpath-path="FeatureShowcaseSection.tsx">9:41</span>
                  <div className="flex items-center space-x-1" data-magicpath-id="12" data-magicpath-path="FeatureShowcaseSection.tsx">
                    <div className="flex space-x-1" data-magicpath-id="13" data-magicpath-path="FeatureShowcaseSection.tsx">
                      <div className="w-1 h-1 bg-foreground rounded-full" data-magicpath-id="14" data-magicpath-path="FeatureShowcaseSection.tsx"></div>
                      <div className="w-1 h-1 bg-foreground rounded-full" data-magicpath-id="15" data-magicpath-path="FeatureShowcaseSection.tsx"></div>
                      <div className="w-1 h-1 bg-foreground rounded-full" data-magicpath-id="16" data-magicpath-path="FeatureShowcaseSection.tsx"></div>
                      <div className="w-1 h-1 bg-muted rounded-full" data-magicpath-id="17" data-magicpath-path="FeatureShowcaseSection.tsx"></div>
                    </div>
                    <div className="w-6 h-3 border border-foreground rounded-sm" data-magicpath-id="18" data-magicpath-path="FeatureShowcaseSection.tsx">
                      <div className="w-4 h-2 bg-foreground rounded-sm m-0.5" data-magicpath-id="19" data-magicpath-path="FeatureShowcaseSection.tsx"></div>
                    </div>
                  </div>
                </div>

                {/* App Header */}
                <div className="px-6 py-4 border-b border-border" data-magicpath-id="20" data-magicpath-path="FeatureShowcaseSection.tsx">
                  <div className="flex items-center justify-between mb-4" data-magicpath-id="21" data-magicpath-path="FeatureShowcaseSection.tsx">
                    <div className="flex items-center space-x-2" data-magicpath-id="22" data-magicpath-path="FeatureShowcaseSection.tsx">
                      <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center" data-magicpath-id="23" data-magicpath-path="FeatureShowcaseSection.tsx">
                        <span className="text-white text-sm font-bold" data-magicpath-id="24" data-magicpath-path="FeatureShowcaseSection.tsx">N</span>
                      </div>
                      <span className="font-semibold text-foreground" data-magicpath-id="25" data-magicpath-path="FeatureShowcaseSection.tsx">Nice UI</span>
                    </div>
                    <div className="w-6 h-6 flex flex-col justify-center space-y-1" data-magicpath-id="26" data-magicpath-path="FeatureShowcaseSection.tsx">
                      <div className="w-4 h-0.5 bg-foreground" data-magicpath-id="27" data-magicpath-path="FeatureShowcaseSection.tsx"></div>
                      <div className="w-4 h-0.5 bg-foreground" data-magicpath-id="28" data-magicpath-path="FeatureShowcaseSection.tsx"></div>
                      <div className="w-4 h-0.5 bg-foreground" data-magicpath-id="29" data-magicpath-path="FeatureShowcaseSection.tsx"></div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2 mb-4" data-magicpath-id="30" data-magicpath-path="FeatureShowcaseSection.tsx">
                    <ArrowLeft className="w-4 h-4 text-muted-foreground" data-magicpath-id="31" data-magicpath-path="FeatureShowcaseSection.tsx" />
                    <span className="text-sm text-muted-foreground" data-magicpath-id="32" data-magicpath-path="FeatureShowcaseSection.tsx">Back</span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-foreground mb-3" data-magicpath-id="33" data-magicpath-path="FeatureShowcaseSection.tsx">My dashboard</h3>
                  
                  <div className="flex items-center space-x-4" data-magicpath-id="34" data-magicpath-path="FeatureShowcaseSection.tsx">
                    <div className="flex items-center space-x-1 text-sm text-muted-foreground" data-magicpath-id="35" data-magicpath-path="FeatureShowcaseSection.tsx">
                      <Copy className="w-4 h-4" data-magicpath-id="36" data-magicpath-path="FeatureShowcaseSection.tsx" />
                      <span data-magicpath-id="37" data-magicpath-path="FeatureShowcaseSection.tsx">Copy link</span>
                    </div>
                    <div className="flex items-center space-x-1 text-sm text-muted-foreground" data-magicpath-id="38" data-magicpath-path="FeatureShowcaseSection.tsx">
                      <span data-magicpath-id="39" data-magicpath-path="FeatureShowcaseSection.tsx">Visit store</span>
                      <ExternalLink className="w-4 h-4" data-magicpath-id="40" data-magicpath-path="FeatureShowcaseSection.tsx" />
                    </div>
                  </div>
                </div>

                {/* Dashboard Content */}
                <div className="px-6 py-6 space-y-6" data-magicpath-id="41" data-magicpath-path="FeatureShowcaseSection.tsx">
                  {/* Revenue Cards */}
                  <div className="grid grid-cols-2 gap-4" data-magicpath-id="42" data-magicpath-path="FeatureShowcaseSection.tsx">
                    <div className="space-y-2" data-magicpath-id="43" data-magicpath-path="FeatureShowcaseSection.tsx">
                      <div className="flex items-center space-x-2" data-magicpath-id="44" data-magicpath-path="FeatureShowcaseSection.tsx">
                        <div className="w-2 h-2 bg-primary rounded-full" data-magicpath-id="45" data-magicpath-path="FeatureShowcaseSection.tsx"></div>
                        <span className="text-xs text-muted-foreground" data-magicpath-id="46" data-magicpath-path="FeatureShowcaseSection.tsx">All revenue</span>
                      </div>
                      <div className="text-2xl font-bold text-foreground" data-magicpath-id="47" data-magicpath-path="FeatureShowcaseSection.tsx">$8,746.22</div>
                      <div className="text-xs text-green-600" data-magicpath-id="48" data-magicpath-path="FeatureShowcaseSection.tsx">↗ 2.4%</div>
                    </div>
                    
                    <div className="space-y-2" data-magicpath-id="49" data-magicpath-path="FeatureShowcaseSection.tsx">
                      <div className="flex items-center space-x-2" data-magicpath-id="50" data-magicpath-path="FeatureShowcaseSection.tsx">
                        <div className="w-2 h-2 bg-muted rounded-full" data-magicpath-id="51" data-magicpath-path="FeatureShowcaseSection.tsx"></div>
                        <span className="text-xs text-muted-foreground" data-magicpath-id="52" data-magicpath-path="FeatureShowcaseSection.tsx">Page views</span>
                      </div>
                      <div className="text-2xl font-bold text-foreground" data-magicpath-id="53" data-magicpath-path="FeatureShowcaseSection.tsx">12,4</div>
                    </div>
                  </div>

                  {/* Net Revenue */}
                  <div className="space-y-2" data-magicpath-id="54" data-magicpath-path="FeatureShowcaseSection.tsx">
                    <div className="flex items-center justify-between" data-magicpath-id="55" data-magicpath-path="FeatureShowcaseSection.tsx">
                      <span className="text-sm text-muted-foreground" data-magicpath-id="56" data-magicpath-path="FeatureShowcaseSection.tsx">Net revenue</span>
                      <span className="text-xs text-muted-foreground" data-magicpath-id="57" data-magicpath-path="FeatureShowcaseSection.tsx">↗</span>
                    </div>
                    <div className="text-2xl font-bold text-foreground" data-magicpath-id="58" data-magicpath-path="FeatureShowcaseSection.tsx">$7,804.16</div>
                    <div className="text-xs text-green-600" data-magicpath-id="59" data-magicpath-path="FeatureShowcaseSection.tsx">↗ 2.4%</div>
                  </div>

                  {/* Time Filters */}
                  <div className="flex items-center justify-between pt-4" data-magicpath-id="60" data-magicpath-path="FeatureShowcaseSection.tsx">
                    <div className="flex space-x-2" data-magicpath-id="61" data-magicpath-path="FeatureShowcaseSection.tsx">
                      <button className="px-3 py-1 text-xs bg-primary text-primary-foreground rounded-md" data-magicpath-id="62" data-magicpath-path="FeatureShowcaseSection.tsx">12m</button>
                      <button className="px-3 py-1 text-xs text-muted-foreground" data-magicpath-id="63" data-magicpath-path="FeatureShowcaseSection.tsx">30d</button>
                      <button className="px-3 py-1 text-xs text-muted-foreground" data-magicpath-id="64" data-magicpath-path="FeatureShowcaseSection.tsx">7d</button>
                      <button className="px-3 py-1 text-xs text-muted-foreground" data-magicpath-id="65" data-magicpath-path="FeatureShowcaseSection.tsx">24h</button>
                    </div>
                    <div className="flex items-center space-x-1 text-xs text-muted-foreground" data-magicpath-id="66" data-magicpath-path="FeatureShowcaseSection.tsx">
                      <Filter className="w-3 h-3" data-magicpath-id="67" data-magicpath-path="FeatureShowcaseSection.tsx" />
                      <span data-magicpath-id="68" data-magicpath-path="FeatureShowcaseSection.tsx">Filters</span>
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
      }} data-magicpath-id="69" data-magicpath-path="FeatureShowcaseSection.tsx">
          <div className="text-center space-y-4" data-magicpath-id="70" data-magicpath-path="FeatureShowcaseSection.tsx">
            <h3 className="text-xl font-semibold text-foreground" data-magicpath-id="71" data-magicpath-path="FeatureShowcaseSection.tsx">
              Share team inboxes
            </h3>
            <p className="text-muted-foreground leading-relaxed" data-magicpath-id="72" data-magicpath-path="FeatureShowcaseSection.tsx">
              Whether you have a team of 2 or 200, our shared team inboxes keep everyone on the same page and in the loop.
            </p>
          </div>

          <div className="text-center space-y-4" data-magicpath-id="73" data-magicpath-path="FeatureShowcaseSection.tsx">
            <h3 className="text-xl font-semibold text-foreground" data-magicpath-id="74" data-magicpath-path="FeatureShowcaseSection.tsx">
              Deliver instant answers
            </h3>
            <p className="text-muted-foreground leading-relaxed" data-magicpath-id="75" data-magicpath-path="FeatureShowcaseSection.tsx">
              An all-in-one customer service platform that helps you balance everything your customers need to be happy.
            </p>
          </div>

          <div className="text-center space-y-4" data-magicpath-id="76" data-magicpath-path="FeatureShowcaseSection.tsx">
            <h3 className="text-xl font-semibold text-foreground" data-magicpath-id="77" data-magicpath-path="FeatureShowcaseSection.tsx">
              Manage your team with reports
            </h3>
            <p className="text-muted-foreground leading-relaxed" data-magicpath-id="78" data-magicpath-path="FeatureShowcaseSection.tsx">
              Measure what matters with Nice UI's easy-to-use reports. You can filter, export, and drilldown on the data in a couple clicks.
            </p>
          </div>
        </motion.div>
      </div>
    </section>;
};