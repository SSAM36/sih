import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "./ui/tabs";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { ScrollArea } from "./ui/scroll-area";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "./ui/avatar";
import { Switch } from "./ui/switch";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import {
  Users,
  UserPlus,
  Shield,
  Activity,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Edit,
  Trash2,
  Settings,
  Key,
  Clock,
} from "lucide-react";

// Mock team data
const teamMembers = [
  {
    id: "TM001",
    name: "Dr. Samarth Bhirud",
    email: "samarth.bhirud@cmlre.gov.in",
    role: "Principal Scientist",
    department: "Oceanography",
    permissions: "Administrator",
    status: "Active",
    lastActive: "2 hours ago",
    avatar: null,
    phone: "+91-832-2450450",
    location: "Kochi, Kerala",
    joinDate: "2019-03-15",
    projects: ["Arabian Sea Survey", "Monsoon Study"],
  },
  {
    id: "TM002",
    name: "Dr. Palak Soni",
    email: "palak.sonj@cmlre.gov.in",
    role: "Senior Scientist",
    department: "Marine Biology",
    permissions: "Research Scientist",
    status: "Active",
    lastActive: "1 hour ago",
    avatar: null,
    phone: "+91-832-2450451",
    location: "Kochi, Kerala",
    joinDate: "2020-07-22",
    projects: [
      "Biodiversity Mapping",
      "Species Identification",
    ],
  },
  {
    id: "TM003",
    name: "Meet Makwana",
    email: "meet.makwana@cmlre.gov.in",
    role: "Research Fellow",
    department: "Data Analytics",
    permissions: "Data Analyst",
    status: "Active",
    lastActive: "30 minutes ago",
    avatar: null,
    phone: "+91-832-2450452",
    location: "Kochi, Kerala",
    joinDate: "2021-11-10",
    projects: ["Data Platform", "ML Models"],
  },
  {
    id: "TM004",
    name: "Dr. Deepak Vishwakarma",
    email: "Deepak.vishwakarma@cmlre.gov.in",
    role: "Scientist",
    department: "Molecular Biology",
    permissions: "Research Scientist",
    status: "Away",
    lastActive: "2 days ago",
    avatar: null,
    phone: "+91-832-2450453",
    location: "Field Station",
    joinDate: "2018-02-28",
    projects: ["eDNA Analysis", "Genetic Sequencing"],
  },
  {
    id: "TM005",
    name: "Archit Varma",
    email: "archit.varma@cmlre.gov.in",
    role: "Technical Assistant",
    department: "Field Operations",
    permissions: "Observer",
    status: "Inactive",
    lastActive: "1 week ago",
    avatar: null,
    phone: "+91-832-2450454",
    location: "Mangalore, Karnataka",
    joinDate: "2022-09-05",
    projects: ["Sample Collection"],
  },
  {
    id: "TM006",
    name: "Dhruv Save",
    email: "dhruv.save@cmlre.gov.in",
    role: "Technical Assistant",
    department: "Field Operations",
    permissions: "Observer",
    status: "Inactive",
    lastActive: "2 weeks ago",
    avatar: null,
    phone: "+91-987-6543210",
    location: "Goa, India",
    joinDate: "2022-09-05",
    projects: ["Sample Collection"],
  },
];

const rolePermissions = [
  {
    role: "Administrator",
    description: "Full system access and user management",
    permissions: [
      "All Modules",
      "User Management",
      "System Settings",
      "Data Export",
      "Report Generation",
    ],
    userCount: 2,
    color: "destructive",
  },
  {
    role: "Research Scientist",
    description:
      "Full research access with data analysis capabilities",
    permissions: [
      "Data Analysis",
      "Species ID",
      "Molecular Data",
      "Report Generation",
      "Data Export",
    ],
    userCount: 8,
    color: "default",
  },
  {
    role: "Data Analyst",
    description: "Data processing and analysis focused access",
    permissions: [
      "Data Analysis",
      "Oceanographic Data",
      "Spatial Mapping",
      "Report Generation",
    ],
    userCount: 5,
    color: "secondary",
  },
  {
    role: "Observer",
    description: "Read-only access to specified modules",
    permissions: [
      "View Dashboard",
      "View Reports",
      "Basic Data Access",
    ],
    userCount: 12,
    color: "outline",
  },
];

