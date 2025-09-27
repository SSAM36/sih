import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { Switch } from "./ui/switch";
import { Textarea } from "./ui/textarea";
import { ScrollArea } from "./ui/scroll-area";
import { Progress } from "./ui/progress";
import { Slider } from "./ui/slider";
import { Settings, User, Database, Shield, Bell, Palette, Globe, Server, Key, Clock, FileText, AlertTriangle } from "lucide-react";
import { toast } from "sonner";

// Mock system data
const systemInfo = {
  version: "2.1.4",
  build: "20240315-1830",
  uptime: "47 days, 12 hours",
  environment: "Production",
  database: "PostgreSQL 15.2",
  storage: "AWS S3",
};

const apiEndpoints = [
  { name: "Species Identification API", url: "/api/v1/species", status: "Active", lastUsed: "2 min ago" },
  { name: "Oceanographic Data API", url: "/api/v1/ocean", status: "Active", lastUsed: "5 min ago" },
  { name: "Molecular Analysis API", url: "/api/v1/molecular", status: "Maintenance", lastUsed: "1 hour ago" },
  { name: "Spatial Mapping API", url: "/api/v1/mapping", status: "Active", lastUsed: "3 min ago" },
];

const userRoles = [
  { role: "Administrator", users: 3, permissions: "Full Access" },
  { role: "Research Scientist", users: 12, permissions: "Read/Write/Analyze" },
  { role: "Data Analyst", users: 8, permissions: "Read/Analyze" },
  { role: "Observer", users: 15, permissions: "Read Only" },
];

