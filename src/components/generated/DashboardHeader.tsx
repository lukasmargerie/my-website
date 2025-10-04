import React from 'react';
import { Sparkles, Share2, Eye, ExternalLink } from 'lucide-react';
export function DashboardHeader() {
  return <div className="flex items-center justify-between mb-8" data-magicpath-id="0" data-magicpath-path="DashboardHeader.tsx">
      <div data-magicpath-id="1" data-magicpath-path="DashboardHeader.tsx">
        <h1 className="text-2xl font-bold text-foreground" data-magicpath-id="2" data-magicpath-path="DashboardHeader.tsx">My dashboard</h1>
      </div>
      
      <div className="flex items-center space-x-3" data-magicpath-id="3" data-magicpath-path="DashboardHeader.tsx">
        <button className="inline-flex items-center space-x-2 px-4 py-2 bg-background border border-border rounded-md text-sm font-medium text-foreground hover:bg-accent hover:text-accent-foreground transition-colors" data-magicpath-id="4" data-magicpath-path="DashboardHeader.tsx">
          <Sparkles className="w-4 h-4" />
          <span data-magicpath-id="5" data-magicpath-path="DashboardHeader.tsx">What's new?</span>
        </button>
        
        <button className="inline-flex items-center space-x-2 px-4 py-2 bg-background border border-border rounded-md text-sm font-medium text-foreground hover:bg-accent hover:text-accent-foreground transition-colors" data-magicpath-id="6" data-magicpath-path="DashboardHeader.tsx">
          <Share2 className="w-4 h-4" data-magicpath-id="7" data-magicpath-path="DashboardHeader.tsx" />
          <span data-magicpath-id="8" data-magicpath-path="DashboardHeader.tsx">Copy link</span>
        </button>
        
        <button className="inline-flex items-center space-x-2 px-4 py-2 bg-background border border-border rounded-md text-sm font-medium text-foreground hover:bg-accent hover:text-accent-foreground transition-colors" data-magicpath-id="9" data-magicpath-path="DashboardHeader.tsx">
          <span data-magicpath-id="10" data-magicpath-path="DashboardHeader.tsx">Visit store</span>
          <ExternalLink className="w-4 h-4" data-magicpath-id="11" data-magicpath-path="DashboardHeader.tsx" />
        </button>
      </div>
    </div>;
}