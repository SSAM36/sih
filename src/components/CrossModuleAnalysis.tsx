import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Slider } from './ui/slider';
import { Switch } from './ui/switch';
import { ScrollArea } from './ui/scroll-area';
import { LineChart, Line, BarChart, Bar, ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ComposedChart, Area, AreaChart } from 'recharts';
import { dataAPI } from '../utils/supabase/client';
import { ProtectedRoute } from './AuthProvider';
import { 
  TrendingUp, 
  TrendingDown, 
  Filter, 
  RefreshCw, 
  Download, 
  Layers, 
  MapPin, 
  Calendar, 
  Thermometer, 
  Droplets, 
  Fish, 
  Dna, 
  Microscope,
  BarChart3,
  Zap
} from 'lucide-react';

interface CorrelationData {
  species: string;
  location: string;
  temperature: number;
  salinity: number;
  chlorophyll: number;
  abundance: number;
  diversityIndex: number;
  month: number;
  depth: number;
  oxygenLevel: number;
}

interface EnvironmentalFactor {
  parameter: string;
  correlation: number;
  pValue: number;
  significance: 'high' | 'medium' | 'low' | 'none';
}

const mockCorrelationData: CorrelationData[] = [
  { species: 'Sardinella longiceps', location: 'Arabian Sea', temperature: 26.5, salinity: 35.2, chlorophyll: 1.8, abundance: 1250, diversityIndex: 0.85, month: 1, depth: 25, oxygenLevel: 6.2 },
  { species: 'Sardinella longiceps', location: 'Arabian Sea', temperature: 27.1, salinity: 35.4, chlorophyll: 2.1, abundance: 1380, diversityIndex: 0.87, month: 2, depth: 28, oxygenLevel: 6.0 },
  { species: 'Sardinella longiceps', location: 'Arabian Sea', temperature: 28.2, salinity: 35.1, chlorophyll: 2.4, abundance: 1520, diversityIndex: 0.91, month: 3, depth: 22, oxygenLevel: 5.8 },
  { species: 'Rastrelliger kanagurta', location: 'Bay of Bengal', temperature: 28.8, salinity: 34.8, chlorophyll: 3.2, abundance: 2100, diversityIndex: 0.92, month: 1, depth: 35, oxygenLevel: 5.5 },
  { species: 'Rastrelliger kanagurta', location: 'Bay of Bengal', temperature: 29.5, salinity: 34.9, chlorophyll: 3.8, abundance: 2250, diversityIndex: 0.94, month: 2, depth: 40, oxygenLevel: 5.3 },
  { species: 'Decapterus russelli', location: 'Andaman Sea', temperature: 30.1, salinity: 34.7, chlorophyll: 4.1, abundance: 1800, diversityIndex: 0.78, month: 1, depth: 45, oxygenLevel: 5.4 },
];

const environmentalFactors: EnvironmentalFactor[] = [
  { parameter: 'Sea Surface Temperature', correlation: 0.75, pValue: 0.002, significance: 'high' },
  { parameter: 'Salinity', correlation: -0.42, pValue: 0.045, significance: 'medium' },
  { parameter: 'Chlorophyll-a', correlation: 0.68, pValue: 0.008, significance: 'high' },
  { parameter: 'Dissolved Oxygen', correlation: -0.55, pValue: 0.025, significance: 'medium' },
  { parameter: 'Depth', correlation: -0.33, pValue: 0.120, significance: 'low' },
  { parameter: 'Current Velocity', correlation: 0.28, pValue: 0.180, significance: 'none' },
];

