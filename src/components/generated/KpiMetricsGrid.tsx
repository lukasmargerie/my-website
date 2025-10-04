import React from 'react';
import { DollarSign, Eye, Users } from 'lucide-react';
interface MetricCardProps {
  title: string;
  value: string;
  change: string;
  isPositive: boolean;
  icon: React.ComponentType<{
    className?: string;
  }>;
}
function MetricCard({
  title,
  value,
  change,
  isPositive,
  icon: Icon
}: MetricCardProps) {
  return <div className="bg-card border border-border rounded-lg p-6" data-magicpath-id="0" data-magicpath-path="KpiMetricsGrid.tsx">
      <div className="flex items-center justify-between mb-4" data-magicpath-id="1" data-magicpath-path="KpiMetricsGrid.tsx">
        <div className="p-2 bg-accent rounded-lg" data-magicpath-id="2" data-magicpath-path="KpiMetricsGrid.tsx">
          <Icon className="w-5 h-5 text-accent-foreground" data-magicpath-id="3" data-magicpath-path="KpiMetricsGrid.tsx" />
        </div>
        <span className={`text-sm font-medium ${isPositive ? 'text-green-600' : 'text-red-600'}`} data-magicpath-id="4" data-magicpath-path="KpiMetricsGrid.tsx">
          {isPositive ? '+' : ''}{change}
        </span>
      </div>
      
      <div data-magicpath-id="5" data-magicpath-path="KpiMetricsGrid.tsx">
        <p className="text-sm text-muted-foreground mb-1" data-magicpath-id="6" data-magicpath-path="KpiMetricsGrid.tsx">{title}</p>
        <p className="text-2xl font-bold text-foreground" data-magicpath-id="7" data-magicpath-path="KpiMetricsGrid.tsx">{value}</p>
      </div>
    </div>;
}
export function KpiMetricsGrid() {
  const metrics = [{
    title: 'All revenue',
    value: '$8,746.22',
    change: '2.4%',
    isPositive: true,
    icon: DollarSign
  }, {
    title: 'Page views',
    value: '12,440',
    change: '6.2%',
    isPositive: true,
    icon: Eye
  }, {
    title: 'Active now',
    value: '96',
    change: '0.8%',
    isPositive: true,
    icon: Users
  }] as any[];
  return <div className="grid grid-cols-1 md:grid-cols-3 gap-6" data-magicpath-id="8" data-magicpath-path="KpiMetricsGrid.tsx">
      {metrics.map((metric, index) => <MetricCard key={index} title={metric.title} value={metric.value} change={metric.change} isPositive={metric.isPositive} icon={metric.icon} data-magicpath-id="9" data-magicpath-path="KpiMetricsGrid.tsx" />)}
    </div>;
}