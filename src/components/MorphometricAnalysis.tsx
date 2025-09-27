import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Separator } from "./ui/separator";
import { ScrollArea } from "./ui/scroll-area";
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from "recharts";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Upload, Ruler, RotateCcw, ZoomIn, ZoomOut, Move, Download, Eye, Microscope, Calculator, TrendingUp } from "lucide-react";

// Mock morphometric data
const otolithMeasurements = [
  { id: "OT001", species: "Sardinella longiceps", length: 12.4, width: 8.2, area: 78.3, perimeter: 34.5, age: 3 },
  { id: "OT002", species: "Rastrelliger kanagurta", length: 15.8, width: 10.1, area: 125.6, perimeter: 42.8, age: 4 },
  { id: "OT003", species: "Decapterus russelli", length: 9.7, width: 6.3, area: 48.2, perimeter: 28.1, age: 2 },
  { id: "OT004", species: "Sardinella longiceps", length: 14.2, width: 9.1, area: 102.4, perimeter: 38.7, age: 3 },
  { id: "OT005", species: "Rastrelliger kanagurta", length: 18.3, width: 11.8, area: 168.9, perimeter: 51.2, age: 5 },
];

const fishMorphometrics = [
  { id: "FM001", species: "Sardinella longiceps", totalLength: 145, standardLength: 122, bodyDepth: 32, headLength: 28 },
  { id: "FM002", species: "Rastrelliger kanagurta", totalLength: 189, standardLength: 157, bodyDepth: 41, headLength: 35 },
  { id: "FM003", species: "Decapterus russelli", totalLength: 134, standardLength: 112, bodyDepth: 28, headLength: 26 },
];

const speciesDistribution = [
  { name: "Sardinella longiceps", value: 45, color: "#8884d8" },
  { name: "Rastrelliger kanagurta", value: 32, color: "#82ca9d" },
  { name: "Decapterus russelli", value: 23, color: "#ffc658" },
];

const ageDistribution = [
  { age: 1, count: 8 },
  { age: 2, count: 15 },
  { age: 3, count: 23 },
  { age: 4, count: 18 },
  { age: 5, count: 12 },
  { age: 6, count: 6 },
];

