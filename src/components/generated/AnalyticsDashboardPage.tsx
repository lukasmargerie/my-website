import React from 'react';
import { SidebarNavigation } from './SidebarNavigation';
import { DashboardHeader } from './DashboardHeader';
import { KpiMetricsGrid } from './KpiMetricsGrid';
import { RevenueTrendSection } from './RevenueTrendSection';
export function AnalyticsDashboardPage() {
  return <div className="min-h-screen bg-background">
      {/* Marketing Header Section */}
      <header className="text-center py-16 px-4">
        <div className="inline-block bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-medium mb-6">
          Features
        </div>
        <h1 className="text-4xl font-bold text-foreground mb-4 max-w-4xl mx-auto">
          Cutting-edge features for advanced analytics
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          Powerful, self-serve product and growth analytics to help you convert, engage, 
          and retain more users. Trusted by over 4,000 startups.
        </p>
      </header>

      {/* Main Dashboard Wrapper */}
      <div className="max-w-7xl mx-auto px-4 pb-16">
        <div className="bg-card border border-border rounded-xl shadow-lg overflow-hidden">
          <div className="flex min-h-[600px]">
            {/* Sidebar Navigation */}
            <div className="w-64 border-r border-border bg-sidebar">
              <SidebarNavigation />
            </div>

            {/* Main Content Area */}
            <div className="flex-1 p-6">
              <DashboardHeader />
              
              <div className="space-y-8">
                <KpiMetricsGrid />
                <RevenueTrendSection />
                
                {/* Customer Data Section */}
                <div className="bg-card border border-border rounded-lg p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-foreground">Customer Insights</h3>
                    <div className="relative">
                      <input type="text" placeholder="Search customers..." className="pl-10 pr-4 py-2 border border-input rounded-md bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent" />
                      <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                      </div>
                    </div>
                  </div>
                  <div className="text-muted-foreground text-center py-8">
                    Customer data will be displayed here
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>;
}