import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Search, Camera, Upload, Eye, Database, FileImage, Microscope, Zap } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface Species {
  id: string;
  scientificName: string;
  commonName: string;
  family: string;
  confidence: number;
  habitat: string;
  status: string;
  imageUrl: string;
  characteristics: string[];
}

interface OtolithData {
  id: string;
  species: string;
  length: number;
  width: number;
  area: number;
  perimeter: number;
  circularity: number;
  aspectRatio: number;
}

const sampleSpecies: Species[] = [
  {
    id: '1',
    scientificName: 'Katsuwonus pelamis',
    commonName: 'Skipjack Tuna',
    family: 'Scombridae',
    confidence: 96.4,
    habitat: 'Pelagic, tropical waters',
    status: 'Commercially Important',
    imageUrl: 'https://images.unsplash.com/photo-1544943910-4c1dc44aab44?w=300&h=200&fit=crop',
    characteristics: ['Streamlined body', 'Dark blue back', 'Silver belly', 'Horizontal stripes']
  },
  {
    id: '2',
    scientificName: 'Rastrelliger kanagurta',
    commonName: 'Indian Mackerel',
    family: 'Scombridae',
    confidence: 94.7,
    habitat: 'Coastal, schooling fish',
    status: 'High Commercial Value',
    imageUrl: 'https://images.unsplash.com/photo-1535976472-9e88e6e0e7be?w=300&h=200&fit=crop',
    characteristics: ['Torpedo-shaped', 'Green-blue back', 'Vertical wavy lines', 'Forked tail']
  },
  {
    id: '3',
    scientificName: 'Sardinella longiceps',
    commonName: 'Indian Oil Sardine',
    family: 'Clupeidae',
    confidence: 91.2,
    habitat: 'Coastal waters, surface schools',
    status: 'Major Fishery Resource',
    imageUrl: 'https://images.unsplash.com/photo-1574781330855-d0db6cc7a7fc?w=300&h=200&fit=crop',
    characteristics: ['Compressed body', 'Golden spots', 'Single dorsal fin', 'Small scales']
  }
];

const otolithSamples: OtolithData[] = [
  { id: '1', species: 'Katsuwonus pelamis', length: 12.5, width: 8.2, area: 78.6, perimeter: 34.2, circularity: 0.73, aspectRatio: 1.52 },
  { id: '2', species: 'Rastrelliger kanagurta', length: 9.8, width: 6.1, area: 45.3, perimeter: 28.7, circularity: 0.69, aspectRatio: 1.61 },
  { id: '3', species: 'Sardinella longiceps', length: 7.2, width: 4.8, area: 28.9, perimeter: 22.1, circularity: 0.74, aspectRatio: 1.50 },
];

