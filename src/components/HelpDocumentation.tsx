import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { ScrollArea } from "./ui/scroll-area";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Alert, AlertDescription } from "./ui/alert";
import { BookOpen, Search, Video, FileText, Code, MessageCircle, Phone, Mail, ExternalLink, Download, Star, Clock, Users, Zap } from "lucide-react";

// Mock documentation data
const userGuides = [
  {
    id: "UG001",
    title: "Getting Started with Marine Data Platform",
    description: "Complete introduction to the CMLRE unified data platform",
    category: "Getting Started",
    readTime: "15 min",
    difficulty: "Beginner",
    updated: "2024-01-10",
    sections: ["Platform Overview", "Account Setup", "Navigation", "Basic Features"]
  },
  {
    id: "UG002", 
    title: "Species Identification Workflow",
    description: "Step-by-step guide to AI-powered species identification",
    category: "Species Analysis",
    readTime: "25 min",
    difficulty: "Intermediate",
    updated: "2024-01-08",
    sections: ["Image Upload", "AI Processing", "Results Validation", "Data Export"]
  },
  {
    id: "UG003",
    title: "Oceanographic Data Analysis",
    description: "Advanced analysis techniques for oceanographic parameters",
    category: "Data Analysis",
    readTime: "35 min", 
    difficulty: "Advanced",
    updated: "2024-01-05",
    sections: ["Data Import", "Visualization", "Statistical Analysis", "Report Generation"]
  },
  {
    id: "UG004",
    title: "Molecular Data Management",
    description: "Managing eDNA and molecular sequence databases",
    category: "Molecular Biology",
    readTime: "20 min",
    difficulty: "Intermediate", 
    updated: "2024-01-12",
    sections: ["Sequence Upload", "Quality Control", "Database Search", "Phylogenetic Analysis"]
  }
];

const apiDocumentation = [
  {
    id: "API001",
    endpoint: "/api/v1/species/identify",
    method: "POST",
    description: "Submit images for AI-powered species identification",
    parameters: ["image_file", "confidence_threshold", "include_metadata"],
    response: "Species prediction with confidence scores"
  },
  {
    id: "API002",
    endpoint: "/api/v1/oceanographic/data",
    method: "GET", 
    description: "Retrieve oceanographic parameter data",
    parameters: ["station_id", "start_date", "end_date", "parameters"],
    response: "Time series oceanographic measurements"
  },
  {
    id: "API003",
    endpoint: "/api/v1/molecular/sequences",
    method: "POST",
    description: "Upload molecular sequence data",
    parameters: ["sequence_data", "metadata", "quality_scores"],
    response: "Sequence analysis results and database IDs"
  },
  {
    id: "API004",
    endpoint: "/api/v1/reports/generate",
    method: "POST",
    description: "Generate custom reports from platform data",
    parameters: ["template_id", "date_range", "output_format"],
    response: "Report generation job ID and status"
  }
];

const faqs = [
  {
    id: "FAQ001",
    question: "How do I upload large datasets to the platform?",
    answer: "For datasets larger than 100MB, use the batch upload feature in the Data Ingestion module. You can also use the API endpoint for programmatic uploads. Contact support for datasets over 10GB.",
    category: "Data Management",
    helpful: 23,
    lastUpdated: "2024-01-10"
  },
  {
    id: "FAQ002",
    question: "What image formats are supported for species identification?",
    answer: "The AI species identification system supports JPEG, PNG, TIFF, and RAW formats. Images should be at least 512x512 pixels for optimal accuracy. Maximum file size is 50MB per image.",
    category: "Species Identification",
    helpful: 18,
    lastUpdated: "2024-01-08"
  },
  {
    id: "FAQ003",
    question: "How can I export data in different formats?",
    answer: "Data can be exported in CSV, Excel, JSON, NetCDF, and HDF5 formats. Use the Export button in each module or the bulk export feature in System Settings. API endpoints also support multiple output formats.",
    category: "Data Export",
    helpful: 31,
    lastUpdated: "2024-01-12"
  },
  {
    id: "FAQ004",
    question: "Can I collaborate with other researchers on the platform?",
    answer: "Yes! Use the Team Management module to invite collaborators, share datasets, and manage permissions. You can create project workspaces and control access levels for different team members.",
    category: "Collaboration",
    helpful: 15,
    lastUpdated: "2024-01-06"
  }
];

const videoTutorials = [
  {
    id: "VT001",
    title: "Platform Overview and Navigation",
    description: "5-minute walkthrough of the main interface and navigation",
    duration: "5:23",
    category: "Getting Started",
    views: 847,
    thumbnail: "/api/placeholder/320/180"
  },
  {
    id: "VT002",
    title: "Species Identification Demo",
    description: "Complete workflow demonstration from image upload to results",
    duration: "12:45", 
    category: "Species Analysis",
    views: 623,
    thumbnail: "/api/placeholder/320/180"
  },
  {
    id: "VT003",
    title: "Advanced Data Analysis Techniques",
    description: "Statistical analysis and visualization of oceanographic data",
    duration: "18:30",
    category: "Data Analysis", 
    views: 412,
    thumbnail: "/api/placeholder/320/180"
  }
];

