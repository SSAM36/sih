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
import { Checkbox } from "./ui/checkbox";
import { Slider } from "./ui/slider";
import { Map, Layers, MapPin, Navigation, Satellite, Filter, Download, Search, Globe, Compass, Anchor } from "lucide-react";

// Mock spatial data
const monitoringStations = [
  { id: "ST001", name: "Goa Coast Station", lat: 15.2834, lon: 73.9734, type: "Oceanographic", status: "Active" },
  { id: "ST002", name: "Mangalore Bay", lat: 12.9141, lon: 74.8560, type: "Fisheries", status: "Active" },
  { id: "ST003", name: "Kochi Harbor", lat: 9.9312, lon: 76.2673, type: "Biodiversity", status: "Maintenance" },
  { id: "ST004", name: "Chennai Coast", lat: 13.0827, lon: 80.2707, type: "Oceanographic", status: "Active" },
  { id: "ST005", name: "Visakhapatnam Port", lat: 17.6868, lon: 83.2185, type: "Fisheries", status: "Active" },
];

const speciesDistribution = [
  { species: "Sardinella longiceps", locations: 23, abundance: "High", season: "Southwest Monsoon" },
  { species: "Rastrelliger kanagurta", locations: 18, abundance: "Medium", season: "Post Monsoon" },
  { species: "Decapterus russelli", locations: 15, abundance: "Medium", season: "Pre Monsoon" },
  { species: "Trichiurus lepturus", locations: 12, abundance: "Low", season: "Northeast Monsoon" },
];

const habitatTypes = [
  { type: "Coral Reefs", area: 2340, condition: "Good", threat: "Low" },
  { type: "Mangroves", area: 1890, condition: "Fair", threat: "Medium" },
  { type: "Seagrass Beds", area: 1567, condition: "Good", threat: "Low" },
  { type: "Rocky Shores", area: 3421, condition: "Excellent", threat: "Very Low" },
  { type: "Sandy Beaches", area: 4567, condition: "Fair", threat: "High" },
];

const bathymetryLayers = [
  { name: "0-50m", color: "#e3f2fd", visible: true },
  { name: "50-200m", color: "#bbdefb", visible: true },
  { name: "200-500m", color: "#90caf9", visible: true },
  { name: "500-1000m", color: "#64b5f6", visible: false },
  { name: "&gt;1000m", color: "#42a5f5", visible: false },
];

