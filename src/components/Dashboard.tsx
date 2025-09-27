import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Progress } from "./ui/progress";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Slider } from "./ui/slider";
import { Switch } from "./ui/switch";
import { Label } from "./ui/label";
import { Skeleton } from "./ui/skeleton";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, ComposedChart } from "recharts";
import { Waves, Fish, Dna, Database, TrendingUp, MapPin, RefreshCw, Filter, Settings, AlertTriangle, CheckCircle, Clock } from "lucide-react";
import { useAuth } from "./AuthProvider";
import { dataAPI } from "../utils/supabase/client";

const oceanographicData = [
  { month: 'Jan', temperature: 26.5, salinity: 35.2, chlorophyll: 1.8, dissolved_oxygen: 6.2 },
  { month: 'Feb', temperature: 27.1, salinity: 35.4, chlorophyll: 2.1, dissolved_oxygen: 6.0 },
  { month: 'Mar', temperature: 28.2, salinity: 35.1, chlorophyll: 2.4, dissolved_oxygen: 5.8 },
  { month: 'Apr', temperature: 29.8, salinity: 34.9, chlorophyll: 3.2, dissolved_oxygen: 5.5 },
  { month: 'May', temperature: 30.5, salinity: 34.8, chlorophyll: 3.8, dissolved_oxygen: 5.3 },
  { month: 'Jun', temperature: 29.9, salinity: 34.7, chlorophyll: 4.1, dissolved_oxygen: 5.4 },
];

const speciesData = [
  { name: 'Tuna', abundance: 1250, diversity_index: 0.85 },
  { name: 'Mackerel', abundance: 2100, diversity_index: 0.92 },
  { name: 'Sardine', abundance: 3200, diversity_index: 0.78 },
  { name: 'Anchovy', abundance: 2800, diversity_index: 0.81 },
  { name: 'Pomfret', abundance: 950, diversity_index: 0.88 },
];