export function CrossModuleAnalysis() {
  const [selectedSpecies, setSelectedSpecies] = useState<string>('all');
  const [selectedLocation, setSelectedLocation] = useState<string>('all');
  const [timeRange, setTimeRange] = useState<number[]>([1, 12]);
  const [correlationData, setCorrelationData] = useState<CorrelationData[]>(mockCorrelationData);
  const [isLoading, setIsLoading] = useState(false);
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [temperatureRange, setTemperatureRange] = useState<number[]>([20, 35]);
  const [depthRange, setDepthRange] = useState<number[]>([0, 100]);

  const filteredData = correlationData.filter(item => {
    const speciesMatch = selectedSpecies === 'all' || item.species === selectedSpecies;
    const locationMatch = selectedLocation === 'all' || item.location === selectedLocation;
    const monthMatch = item.month >= timeRange[0] && item.month <= timeRange[1];
    const tempMatch = item.temperature >= temperatureRange[0] && item.temperature <= temperatureRange[1];
    const depthMatch = item.depth >= depthRange[0] && item.depth <= depthRange[1];
    
    return speciesMatch && locationMatch && monthMatch && tempMatch && depthMatch;
  });

  const loadEnvironmentalCorrelation = async () => {
    if (selectedSpecies === 'all' || selectedLocation === 'all') return;
    
    setIsLoading(true);
    try {
      const response = await dataAPI.getEnvironmentalCorrelation(selectedSpecies, selectedLocation);
      if (response.correlationData) {
        setCorrelationData(response.correlationData.abundanceData);
      }
    } catch (error) {
      console.error('Failed to load correlation data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadEnvironmentalCorrelation();
  }, [selectedSpecies, selectedLocation]);

  const uniqueSpecies = [...new Set(correlationData.map(item => item.species))];
  const uniqueLocations = [...new Set(correlationData.map(item => item.location))];

  const getCorrelationColor = (correlation: number) => {
    const abs = Math.abs(correlation);
    if (abs >= 0.7) return 'text-red-600 bg-red-50';
    if (abs >= 0.5) return 'text-orange-600 bg-orange-50';
    if (abs >= 0.3) return 'text-yellow-600 bg-yellow-50';
    return 'text-gray-600 bg-gray-50';
  };

  const getSignificanceColor = (significance: string) => {
    switch (significance) {
      case 'high': return 'bg-green-100 text-green-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <ProtectedRoute requiredRoles={['researcher', 'data_analyst', 'taxonomist']}>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1>Cross-Module Analysis</h1>
            <p className="text-muted-foreground">
              Integrated analysis across oceanographic, biodiversity, and molecular data modules
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}>
              <Filter className="h-4 w-4 mr-2" />
              {showAdvancedFilters ? 'Hide' : 'Show'} Filters
            </Button>
            <Button variant="outline" onClick={loadEnvironmentalCorrelation} disabled={isLoading}>
              <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
            <Button>
              <Download className="h-4 w-4 mr-2" />
              Export Analysis
            </Button>
          </div>
        </div>

        {/* Filter Controls */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Layers className="h-5 w-5" />
              Analysis Parameters
            </CardTitle>
            <CardDescription>Select species, location, and environmental parameters for correlation analysis</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="species-select">Target Species</Label>
                <Select value={selectedSpecies} onValueChange={setSelectedSpecies}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select species" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Species</SelectItem>
                    {uniqueSpecies.map(species => (
                      <SelectItem key={species} value={species}>{species}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="location-select">Study Region</Label>
                <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select location" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Locations</SelectItem>
                    {uniqueLocations.map(location => (
                      <SelectItem key={location} value={location}>{location}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="time-range">Time Range (Months)</Label>
                <div className="px-3 py-2">
                  <Slider
                    value={timeRange}
                    onValueChange={setTimeRange}
                    min={1}
                    max={12}
                    step={1}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-muted-foreground mt-1">
                    <span>Month {timeRange[0]}</span>
                    <span>Month {timeRange[1]}</span>
                  </div>
                </div>
              </div>
            </div>

            {showAdvancedFilters && (
              <>
                <div className="border-t pt-4">
                  <div className="flex items-center justify-between mb-3">
                    <Label>Advanced Environmental Filters</Label>
                    <Switch
                      checked={showAdvancedFilters}
                      onCheckedChange={setShowAdvancedFilters}
                    />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label>Temperature Range (°C)</Label>
                      <div className="px-3 py-2">
                        <Slider
                          value={temperatureRange}
                          onValueChange={setTemperatureRange}
                          min={15}
                          max={35}
                          step={0.5}
                          className="w-full"
                        />
                        <div className="flex justify-between text-sm text-muted-foreground mt-1">
                          <span>{temperatureRange[0]}°C</span>
                          <span>{temperatureRange[1]}°C</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <Label>Depth Range (m)</Label>
                      <div className="px-3 py-2">
                        <Slider
                          value={depthRange}
                          onValueChange={setDepthRange}
                          min={0}
                          max={200}
                          step={5}
                          className="w-full"
                        />
                        <div className="flex justify-between text-sm text-muted-foreground mt-1">
                          <span>{depthRange[0]}m</span>
                          <span>{depthRange[1]}m</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}

            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <BarChart3 className="h-4 w-4" />
                <span>{filteredData.length} data points</span>
              </div>
              <div className="flex items-center gap-1">
                <Fish className="h-4 w-4" />
                <span>{uniqueSpecies.length} species</span>
              </div>
              <div className="flex items-center gap-1">
                <MapPin className="h-4 w-4" />
                <span>{uniqueLocations.length} locations</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="correlations" className="space-y-4">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="correlations">Environmental Correlations</TabsTrigger>
            <TabsTrigger value="temporal">Temporal Trends</TabsTrigger>
            <TabsTrigger value="spatial">Spatial Patterns</TabsTrigger>
            <TabsTrigger value="multivariate">Multivariate Analysis</TabsTrigger>
          </TabsList>

          <TabsContent value="correlations" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Environmental Correlation Matrix</CardTitle>
                  <CardDescription>Statistical relationships between abundance and environmental factors</CardDescription>
                </CardHeader>
                <CardContent>
                  <ScrollArea className="h-80">
                    <div className="space-y-3">
                      {environmentalFactors.map((factor, index) => (
                        <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                              {factor.parameter.includes('Temperature') && <Thermometer className="h-5 w-5 text-blue-600" />}
                              {factor.parameter.includes('Salinity') && <Droplets className="h-5 w-5 text-blue-600" />}
                              {factor.parameter.includes('Chlorophyll') && <Dna className="h-5 w-5 text-green-600" />}
                              {factor.parameter.includes('Oxygen') && <Zap className="h-5 w-5 text-purple-600" />}
                              {factor.parameter.includes('Depth') && <BarChart3 className="h-5 w-5 text-gray-600" />}
                              {factor.parameter.includes('Current') && <TrendingUp className="h-5 w-5 text-orange-600" />}
                            </div>
                            <div>
                              <div className="font-medium">{factor.parameter}</div>
                              <div className="text-sm text-muted-foreground">
                                p-value: {factor.pValue.toFixed(3)}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className={`px-3 py-1 rounded-full text-sm font-medium ${getCorrelationColor(factor.correlation)}`}>
                              {factor.correlation > 0 ? '+' : ''}{factor.correlation.toFixed(3)}
                            </div>
                            <Badge className={getSignificanceColor(factor.significance)}>
                              {factor.significance}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Temperature vs Abundance</CardTitle>
                  <CardDescription>Scatter plot showing species abundance correlation with temperature</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <ScatterChart data={filteredData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="temperature" label={{ value: 'Temperature (°C)', position: 'insideBottom', offset: -10 }} />
                        <YAxis dataKey="abundance" label={{ value: 'Abundance', angle: -90, position: 'insideLeft' }} />
                        <Tooltip 
                          content={({ active, payload }) => {
                            if (active && payload && payload.length) {
                              const data = payload[0].payload;
                              return (
                                <div className="bg-white p-3 border rounded-lg shadow-lg">
                                  <p className="font-medium">{data.species}</p>
                                  <p className="text-sm text-muted-foreground">{data.location}</p>
                                  <p className="text-sm">Temperature: {data.temperature}°C</p>
                                  <p className="text-sm">Abundance: {data.abundance}</p>
                                </div>
                              );
                            }
                            return null;
                          }}
                        />
                        <Scatter fill="#8884d8" />
                      </ScatterChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="temporal" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Temporal Environmental Trends</CardTitle>
                <CardDescription>Monthly variation in species abundance and environmental parameters</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={filteredData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis yAxisId="left" />
                      <YAxis yAxisId="right" orientation="right" />
                      <Tooltip />
                      <Legend />
                      <Bar yAxisId="left" dataKey="abundance" fill="#8884d8" name="Abundance" />
                      <Line yAxisId="right" type="monotone" dataKey="temperature" stroke="#ff7300" name="Temperature (°C)" />
                      <Line yAxisId="right" type="monotone" dataKey="chlorophyll" stroke="#00ff00" name="Chlorophyll (mg/m³)" />
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="spatial" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Spatial Distribution Analysis</CardTitle>
                <CardDescription>Species abundance across different marine regions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={filteredData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="location" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="abundance" fill="#82ca9d" name="Average Abundance" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="multivariate" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Biodiversity Index Analysis</CardTitle>
                <CardDescription>Relationship between environmental factors and ecosystem diversity</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={filteredData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Area type="monotone" dataKey="diversityIndex" stackId="1" stroke="#8884d8" fill="#8884d8" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </ProtectedRoute>
  );
}