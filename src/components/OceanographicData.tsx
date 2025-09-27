import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { Progress } from "./ui/progress";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ScatterChart, Scatter, BarChart, Bar } from "recharts";
import { Thermometer, Droplets, Waves, Wind, MapPin, Calendar, TrendingUp, Activity, Database } from "lucide-react";

// Mock oceanographic data
const temperatureData = [
  { depth: 0, temp: 28.5, salinity: 34.2, oxygen: 6.8, ph: 8.1 },
  { depth: 10, temp: 28.2, salinity: 34.3, oxygen: 6.7, ph: 8.0 },
  { depth: 25, temp: 26.8, salinity: 34.5, oxygen: 6.2, ph: 7.9 },
  { depth: 50, temp: 24.1, salinity: 34.8, oxygen: 5.8, ph: 7.8 },
  { depth: 75, temp: 21.5, salinity: 35.1, oxygen: 5.2, ph: 7.7 },
  { depth: 100, temp: 18.9, salinity: 35.3, oxygen: 4.8, ph: 7.6 },
  { depth: 150, temp: 15.2, salinity: 35.5, oxygen: 4.2, ph: 7.5 },
  { depth: 200, temp: 12.8, salinity: 35.6, oxygen: 3.8, ph: 7.4 },
];

const currentData = [
  { time: "00:00", velocity: 0.15, direction: 45 },
  { time: "06:00", velocity: 0.22, direction: 52 },
  { time: "12:00", velocity: 0.31, direction: 38 },
  { time: "18:00", velocity: 0.28, direction: 41 },
];

const stationData = [
  { id: "ST001", lat: 15.2834, lon: 73.9734, status: "Active", lastUpdate: "2024-01-15" },
  { id: "ST002", lat: 14.8567, lon: 74.1245, status: "Active", lastUpdate: "2024-01-15" },
  { id: "ST003", lat: 15.5123, lon: 73.7856, status: "Maintenance", lastUpdate: "2024-01-13" },
  { id: "ST004", lat: 14.9876, lon: 74.3421, status: "Active", lastUpdate: "2024-01-15" },
];

export function OceanographicData() {
  const [selectedStation, setSelectedStation] = useState("ST001");
  const [selectedParameter, setSelectedParameter] = useState("temperature");
  const [dateRange, setDateRange] = useState("7d");

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1>Oceanographic Data Analysis</h1>
          <p className="text-muted-foreground">Physical and chemical ocean parameter monitoring and analysis</p>
        </div>
        <div className="flex items-center gap-3">
          <Select value={selectedStation} onValueChange={setSelectedStation}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {stationData.map((station) => (
                <SelectItem key={station.id} value={station.id}>
                  {station.id}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={dateRange} onValueChange={setDateRange}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1d">1 Day</SelectItem>
              <SelectItem value="7d">7 Days</SelectItem>
              <SelectItem value="30d">30 Days</SelectItem>
              <SelectItem value="90d">90 Days</SelectItem>
            </SelectContent>
          </Select>
          <Button>
            <Database className="h-4 w-4 mr-2" />
            Export Data
          </Button>
        </div>
      </div>

      {/* Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Surface Temperature</CardTitle>
            <Thermometer className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">28.5°C</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="h-3 w-3 inline mr-1" />
              +0.3°C from yesterday
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Salinity</CardTitle>
            <Droplets className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">34.2 PSU</div>
            <p className="text-xs text-muted-foreground">
              <Activity className="h-3 w-3 inline mr-1" />
              Normal range
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Wave Height</CardTitle>
            <Waves className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1.8 m</div>
            <p className="text-xs text-muted-foreground">
              <Wind className="h-3 w-3 inline mr-1" />
              Moderate conditions
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Stations</CardTitle>
            <MapPin className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3/4</div>
            <p className="text-xs text-muted-foreground">
              <Calendar className="h-3 w-3 inline mr-1" />
              Last updated: 10 min ago
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="profiles" className="space-y-4">
        <TabsList>
          <TabsTrigger value="profiles">Vertical Profiles</TabsTrigger>
          <TabsTrigger value="timeseries">Time Series</TabsTrigger>
          <TabsTrigger value="currents">Current Analysis</TabsTrigger>
          <TabsTrigger value="stations">Station Management</TabsTrigger>
        </TabsList>

        <TabsContent value="profiles" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>Water Column Profile</CardTitle>
                  <CardDescription>Vertical distribution of oceanographic parameters</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-96">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={temperatureData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="temp" label={{ value: 'Temperature (°C)', position: 'insideBottom', offset: -10 }} />
                        <YAxis dataKey="depth" label={{ value: 'Depth (m)', angle: -90, position: 'insideLeft' }} reversed />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="temp" stroke="#8884d8" strokeWidth={2} name="Temperature" />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Parameter Selection</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>Primary Parameter</Label>
                    <Select value={selectedParameter} onValueChange={setSelectedParameter}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="temperature">Temperature</SelectItem>
                        <SelectItem value="salinity">Salinity</SelectItem>
                        <SelectItem value="oxygen">Dissolved Oxygen</SelectItem>
                        <SelectItem value="ph">pH</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <Label>Depth Range (m)</Label>
                    <div className="flex items-center space-x-2">
                      <Input placeholder="0" className="w-20" />
                      <span>to</span>
                      <Input placeholder="200" className="w-20" />
                    </div>
                  </div>

                  <Button className="w-full">Update Profile</Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Current Conditions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Temperature</span>
                    <Badge variant="secondary">28.5°C</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Salinity</span>
                    <Badge variant="secondary">34.2 PSU</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Oxygen</span>
                    <Badge variant="secondary">6.8 mg/L</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">pH</span>
                    <Badge variant="secondary">8.1</Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="timeseries" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Time Series Analysis</CardTitle>
              <CardDescription>Historical trends and patterns in oceanographic data</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-96">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={temperatureData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="depth" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="temp" stroke="#8884d8" name="Temperature" />
                    <Line type="monotone" dataKey="salinity" stroke="#82ca9d" name="Salinity" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="currents" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Current Velocity</CardTitle>
                <CardDescription>24-hour current velocity measurements</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={currentData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="time" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="velocity" fill="#8884d8" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Current Direction</CardTitle>
                <CardDescription>Current direction analysis and patterns</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <ScatterChart data={currentData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="direction" />
                      <YAxis dataKey="velocity" />
                      <Tooltip />
                      <Scatter fill="#8884d8" />
                    </ScatterChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="stations" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Monitoring Stations</CardTitle>
              <CardDescription>Status and management of oceanographic monitoring stations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {stationData.map((station) => (
                  <div key={station.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <Badge variant={station.status === "Active" ? "default" : "secondary"}>
                        {station.status}
                      </Badge>
                      <div>
                        <div className="font-medium">{station.id}</div>
                        <div className="text-sm text-muted-foreground">
                          {station.lat}°N, {station.lon}°E
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium">{station.lastUpdate}</div>
                      <div className="text-xs text-muted-foreground">Last data received</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}