export function SystemSettings() {
  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    sms: false,
    dataAlerts: true,
    systemMaintenance: true,
  });

  const [performance, setPerformance] = useState({
    cacheSize: [512],
    maxConcurrentUsers: [100],
    dataRetention: [365],
    backupFrequency: "daily",
  });

  const [theme, setTheme] = useState("system");
  const [language, setLanguage] = useState("en");
  const [timezone, setTimezone] = useState("Asia/Kolkata");

  const handleSaveSettings = () => {
    toast.success("Settings saved successfully");
  };

  const handleSystemBackup = () => {
    toast.info("System backup initiated");
  };

  const handleCacheClear = () => {
    toast.success("System cache cleared");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1>System Settings</h1>
          <p className="text-muted-foreground">Platform configuration and administration settings</p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="outline">v{systemInfo.version}</Badge>
          <Button onClick={handleSaveSettings}>
            <Settings className="h-4 w-4 mr-2" />
            Save Settings
          </Button>
        </div>
      </div>

      {/* System Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">System Status</CardTitle>
            <Server className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">Healthy</div>
            <p className="text-xs text-muted-foreground">
              Uptime: {systemInfo.uptime}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Users</CardTitle>
            <User className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">38</div>
            <p className="text-xs text-muted-foreground">
              Peak: 42 (2 hours ago)
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Storage Used</CardTitle>
            <Database className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2.4 TB</div>
            <Progress value={68} className="mt-2" />
            <p className="text-xs text-muted-foreground mt-1">
              68% of 3.5 TB capacity
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">API Calls</CardTitle>
            <Key className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12.3K</div>
            <p className="text-xs text-muted-foreground">
              Today (95% success rate)
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Settings */}
      <Tabs defaultValue="general" className="space-y-4">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="users">Users & Roles</TabsTrigger>
          <TabsTrigger value="system">System Info</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Palette className="h-4 w-4 mr-2" />
                  Appearance & Localization
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Theme</Label>
                  <Select value={theme} onValueChange={setTheme}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="light">Light</SelectItem>
                      <SelectItem value="dark">Dark</SelectItem>
                      <SelectItem value="system">System</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Language</Label>
                  <Select value={language} onValueChange={setLanguage}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="en">English</SelectItem>
                      <SelectItem value="hi">हिंदी (Hindi)</SelectItem>
                      <SelectItem value="ml">മലയാളം (Malayalam)</SelectItem>
                      <SelectItem value="ta">தமிழ் (Tamil)</SelectItem>
                      <SelectItem value="te">తెలుగు (Telugu)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Timezone</Label>
                  <Select value={timezone} onValueChange={setTimezone}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Asia/Kolkata">Asia/Kolkata (IST)</SelectItem>
                      <SelectItem value="UTC">UTC</SelectItem>
                      <SelectItem value="Asia/Dubai">Asia/Dubai (GST)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Globe className="h-4 w-4 mr-2" />
                  Platform Configuration
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Organization Name</Label>
                  <Input defaultValue="Centre for Marine Living Resources and Ecology" />
                </div>

                <div>
                  <Label>Contact Email</Label>
                  <Input defaultValue="admin@cmlre.gov.in" />
                </div>

                <div>
                  <Label>Default Data Export Format</Label>
                  <Select defaultValue="csv">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="csv">CSV</SelectItem>
                      <SelectItem value="json">JSON</SelectItem>
                      <SelectItem value="excel">Excel</SelectItem>
                      <SelectItem value="netcdf">NetCDF</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>API Rate Limit (requests/minute)</Label>
                  <Input defaultValue="1000" type="number" />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="security" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Shield className="h-4 w-4 mr-2" />
                  Authentication & Access
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Two-Factor Authentication</Label>
                    <p className="text-sm text-muted-foreground">Require 2FA for admin accounts</p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Single Sign-On (SSO)</Label>
                    <p className="text-sm text-muted-foreground">Enable SAML/OAuth integration</p>
                  </div>
                  <Switch />
                </div>

                <Separator />

                <div>
                  <Label>Session Timeout (minutes)</Label>
                  <Input defaultValue="60" type="number" />
                </div>

                <div>
                  <Label>Password Policy</Label>
                  <Select defaultValue="strong">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="basic">Basic (8+ characters)</SelectItem>
                      <SelectItem value="strong">Strong (12+ characters, mixed case, numbers, symbols)</SelectItem>
                      <SelectItem value="enterprise">Enterprise (16+ characters, complex requirements)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Key className="h-4 w-4 mr-2" />
                  API Security
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>API Key Authentication</Label>
                    <p className="text-sm text-muted-foreground">Require API keys for external access</p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div>
                    <Label>IP Whitelist</Label>
                    <p className="text-sm text-muted-foreground">Restrict API access by IP</p>
                  </div>
                  <Switch />
                </div>

                <Separator />

                <div>
                  <Label>Allowed IP Ranges</Label>
                  <Textarea 
                    placeholder="192.168.1.0/24&#10;10.0.0.0/8"
                    className="min-h-[80px]"
                  />
                </div>

                <Button variant="outline" className="w-full">
                  <Key className="h-4 w-4 mr-2" />
                  Generate New API Key
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Bell className="h-4 w-4 mr-2" />
                Notification Preferences
              </CardTitle>
              <CardDescription>Configure system alerts and notifications</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Email Notifications</Label>
                    <p className="text-sm text-muted-foreground">Receive system alerts via email</p>
                  </div>
                  <Switch 
                    checked={notifications.email}
                    onCheckedChange={(checked) => setNotifications({...notifications, email: checked})}
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Push Notifications</Label>
                    <p className="text-sm text-muted-foreground">Browser push notifications</p>
                  </div>
                  <Switch 
                    checked={notifications.push}
                    onCheckedChange={(checked) => setNotifications({...notifications, push: checked})}
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div>
                    <Label>SMS Alerts</Label>
                    <p className="text-sm text-muted-foreground">Critical system alerts via SMS</p>
                  </div>
                  <Switch 
                    checked={notifications.sms}
                    onCheckedChange={(checked) => setNotifications({...notifications, sms: checked})}
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Data Processing Alerts</Label>
                    <p className="text-sm text-muted-foreground">Notifications for data ingestion and processing</p>
                  </div>
                  <Switch 
                    checked={notifications.dataAlerts}
                    onCheckedChange={(checked) => setNotifications({...notifications, dataAlerts: checked})}
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div>
                    <Label>System Maintenance</Label>
                    <p className="text-sm text-muted-foreground">Scheduled maintenance notifications</p>
                  </div>
                  <Switch 
                    checked={notifications.systemMaintenance}
                    onCheckedChange={(checked) => setNotifications({...notifications, systemMaintenance: checked})}
                  />
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <Label>Emergency Contact</Label>
                <Input placeholder="System administrator email" />
                <Input placeholder="Emergency phone number" />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Server className="h-4 w-4 mr-2" />
                  System Performance
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Label className="mb-2 block">Cache Size (MB)</Label>
                  <Slider
                    value={performance.cacheSize}
                    onValueChange={(value) => setPerformance({...performance, cacheSize: value})}
                    max={2048}
                    min={128}
                    step={64}
                    className="w-full"
                  />
                  <div className="text-xs text-muted-foreground mt-1">
                    {performance.cacheSize[0]} MB
                  </div>
                </div>

                <div>
                  <Label className="mb-2 block">Max Concurrent Users</Label>
                  <Slider
                    value={performance.maxConcurrentUsers}
                    onValueChange={(value) => setPerformance({...performance, maxConcurrentUsers: value})}
                    max={500}
                    min={50}
                    step={10}
                    className="w-full"
                  />
                  <div className="text-xs text-muted-foreground mt-1">
                    {performance.maxConcurrentUsers[0]} users
                  </div>
                </div>

                <div>
                  <Label className="mb-2 block">Data Retention (days)</Label>
                  <Slider
                    value={performance.dataRetention}
                    onValueChange={(value) => setPerformance({...performance, dataRetention: value})}
                    max={1095}
                    min={30}
                    step={30}
                    className="w-full"
                  />
                  <div className="text-xs text-muted-foreground mt-1">
                    {performance.dataRetention[0]} days ({Math.round(performance.dataRetention[0] / 365 * 10) / 10} years)
                  </div>
                </div>

                <div>
                  <Label>Backup Frequency</Label>
                  <Select 
                    value={performance.backupFrequency} 
                    onValueChange={(value) => setPerformance({...performance, backupFrequency: value})}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="hourly">Hourly</SelectItem>
                      <SelectItem value="daily">Daily</SelectItem>
                      <SelectItem value="weekly">Weekly</SelectItem>
                      <SelectItem value="monthly">Monthly</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Database className="h-4 w-4 mr-2" />
                  System Maintenance
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button onClick={handleCacheClear} variant="outline" className="w-full">
                  <Server className="h-4 w-4 mr-2" />
                  Clear System Cache
                </Button>

                <Button onClick={handleSystemBackup} variant="outline" className="w-full">
                  <Database className="h-4 w-4 mr-2" />
                  Start Manual Backup
                </Button>

                <Button variant="outline" className="w-full">
                  <FileText className="h-4 w-4 mr-2" />
                  View System Logs
                </Button>

                <Button variant="outline" className="w-full">
                  <AlertTriangle className="h-4 w-4 mr-2" />
                  Run System Diagnostics
                </Button>

                <Separator />

                <div className="space-y-2">
                  <Label>Scheduled Maintenance</Label>
                  <p className="text-sm text-muted-foreground">Next: Sunday, 2:00AM IST</p>
                  <Button variant="secondary" size="sm">
                    <Clock className="h-4 w-4 mr-2" />
                    Schedule Maintenance
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="users" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <User className="h-4 w-4 mr-2" />
                  User Roles & Permissions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-64">
                  <div className="space-y-3">
                    {userRoles.map((role, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <div className="font-medium">{role.role}</div>
                          <div className="text-sm text-muted-foreground">{role.permissions}</div>
                        </div>
                        <div className="text-right">
                          <Badge variant="secondary">{role.users} users</Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>API Endpoints Status</CardTitle>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-64">
                  <div className="space-y-3">
                    {apiEndpoints.map((endpoint, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <div className="font-medium font-mono text-xs">{endpoint.url}</div>
                          <div className="text-sm text-muted-foreground">{endpoint.name}</div>
                        </div>
                        <div className="text-right">
                          <Badge variant={endpoint.status === "Active" ? "default" : "secondary"}>
                            {endpoint.status}
                          </Badge>
                          <div className="text-xs text-muted-foreground mt-1">{endpoint.lastUsed}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="system" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Server className="h-4 w-4 mr-2" />
                  System Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm">Platform Version:</span>
                  <Badge>{systemInfo.version}</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Build:</span>
                  <span className="font-mono text-xs">{systemInfo.build}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Environment:</span>
                  <Badge variant="destructive">{systemInfo.environment}</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Database:</span>
                  <span className="text-sm">{systemInfo.database}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Storage:</span>
                  <span className="text-sm">{systemInfo.storage}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Uptime:</span>
                  <span className="text-sm">{systemInfo.uptime}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <FileText className="h-4 w-4 mr-2" />
                  System Resources
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm">CPU Usage</span>
                    <span className="text-sm">34%</span>
                  </div>
                  <Progress value={34} />
                </div>

                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm">Memory Usage</span>
                    <span className="text-sm">68%</span>
                  </div>
                  <Progress value={68} />
                </div>

                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm">Disk Usage</span>
                    <span className="text-sm">45%</span>
                  </div>
                  <Progress value={45} />
                </div>

                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm">Network I/O</span>
                    <span className="text-sm">23%</span>
                  </div>
                  <Progress value={23} />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}