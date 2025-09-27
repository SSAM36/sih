import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Separator } from './ui/separator';
import { useAuth } from './AuthProvider';
import { dataAPI } from '../utils/supabase/client';
import { toast } from 'sonner@2.0.3';
import { User, Mail, Briefcase, MapPin, Calendar, Edit2, Save, X } from 'lucide-react';

interface UserProfileData {
  name: string;
  email: string;
  role: string;
  institution: string;
  department: string;
  location: string;
  bio: string;
  expertise: string[];
  researchInterests: string[];
  publications: number;
  projectsCompleted: number;
  datasetsContributed: number;
}

export function UserProfile() {
  const { user, signOut } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [profileData, setProfileData] = useState<UserProfileData>({
    name: user?.name || '',
    email: user?.email || '',
    role: user?.role || 'researcher',
    institution: '',
    department: '',
    location: '',
    bio: '',
    expertise: [],
    researchInterests: [],
    publications: 0,
    projectsCompleted: 0,
    datasetsContributed: 0,
  });

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const response = await dataAPI.getUserProfile();
      if (response.profile) {
        setProfileData(prev => ({ ...prev, ...response.profile }));
      }
    } catch (error) {
      console.error('Failed to load profile:', error);
    }
  };

  const handleSave = async () => {
    try {
      setLoading(true);
      await dataAPI.updateUserProfile(profileData);
      setIsEditing(false);
      toast.success('Profile updated successfully');
    } catch (error: any) {
      toast.error(error.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    loadProfile(); // Reset to original data
  };

  const handleInputChange = (field: keyof UserProfileData, value: any) => {
    setProfileData(prev => ({ ...prev, [field]: value }));
  };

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

  const getRoleDisplayName = (role: string) => {
    const names: Record<string, string> = {
      researcher: 'Marine Researcher',
      taxonomist: 'Taxonomist',
      data_analyst: 'Data Analyst',
      policy_maker: 'Policy Maker',
      field_scientist: 'Field Scientist',
      lab_technician: 'Lab Technician',
    };
    return names[role] || role;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1>User Profile</h1>
          <p className="text-muted-foreground">Manage your account information and research profile</p>
        </div>
        <div className="flex items-center gap-3">
          {!isEditing ? (
            <Button onClick={() => setIsEditing(true)}>
              <Edit2 className="h-4 w-4 mr-2" />
              Edit Profile
            </Button>
          ) : (
            <>
              <Button variant="outline" onClick={handleCancel}>
                <X className="h-4 w-4 mr-2" />
                Cancel
              </Button>
              <Button onClick={handleSave} disabled={loading}>
                <Save className="h-4 w-4 mr-2" />
                {loading ? 'Saving...' : 'Save Changes'}
              </Button>
            </>
          )}
          <Button variant="destructive" onClick={signOut}>
            Sign Out
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Overview */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader className="text-center">
              <div className="flex justify-center mb-4">
                <Avatar className="h-24 w-24">
                  <AvatarFallback className="text-2xl">
                    {profileData.name ? profileData.name.split(' ').map(n => n[0]).join('').toUpperCase() : 'U'}
                  </AvatarFallback>
                </Avatar>
              </div>
              <CardTitle>{profileData.name || 'User Name'}</CardTitle>
              <CardDescription className="flex items-center justify-center gap-2">
                <Mail className="h-4 w-4" />
                {profileData.email}
              </CardDescription>
              <div className="flex justify-center">
                <Badge className={getRoleColor(profileData.role)}>
                  {getRoleDisplayName(profileData.role)}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-blue-600">{profileData.publications}</div>
                  <div className="text-xs text-muted-foreground">Publications</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-green-600">{profileData.projectsCompleted}</div>
                  <div className="text-xs text-muted-foreground">Projects</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-purple-600">{profileData.datasetsContributed}</div>
                  <div className="text-xs text-muted-foreground">Datasets</div>
                </div>
              </div>
              
              <Separator />
              
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Briefcase className="h-4 w-4 text-muted-foreground" />
                  <span>{profileData.institution || 'No institution specified'}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span>{profileData.location || 'No location specified'}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span>Member since {new Date().getFullYear()}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Profile Details */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
              <CardDescription>Basic details about your profile and contact information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Full Name</Label>
                  {isEditing ? (
                    <Input
                      id="name"
                      value={profileData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                    />
                  ) : (
                    <div className="flex items-center gap-2 py-2">
                      <User className="h-4 w-4 text-muted-foreground" />
                      <span>{profileData.name || 'Not specified'}</span>
                    </div>
                  )}
                </div>
                
                <div>
                  <Label htmlFor="role">Role</Label>
                  {isEditing ? (
                    <Select value={profileData.role} onValueChange={(value) => handleInputChange('role', value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="researcher">Marine Researcher</SelectItem>
                        <SelectItem value="taxonomist">Taxonomist</SelectItem>
                        <SelectItem value="data_analyst">Data Analyst</SelectItem>
                        <SelectItem value="policy_maker">Policy Maker</SelectItem>
                        <SelectItem value="field_scientist">Field Scientist</SelectItem>
                        <SelectItem value="lab_technician">Lab Technician</SelectItem>
                      </SelectContent>
                    </Select>
                  ) : (
                    <div className="py-2">
                      <Badge className={getRoleColor(profileData.role)}>
                        {getRoleDisplayName(profileData.role)}
                      </Badge>
                    </div>
                  )}
                </div>

                <div>
                  <Label htmlFor="institution">Institution</Label>
                  {isEditing ? (
                    <Input
                      id="institution"
                      value={profileData.institution}
                      onChange={(e) => handleInputChange('institution', e.target.value)}
                      placeholder="e.g., CMLRE, KOCHI"
                    />
                  ) : (
                    <div className="py-2">
                      <span>{profileData.institution || 'Not specified'}</span>
                    </div>
                  )}
                </div>

                <div>
                  <Label htmlFor="department">Department</Label>
                  {isEditing ? (
                    <Input
                      id="department"
                      value={profileData.department}
                      onChange={(e) => handleInputChange('department', e.target.value)}
                      placeholder="e.g., Marine Biology"
                    />
                  ) : (
                    <div className="py-2">
                      <span>{profileData.department || 'Not specified'}</span>
                    </div>
                  )}
                </div>

                <div className="md:col-span-2">
                  <Label htmlFor="location">Location</Label>
                  {isEditing ? (
                    <Input
                      id="location"
                      value={profileData.location}
                      onChange={(e) => handleInputChange('location', e.target.value)}
                      placeholder="e.g., Kochi, Kerala, India"
                    />
                  ) : (
                    <div className="py-2">
                      <span>{profileData.location || 'Not specified'}</span>
                    </div>
                  )}
                </div>

                <div className="md:col-span-2">
                  <Label htmlFor="bio">Biography</Label>
                  {isEditing ? (
                    <Textarea
                      id="bio"
                      value={profileData.bio}
                      onChange={(e) => handleInputChange('bio', e.target.value)}
                      placeholder="Tell us about your research background and interests..."
                      rows={4}
                    />
                  ) : (
                    <div className="py-2">
                      <p className="text-sm leading-relaxed">
                        {profileData.bio || 'No biography provided'}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Research Profile</CardTitle>
              <CardDescription>Your areas of expertise and research interests</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Areas of Expertise</Label>
                <div className="py-2">
                  {profileData.expertise.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {profileData.expertise.map((skill, index) => (
                        <Badge key={index} variant="secondary">{skill}</Badge>
                      ))}
                    </div>
                  ) : (
                    <span className="text-muted-foreground">No expertise areas specified</span>
                  )}
                </div>
                {isEditing && (
                  <Input
                    placeholder="Add expertise (comma-separated)"
                    onBlur={(e) => {
                      if (e.target.value) {
                        const skills = e.target.value.split(',').map(s => s.trim()).filter(s => s);
                        handleInputChange('expertise', skills);
                        e.target.value = '';
                      }
                    }}
                  />
                )}
              </div>

              <div>
                <Label>Research Interests</Label>
                <div className="py-2">
                  {profileData.researchInterests.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {profileData.researchInterests.map((interest, index) => (
                        <Badge key={index} variant="outline">{interest}</Badge>
                      ))}
                    </div>
                  ) : (
                    <span className="text-muted-foreground">No research interests specified</span>
                  )}
                </div>
                {isEditing && (
                  <Input
                    placeholder="Add research interests (comma-separated)"
                    onBlur={(e) => {
                      if (e.target.value) {
                        const interests = e.target.value.split(',').map(s => s.trim()).filter(s => s);
                        handleInputChange('researchInterests', interests);
                        e.target.value = '';
                      }
                    }}
                  />
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}