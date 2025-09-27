import { useState } from "react";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { cn } from "./ui/utils";
import { useAuth } from "./AuthProvider";
import { 
  Home, 
  Database, 
  Fish, 
  Dna, 
  Upload, 
  BarChart3, 
  Settings, 
  HelpCircle,
  Waves,
  Microscope,
  Map,
  FileText,
  Users,
  Bell,
  User
} from "lucide-react";

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

interface NavigationItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
}

const navigationItems: NavigationItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: Home,
    description: 'Overview and analytics'
  },
  {
    id: 'data-ingestion',
    label: 'Data Ingestion',
    icon: Upload,
    description: 'Upload and manage datasets'
  },
  {
    id: 'species-identification',
    label: 'Species ID',
    icon: Fish,
    description: 'AI-powered identification'
  },
  {
    id: 'molecular-data',
    label: 'Molecular Data',
    icon: Dna,
    description: 'eDNA and genetic sequences'
  },
  {
    id: 'oceanographic',
    label: 'Oceanographic',
    icon: Waves,
    description: 'Physical ocean parameters'
  },
  {
    id: 'morphometrics',
    label: 'Morphometrics',
    icon: Microscope,
    description: 'Otolith and shape analysis'
  },
  {
    id: 'mapping',
    label: 'Spatial Mapping',
    icon: Map,
    description: 'Geographic data visualization'
  },
  {
    id: 'cross-analysis',
    label: 'Cross Analysis',
    icon: BarChart3,
    description: 'Integrated multi-module analysis'
  },
  {
    id: 'reports',
    label: 'Reports',
    icon: FileText,
    description: 'Generate and export reports'
  }
];

const bottomNavigationItems: NavigationItem[] = [
  {
    id: 'team',
    label: 'Team',
    icon: Users,
    description: 'User management'
  },
  {
    id: 'notifications',
    label: 'Notifications',
    icon: Bell,
    description: 'System alerts'
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: Settings,
    description: 'System configuration'
  },
  {
    id: 'help',
    label: 'Help',
    icon: HelpCircle,
    description: 'Documentation and support'
  }
];

const userNavigationItems: NavigationItem[] = [
  {
    id: 'profile',
    label: 'Profile',
    icon: User,
    description: 'User profile and settings'
  }
];

export function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const { user } = useAuth();

  const getRoleColor = (role: string) => {
    const colors: Record<string, string> = {
      researcher: 'bg-blue-100 text-blue-800',
      taxonomist: 'bg-green-100 text-green-800',
      data_analyst: 'bg-purple-100 text-purple-800',
      policy_maker: 'bg-orange-100 text-orange-800',
      field_scientist: 'bg-teal-100 text-teal-800',
      lab_technician: 'bg-gray-100 text-gray-800',
    };
    return colors[role] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className={cn(
      "flex flex-col bg-sidebar border-r border-sidebar-border transition-all duration-300",
      isCollapsed ? "w-16" : "w-64"
    )}>
      {/* Header */}
      <div className="p-4 border-b border-sidebar-border">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <Database className="h-5 w-5 text-primary-foreground" />
          </div>
          {!isCollapsed && (
            <div>
              <h1 className="text-lg font-semibold text-sidebar-foreground">CMLRE Platform</h1>
              <p className="text-xs text-sidebar-foreground/60">Marine Data Analytics</p>
            </div>
          )}
        </div>
      </div>

      {/* Main Navigation */}
      <div className="flex-1 p-2 space-y-1">
        <div className="space-y-1">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            
            return (
              <Button
                key={item.id}
                variant={isActive ? "default" : "ghost"}
                className={cn(
                  "w-full justify-start h-10 transition-colors",
                  isCollapsed ? "px-2" : "px-3",
                  isActive 
                    ? "bg-sidebar-primary text-sidebar-primary-foreground" 
                    : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                )}
                onClick={() => onTabChange(item.id)}
                title={isCollapsed ? item.label : undefined}
              >
                <Icon className={cn("h-4 w-4", !isCollapsed && "mr-3")} />
                {!isCollapsed && (
                  <div className="flex flex-col items-start">
                    <span className="text-sm font-medium">{item.label}</span>
                    {!isActive && (
                      <span className="text-xs opacity-60">{item.description}</span>
                    )}
                  </div>
                )}
              </Button>
            );
          })}
        </div>
      </div>

      {/* Analytics Section */}
      {!isCollapsed && (
        <div className="p-4 m-2 bg-sidebar-accent rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <BarChart3 className="h-4 w-4 text-sidebar-accent-foreground" />
            <span className="text-sm font-medium text-sidebar-accent-foreground">Data Overview</span>
          </div>
          <div className="space-y-2 text-xs text-sidebar-accent-foreground/80">
            <div className="flex justify-between">
              <span>Active Datasets:</span>
              <span className="font-medium">1,247</span>
            </div>
            <div className="flex justify-between">
              <span>Species Records:</span>
              <span className="font-medium">2,856</span>
            </div>
            <div className="flex justify-between">
              <span>eDNA Samples:</span>
              <span className="font-medium">4,129</span>
            </div>
          </div>
        </div>
      )}

      {/* User Profile Section */}
      {!isCollapsed && user && (
        <div className="p-3 border-t border-sidebar-border">
          <div className="flex items-center space-x-3 mb-3">
            <Avatar className="h-8 w-8">
              <AvatarFallback className="text-xs">
                {user.name ? user.name.split(' ').map(n => n[0]).join('').toUpperCase() : 'U'}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-sidebar-foreground truncate">
                {user.name || 'User'}
              </p>
              <Badge className={cn("text-xs", getRoleColor(user.role || 'researcher'))}>
                {user.role || 'Researcher'}
              </Badge>
            </div>
          </div>
          {userNavigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            
            return (
              <Button
                key={item.id}
                variant={isActive ? "default" : "ghost"}
                className={cn(
                  "w-full justify-start h-8 text-xs",
                  isActive 
                    ? "bg-sidebar-primary text-sidebar-primary-foreground" 
                    : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                )}
                onClick={() => onTabChange(item.id)}
              >
                <Icon className="h-3 w-3 mr-2" />
                <span>{item.label}</span>
              </Button>
            );
          })}
        </div>
      )}

      {/* Bottom Navigation */}
      <div className="p-2 border-t border-sidebar-border space-y-1">
        {bottomNavigationItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          
          return (
            <Button
              key={item.id}
              variant={isActive ? "default" : "ghost"}
              className={cn(
                "w-full justify-start h-10",
                isCollapsed ? "px-2" : "px-3",
                isActive 
                  ? "bg-sidebar-primary text-sidebar-primary-foreground" 
                  : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              )}
              onClick={() => onTabChange(item.id)}
              title={isCollapsed ? item.label : undefined}
            >
              <Icon className={cn("h-4 w-4", !isCollapsed && "mr-3")} />
              {!isCollapsed && <span className="text-sm">{item.label}</span>}
            </Button>
          );
        })}
      </div>

      {/* Collapse Toggle */}
      <div className="p-2 border-t border-sidebar-border">
        <Button
          variant="ghost"
          size="sm"
          className="w-full"
          onClick={() => setIsCollapsed(!isCollapsed)}
        >
          {isCollapsed ? "→" : "←"}
        </Button>
      </div>
    </div>
  );
}