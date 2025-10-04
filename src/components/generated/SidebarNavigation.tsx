import React, { useState } from 'react';
import { Home, BarChart3, FolderOpen, CheckSquare, FileText, Users, Search, X } from 'lucide-react';
interface NavItem {
  id: string;
  label: string;
  icon: React.ComponentType<{
    className?: string;
  }>;
  isActive?: boolean;
  badge?: number;
}
const navigationItems: NavItem[] = [{
  id: 'home',
  label: 'Home',
  icon: Home,
  isActive: false
}, {
  id: 'dashboard',
  label: 'Dashboard',
  icon: BarChart3,
  isActive: true
}, {
  id: 'projects',
  label: 'Projects',
  icon: FolderOpen,
  isActive: false
}, {
  id: 'tasks',
  label: 'Tasks',
  icon: CheckSquare,
  isActive: false,
  badge: 8
}, {
  id: 'reporting',
  label: 'Reporting',
  icon: FileText,
  isActive: false
}, {
  id: 'users',
  label: 'Users',
  icon: Users,
  isActive: false
}];
export function SidebarNavigation() {
  const [searchQuery, setSearchQuery] = useState('');
  const clearSearch = () => {
    setSearchQuery('');
  };
  return <div className="h-full flex flex-col">
      {/* Logo/Brand */}
      <div className="p-6 border-b border-sidebar-border">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-sidebar-primary rounded-lg flex items-center justify-center">
            <div className="w-4 h-4 bg-sidebar-primary-foreground rounded-sm"></div>
          </div>
          <span className="font-semibold text-sidebar-foreground">Nice UI</span>
        </div>
      </div>

      {/* Search */}
      <div className="p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input type="text" placeholder="Search" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="w-full pl-10 pr-10 py-2 bg-sidebar-accent border border-sidebar-border rounded-md text-sidebar-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-sidebar-ring focus:border-transparent" />
          {searchQuery && <button onClick={clearSearch} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-sidebar-foreground transition-colors">
              <X className="w-4 h-4" />
            </button>}
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-xs text-muted-foreground">
            ⌘K
          </div>
        </div>
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 px-4 pb-4">
        <ul className="space-y-1">
          {navigationItems.map(item => {
          const Icon = item.icon;
          return <li key={item.id}>
                <button className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-sm font-medium transition-colors ${item.isActive ? 'bg-sidebar-accent text-sidebar-accent-foreground' : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'}`}>
                  <div className="flex items-center space-x-3">
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && <span className="bg-sidebar-primary text-sidebar-primary-foreground text-xs px-2 py-0.5 rounded-full min-w-[20px] text-center">
                      {item.badge}
                    </span>}
                </button>
              </li>;
        })}
        </ul>
      </nav>
    </div>;
}