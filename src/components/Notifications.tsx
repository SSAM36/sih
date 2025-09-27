import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { ScrollArea } from "./ui/scroll-area";
import { Switch } from "./ui/switch";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Alert, AlertDescription } from "./ui/alert";
import { Bell, AlertTriangle, CheckCircle, Info, X, Settings, Filter, Mail, Smartphone, Globe, Clock, Database, Activity } from "lucide-react";

// Mock notifications data
const systemNotifications = [
  {
    id: "SN001",
    type: "success",
    title: "Data Processing Complete",
    message: "Weekly oceanographic data processing completed successfully. 2,847 records processed.",
    timestamp: new Date(Date.now() - 15 * 60 * 1000),
    read: false,
    category: "System",
    priority: "medium",
    module: "Oceanographic Data"
  },
  {
    id: "SN002", 
    type: "warning",
    title: "High CPU Usage Detected",
    message: "System CPU usage has exceeded 85% for the past 30 minutes. Consider scaling resources.",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    read: false,
    category: "System",
    priority: "high",
    module: "Infrastructure"
  },
  {
    id: "SN003",
    type: "info", 
    title: "Scheduled Maintenance Window",
    message: "System maintenance scheduled for Sunday, January 21st from 2:00 AM to 4:00 AM IST.",
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
    read: true,
    category: "Maintenance",
    priority: "medium",
    module: "System"
  },
  {
    id: "SN004",
    type: "error",
    title: "Species Identification Service Error",
    message: "AI model endpoint is returning errors. Automatic species identification temporarily unavailable.",
    timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
    read: false,
    category: "Error",
    priority: "high",
    module: "Species Identification"
  },
  {
    id: "SN005",
    type: "success",
    title: "New Data Import Completed",
    message: "1,250 new molecular sequence records imported from NCBI database.",
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
    read: true,
    category: "Data",
    priority: "low",
    module: "Molecular Data"
  }
];

const userNotifications = [
  {
    id: "UN001",
    user: "Dr. Rajesh Kumar",
    action: "shared a report with you",
    title: "Arabian Sea Biodiversity Report - Q4 2023",
    timestamp: new Date(Date.now() - 30 * 60 * 1000),
    read: false,
    type: "share"
  },
  {
    id: "UN002",
    user: "Arjun Menon", 
    action: "mentioned you in a comment",
    title: "Species identification accuracy improvements",
    timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000),
    read: false,
    type: "mention"
  },
  {
    id: "UN003",
    user: "Dr. Priya Nair",
    action: "requested access to",
    title: "Molecular analysis dataset - January 2024",
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
    read: true,
    type: "request"
  },
  {
    id: "UN004",
    user: "System",
    action: "completed processing",
    title: "Your morphometric analysis batch job",
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
    read: true,
    type: "system"
  }
];

const alertRules = [
  {
    id: "AR001",
    name: "High System Resource Usage",
    description: "Alert when CPU or memory usage exceeds threshold",
    condition: "CPU > 80% OR Memory > 85%",
    enabled: true,
    channels: ["email", "in-app"],
    recipients: ["admin@cmlre.gov.in"]
  },
  {
    id: "AR002",
    name: "Data Processing Failures", 
    description: "Notify when data ingestion or processing jobs fail",
    condition: "Job Status = 'Failed'",
    enabled: true,
    channels: ["email", "sms", "in-app"],
    recipients: ["ops@cmlre.gov.in", "admin@cmlre.gov.in"]
  },
  {
    id: "AR003",
    name: "Large Dataset Upload",
    description: "Alert when datasets larger than 1GB are uploaded",
    condition: "Upload Size > 1GB",
    enabled: true,
    channels: ["in-app"],
    recipients: ["data@cmlre.gov.in"]
  },
  {
    id: "AR004",
    name: "Unusual Access Patterns",
    description: "Security alert for unusual user access patterns",
    condition: "Login attempts > 5 OR Off-hours access",
    enabled: false,
    channels: ["email", "sms"],
    recipients: ["security@cmlre.gov.in"]
  }
];

const notificationSettings = {
  email: true,
  push: true,
  sms: false,
  desktop: true,
  frequency: "immediate",
  quietHours: {
    enabled: true,
    start: "22:00",
    end: "08:00"
  }
};