export function MorphometricAnalysis() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [measurementMode, setMeasurementMode] = useState(false);
  const [selectedTool, setSelectedTool] = useState("length");
  const [analysisType, setAnalysisType] = useState("otolith");
  const [processingProgress, setProcessingProgress] = useState(0);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const startAutoAnalysis = () => {
    setProcessingProgress(0);
    const interval = setInterval(() => {
      setProcessingProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1>Morphometric Analysis</h1>
          <p className="text-muted-foreground">Advanced otolith and fish morphology measurement and analysis tools</p>
        </div>
        <div className="flex items-center gap-3">
          <Select value={analysisType} onValueChange={setAnalysisType}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="otolith">Otolith Analysis</SelectItem>
              <SelectItem value="fish">Fish Morphometry</SelectItem>
              <SelectItem value="comparison">Comparative Study</SelectItem>
            </SelectContent>
          </Select>
          <Button>
            <Download className="h-4 w-4 mr-2" />
            Export Results
          </Button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Specimens</CardTitle>
            <Microscope className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">847</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="h-3 w-3 inline mr-1" />
              +12% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Species Analyzed</CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">23</div>
            <p className="text-xs text-muted-foreground">
              Across 8 families
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Accuracy</CardTitle>
            <Calculator className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">94.7%</div>
            <p className="text-xs text-muted-foreground">
              AI-assisted measurements
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Processing Time</CardTitle>
            <Ruler className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2.3s</div>
            <p className="text-xs text-muted-foreground">
              Per image analysis
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="measurement" className="space-y-4">
        <TabsList>
          <TabsTrigger value="measurement">Image Measurement</TabsTrigger>
          <TabsTrigger value="analysis">Data Analysis</TabsTrigger>
          <TabsTrigger value="comparison">Species Comparison</TabsTrigger>
          <TabsTrigger value="statistics">Statistical Analysis</TabsTrigger>
        </TabsList>

        <TabsContent value="measurement" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    Measurement Interface
                    <div className="flex items-center gap-2">
                      <Button
                        variant={measurementMode ? "default" : "outline"}
                        size="sm"
                        onClick={() => setMeasurementMode(!measurementMode)}
                      >
                        <Ruler className="h-4 w-4 mr-1" />
                        Measure
                      </Button>
                      <Button variant="outline" size="sm">
                        <ZoomIn className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <ZoomOut className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <RotateCcw className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center">
                    {selectedImage ? (
                      <div className="relative">
                        <ImageWithFallback
                          src={selectedImage}
                          alt="Specimen for analysis"
                          className="max-w-full max-h-96 mx-auto rounded-lg"
                        />
                        {measurementMode && (
                          <div className="absolute inset-0 bg-black/10 rounded-lg flex items-center justify-center">
                            <Badge variant="secondary">Click to start measurement</Badge>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div>
                        <Upload className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4" />
                        <h3 className="text-lg font-medium mb-2">Upload Specimen Image</h3>
                        <p className="text-muted-foreground mb-4">
                          Upload otolith or fish images for morphometric analysis
                        </p>
                        <Input
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="max-w-sm mx-auto"
                        />
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Measurement Tools</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>Tool Selection</Label>
                    <Select value={selectedTool} onValueChange={setSelectedTool}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="length">Length Measurement</SelectItem>
                        <SelectItem value="width">Width Measurement</SelectItem>
                        <SelectItem value="area">Area Calculation</SelectItem>
                        <SelectItem value="perimeter">Perimeter Measurement</SelectItem>
                        <SelectItem value="angle">Angle Measurement</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Scale Reference (mm)</Label>
                    <Input placeholder="Enter scale bar length" />
                  </div>

                  <Separator />

                  <div>
                    <Label>Auto-Analysis</Label>
                    <div className="space-y-2">
                      <Button onClick={startAutoAnalysis} className="w-full">
                        <Calculator className="h-4 w-4 mr-2" />
                        Start AI Analysis
                      </Button>
                      {processingProgress > 0 && (
                        <div className="space-y-1">
                          <Progress value={processingProgress} />
                          <p className="text-xs text-center text-muted-foreground">
                            Processing: {processingProgress}%
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Current Measurements</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">Length:</span>
                    <Badge variant="outline">12.4 mm</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Width:</span>
                    <Badge variant="outline">8.2 mm</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Area:</span>
                    <Badge variant="outline">78.3 mm²</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Perimeter:</span>
                    <Badge variant="outline">34.5 mm</Badge>
                  </div>
                  <Separator />
                  <div className="flex justify-between">
                    <span className="text-sm font-medium">Est. Age:</span>
                    <Badge>3 years</Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="analysis" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Length-Age Relationship</CardTitle>
                <CardDescription>Otolith length vs estimated age correlation</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <ScatterChart data={otolithMeasurements}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="length" label={{ value: 'Length (mm)', position: 'insideBottom', offset: -10 }} />
                      <YAxis dataKey="age" label={{ value: 'Age (years)', angle: -90, position: 'insideLeft' }} />
                      <Tooltip />
                      <Scatter fill="#8884d8" />
                    </ScatterChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Age Distribution</CardTitle>
                <CardDescription>Population age structure analysis</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={ageDistribution}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="age" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="count" fill="#82ca9d" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Measurement Database</CardTitle>
              <CardDescription>All morphometric measurements and calculations</CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-64">
                <div className="space-y-2">
                  {otolithMeasurements.map((measurement) => (
                    <div key={measurement.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <div className="font-medium">{measurement.id}</div>
                        <div className="text-sm text-muted-foreground italic">{measurement.species}</div>
                      </div>
                      <div className="flex items-center space-x-4 text-sm">
                        <span>L: {measurement.length}mm</span>
                        <span>W: {measurement.width}mm</span>
                        <span>Area: {measurement.area}mm²</span>
                        <Badge variant="secondary">{measurement.age}y</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="comparison" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Species Distribution</CardTitle>
                <CardDescription>Morphometric analysis by species</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={speciesDistribution}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        label
                      >
                        {speciesDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Morphometric Ratios</CardTitle>
                <CardDescription>Species-specific shape analysis</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <ScatterChart data={otolithMeasurements}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="length" />
                      <YAxis dataKey="width" />
                      <Tooltip />
                      <Scatter fill="#ffc658" />
                    </ScatterChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="statistics" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Summary Statistics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm">Mean Length:</span>
                  <span className="font-medium">14.08 mm</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Std. Deviation:</span>
                  <span className="font-medium">3.24 mm</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Range:</span>
                  <span className="font-medium">9.7 - 18.3 mm</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Sample Size:</span>
                  <span className="font-medium">n = 847</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Correlation Analysis</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm">Length-Age:</span>
                  <Badge variant="default">r = 0.89</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Length-Width:</span>
                  <Badge variant="default">r = 0.92</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Area-Perimeter:</span>
                  <Badge variant="default">r = 0.96</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">P-value:</span>
                  <Badge variant="secondary">&lt; 0.001</Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Model Performance</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm">Accuracy:</span>
                  <Badge variant="default">94.7%</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Precision:</span>
                  <Badge variant="default">93.2%</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Recall:</span>
                  <Badge variant="default">95.8%</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">F1-Score:</span>
                  <Badge variant="default">94.5%</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}