const biodiversityData = [
  { region: 'Arabian Sea', species_count: 245, endemic: 32 },
  { region: 'Bay of Bengal', species_count: 298, endemic: 41 },
  { region: 'Andaman Sea', species_count: 187, endemic: 28 },
  { region: 'Lakshadweep', species_count: 156, endemic: 19 },
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

export function Dashboard() {
  const { user } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [selectedTimeRange, setSelectedTimeRange] = useState('6months');
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [temperatureRange, setTemperatureRange] = useState([20, 35]);
  const [realTimeUpdates, setRealTimeUpdates] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  // Enhanced state for dynamic data
  const [kpiData, setKpiData] = useState({
    activeDatasets: 1247,
    speciesIdentified: 2856,
    ednaSamples: 4129,
    surveyStations: 156,
    growthRates: {
      datasets: 12,
      species: 8.2,
      samples: 15.3
    }
  });

  const [alerts, setAlerts] = useState([
    { id: 1, type: 'warning', message: 'Unusual temperature spike detected in Arabian Sea station AS-12', timestamp: '2 hours ago' },
    { id: 2, type: 'success', message: 'New species variant identified: Sardinella longiceps subspecies', timestamp: '4 hours ago' },
    { id: 3, type: 'info', message: 'Monthly data processing completed for Bay of Bengal region', timestamp: '6 hours ago' }
  ]);

  // Simulate real-time data updates
  useEffect(() => {
    if (!realTimeUpdates) return;

    const interval = setInterval(() => {
      setKpiData(prev => ({
        ...prev,
        activeDatasets: prev.activeDatasets + Math.floor(Math.random() * 3),
        ednaSamples: prev.ednaSamples + Math.floor(Math.random() * 5),
      }));
      setLastUpdated(new Date());
    }, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, [realTimeUpdates]);

  const refreshData = async () => {
    setIsLoading(true);
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // In real implementation, this would fetch from API
      setKpiData(prev => ({
        ...prev,
        activeDatasets: prev.activeDatasets + Math.floor(Math.random() * 10),
        speciesIdentified: prev.speciesIdentified + Math.floor(Math.random() * 5),
      }));
      setLastUpdated(new Date());
    } catch (error) {
      console.error('Failed to refresh data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Filter data based on selected criteria
  const filteredOceanographicData = oceanographicData.filter(item => {
    const temp = item.temperature;
    return temp >= temperatureRange[0] && temp <= temperatureRange[1];
  });

  const filteredSpeciesData = selectedRegion === 'all' 
    ? speciesData 
    : speciesData.filter(item => 
        selectedRegion === 'arabian' ? item.abundance > 1500 :
        selectedRegion === 'bengal' ? item.abundance > 2000 : 
        item.abundance > 1000
      );

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Datasets</CardTitle>
            <Database className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,247</div>
            <p className="text-xs text-muted-foreground">+12% from last month</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Species Identified</CardTitle>
            <Fish className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2,856</div>
            <p className="text-xs text-muted-foreground">+8.2% from last quarter</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">eDNA Samples</CardTitle>
            <Dna className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4,129</div>
            <p className="text-xs text-muted-foreground">+15.3% from last month</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Survey Stations</CardTitle>
            <MapPin className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">156</div>
            <p className="text-xs text-muted-foreground">Active monitoring points</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Analytics */}
      <Tabs defaultValue="oceanographic" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="oceanographic">Oceanographic Data</TabsTrigger>
          <TabsTrigger value="biodiversity">Biodiversity Metrics</TabsTrigger>
          <TabsTrigger value="molecular">Molecular Analysis</TabsTrigger>
        </TabsList>
        
        <TabsContent value="oceanographic" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Ocean Temperature & Salinity Trends</CardTitle>
                <CardDescription>Monthly averages across Indian EEZ</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={oceanographicData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis yAxisId="left" />
                    <YAxis yAxisId="right" orientation="right" />
                    <Tooltip />
                    <Legend />
                    <Line yAxisId="left" type="monotone" dataKey="temperature" stroke="#8884d8" name="Temperature (°C)" />
                    <Line yAxisId="right" type="monotone" dataKey="salinity" stroke="#82ca9d" name="Salinity (PSU)" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Chlorophyll & Dissolved Oxygen</CardTitle>
                <CardDescription>Primary productivity indicators</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={oceanographicData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis yAxisId="left" />
                    <YAxis yAxisId="right" orientation="right" />
                    <Tooltip />
                    <Legend />
                    <Line yAxisId="left" type="monotone" dataKey="chlorophyll" stroke="#ffc658" name="Chlorophyll (mg/m³)" />
                    <Line yAxisId="right" type="monotone" dataKey="dissolved_oxygen" stroke="#ff7300" name="Dissolved O₂ (mg/L)" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="biodiversity" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Fish Species Abundance</CardTitle>
                <CardDescription>Key commercial species distribution</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={speciesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="abundance" fill="#8884d8" name="Abundance (individuals)" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Regional Biodiversity</CardTitle>
                <CardDescription>Species count by marine regions</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={biodiversityData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, species_count }) => `${name}: ${species_count}`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="species_count"
                    >
                      {biodiversityData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="molecular" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>eDNA Processing Status</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Sequence Analysis</span>
                    <span className="text-sm">85%</span>
                  </div>
                  <Progress value={85} className="mt-2" />
                </div>
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Species Matching</span>
                    <span className="text-sm">92%</span>
                  </div>
                  <Progress value={92} className="mt-2" />
                </div>
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Quality Control</span>
                    <span className="text-sm">78%</span>
                  </div>
                  <Progress value={78} className="mt-2" />
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Recent Discoveries</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">New species variants</span>
                  <Badge variant="secondary">12</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Confirmed identifications</span>
                  <Badge variant="default">247</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Pending validation</span>
                  <Badge variant="outline">89</Badge>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Genetic Diversity Index</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">0.847</div>
                  <p className="text-sm text-muted-foreground mt-2">
                    High genetic diversity across sampled populations
                  </p>
                  <div className="flex items-center justify-center mt-4">
                    <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                    <span className="text-sm text-green-500">+0.023 from last assessment</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}