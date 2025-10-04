import React from 'react';
import { Sparkles, Share2, Eye, ExternalLink } from 'lucide-react';
export function DashboardHeader() {
  return <div className="flex items-center justify-between mb-8">
      <div>
        <h1 className="text-2xl font-bold text-foreground">My dashboard</h1>
      </div>
      
      <div className="flex items-center space-x-3">
        <button className="inline-flex items-center space-x-2 px-4 py-2 bg-background border border-border rounded-md text-sm font-medium text-foreground hover:bg-accent hover:text-accent-foreground transition-colors">
          <Sparkles className="w-4 h-4" />
          <span>What's new?</span>
        </button>
        
        <button className="inline-flex items-center space-x-2 px-4 py-2 bg-background border border-border rounded-md text-sm font-medium text-foreground hover:bg-accent hover:text-accent-foreground transition-colors">
          <Share2 className="w-4 h-4" />
          <span>Copy link</span>
        </button>
        
        <button className="inline-flex items-center space-x-2 px-4 py-2 bg-background border border-border rounded-md text-sm font-medium text-foreground hover:bg-accent hover:text-accent-foreground transition-colors">
          <span>Visit store</span>
          <ExternalLink className="w-4 h-4" />
        </button>
      </div>
    </div>;
}