export function SpatialMapping() {
  const [selectedLayer, setSelectedLayer] = useState("bathymetry");
  const [mapView, setMapView] = useState("satellite");
  const [selectedStation, setSelectedStation] = useState<string | null>(null);
  const [opacityValue, setOpacityValue] = useState([75]);
  const [filterSpecies, setFilterSpecies] = useState("");

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1>Spatial Mapping & GIS Analysis</h1>
          <p className="text-muted-foreground">Interactive marine habitat mapping and spatial distribution analysis</p>
        </div>
        <div className="flex items-center gap-3">
          <Select value={mapView} onValueChange={setMapView}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="satellite">Satellite</SelectItem>
              <SelectItem value="bathymetry">Bathymetry</SelectItem>
              <SelectItem value="topographic">Topographic</SelectItem>
              <SelectItem value="hybrid">Hybrid</SelectItem>
            </SelectContent>
          </Select>
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Export Map
          </Button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Coverage Area</CardTitle>
            <Globe className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12,847 km²</div>
            <p className="text-xs text-muted-foreground">
              Mapped coastal regions
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Stations</CardTitle>
            <Anchor className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">42</div>
            <p className="text-xs text-muted-foreground">
              Monitoring locations
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Species Mapped</CardTitle>
            <MapPin className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">184</div>
            <p className="text-xs text-muted-foreground">
              Marine species tracked
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Data Layers</CardTitle>
            <Layers className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">23</div>
            <p className="text-xs text-muted-foreground">
              Available map layers
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Map Controls */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Layers className="h-4 w-4 mr-2" />
                Map Layers
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Base Layer</Label>
                <Select value={selectedLayer} onValueChange={setSelectedLayer}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="bathymetry">Bathymetry</SelectItem>
                    <SelectItem value="temperature">Sea Temperature</SelectItem>
                    <SelectItem value="salinity">Salinity</SelectItem>
                    <SelectItem value="currents">Ocean Currents</SelectItem>
                    <SelectItem value="chlorophyll">Chlorophyll-a</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Separator />

              <div>
                <Label className="mb-3 block">Overlay Layers</Label>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="stations" defaultChecked />
                    <Label htmlFor="stations" className="text-sm">Monitoring Stations</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="species" defaultChecked />
                    <Label htmlFor="species" className="text-sm">Species Distribution</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="habitats" />
                    <Label htmlFor="habitats" className="text-sm">Habitat Zones</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="shipping" />
                    <Label htmlFor="shipping" className="text-sm">Shipping Routes</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="protected" />
                    <Label htmlFor="protected" className="text-sm">Protected Areas</Label>
                  </div>
                </div>
              </div>

              <Separator />

              <div>
                <Label className="mb-2 block">Layer Opacity</Label>
                <Slider
                  value={opacityValue}
                  onValueChange={setOpacityValue}
                  max={100}
                  step={1}
                  className="w-full"
                />
                <div className="text-xs text-muted-foreground mt-1">
                  {opacityValue[0]}%
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Filter className="h-4 w-4 mr-2" />
                Filters
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Species Filter</Label>
                <div className="flex items-center space-x-2">
                  <Search className="h-4 w-4 text-muted-foreground" />
                  <Input 
                    placeholder="Search species..."
                    value={filterSpecies}
                    onChange={(e) => setFilterSpecies(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <Label>Depth Range (m)</Label>
                <div className="flex items-center space-x-2">
                  <Input placeholder="Min" className="w-20" />
                  <span>to</span>
                  <Input placeholder="Max" className="w-20" />
                </div>
              </div>

              <div>
                <Label>Season</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="All seasons" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Seasons</SelectItem>
                    <SelectItem value="pre-monsoon">Pre Monsoon</SelectItem>
                    <SelectItem value="sw-monsoon">SW Monsoon</SelectItem>
                    <SelectItem value="post-monsoon">Post Monsoon</SelectItem>
                    <SelectItem value="ne-monsoon">NE Monsoon</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button className="w-full">Apply Filters</Button>
            </CardContent>
          </Card>
        </div>

        {/* Main Map Area */}
        <div className="lg:col-span-3">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center">
                  <Map className="h-4 w-4 mr-2" />
                  Interactive Map
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    <Navigation className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Compass className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Satellite className="h-4 w-4" />
                  </Button>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative">
                {/* Placeholder for interactive map */}
                <div className="h-96 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg border-2 border-dashed border-blue-200 flex items-center justify-center">
                  <div className="text-center">
                    <Map className="h-16 w-16 mx-auto text-blue-400 mb-4" />
                    <h3 className="text-lg font-medium text-blue-900 mb-2">Interactive GIS Map</h3>
                    <p className="text-blue-600 mb-4">
                      Real-time marine data visualization and spatial analysis
                    </p>
                    <div className="flex items-center justify-center space-x-4 text-sm text-blue-700">
                      <div className="flex items-center">
                        <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
                        Deep Water (&gt;200m)
                      </div>
                      <div className="flex items-center">
                        <div className="w-3 h-3 bg-blue-300 rounded-full mr-2"></div>
                        Shallow Water (&lt;50m)
                      </div>
                      <div className="flex items-center">
                        <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
                        Monitoring Stations
                      </div>
                    </div>
                  </div>
                </div>

                {/* Map Legend */}
                <div className="absolute top-4 right-4 bg-white/90 p-3 rounded-lg shadow-lg">
                  <h4 className="font-medium mb-2">Bathymetry Legend</h4>
                  <div className="space-y-1">
                    {bathymetryLayers.map((layer) => (
                      <div key={layer.name} className="flex items-center text-xs">
                        <div 
                          className="w-4 h-3 mr-2 rounded" 
                          style={{ backgroundColor: layer.color }}
                        ></div>
                        <span>{layer.name}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Coordinates Display */}
                <div className="absolute bottom-4 left-4 bg-white/90 p-2 rounded shadow-lg text-xs">
                  <div>Lat: 15.2834°N</div>
                  <div>Lon: 73.9734°E</div>
                  <div>Zoom: Level 8</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Data Tables */}
      <Tabs defaultValue="stations" className="space-y-4">
        <TabsList>
          <TabsTrigger value="stations">Monitoring Stations</TabsTrigger>
          <TabsTrigger value="species">Species Distribution</TabsTrigger>
          <TabsTrigger value="habitats">Habitat Analysis</TabsTrigger>
          <TabsTrigger value="analysis">Spatial Analysis</TabsTrigger>
        </TabsList>

        <TabsContent value="stations" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Monitoring Station Network</CardTitle>
              <CardDescription>Real-time status and location of monitoring equipment</CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-64">
                <div className="space-y-2">
                  {monitoringStations.map((station) => (
                    <div 
                      key={station.id} 
                      className={`flex items-center justify-between p-3 border rounded-lg cursor-pointer transition-colors ${selectedStation === station.id ? 'bg-muted' : 'hover:bg-muted/50'}`}
                      onClick={() => setSelectedStation(station.id)}
                    >
                      <div>
                        <div className="font-medium">{station.name}</div>
                        <div className="text-sm text-muted-foreground">
                          {station.lat}°N, {station.lon}°E
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant="outline">{station.type}</Badge>
                        <Badge variant={station.status === "Active" ? "default" : "secondary"}>
                          {station.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="species" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Species Spatial Distribution</CardTitle>
              <CardDescription>Geographic distribution patterns of marine species</CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-64">
                <div className="space-y-2">
                  {speciesDistribution.map((species, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <div className="font-medium italic">{species.species}</div>
                        <div className="text-sm text-muted-foreground">
                          Peak season: {species.season}
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm">{species.locations} locations</span>
                        <Badge variant={species.abundance === "High" ? "default" : species.abundance === "Medium" ? "secondary" : "outline"}>
                          {species.abundance}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="habitats" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Marine Habitat Assessment</CardTitle>
              <CardDescription>Habitat condition and conservation status</CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-64">
                <div className="space-y-2">
                  {habitatTypes.map((habitat, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <div className="font-medium">{habitat.type}</div>
                        <div className="text-sm text-muted-foreground">
                          {habitat.area.toLocaleString()} km² mapped
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant={habitat.condition === "Excellent" ? "default" : habitat.condition === "Good" ? "secondary" : "outline"}>
                          {habitat.condition}
                        </Badge>
                        <Badge variant={habitat.threat === "Very Low" ? "default" : habitat.threat === "Low" ? "secondary" : "destructive"}>
                          {habitat.threat} threat
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analysis" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Spatial Statistics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm">Total Coverage:</span>
                  <span className="font-medium">12,847 km²</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Coastal Length:</span>
                  <span className="font-medium">3,287 km</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">EEZ Coverage:</span>
                  <span className="font-medium">78.5%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Data Points:</span>
                  <span className="font-medium">2.3M georeferenced</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Analysis Tools</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full justify-start">
                  <MapPin className="h-4 w-4 mr-2" />
                  Hotspot Analysis
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Layers className="h-4 w-4 mr-2" />
                  Overlay Analysis
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Globe className="h-4 w-4 mr-2" />
                  Spatial Interpolation
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Navigation className="h-4 w-4 mr-2" />
                  Distance Analysis
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}