export function SpeciesIdentification() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFamily, setSelectedFamily] = useState('');
  const [identificationResults, setIdentificationResults] = useState<Species[]>(sampleSpecies);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [selectedSpecies, setSelectedSpecies] = useState<Species | null>(null);

  const handleImageUpload = () => {
    setIsAnalyzing(true);
    // Simulate AI analysis
    setTimeout(() => {
      setIsAnalyzing(false);
      setIdentificationResults(sampleSpecies);
    }, 3000);
  };

  const filteredSpecies = identificationResults.filter(species => {
    const matchesSearch = species.scientificName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         species.commonName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFamily = !selectedFamily || selectedFamily === 'all' || species.family === selectedFamily;
    return matchesSearch && matchesFamily;
  });

  const uniqueFamilies = Array.from(new Set(sampleSpecies.map(s => s.family)));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Species Identification & Taxonomy</h2>
          <p className="text-muted-foreground">AI-powered fish identification and morphometric analysis</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Database className="mr-2 h-4 w-4" />
            Species Database
          </Button>
          <Button>
            <Camera className="mr-2 h-4 w-4" />
            Live Capture
          </Button>
        </div>
      </div>

      <Tabs defaultValue="identification" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="identification">Image Identification</TabsTrigger>
          <TabsTrigger value="morphometrics">Otolith Analysis</TabsTrigger>
          <TabsTrigger value="database">Species Database</TabsTrigger>
        </TabsList>

        <TabsContent value="identification" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-1">
              <CardHeader>
                <CardTitle>Upload Image</CardTitle>
                <CardDescription>Upload fish images for AI-powered identification</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <Upload className="mx-auto h-12 w-12 text-gray-400" />
                  <div className="mt-4">
                    <Button onClick={handleImageUpload} disabled={isAnalyzing}>
                      {isAnalyzing ? 'Analyzing...' : 'Upload Image'}
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">
                    Supported formats: JPG, PNG, TIFF
                  </p>
                </div>

                {isAnalyzing && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">AI Analysis Progress</span>
                      <span className="text-sm">Processing...</span>
                    </div>
                    <Progress value={75} />
                    <p className="text-xs text-muted-foreground">
                      Analyzing morphological features and comparing with species database...
                    </p>
                  </div>
                )}

                <div className="space-y-2">
                  <Label>Analysis Options</Label>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <input type="checkbox" id="morphological" defaultChecked />
                      <label htmlFor="morphological" className="text-sm">Morphological analysis</label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <input type="checkbox" id="coloration" defaultChecked />
                      <label htmlFor="coloration" className="text-sm">Coloration patterns</label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <input type="checkbox" id="fins" defaultChecked />
                      <label htmlFor="fins" className="text-sm">Fin structure</label>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Identification Results</CardTitle>
                <CardDescription>AI-generated species matches ranked by confidence</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {filteredSpecies.map((species) => (
                    <div key={species.id} className="flex items-center space-x-4 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
                      <ImageWithFallback
                        src={species.imageUrl}
                        alt={species.commonName}
                        className="w-20 h-16 object-cover rounded"
                      />
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h3 className="font-medium">{species.scientificName}</h3>
                          <Badge variant={species.confidence > 95 ? "default" : species.confidence > 90 ? "secondary" : "outline"}>
                            {species.confidence.toFixed(1)}% match
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{species.commonName} • {species.family}</p>
                        <p className="text-xs text-muted-foreground">{species.habitat}</p>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {species.characteristics.slice(0, 3).map((char, idx) => (
                            <Badge key={idx} variant="outline" className="text-xs">
                              {char}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline" size="sm" onClick={() => setSelectedSpecies(species)}>
                            <Eye className="h-4 w-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl">
                          <DialogHeader>
                            <DialogTitle>{species.scientificName}</DialogTitle>
                            <DialogDescription>{species.commonName}</DialogDescription>
                          </DialogHeader>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <ImageWithFallback
                              src={species.imageUrl}
                              alt={species.commonName}
                              className="w-full h-48 object-cover rounded"
                            />
                            <div className="space-y-3">
                              <div>
                                <Label>Family</Label>
                                <p>{species.family}</p>
                              </div>
                              <div>
                                <Label>Habitat</Label>
                                <p>{species.habitat}</p>
                              </div>
                              <div>
                                <Label>Conservation Status</Label>
                                <p>{species.status}</p>
                              </div>
                              <div>
                                <Label>Key Characteristics</Label>
                                <div className="flex flex-wrap gap-1 mt-1">
                                  {species.characteristics.map((char, idx) => (
                                    <Badge key={idx} variant="outline" className="text-xs">
                                      {char}
                                    </Badge>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="morphometrics" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Otolith Analysis</CardTitle>
                <CardDescription>Automated morphometric measurements and shape analysis</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <Microscope className="mx-auto h-12 w-12 text-gray-400" />
                  <div className="mt-4">
                    <Button>
                      <FileImage className="mr-2 h-4 w-4" />
                      Upload Otolith Image
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">
                    High-resolution microscopy images preferred
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Scale (µm/pixel)</Label>
                    <Input type="number" placeholder="0.1" step="0.01" />
                  </div>
                  <div>
                    <Label>Image Quality</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="high">High (&gt;300 DPI)</SelectItem>
                        <SelectItem value="medium">Medium (150-300 DPI)</SelectItem>
                        <SelectItem value="low">Low (&lt;150 DPI)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Button className="w-full">
                  <Zap className="mr-2 h-4 w-4" />
                  Start Automated Analysis
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Morphometric Database</CardTitle>
                <CardDescription>Recent otolith measurements and species correlations</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {otolithSamples.map((sample) => (
                    <div key={sample.id} className="p-3 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-sm">{sample.species}</span>
                        <Badge variant="outline">Validated</Badge>
                      </div>
                      <div className="grid grid-cols-3 gap-2 text-xs">
                        <div>
                          <span className="text-muted-foreground">Length:</span>
                          <span className="ml-1">{sample.length}mm</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Width:</span>
                          <span className="ml-1">{sample.width}mm</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Area:</span>
                          <span className="ml-1">{sample.area}mm²</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Circularity:</span>
                          <span className="ml-1">{sample.circularity}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Aspect Ratio:</span>
                          <span className="ml-1">{sample.aspectRatio}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Perimeter:</span>
                          <span className="ml-1">{sample.perimeter}mm</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="database" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Species Database</CardTitle>
              <CardDescription>Browse and search the comprehensive marine species database</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      placeholder="Search by scientific or common name..."
                      className="pl-10"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                </div>
                <Select value={selectedFamily} onValueChange={setSelectedFamily}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Filter by family" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All families</SelectItem>
                    {uniqueFamilies.map(family => (
                      <SelectItem key={family} value={family}>{family}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredSpecies.map((species) => (
                  <Card key={species.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <ImageWithFallback
                        src={species.imageUrl}
                        alt={species.commonName}
                        className="w-full h-32 object-cover rounded mb-3"
                      />
                      <h3 className="font-medium text-sm mb-1">{species.scientificName}</h3>
                      <p className="text-xs text-muted-foreground mb-2">{species.commonName}</p>
                      <div className="flex items-center justify-between">
                        <Badge variant="secondary" className="text-xs">{species.family}</Badge>
                        <Button variant="outline" size="sm">
                          View Details
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}