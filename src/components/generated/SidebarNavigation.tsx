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
  return <div className="h-full flex flex-col" data-magicpath-id="0" data-magicpath-path="SidebarNavigation.tsx">
      {/* Logo/Brand */}
      <div className="p-6 border-b border-sidebar-border" data-magicpath-id="1" data-magicpath-path="SidebarNavigation.tsx">
        <div className="flex items-center space-x-2" data-magicpath-id="2" data-magicpath-path="SidebarNavigation.tsx">
          <div className="w-8 h-8 bg-sidebar-primary rounded-lg flex items-center justify-center" data-magicpath-id="3" data-magicpath-path="SidebarNavigation.tsx">
            <div className="w-4 h-4 bg-sidebar-primary-foreground rounded-sm" data-magicpath-id="4" data-magicpath-path="SidebarNavigation.tsx"></div>
          </div>
          <span className="font-semibold text-sidebar-foreground" data-magicpath-id="5" data-magicpath-path="SidebarNavigation.tsx">Nice UI</span>
        </div>
      </div>

      {/* Search */}
      <div className="p-4" data-magicpath-id="6" data-magicpath-path="SidebarNavigation.tsx">
        <div className="relative" data-magicpath-id="7" data-magicpath-path="SidebarNavigation.tsx">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" data-magicpath-id="8" data-magicpath-path="SidebarNavigation.tsx" />
          <input type="text" placeholder="Search" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="w-full pl-10 pr-10 py-2 bg-sidebar-accent border border-sidebar-border rounded-md text-sidebar-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-sidebar-ring focus:border-transparent" data-magicpath-id="9" data-magicpath-path="SidebarNavigation.tsx" />
          {searchQuery && <button onClick={clearSearch} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-sidebar-foreground transition-colors" data-magicpath-id="10" data-magicpath-path="SidebarNavigation.tsx">
              <X className="w-4 h-4" data-magicpath-id="11" data-magicpath-path="SidebarNavigation.tsx" />
            </button>}
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-xs text-muted-foreground" data-magicpath-id="12" data-magicpath-path="SidebarNavigation.tsx">
            ⌘K
          </div>
        </div>
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 px-4 pb-4" data-magicpath-id="13" data-magicpath-path="SidebarNavigation.tsx">
        <ul className="space-y-1" data-magicpath-id="14" data-magicpath-path="SidebarNavigation.tsx">
          {navigationItems.map(item => {
          const Icon = item.icon;
          return <li key={item.id} data-magicpath-id="15" data-magicpath-path="SidebarNavigation.tsx">
                <button className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-sm font-medium transition-colors ${item.isActive ? 'bg-sidebar-accent text-sidebar-accent-foreground' : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'}`} data-magicpath-id="16" data-magicpath-path="SidebarNavigation.tsx">
                  <div className="flex items-center space-x-3" data-magicpath-id="17" data-magicpath-path="SidebarNavigation.tsx">
                    <Icon className="w-4 h-4" data-magicpath-id="18" data-magicpath-path="SidebarNavigation.tsx" />
                    <span data-magicpath-id="19" data-magicpath-path="SidebarNavigation.tsx">{item.label}</span>
                  </div>
                  {item.badge && <span className="bg-sidebar-primary text-sidebar-primary-foreground text-xs px-2 py-0.5 rounded-full min-w-[20px] text-center" data-magicpath-id="20" data-magicpath-path="SidebarNavigation.tsx">
                      {item.badge}
                    </span>}
                </button>
              </li>;
        })}
        </ul>
      </nav>
    </div>;
}