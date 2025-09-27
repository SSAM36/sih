import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { Textarea } from "./ui/textarea";
import { ScrollArea } from "./ui/scroll-area";
import { Switch } from "./ui/switch";
import { Calendar } from "./ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { FileText, Download, Clock, Calendar as CalendarIcon, Plus, Edit, Trash2, Play, Eye, Filter, TrendingUp, BarChart3, FileSpreadsheet } from "lucide-react";

// Mock reports data
const reportTemplates = [
  {
    id: "RT001",
    name: "Weekly Oceanographic Summary",
    description: "Comprehensive analysis of weekly oceanographic parameters",
    category: "Oceanographic",
    frequency: "Weekly",
    lastGenerated: "2024-01-15",
    status: "Active",
    format: "PDF"
  },
  {
    id: "RT002", 
    name: "Species Distribution Report",
    description: "Monthly species identification and distribution analysis",
    category: "Species",
    frequency: "Monthly",
    lastGenerated: "2024-01-10",
    status: "Active",
    format: "Excel"
  },
  {
    id: "RT003",
    name: "Molecular Analysis Quarterly",
    description: "Quarterly molecular and eDNA analysis compilation",
    category: "Molecular",
    frequency: "Quarterly",
    lastGenerated: "2024-01-05",
    status: "Draft",
    format: "PDF"
  },
  {
    id: "RT004",
    name: "Fisheries Stock Assessment",
    description: "Annual fisheries data and stock assessment report",
    category: "Fisheries",
    frequency: "Annually",
    lastGenerated: "2023-12-31",
    status: "Active",
    format: "PDF"
  }
];

const generatedReports = [
  {
    id: "GR001",
    template: "Weekly Oceanographic Summary",
    generatedDate: "2024-01-15",
    period: "Jan 8-14, 2024",
    size: "2.4 MB",
    format: "PDF",
    status: "Completed",
    downloads: 23
  },
  {
    id: "GR002",
    template: "Species Distribution Report", 
    generatedDate: "2024-01-10",
    period: "December 2023",
    size: "5.8 MB",
    format: "Excel",
    status: "Completed",
    downloads: 45
  },
  {
    id: "GR003",
    template: "Weekly Oceanographic Summary",
    generatedDate: "2024-01-08",
    period: "Jan 1-7, 2024",
    size: "2.1 MB", 
    format: "PDF",
    status: "Completed",
    downloads: 18
  }
];

const scheduledReports = [
  {
    id: "SR001",
    template: "Weekly Oceanographic Summary",
    nextRun: "2024-01-22",
    frequency: "Weekly",
    recipients: ["admin@cmlre.gov.in", "research@cmlre.gov.in"],
    enabled: true
  },
  {
    id: "SR002", 
    template: "Species Distribution Report",
    nextRun: "2024-02-01",
    frequency: "Monthly",
    recipients: ["biodiversity@cmlre.gov.in"],
    enabled: true
  },
  {
    id: "SR003",
    template: "Fisheries Stock Assessment", 
    nextRun: "2024-12-31",
    frequency: "Annually",
    recipients: ["fisheries@cmlre.gov.in", "policy@cmlre.gov.in"],
    enabled: false
  }
];

