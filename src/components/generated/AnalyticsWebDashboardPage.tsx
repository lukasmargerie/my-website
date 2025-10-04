import React from 'react';
import { SidebarNavigation } from './SidebarNavigation';
import { DashboardHeader } from './DashboardHeader';
import { KpiMetricsGrid } from './KpiMetricsGrid';
import { RevenueTrendSection } from './RevenueTrendSection';
type AnalyticsWebDashboardPageProps = Record<string, never>;

// @component: AnalyticsWebDashboardPage
export const AnalyticsWebDashboardPage = (props: AnalyticsWebDashboardPageProps) => {
  // @return
  return <div className="w-full bg-background">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-card border border-border rounded-xl shadow-lg overflow-hidden">
          <div className="flex min-h-[600px]">
            <div className="w-64 border-r border-border bg-sidebar">
              <SidebarNavigation />
            </div>

            <div className="flex-1 p-6">
              <DashboardHeader />
              
              <div className="space-y-8">
                <KpiMetricsGrid />
                <RevenueTrendSection />
                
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
};