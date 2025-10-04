import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';
import { Filter } from 'lucide-react';
const revenueData = [{
  month: 'Jan',
  revenue: 4200
}, {
  month: 'Feb',
  revenue: 4800
}, {
  month: 'Mar',
  revenue: 5200
}, {
  month: 'Apr',
  revenue: 5800
}, {
  month: 'May',
  revenue: 6200
}, {
  month: 'Jun',
  revenue: 6800
}, {
  month: 'Jul',
  revenue: 7200
}, {
  month: 'Aug',
  revenue: 7600
}, {
  month: 'Sep',
  revenue: 7800
}, {
  month: 'Oct',
  revenue: 8200
}, {
  month: 'Nov',
  revenue: 8400
}, {
  month: 'Dec',
  revenue: 8746
}] as any[];
const timeRanges = [{
  id: 'yearly',
  label: '12 months'
}, {
  id: 'monthly',
  label: '30 days'
}, {
  id: 'weekly',
  label: '7 days'
}, {
  id: 'daily',
  label: '24 hours'
}] as any[];
export function RevenueTrendSection() {
  const [activeTimeRange, setActiveTimeRange] = useState('yearly');
  return <div className="bg-card border border-border rounded-lg p-6" data-magicpath-id="0" data-magicpath-path="RevenueTrendSection.tsx">
      {/* Header */}
      <div className="flex items-center justify-between mb-6" data-magicpath-id="1" data-magicpath-path="RevenueTrendSection.tsx">
        <div data-magicpath-id="2" data-magicpath-path="RevenueTrendSection.tsx">
          <div className="flex items-center space-x-2 mb-2" data-magicpath-id="3" data-magicpath-path="RevenueTrendSection.tsx">
            <h3 className="text-lg font-semibold text-foreground" data-magicpath-id="4" data-magicpath-path="RevenueTrendSection.tsx">Net revenue</h3>
            <span className="text-sm text-green-600 font-medium" data-magicpath-id="5" data-magicpath-path="RevenueTrendSection.tsx">+2.4%</span>
          </div>
          <p className="text-2xl font-bold text-foreground" data-magicpath-id="6" data-magicpath-path="RevenueTrendSection.tsx">$7,804.16</p>
        </div>
        
        <div className="flex items-center space-x-2" data-magicpath-id="7" data-magicpath-path="RevenueTrendSection.tsx">
          {timeRanges.map(range => <button key={range.id} onClick={() => setActiveTimeRange(range.id)} className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${activeTimeRange === range.id ? 'bg-accent text-accent-foreground' : 'text-muted-foreground hover:text-foreground hover:bg-accent'}`} data-magicpath-id="8" data-magicpath-path="RevenueTrendSection.tsx">
              {range.label}
            </button>)}
          <button className="inline-flex items-center space-x-1 px-3 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent rounded-md transition-colors" data-magicpath-id="9" data-magicpath-path="RevenueTrendSection.tsx">
            <Filter className="w-4 h-4" data-magicpath-id="10" data-magicpath-path="RevenueTrendSection.tsx" />
            <span data-magicpath-id="11" data-magicpath-path="RevenueTrendSection.tsx">Filters</span>
          </button>
        </div>
      </div>

      {/* Chart */}
      <div className="h-64 w-full" data-magicpath-id="12" data-magicpath-path="RevenueTrendSection.tsx">
        <ResponsiveContainer width="100%" height="100%" data-magicpath-id="13" data-magicpath-path="RevenueTrendSection.tsx">
          <LineChart data={revenueData} margin={{
          top: 5,
          right: 30,
          left: 20,
          bottom: 5
        }} data-magicpath-id="14" data-magicpath-path="RevenueTrendSection.tsx">
            <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" data-magicpath-id="15" data-magicpath-path="RevenueTrendSection.tsx" />
            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{
            fontSize: 12,
            fill: '#5f6368'
          }} data-magicpath-id="16" data-magicpath-path="RevenueTrendSection.tsx" />
            <YAxis axisLine={false} tickLine={false} tick={{
            fontSize: 12,
            fill: '#5f6368'
          }} tickFormatter={value => `$${(value / 1000).toFixed(0)}k`} data-magicpath-id="17" data-magicpath-path="RevenueTrendSection.tsx" />
            <Line type="monotone" dataKey="revenue" stroke="#1a73e8" strokeWidth={2} dot={false} activeDot={{
            r: 4,
            fill: '#1a73e8'
          }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>;
}