const contactInfo = {
  support: {
    email: "support@cmlre.gov.in",
    phone: "+91-832-2450450",
    hours: "Monday-Friday, 9:00 AM - 6:00 PM IST"
  },
  technical: {
    email: "tech@cmlre.gov.in", 
    phone: "+91-832-2450451",
    hours: "24/7 for critical issues"
  },
  general: {
    email: "info@cmlre.gov.in",
    address: "CMLRE, Ministry of Earth Sciences, Kochi, Kerala, India"
  }
};

export function HelpDocumentation() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Beginner": return "secondary";
      case "Intermediate": return "default";
      case "Advanced": return "destructive";
      default: return "outline";
    }
  };

  const getMethodColor = (method: string) => {
    switch (method) {
      case "GET": return "secondary";
      case "POST": return "default";
      case "PUT": return "outline";
      case "DELETE": return "destructive";
      default: return "outline";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1>Help & Documentation</h1>
          <p className="text-muted-foreground">User guides, API documentation, and platform support resources</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline">
            <MessageCircle className="h-4 w-4 mr-2" />
            Contact Support
          </Button>
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Download PDF Guide
          </Button>
        </div>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search documentation, guides, and FAQs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button>Search</Button>
          </div>
        </CardContent>
      </Card>

      {/* Quick Access */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="pt-6 text-center">
            <BookOpen className="h-8 w-8 mx-auto mb-3 text-blue-500" />
            <h3 className="font-medium mb-1">User Guides</h3>
            <p className="text-sm text-muted-foreground">Step-by-step tutorials</p>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="pt-6 text-center">
            <Code className="h-8 w-8 mx-auto mb-3 text-green-500" />
            <h3 className="font-medium mb-1">API Reference</h3>
            <p className="text-sm text-muted-foreground">Complete API documentation</p>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="pt-6 text-center">
            <Video className="h-8 w-8 mx-auto mb-3 text-purple-500" />
            <h3 className="font-medium mb-1">Video Tutorials</h3>
            <p className="text-sm text-muted-foreground">Visual learning resources</p>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardContent className="pt-6 text-center">
            <MessageCircle className="h-8 w-8 mx-auto mb-3 text-orange-500" />
            <h3 className="font-medium mb-1">Get Support</h3>
            <p className="text-sm text-muted-foreground">Contact our team</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="guides" className="space-y-4">
        <TabsList>
          <TabsTrigger value="guides">User Guides</TabsTrigger>
          <TabsTrigger value="api">API Documentation</TabsTrigger>
          <TabsTrigger value="faq">FAQ</TabsTrigger>
          <TabsTrigger value="videos">Video Tutorials</TabsTrigger>
          <TabsTrigger value="support">Support</TabsTrigger>
        </TabsList>

        <TabsContent value="guides" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>User Guides</CardTitle>
              <CardDescription>Comprehensive guides for all platform features and workflows</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {userGuides.map((guide) => (
                  <Card key={guide.id} className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardContent className="pt-6">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <h3 className="font-medium mb-1">{guide.title}</h3>
                          <p className="text-sm text-muted-foreground">{guide.description}</p>
                        </div>
                        <Badge variant={getDifficultyColor(guide.difficulty) as any}>
                          {guide.difficulty}
                        </Badge>
                      </div>
                      
                      <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {guide.readTime}
                        </span>
                        <span>Updated: {guide.updated}</span>
                        <Badge variant="outline" className="text-xs">
                          {guide.category}
                        </Badge>
                      </div>

                      <div className="space-y-1 mb-4">
                        <Label className="text-xs">Sections covered:</Label>
                        <div className="flex flex-wrap gap-1">
                          {guide.sections.map((section, index) => (
                            <Badge key={index} variant="secondary" className="text-xs">
                              {section}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <Button variant="outline" className="w-full">
                        <BookOpen className="h-4 w-4 mr-2" />
                        Read Guide
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="api" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>API Documentation</CardTitle>
              <CardDescription>Complete reference for platform APIs and endpoints</CardDescription>
            </CardHeader>
            <CardContent>
              <Alert className="mb-6">
                <Code className="h-4 w-4" />
                <AlertDescription>
                  <strong>Base URL:</strong> https://api.cmlre.gov.in/v1 • 
                  <strong>Authentication:</strong> API Key required for all endpoints
                </AlertDescription>
              </Alert>

              <div className="space-y-4">
                {apiDocumentation.map((api) => (
                  <Card key={api.id}>
                    <CardContent className="pt-6">
                      <div className="flex items-center gap-3 mb-3">
                        <Badge variant={getMethodColor(api.method) as any}>
                          {api.method}
                        </Badge>
                        <code className="bg-muted px-2 py-1 rounded text-sm font-mono">
                          {api.endpoint}
                        </code>
                      </div>
                      
                      <p className="text-sm text-muted-foreground mb-3">{api.description}</p>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label className="text-xs">Parameters:</Label>
                          <div className="space-y-1 mt-1">
                            {api.parameters.map((param, index) => (
                              <Badge key={index} variant="outline" className="text-xs mr-1">
                                {param}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <div>
                          <Label className="text-xs">Response:</Label>
                          <p className="text-sm text-muted-foreground mt-1">{api.response}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2 mt-4">
                        <Button variant="outline" size="sm">
                          <Code className="h-4 w-4 mr-2" />
                          View Examples
                        </Button>
                        <Button variant="outline" size="sm">
                          <ExternalLink className="h-4 w-4 mr-2" />
                          Try in Postman
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="faq" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Frequently Asked Questions</CardTitle>
              <CardDescription>Common questions and solutions from our user community</CardDescription>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
                  <AccordionItem key={faq.id} value={`item-${index}`}>
                    <AccordionTrigger className="text-left">
                      <div className="flex items-center gap-3">
                        <span>{faq.question}</span>
                        <Badge variant="outline" className="text-xs">
                          {faq.category}
                        </Badge>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="space-y-3">
                        <p className="text-sm">{faq.answer}</p>
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <span>Last updated: {faq.lastUpdated}</span>
                          <div className="flex items-center gap-1">
                            <Star className="h-3 w-3 fill-current" />
                            <span>{faq.helpful} found this helpful</span>
                          </div>
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="videos" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Video Tutorials</CardTitle>
              <CardDescription>Visual guides and demonstrations of platform features</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {videoTutorials.map((video) => (
                  <Card key={video.id} className="cursor-pointer hover:shadow-md transition-shadow">
                    <div className="aspect-video bg-muted rounded-t-lg flex items-center justify-center">
                      <Video className="h-12 w-12 text-muted-foreground" />
                    </div>
                    <CardContent className="pt-4">
                      <h3 className="font-medium mb-1">{video.title}</h3>
                      <p className="text-sm text-muted-foreground mb-3">{video.description}</p>
                      
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <div className="flex items-center gap-3">
                          <span>{video.duration}</span>
                          <span className="flex items-center gap-1">
                            <Users className="h-3 w-3" />
                            {video.views} views
                          </span>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {video.category}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="support" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Contact Support</CardTitle>
                <CardDescription>Get help from our technical support team</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <div className="font-medium">General Support</div>
                      <div className="text-sm text-muted-foreground">{contactInfo.support.email}</div>
                      <div className="text-xs text-muted-foreground">{contactInfo.support.hours}</div>
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <div className="font-medium">Technical Support</div>
                      <div className="text-sm text-muted-foreground">{contactInfo.technical.email}</div>
                      <div className="text-xs text-muted-foreground">{contactInfo.technical.hours}</div>
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <div className="flex items-center gap-3">
                    <MessageCircle className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <div className="font-medium">Emergency Support</div>
                      <div className="text-sm text-muted-foreground">{contactInfo.technical.phone}</div>
                      <div className="text-xs text-muted-foreground">Critical issues only</div>
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="space-y-2">
                  <Button className="w-full">
                    <Mail className="h-4 w-4 mr-2" />
                    Send Email
                  </Button>
                  <Button variant="outline" className="w-full">
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Start Live Chat
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>System Status</CardTitle>
                <CardDescription>Current platform health and service availability</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Platform Status</span>
                    <Badge variant="default" className="flex items-center gap-1">
                      <div className="h-2 w-2 bg-green-500 rounded-full"></div>
                      Operational
                    </Badge>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm">API Services</span>
                    <Badge variant="default" className="flex items-center gap-1">
                      <div className="h-2 w-2 bg-green-500 rounded-full"></div>
                      Operational
                    </Badge>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Database</span>
                    <Badge variant="default" className="flex items-center gap-1">
                      <div className="h-2 w-2 bg-green-500 rounded-full"></div>
                      Operational
                    </Badge>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm">File Storage</span>
                    <Badge variant="secondary" className="flex items-center gap-1">
                      <div className="h-2 w-2 bg-yellow-500 rounded-full"></div>
                      Maintenance
                    </Badge>
                  </div>
                </div>

                <Separator />

                <div>
                  <Label className="text-sm font-medium">Recent Updates</Label>
                  <div className="mt-2 space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Zap className="h-3 w-3 text-blue-500" />
                      <span>Enhanced species identification accuracy</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Zap className="h-3 w-3 text-green-500" />
                      <span>New oceanographic visualization tools</span>
                    </div>
                  </div>
                </div>

                <Button variant="outline" className="w-full">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  View Status Page
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}