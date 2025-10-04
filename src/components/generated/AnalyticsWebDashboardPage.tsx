import React from 'react';
import { SidebarNavigation } from './SidebarNavigation';
import { DashboardHeader } from './DashboardHeader';
import { KpiMetricsGrid } from './KpiMetricsGrid';
import { RevenueTrendSection } from './RevenueTrendSection';
type AnalyticsWebDashboardPageProps = Record<string, never>;

// @component: AnalyticsWebDashboardPage
export const AnalyticsWebDashboardPage = (props: AnalyticsWebDashboardPageProps) => {
  // @return
  return <div className="w-full bg-background" data-magicpath-id="0" data-magicpath-path="AnalyticsWebDashboardPage.tsx">
      <div className="max-w-7xl mx-auto px-4 py-8" data-magicpath-id="1" data-magicpath-path="AnalyticsWebDashboardPage.tsx">
        <div className="bg-card border border-border rounded-xl shadow-lg overflow-hidden" data-magicpath-id="2" data-magicpath-path="AnalyticsWebDashboardPage.tsx">
          <div className="flex min-h-[600px]" data-magicpath-id="3" data-magicpath-path="AnalyticsWebDashboardPage.tsx">
            <div className="w-64 border-r border-border bg-sidebar" data-magicpath-id="4" data-magicpath-path="AnalyticsWebDashboardPage.tsx">
              <SidebarNavigation data-magicpath-id="5" data-magicpath-path="AnalyticsWebDashboardPage.tsx" />
            </div>

            <div className="flex-1 p-6" data-magicpath-id="6" data-magicpath-path="AnalyticsWebDashboardPage.tsx">
              <DashboardHeader data-magicpath-id="7" data-magicpath-path="AnalyticsWebDashboardPage.tsx" />
              
              <div className="space-y-8" data-magicpath-id="8" data-magicpath-path="AnalyticsWebDashboardPage.tsx">
                <KpiMetricsGrid data-magicpath-id="9" data-magicpath-path="AnalyticsWebDashboardPage.tsx" />
                <RevenueTrendSection data-magicpath-id="10" data-magicpath-path="AnalyticsWebDashboardPage.tsx" />
                
                <div className="bg-card border border-border rounded-lg p-6" data-magicpath-id="11" data-magicpath-path="AnalyticsWebDashboardPage.tsx">
                  <div className="flex items-center justify-between mb-4" data-magicpath-id="12" data-magicpath-path="AnalyticsWebDashboardPage.tsx">
                    <h3 className="text-lg font-semibold text-foreground" data-magicpath-id="13" data-magicpath-path="AnalyticsWebDashboardPage.tsx">Customer Insights</h3>
                    <div className="relative" data-magicpath-id="14" data-magicpath-path="AnalyticsWebDashboardPage.tsx">
                      <input type="text" placeholder="Search customers..." className="pl-10 pr-4 py-2 border border-input rounded-md bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent" data-magicpath-id="15" data-magicpath-path="AnalyticsWebDashboardPage.tsx" />
                      <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" data-magicpath-id="16" data-magicpath-path="AnalyticsWebDashboardPage.tsx">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-magicpath-id="17" data-magicpath-path="AnalyticsWebDashboardPage.tsx">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" data-magicpath-id="18" data-magicpath-path="AnalyticsWebDashboardPage.tsx" />
                        </svg>
                      </div>
                    </div>
                  </div>
                  <div className="text-muted-foreground text-center py-8" data-magicpath-id="19" data-magicpath-path="AnalyticsWebDashboardPage.tsx">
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