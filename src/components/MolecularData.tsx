import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Textarea } from "./ui/textarea";
import { Dna, Search, Upload, Download, Eye, AlertCircle, CheckCircle, Zap, FileText } from "lucide-react";

interface SequenceData {
  id: string;
  sampleId: string;
  species: string;
  gene: string;
  sequenceLength: number;
  qualityScore: number;
  status: 'processing' | 'completed' | 'failed' | 'validated';
  uploadDate: string;
  location: string;
  depth: string;
}

interface eDNASample {
  id: string;
  sampleCode: string;
  location: string;
  coordinates: string;
  collectionDate: string;
  waterDepth: string;
  temperature: number;
  salinity: number;
  speciesDetected: number;
  processingStatus: string;
  qualityIndex: number;
}

const sequenceDatabase: SequenceData[] = [
  {
    id: '1',
    sampleId: 'MLR-2024-001',
    species: 'Katsuwonus pelamis',
    gene: 'COI',
    sequenceLength: 658,
    qualityScore: 95.4,
    status: 'validated',
    uploadDate: '2024-01-10',
    location: 'Arabian Sea',
    depth: 'Surface'
  },
  {
    id: '2',
    sampleId: 'MLR-2024-002',
    species: 'Rastrelliger kanagurta',
    gene: '16S rRNA',
    sequenceLength: 542,
    qualityScore: 92.1,
    status: 'completed',
    uploadDate: '2024-01-12',
    location: 'Bay of Bengal',
    depth: '15m'
  },
  {
    id: '3',
    sampleId: 'MLR-2024-003',
    species: 'Unknown Gobiidae',
    gene: 'COI',
    sequenceLength: 487,
    qualityScore: 87.3,
    status: 'processing',
    uploadDate: '2024-01-14',
    location: 'Andaman Sea',
    depth: '45m'
  }
];

const ednaSamples: eDNASample[] = [
  {
    id: '1',
    sampleCode: 'eDNA-AS-001',
    location: 'Arabian Sea - Kochi Coast',
    coordinates: '9.9312°N, 76.2673°E',
    collectionDate: '2024-01-08',
    waterDepth: '20m',
    temperature: 28.5,
    salinity: 35.2,
    speciesDetected: 47,
    processingStatus: 'Completed',
    qualityIndex: 8.7
  },
  {
    id: '2',
    sampleCode: 'eDNA-BOB-012',
    location: 'Bay of Bengal - Chennai',
    coordinates: '13.0827°N, 80.2707°E',
    collectionDate: '2024-01-10',
    waterDepth: '35m',
    temperature: 29.1,
    salinity: 34.8,
    speciesDetected: 62,
    processingStatus: 'Processing',
    qualityIndex: 9.1
  },
  {
    id: '3',
    sampleCode: 'eDNA-LK-005',
    location: 'Lakshadweep - Minicoy',
    coordinates: '8.2833°N, 73.0333°E',
    collectionDate: '2024-01-12',
    waterDepth: '12m',
    temperature: 30.2,
    salinity: 35.5,
    speciesDetected: 34,
    processingStatus: 'Quality Check',
    qualityIndex: 8.3
  }
];