const activityLog = [
  {
    id: "AL006",
    user: "Dr. Samarth Bhirud",
    action: "Reviewed Arabian Sea Survey data",
    timestamp: "2024-01-16 09:45",
    module: "Oceanography",
  },
  {
    id: "AL007",
    user: "Dr. Palak Soni",
    action: "Updated biodiversity mapping records",
    timestamp: "2024-01-16 10:15",
    module: "Marine Biology",
  },
  {
    id: "AL008",
    user: "Meet Makwana",
    action: "Trained machine learning model on new dataset",
    timestamp: "2024-01-16 11:00",
    module: "Data Analytics",
  },
  {
    id: "AL009",
    user: "Dr. Deepak Vishwakarma",
    action: "Uploaded new genetic sequencing results",
    timestamp: "2024-01-16 12:10",
    module: "Molecular Biology",
  },
  {
    id: "AL010",
    user: "Archit Varma",
    action: "Logged field data from Mangalore survey",
    timestamp: "2024-01-16 13:20",
    module: "Field Operations",
  },
  {
    id: "AL011",
    user: "Dhruv Save",
    action: "Recorded Goa sample collection details",
    timestamp: "2024-01-16 14:05",
    module: "Field Operations",
  },
];
const projectCollaborations = [
  {
    id: "PC001",
    name: "Arabian Sea Biodiversity Survey",
    description: "Comprehensive marine biodiversity assessment of the Arabian Sea region",
    members: 6,
    lead: "Dr. Palak Soni",
    status: "Active",
    progress: 75,
    deadline: "2024-06-30"
  },
  {
    id: "PC002",
    name: "Monsoon Impact Study", 
    description: "Oceanographic changes during monsoon seasons and climate patterns",
    members: 4,
    lead: "Dr. Samarth Bhirud", 
    status: "Active",
    progress: 45,
    deadline: "2024-12-31"
  },
  {
    id: "PC003",
    name: "eDNA Metabarcoding Project",
    description: "Environmental DNA analysis for marine species detection and monitoring",
    members: 3,
    lead: "Dr. Deepak Vishwakarma",
    status: "Planning", 
    progress: 15,
    deadline: "2024-09-30"
  },
  {
    id: "PC004",
    name: "Marine Data Platform Development",
    description: "AI-driven unified data platform for marine research and analytics",
    members: 5,
    lead: "Meet Makwana",
    status: "Active",
    progress: 85,
    deadline: "2024-04-15"
  },
  {
    id: "PC005",
    name: "Coastal Ecosystem Monitoring",
    description: "Long-term monitoring of coastal marine ecosystems and biodiversity",
    members: 4,
    lead: "Archit Varma",
    status: "Active",
    progress: 60,
    deadline: "2024-08-30"
  }
];