export function Notifications() {
  const [activeTab, setActiveTab] = useState("all");
  const [filter, setFilter] = useState("all");
  const [settings, setSettings] = useState(notificationSettings);

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "success": return <CheckCircle className="h-4 w-4 text-green-500" />;
      case "warning": return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
      case "error": return <AlertTriangle className="h-4 w-4 text-red-500" />;
      case "info": return <Info className="h-4 w-4 text-blue-500" />;
      default: return <Bell className="h-4 w-4" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "destructive";
      case "medium": return "default";
      case "low": return "secondary";
      default: return "outline";
    }
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 60) {
      return `${diffInMinutes}m ago`;
    } else if (diffInMinutes < 1440) {
      return `${Math.floor(diffInMinutes / 60)}h ago`;
    } else {
      return `${Math.floor(diffInMinutes / 1440)}d ago`;
    }
  };

  const unreadCount = [...systemNotifications, ...userNotifications].filter(n => !n.read).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1>Notifications</h1>
          <p className="text-muted-foreground">System alerts, processing updates, and user notifications</p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="secondary">{unreadCount} unread</Badge>
          <Button variant="outline">
            <Settings className="h-4 w-4 mr-2" />
            Settings
          </Button>
          <Button>
            <CheckCircle className="h-4 w-4 mr-2" />
            Mark All Read
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Notifications</CardTitle>
            <Bell className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">127</div>
            <p className="text-xs text-muted-foreground">
              {unreadCount} unread
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">System Alerts</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">
              3 high priority
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Processing Jobs</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8</div>
            <p className="text-xs text-muted-foreground">
              Currently running
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Rules</CardTitle>
            <Database className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">15</div>
            <p className="text-xs text-muted-foreground">
              Alert configurations
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Active Alerts */}
      {systemNotifications.filter(n => !n.read && n.priority === 'high').length > 0 && (
        <Alert>
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription className="flex items-center justify-between">
            <span>You have {systemNotifications.filter(n => !n.read && n.priority === 'high').length} high priority alerts that require attention.</span>
            <Button variant="outline" size="sm">View All</Button>
          </AlertDescription>
        </Alert>
      )}

      {/* Main Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <div className="flex items-center justify-between">
          <TabsList>
            <TabsTrigger value="all">All Notifications</TabsTrigger>
            <TabsTrigger value="system">System Alerts</TabsTrigger>
            <TabsTrigger value="user">User Activity</TabsTrigger>
            <TabsTrigger value="rules">Alert Rules</TabsTrigger>
          </TabsList>
          
          <div className="flex items-center gap-2">
            <Select value={filter} onValueChange={setFilter}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="unread">Unread Only</SelectItem>
                <SelectItem value="high">High Priority</SelectItem>
                <SelectItem value="today">Today</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <TabsContent value="all" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>All Notifications</CardTitle>
              <CardDescription>System alerts, user activities, and processing updates</CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-96">
                <div className="space-y-3">
                  {[...systemNotifications, ...userNotifications]
                    .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
                    .map((notification) => (
                    <div key={notification.id} className={`flex items-start gap-3 p-3 border rounded-lg ${!notification.read ? 'bg-muted/30' : ''}`}>
                      <div className="mt-1">
                        {getNotificationIcon(notification.type || 'info')}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h4 className="font-medium text-sm">{notification.title}</h4>
                          <div className="flex items-center gap-2">
                            {!notification.read && <div className="h-2 w-2 bg-blue-500 rounded-full" />}
                            <span className="text-xs text-muted-foreground">
                              {formatTimeAgo(notification.timestamp)}
                            </span>
                            <Button variant="ghost" size="sm">
                              <X className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">{notification.message}</p>
                        {'category' in notification && (
                          <div className="flex items-center gap-2 mt-2">
                            <Badge variant={getPriorityColor(notification.priority) as any} className="text-xs">
                              {notification.priority}
                            </Badge>
                            <Badge variant="outline" className="text-xs">
                              {notification.module}
                            </Badge>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="system" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>System Alerts</CardTitle>
              <CardDescription>Infrastructure monitoring and system status notifications</CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-96">
                <div className="space-y-3">
                  {systemNotifications.map((notification) => (
                    <div key={notification.id} className={`flex items-start gap-3 p-3 border rounded-lg ${!notification.read ? 'bg-muted/30' : ''}`}>
                      <div className="mt-1">
                        {getNotificationIcon(notification.type)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h4 className="font-medium text-sm">{notification.title}</h4>
                          <div className="flex items-center gap-2">
                            <Badge variant={getPriorityColor(notification.priority) as any} className="text-xs">
                              {notification.priority}
                            </Badge>
                            <span className="text-xs text-muted-foreground">
                              {formatTimeAgo(notification.timestamp)}
                            </span>
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">{notification.message}</p>
                        <div className="flex items-center justify-between mt-2">
                          <Badge variant="outline" className="text-xs">
                            {notification.module}
                          </Badge>
                          {!notification.read && (
                            <Button variant="outline" size="sm">Mark as Read</Button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="user" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>User Activity</CardTitle>
              <CardDescription>Collaboration notifications and user interactions</CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-96">
                <div className="space-y-3">
                  {userNotifications.map((notification) => (
                    <div key={notification.id} className={`flex items-start gap-3 p-3 border rounded-lg ${!notification.read ? 'bg-muted/30' : ''}`}>
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="text-xs">
                          {getInitials(notification.user)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <div>
                            <span className="font-medium text-sm">{notification.user}</span>
                            <span className="text-sm text-muted-foreground ml-1">{notification.action}</span>
                          </div>
                          <span className="text-xs text-muted-foreground">
                            {formatTimeAgo(notification.timestamp)}
                          </span>
                        </div>
                        <p className="text-sm mt-1">{notification.title}</p>
                        {!notification.read && (
                          <Button variant="outline" size="sm" className="mt-2">
                            Mark as Read
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="rules" className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium">Alert Rules Configuration</h3>
              <p className="text-sm text-muted-foreground">Configure automated alert conditions and notification channels</p>
            </div>
            <Button>
              <Bell className="h-4 w-4 mr-2" />
              Add Rule
            </Button>
          </div>

          <div className="space-y-4">
            {alertRules.map((rule) => (
              <Card key={rule.id}>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <h4 className="font-medium">{rule.name}</h4>
                        <Badge variant={rule.enabled ? "default" : "secondary"}>
                          {rule.enabled ? "Enabled" : "Disabled"}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">{rule.description}</p>
                      <div className="text-xs font-mono bg-muted p-2 rounded mt-2">
                        {rule.condition}
                      </div>
                      <div className="flex items-center gap-4 mt-3 text-sm">
                        <div className="flex items-center gap-1">
                          <span className="text-muted-foreground">Channels:</span>
                          <div className="flex items-center gap-1">
                            {rule.channels.includes('email') && <Mail className="h-3 w-3" />}
                            {rule.channels.includes('sms') && <Smartphone className="h-3 w-3" />}
                            {rule.channels.includes('in-app') && <Bell className="h-3 w-3" />}
                          </div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Recipients:</span>
                          <span className="ml-1">{rule.recipients.length} users</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Switch checked={rule.enabled} />
                      <Button variant="ghost" size="sm">
                        <Settings className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}