export function Reports() {
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [reportDate, setReportDate] = useState<Date>();
  const [isCreatingTemplate, setIsCreatingTemplate] = useState(false);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1>Report Generation</h1>
          <p className="text-muted-foreground">Automated marine data reports and analytics</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export All
          </Button>
          <Button onClick={() => setIsCreatingTemplate(true)}>
            <Plus className="h-4 w-4 mr-2" />
            New Template
          </Button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Reports</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">247</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="h-3 w-3 inline mr-1" />
              +18% this month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Templates</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">
              4 scheduled automated
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">This Week</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8</div>
            <p className="text-xs text-muted-foreground">
              Reports generated
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Downloads</CardTitle>
            <FileSpreadsheet className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,247</div>
            <p className="text-xs text-muted-foreground">
              Across all reports
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="templates" className="space-y-4">
        <TabsList>
          <TabsTrigger value="templates">Report Templates</TabsTrigger>
          <TabsTrigger value="generated">Generated Reports</TabsTrigger>
          <TabsTrigger value="scheduled">Scheduled Reports</TabsTrigger>
          <TabsTrigger value="builder">Report Builder</TabsTrigger>
        </TabsList>

        <TabsContent value="templates" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Report Templates</CardTitle>
              <CardDescription>Manage and configure report templates for automated generation</CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-96">
                <div className="space-y-3">
                  {reportTemplates.map((template) => (
                    <div key={template.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center gap-3">
                          <h3 className="font-medium">{template.name}</h3>
                          <Badge variant={template.status === "Active" ? "default" : "secondary"}>
                            {template.status}
                          </Badge>
                          <Badge variant="outline">{template.category}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">{template.description}</p>
                        <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                          <span>Frequency: {template.frequency}</span>
                          <span>Format: {template.format}</span>
                          <span>Last Generated: {template.lastGenerated}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm">
                          <Play className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="generated" className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Input placeholder="Search reports..." className="w-64" />
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
            </div>
            <div className="flex items-center gap-2">
              <Label>Period:</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" size="sm">
                    <CalendarIcon className="h-4 w-4 mr-2" />
                    {reportDate ? reportDate.toLocaleDateString() : "Select date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={reportDate}
                    onSelect={setReportDate}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Generated Reports</CardTitle>
              <CardDescription>Browse and download previously generated reports</CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-96">
                <div className="space-y-3">
                  {generatedReports.map((report) => (
                    <div key={report.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center gap-3">
                          <h3 className="font-medium">{report.template}</h3>
                          <Badge variant="default">{report.status}</Badge>
                          <Badge variant="outline">{report.format}</Badge>
                        </div>
                        <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                          <span>Period: {report.period}</span>
                          <span>Generated: {report.generatedDate}</span>
                          <span>Size: {report.size}</span>
                          <span>Downloads: {report.downloads}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="scheduled" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Scheduled Reports</CardTitle>
              <CardDescription>Manage automated report generation schedules</CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-96">
                <div className="space-y-3">
                  {scheduledReports.map((schedule) => (
                    <div key={schedule.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center gap-3">
                          <h3 className="font-medium">{schedule.template}</h3>
                          <Badge variant="outline">{schedule.frequency}</Badge>
                        </div>
                        <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                          <span>Next Run: {schedule.nextRun}</span>
                          <span>Recipients: {schedule.recipients.length} users</span>
                        </div>
                        <div className="mt-2">
                          <div className="text-xs text-muted-foreground">
                            Recipients: {schedule.recipients.join(", ")}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Switch checked={schedule.enabled} />
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="builder" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Report Configuration</CardTitle>
                <CardDescription>Create and customize report templates</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Report Name</Label>
                  <Input placeholder="Enter report name" />
                </div>

                <div>
                  <Label>Description</Label>
                  <Textarea placeholder="Report description" className="min-h-[80px]" />
                </div>

                <div>
                  <Label>Category</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="oceanographic">Oceanographic</SelectItem>
                      <SelectItem value="species">Species</SelectItem>
                      <SelectItem value="molecular">Molecular</SelectItem>
                      <SelectItem value="fisheries">Fisheries</SelectItem>
                      <SelectItem value="spatial">Spatial Analysis</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Output Format</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select format" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pdf">PDF Document</SelectItem>
                      <SelectItem value="excel">Excel Spreadsheet</SelectItem>
                      <SelectItem value="csv">CSV Data</SelectItem>
                      <SelectItem value="json">JSON Data</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Generation Frequency</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select frequency" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="manual">Manual Only</SelectItem>
                      <SelectItem value="daily">Daily</SelectItem>
                      <SelectItem value="weekly">Weekly</SelectItem>
                      <SelectItem value="monthly">Monthly</SelectItem>
                      <SelectItem value="quarterly">Quarterly</SelectItem>
                      <SelectItem value="annually">Annually</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Include Summary Statistics</Label>
                    <p className="text-sm text-muted-foreground">Add statistical summaries to the report</p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Include Visualizations</Label>
                    <p className="text-sm text-muted-foreground">Generate charts and graphs</p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Auto-Email Recipients</Label>
                    <p className="text-sm text-muted-foreground">Send reports automatically via email</p>
                  </div>
                  <Switch />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Data Sources</CardTitle>
                <CardDescription>Select data sources for the report</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <input type="checkbox" id="oceanographic" defaultChecked />
                    <Label htmlFor="oceanographic">Oceanographic Parameters</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input type="checkbox" id="species" />
                    <Label htmlFor="species">Species Identification Data</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input type="checkbox" id="molecular" />
                    <Label htmlFor="molecular">Molecular & eDNA Analysis</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input type="checkbox" id="morphometric" />
                    <Label htmlFor="morphometric">Morphometric Measurements</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input type="checkbox" id="spatial" />
                    <Label htmlFor="spatial">Spatial Distribution Data</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input type="checkbox" id="fisheries" />
                    <Label htmlFor="fisheries">Fisheries Statistics</Label>
                  </div>
                </div>

                <Separator />

                <div>
                  <Label>Date Range</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select date range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="last7days">Last 7 days</SelectItem>
                      <SelectItem value="last30days">Last 30 days</SelectItem>
                      <SelectItem value="last3months">Last 3 months</SelectItem>
                      <SelectItem value="last6months">Last 6 months</SelectItem>
                      <SelectItem value="lastyear">Last year</SelectItem>
                      <SelectItem value="custom">Custom range</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Geographic Filter</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select region" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Regions</SelectItem>
                      <SelectItem value="arabian-sea">Arabian Sea</SelectItem>
                      <SelectItem value="bay-of-bengal">Bay of Bengal</SelectItem>
                      <SelectItem value="west-coast">West Coast</SelectItem>
                      <SelectItem value="east-coast">East Coast</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Separator />

                <div className="space-y-2">
                  <Button className="w-full">
                    <Play className="h-4 w-4 mr-2" />
                    Generate Preview
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Plus className="h-4 w-4 mr-2" />
                    Save Template
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}