export function TeamManagement() {
  const [selectedMember, setSelectedMember] = useState<
    string | null
  >(null);
  const [isAddingUser, setIsAddingUser] = useState(false);

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "default";
      case "Away":
        return "secondary";
      case "Inactive":
        return "outline";
      default:
        return "outline";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1>Team Management</h1>
          <p className="text-muted-foreground">
            User access control and collaboration management
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline">
            <Settings className="h-4 w-4 mr-2" />
            Manage Roles
          </Button>
          <Dialog
            open={isAddingUser}
            onOpenChange={setIsAddingUser}
          >
            <DialogTrigger asChild>
              <Button>
                <UserPlus className="h-4 w-4 mr-2" />
                Add User
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Team Member</DialogTitle>
                <DialogDescription>
                  Create a new user account and assign
                  appropriate permissions.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>First Name</Label>
                    <Input placeholder="Enter first name" />
                  </div>
                  <div>
                    <Label>Last Name</Label>
                    <Input placeholder="Enter last name" />
                  </div>
                </div>
                <div>
                  <Label>Email Address</Label>
                  <Input
                    type="email"
                    placeholder="user@cmlre.gov.in"
                  />
                </div>
                <div>
                  <Label>Role</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select role" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="administrator">
                        Administrator
                      </SelectItem>
                      <SelectItem value="researcher">
                        Research Scientist
                      </SelectItem>
                      <SelectItem value="analyst">
                        Data Analyst
                      </SelectItem>
                      <SelectItem value="observer">
                        Observer
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Department</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="oceanography">
                        Oceanography
                      </SelectItem>
                      <SelectItem value="biology">
                        Marine Biology
                      </SelectItem>
                      <SelectItem value="molecular">
                        Molecular Biology
                      </SelectItem>
                      <SelectItem value="data">
                        Data Analytics
                      </SelectItem>
                      <SelectItem value="field">
                        Field Operations
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DialogFooter>
                <Button
                  variant="outline"
                  onClick={() => setIsAddingUser(false)}
                >
                  Cancel
                </Button>
                <Button onClick={() => setIsAddingUser(false)}>
                  Add User
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Users
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">27</div>
            <p className="text-xs text-muted-foreground">
              23 active, 4 inactive
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Active Projects
            </CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8</div>
            <p className="text-xs text-muted-foreground">
              3 completing this quarter
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Departments
            </CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5</div>
            <p className="text-xs text-muted-foreground">
              Research divisions
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Online Now
            </CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">
              Currently active users
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="members" className="space-y-4">
        <TabsList>
          <TabsTrigger value="members">
            Team Members
          </TabsTrigger>
          <TabsTrigger value="roles">
            Roles & Permissions
          </TabsTrigger>
          <TabsTrigger value="projects">
            Project Collaboration
          </TabsTrigger>
          <TabsTrigger value="activity">
            Activity Log
          </TabsTrigger>
        </TabsList>

        <TabsContent value="members" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Team Members</CardTitle>
              <CardDescription>
                Manage user accounts, roles, and access
                permissions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-96">
                <div className="space-y-3">
                  {teamMembers.map((member) => (
                    <div
                      key={member.id}
                      className="flex items-center justify-between p-4 border rounded-lg"
                    >
                      <div className="flex items-center gap-4">
                        <Avatar>
                          <AvatarImage src={member.avatar} />
                          <AvatarFallback>
                            {getInitials(member.name)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center gap-3">
                            <h3 className="font-medium">
                              {member.name}
                            </h3>
                            <Badge
                              variant={
                                getStatusColor(
                                  member.status,
                                ) as any
                              }
                            >
                              {member.status}
                            </Badge>
                            <Badge variant="outline">
                              {member.permissions}
                            </Badge>
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {member.role} • {member.department}
                          </div>
                          <div className="flex items-center gap-4 text-xs text-muted-foreground mt-1">
                            <span className="flex items-center gap-1">
                              <Mail className="h-3 w-3" />
                              {member.email}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              Last active: {member.lastActive}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Key className="h-4 w-4" />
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

        <TabsContent value="roles" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Roles & Permissions</CardTitle>
              <CardDescription>
                Configure user roles and access control policies
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {rolePermissions.map((role) => (
                  <div
                    key={role.role}
                    className="p-4 border rounded-lg"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <h3 className="font-medium">
                          {role.role}
                        </h3>
                        <Badge variant={role.color as any}>
                          {role.userCount} users
                        </Badge>
                      </div>
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">
                      {role.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {role.permissions.map((permission) => (
                        <Badge
                          key={permission}
                          variant="secondary"
                          className="text-xs"
                        >
                          {permission}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="projects" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Project Collaboration</CardTitle>
              <CardDescription>
                Manage research projects and team assignments
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {projectCollaborations.map((project) => (
                  <div
                    key={project.id}
                    className="p-4 border rounded-lg"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <h3 className="font-medium">
                          {project.name}
                        </h3>
                        <Badge
                          variant={
                            project.status === "Active"
                              ? "default"
                              : "secondary"
                          }
                        >
                          {project.status}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Users className="h-4 w-4" />
                        {project.members} members
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">
                      {project.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="text-sm">
                        <span className="text-muted-foreground">
                          Lead:{" "}
                        </span>
                        <span className="font-medium">
                          {project.lead}
                        </span>
                        <span className="text-muted-foreground ml-4">
                          Deadline:{" "}
                        </span>
                        <span>{project.deadline}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="text-sm text-muted-foreground">
                          {project.progress}%
                        </div>
                        <div className="w-20 bg-muted rounded-full h-2">
                          <div
                            className="bg-primary h-2 rounded-full"
                            style={{
                              width: `${project.progress}%`,
                            }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="activity" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Activity Log</CardTitle>
              <CardDescription>
                Recent user actions and system activities
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-96">
                <div className="space-y-3">
                  {activityLog.map((activity) => (
                    <div
                      key={activity.id}
                      className="flex items-center justify-between p-3 border rounded-lg"
                    >
                      <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className="text-xs">
                            {getInitials(activity.user)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-medium text-sm">
                            {activity.user}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {activity.action}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge
                          variant="outline"
                          className="text-xs"
                        >
                          {activity.module}
                        </Badge>
                        <div className="text-xs text-muted-foreground mt-1">
                          {activity.timestamp}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}