export function MolecularData() {
  const [selectedSequence, setSelectedSequence] = useState<SequenceData | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [geneFilter, setGeneFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'validated':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-blue-500" />;
      case 'processing':
        return <Zap className="h-4 w-4 text-orange-500" />;
      case 'failed':
        return <AlertCircle className="h-4 w-4 text-red-500" />;
      default:
        return <AlertCircle className="h-4 w-4 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'validated':
        return 'bg-green-100 text-green-800';
      case 'completed':
        return 'bg-blue-100 text-blue-800';
      case 'processing':
        return 'bg-orange-100 text-orange-800';
      case 'failed':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredSequences = sequenceDatabase.filter(seq => {
    const matchesSearch = seq.species.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         seq.sampleId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGene = !geneFilter || geneFilter === 'all' || seq.gene === geneFilter;
    const matchesStatus = !statusFilter || statusFilter === 'all' || seq.status === statusFilter;
    return matchesSearch && matchesGene && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Molecular & eDNA Data Management</h2>
          <p className="text-muted-foreground">Genetic sequence analysis and environmental DNA processing</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export Data
          </Button>
          <Button>
            <Upload className="mr-2 h-4 w-4" />
            Upload Sequences
          </Button>
        </div>
      </div>

      <Tabs defaultValue="sequences" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="sequences">DNA Sequences</TabsTrigger>
          <TabsTrigger value="edna">eDNA Samples</TabsTrigger>
          <TabsTrigger value="analysis">Sequence Analysis</TabsTrigger>
          <TabsTrigger value="matching">Species Matching</TabsTrigger>
        </TabsList>

        <TabsContent value="sequences" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>DNA Sequence Database</CardTitle>
              <CardDescription>Manage and analyze genetic sequence data</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      placeholder="Search by species or sample ID..."
                      className="pl-10"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                </div>
                <Select value={geneFilter} onValueChange={setGeneFilter}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Gene" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All genes</SelectItem>
                    <SelectItem value="COI">COI</SelectItem>
                    <SelectItem value="16S rRNA">16S rRNA</SelectItem>
                    <SelectItem value="12S rRNA">12S rRNA</SelectItem>
                    <SelectItem value="Cytb">Cytb</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All status</SelectItem>
                    <SelectItem value="validated">Validated</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="processing">Processing</SelectItem>
                    <SelectItem value="failed">Failed</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Sample ID</TableHead>
                    <TableHead>Species</TableHead>
                    <TableHead>Gene</TableHead>
                    <TableHead>Length</TableHead>
                    <TableHead>Quality</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredSequences.map((sequence) => (
                    <TableRow key={sequence.id}>
                      <TableCell className="font-medium">{sequence.sampleId}</TableCell>
                      <TableCell className="italic">{sequence.species}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{sequence.gene}</Badge>
                      </TableCell>
                      <TableCell>{sequence.sequenceLength} bp</TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Progress value={sequence.qualityScore} className="w-16" />
                          <span className="text-xs">{sequence.qualityScore.toFixed(1)}%</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          {getStatusIcon(sequence.status)}
                          <Badge className={getStatusColor(sequence.status)}>
                            {sequence.status}
                          </Badge>
                        </div>
                      </TableCell>
                      <TableCell>{sequence.location}</TableCell>
                      <TableCell>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="outline" size="sm" onClick={() => setSelectedSequence(sequence)}>
                              <Eye className="h-4 w-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-3xl">
                            <DialogHeader>
                              <DialogTitle>Sequence Details - {sequence.sampleId}</DialogTitle>
                              <DialogDescription>{sequence.species}</DialogDescription>
                            </DialogHeader>
                            <div className="grid grid-cols-2 gap-4">
                              <div className="space-y-3">
                                <div>
                                  <Label>Gene Target</Label>
                                  <p>{sequence.gene}</p>
                                </div>
                                <div>
                                  <Label>Sequence Length</Label>
                                  <p>{sequence.sequenceLength} base pairs</p>
                                </div>
                                <div>
                                  <Label>Quality Score</Label>
                                  <p>{sequence.qualityScore.toFixed(1)}%</p>
                                </div>
                                <div>
                                  <Label>Collection Location</Label>
                                  <p>{sequence.location} - {sequence.depth}</p>
                                </div>
                              </div>
                              <div className="space-y-3">
                                <div>
                                  <Label>Sequence Data (FASTA)</Label>
                                  <Textarea
                                    value={`>MLR-2024-001_COI_Katsuwonus_pelamis\nATGGCTTTTGTCCTCTTTGGTGCTGGCGGGGGTGCTGGCCGTCCTCTTTGGC\nTTTGGTGTTTTGGTTGCCTTGGTGCTTTTTGCCGGCGTTTTGGGCTTTGGC\nGGTGGCTTTGTCCTCTTTGGTGCTGGCGGGGGTGCTGGCCGTCCTCTTTGGC`}
                                    rows={8}
                                    readOnly
                                    className="font-mono text-xs"
                                  />
                                </div>
                                <div className="flex gap-2">
                                  <Button size="sm" variant="outline">
                                    <Download className="h-4 w-4 mr-1" />
                                    Download FASTA
                                  </Button>
                                  <Button size="sm" variant="outline">
                                    <FileText className="h-4 w-4 mr-1" />
                                    Quality Report
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="edna" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>eDNA Sample Processing</CardTitle>
                <CardDescription>Environmental DNA samples and biodiversity assessment</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {ednaSamples.map((sample) => (
                    <div key={sample.id} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h3 className="font-medium">{sample.sampleCode}</h3>
                          <p className="text-sm text-muted-foreground">{sample.location}</p>
                        </div>
                        <Badge variant={sample.processingStatus === 'Completed' ? 'default' : 'secondary'}>
                          {sample.processingStatus}
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                        <div>
                          <span className="text-muted-foreground">Collection Date:</span>
                          <p>{sample.collectionDate}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Water Depth:</span>
                          <p>{sample.waterDepth}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Temperature:</span>
                          <p>{sample.temperature}°C</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Species Detected:</span>
                          <p className="font-medium text-blue-600">{sample.speciesDetected}</p>
                        </div>
                      </div>
                      
                      <div className="mt-3">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm text-muted-foreground">Quality Index</span>
                          <span className="text-sm font-medium">{sample.qualityIndex}/10</span>
                        </div>
                        <Progress value={sample.qualityIndex * 10} />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>eDNA Processing Pipeline</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">DNA Extraction</span>
                    <Badge variant="default">Complete</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">PCR Amplification</span>
                    <Badge variant="default">Complete</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Sequencing</span>
                    <Badge variant="secondary">In Progress</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Bioinformatic Analysis</span>
                    <Badge variant="outline">Pending</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Species Identification</span>
                    <Badge variant="outline">Pending</Badge>
                  </div>
                </div>

                <div className="border-t pt-4">
                  <h4 className="font-medium mb-2">Current Batch Statistics</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Total Samples:</span>
                      <span>24</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Processed:</span>
                      <span>18</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Species Detected:</span>
                      <span>143</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Avg. Quality:</span>
                      <span>8.7/10</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="analysis" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Sequence Analysis Tools</CardTitle>
                <CardDescription>Automated bioinformatic analysis pipeline</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div>
                    <Label>Analysis Type</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select analysis" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="blast">BLAST Search</SelectItem>
                        <SelectItem value="phylogenetic">Phylogenetic Analysis</SelectItem>
                        <SelectItem value="diversity">Diversity Assessment</SelectItem>
                        <SelectItem value="metabarcoding">Metabarcoding Pipeline</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <Label>Reference Database</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select database" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="genbank">GenBank</SelectItem>
                        <SelectItem value="bold">BOLD Systems</SelectItem>
                        <SelectItem value="cmlre">CMLRE Database</SelectItem>
                        <SelectItem value="fishbase">FishBase</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <Label>Minimum Identity (%)</Label>
                    <Input type="number" placeholder="97" min="80" max="100" />
                  </div>
                  
                  <div>
                    <Label>E-value Threshold</Label>
                    <Input placeholder="1e-10" />
                  </div>
                  
                  <Button className="w-full">
                    <Zap className="mr-2 h-4 w-4" />
                    Start Analysis
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Analysis Results</CardTitle>
                <CardDescription>Recent bioinformatic analysis outcomes</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-3 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-sm">BLAST Analysis - Batch 47</span>
                      <Badge variant="default">Completed</Badge>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      <p>Sequences processed: 156</p>
                      <p>Species matches: 142 (91.0%)</p>
                      <p>Average identity: 96.4%</p>
                    </div>
                  </div>
                  
                  <div className="p-3 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-sm">Diversity Assessment - Region A</span>
                      <Badge variant="secondary">Processing</Badge>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      <p>Shannon Index: 3.7</p>
                      <p>Simpson Index: 0.85</p>
                      <p>Species richness: 68</p>
                    </div>
                  </div>
                  
                  <div className="p-3 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-sm">Phylogenetic Tree - Scombridae</span>
                      <Badge variant="outline">Queued</Badge>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      <p>Taxa included: 24</p>
                      <p>Alignment length: 658 bp</p>
                      <p>Bootstrap: 1000 replicates</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="matching" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Species Matching Results</CardTitle>
              <CardDescription>DNA-based species identification and taxonomic verification</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card>
                    <CardContent className="p-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-green-600">89.3%</div>
                        <p className="text-sm text-muted-foreground">Species Match Rate</p>
                      </div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-blue-600">247</div>
                        <p className="text-sm text-muted-foreground">Confirmed Species</p>
                      </div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-orange-600">23</div>
                        <p className="text-sm text-muted-foreground">Novel Sequences</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Sample ID</TableHead>
                      <TableHead>Best Match</TableHead>
                      <TableHead>Identity</TableHead>
                      <TableHead>Coverage</TableHead>
                      <TableHead>E-value</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell>MLR-2024-001</TableCell>
                      <TableCell className="italic">Katsuwonus pelamis</TableCell>
                      <TableCell>99.2%</TableCell>
                      <TableCell>100%</TableCell>
                      <TableCell>0.0</TableCell>
                      <TableCell><Badge variant="default">Validated</Badge></TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>MLR-2024-002</TableCell>
                      <TableCell className="italic">Rastrelliger kanagurta</TableCell>
                      <TableCell>98.7%</TableCell>
                      <TableCell>97%</TableCell>
                      <TableCell>1e-145</TableCell>
                      <TableCell><Badge variant="default">Validated</Badge></TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>MLR-2024-003</TableCell>
                      <TableCell className="italic">Gobiidae sp.</TableCell>
                      <TableCell>85.3%</TableCell>
                      <TableCell>89%</TableCell>
                      <TableCell>2e-87</TableCell>
                      <TableCell><Badge variant="secondary">Review Required</Badge></TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}