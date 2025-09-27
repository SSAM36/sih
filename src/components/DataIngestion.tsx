import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Alert, AlertDescription } from "./ui/alert";
import { Separator } from "./ui/separator";
import { Upload, CheckCircle, Clock, AlertCircle, Database, FileText, Dna, X, Download, Eye, Info, MapPin, Calendar } from "lucide-react";
import { toast } from "sonner@2.0.3";
import { dataAPI } from "../utils/supabase/client";
import { useAuth } from "./AuthProvider";

interface UploadedFile {
  id: string;
  name: string;
  type: string;
  size: string;
  status: 'uploading' | 'processing' | 'completed' | 'error';
  progress: number;
  timestamp: string;
}

export function DataIngestion() {
  const { user } = useAuth();
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [formData, setFormData] = useState({
    dataType: '',
    location: '',
    surveyDate: '',
    methodology: '',
    notes: '',
    principalInvestigator: user?.name || '',
    institution: '',
    projectCode: '',
    fundingAgency: 'Ministry of Earth Sciences',
    dataLicense: 'cc-by',
    qualityLevel: 'raw',
    keywords: '',
    description: '',
    latitude: '',
    longitude: '',
    depth: '',
    samplingMethod: '',
    equipment: '',
    preservationMethod: ''
  });

  const [metadataErrors, setMetadataErrors] = useState<string[]>([]);

  useEffect(() => {
    loadExistingDatasets();
  }, []);

  const loadExistingDatasets = async () => {
    try {
      const response = await dataAPI.getDatasets();
      if (response.datasets) {
        const datasets = response.datasets.map((dataset: any) => ({
          id: dataset.id,
          name: dataset.fileName || dataset.name || 'Unknown file',
          type: dataset.dataType || 'Unknown',
          size: dataset.fileSize || 'Unknown size',
          status: dataset.status || 'completed',
          progress: 100,
          timestamp: new Date(dataset.createdAt).toLocaleString()
        }));
        setUploadedFiles(datasets);
      }
    } catch (error) {
      console.error('Failed to load datasets:', error);
    }
  };

  const validateMetadata = () => {
    const errors: string[] = [];
    
    if (!formData.dataType) errors.push('Data type is required');
    if (!formData.location) errors.push('Survey location is required');
    if (!formData.surveyDate) errors.push('Survey date is required');
    if (!formData.principalInvestigator) errors.push('Principal investigator is required');
    if (!formData.description) errors.push('Dataset description is required');
    
    // Validate coordinates if provided
    if (formData.latitude && (isNaN(Number(formData.latitude)) || Math.abs(Number(formData.latitude)) > 90)) {
      errors.push('Invalid latitude (must be between -90 and 90)');
    }
    if (formData.longitude && (isNaN(Number(formData.longitude)) || Math.abs(Number(formData.longitude)) > 180)) {
      errors.push('Invalid longitude (must be between -180 and 180)');
    }

    setMetadataErrors(errors);
    return errors.length === 0;
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    if (!validateMetadata()) {
      toast.error('Please fix metadata errors before uploading files');
      return;
    }

    setIsUploading(true);

    try {
      for (const file of Array.from(files)) {
        const newFile: UploadedFile = {
          id: Math.random().toString(36).substr(2, 9),
          name: file.name,
          type: formData.dataType || 'Unknown',
          size: `${(file.size / 1024 / 1024).toFixed(1)} MB`,
          status: 'uploading',
          progress: 0,
          timestamp: new Date().toLocaleString()
        };
        
        setUploadedFiles(prev => [...prev, newFile]);

        try {
          // Upload file to Supabase storage
          const uploadResponse = await dataAPI.uploadFile(file, formData.dataType.toLowerCase());
          
          // Create dataset record with metadata
          const datasetData = {
            fileName: file.name,
            fileSize: `${(file.size / 1024 / 1024).toFixed(1)} MB`,
            filePath: uploadResponse.filePath,
            dataType: formData.dataType,
            location: formData.location,
            surveyDate: formData.surveyDate,
            methodology: formData.methodology,
            notes: formData.notes,
            principalInvestigator: formData.principalInvestigator,
            institution: formData.institution,
            projectCode: formData.projectCode,
            fundingAgency: formData.fundingAgency,
            dataLicense: formData.dataLicense,
            qualityLevel: formData.qualityLevel,
            keywords: formData.keywords.split(',').map(k => k.trim()).filter(k => k),
            description: formData.description,
            coordinates: formData.latitude && formData.longitude ? {
              latitude: Number(formData.latitude),
              longitude: Number(formData.longitude)
            } : null,
            depth: formData.depth ? Number(formData.depth) : null,
            samplingMethod: formData.samplingMethod,
            equipment: formData.equipment,
            preservationMethod: formData.preservationMethod
          };

          await dataAPI.uploadDataset(datasetData);

          setUploadedFiles(prev => 
            prev.map(f => 
              f.id === newFile.id 
                ? { ...f, status: 'completed', progress: 100 }
                : f
            )
          );

          toast.success(`File ${file.name} uploaded successfully`);
        } catch (error: any) {
          setUploadedFiles(prev => 
            prev.map(f => 
              f.id === newFile.id 
                ? { ...f, status: 'error', progress: 0 }
                : f
            )
          );
          toast.error(`Failed to upload ${file.name}: ${error.message}`);
        }
      }
    } finally {
      setIsUploading(false);
      // Reset form after successful upload
      setFormData(prev => ({
        ...prev,
        notes: '',
        description: '',
        keywords: '',
        latitude: '',
        longitude: '',
        depth: '',
        samplingMethod: '',
        equipment: '',
        preservationMethod: ''
      }));
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'processing':
        return <Clock className="h-4 w-4 text-blue-500" />;
      case 'uploading':
        return <Upload className="h-4 w-4 text-orange-500" />;
      case 'error':
        return <AlertCircle className="h-4 w-4 text-red-500" />;
      default:
        return <Clock className="h-4 w-4 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'processing':
        return 'bg-blue-100 text-blue-800';
      case 'uploading':
        return 'bg-orange-100 text-orange-800';
      case 'error':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Data Ingestion & Management</h2>
          <p className="text-muted-foreground">Upload and process marine research datasets</p>
        </div>
        <Button>
          <Database className="mr-2 h-4 w-4" />
          Bulk Import
        </Button>
      </div>

      <Tabs defaultValue="upload" className="space-y-4">
        <TabsList>
          <TabsTrigger value="upload">Upload Data</TabsTrigger>
          <TabsTrigger value="metadata">Metadata Entry</TabsTrigger>
          <TabsTrigger value="validation">Data Validation</TabsTrigger>
        </TabsList>

        <TabsContent value="upload" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Upload New Dataset</CardTitle>
                <CardDescription>
                  Upload oceanographic, fisheries, or molecular biology data
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="dataType">Data Type</Label>
                    <Select value={formData.dataType} onValueChange={(value) => setFormData({...formData, dataType: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="oceanographic">Oceanographic</SelectItem>
                        <SelectItem value="fisheries">Fisheries</SelectItem>
                        <SelectItem value="molecular">Molecular Biology</SelectItem>
                        <SelectItem value="taxonomy">Taxonomy</SelectItem>
                        <SelectItem value="otolith">Otolith Morphology</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="location">Survey Location</Label>
                    <Input
                      id="location"
                      placeholder="e.g., Arabian Sea, Bay of Bengal"
                      value={formData.location}
                      onChange={(e) => setFormData({...formData, location: e.target.value})}
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="surveyDate">Survey Date</Label>
                  <Input
                    id="surveyDate"
                    type="date"
                    value={formData.surveyDate}
                    onChange={(e) => setFormData({...formData, surveyDate: e.target.value})}
                  />
                </div>

                <div>
                  <Label htmlFor="file-upload">Select Files</Label>
                  <Input
                    id="file-upload"
                    type="file"
                    multiple
                    accept=".csv,.xlsx,.xls,.fasta,.fastq,.txt,.xml"
                    onChange={handleFileUpload}
                    className="mt-1"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Supported formats: CSV, Excel, FASTA, FASTQ, TXT, XML
                  </p>
                </div>

                <div>
                  <Label htmlFor="notes">Additional Notes</Label>
                  <Textarea
                    id="notes"
                    placeholder="Enter any additional information about the dataset..."
                    value={formData.notes}
                    onChange={(e) => setFormData({...formData, notes: e.target.value})}
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Data Format Standards</CardTitle>
                <CardDescription>
                  Recommended formats for optimal processing
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <FileText className="h-5 w-5 text-blue-500 mt-0.5" />
                    <div>
                      <p className="font-medium">Oceanographic Data</p>
                      <p className="text-sm text-muted-foreground">
                        CSV with columns: Date, Latitude, Longitude, Depth, Temperature, Salinity, Chlorophyll, DO
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <Database className="h-5 w-5 text-green-500 mt-0.5" />
                    <div>
                      <p className="font-medium">Fisheries Data</p>
                      <p className="text-sm text-muted-foreground">
                        Excel with sheets for species abundance, catch data, and fishing effort
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <Dna className="h-5 w-5 text-purple-500 mt-0.5" />
                    <div>
                      <p className="font-medium">Molecular Data</p>
                      <p className="text-sm text-muted-foreground">
                        FASTA/FASTQ for sequences, CSV for metadata and quality scores
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 p-3 rounded-lg">
                  <p className="text-sm">
                    <strong>Tip:</strong> Use our data templates to ensure compatibility with automated processing pipelines.
                  </p>
                  <Button variant="link" className="h-auto p-0 mt-1">
                    Download Templates
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="metadata" className="space-y-4">
          {metadataErrors.length > 0 && (
            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                <div className="space-y-1">
                  <p className="font-medium">Please fix the following errors:</p>
                  <ul className="list-disc list-inside text-sm">
                    {metadataErrors.map((error, index) => (
                      <li key={index}>{error}</li>
                    ))}
                  </ul>
                </div>
              </AlertDescription>
            </Alert>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Project Information</CardTitle>
                <CardDescription>
                  Basic project and administrative metadata
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="pi">Principal Investigator *</Label>
                    <Input
                      id="pi"
                      value={formData.principalInvestigator}
                      onChange={(e) => setFormData({...formData, principalInvestigator: e.target.value})}
                      placeholder="Dr. Marine Researcher"
                    />
                  </div>
                  <div>
                    <Label htmlFor="institution">Institution</Label>
                    <Input
                      id="institution"
                      value={formData.institution}
                      onChange={(e) => setFormData({...formData, institution: e.target.value})}
                      placeholder="CMLRE, Kochi"
                    />
                  </div>
                  <div>
                    <Label htmlFor="projectCode">Project Code</Label>
                    <Input
                      id="projectCode"
                      value={formData.projectCode}
                      onChange={(e) => setFormData({...formData, projectCode: e.target.value})}
                      placeholder="MLR-2024-001"
                    />
                  </div>
                  <div>
                    <Label htmlFor="fundingAgency">Funding Agency</Label>
                    <Input
                      id="fundingAgency"
                      value={formData.fundingAgency}
                      onChange={(e) => setFormData({...formData, fundingAgency: e.target.value})}
                      placeholder="Ministry of Earth Sciences"
                    />
                  </div>
                  <div>
                    <Label htmlFor="dataLicense">Data License</Label>
                    <Select value={formData.dataLicense} onValueChange={(value) => setFormData({...formData, dataLicense: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select license" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="cc-by">CC BY 4.0 (Open Access)</SelectItem>
                        <SelectItem value="cc-by-sa">CC BY-SA 4.0 (Share Alike)</SelectItem>
                        <SelectItem value="restricted">Restricted Access</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="qualityLevel">Quality Level</Label>
                    <Select value={formData.qualityLevel} onValueChange={(value) => setFormData({...formData, qualityLevel: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="raw">Raw Data</SelectItem>
                        <SelectItem value="processed">Quality Controlled</SelectItem>
                        <SelectItem value="validated">Peer Validated</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="description">Dataset Description *</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                    placeholder="Detailed description of the dataset, methodology, and significance..."
                    rows={4}
                  />
                </div>
                
                <div>
                  <Label htmlFor="keywords">Keywords (comma-separated)</Label>
                  <Input
                    id="keywords"
                    value={formData.keywords}
                    onChange={(e) => setFormData({...formData, keywords: e.target.value})}
                    placeholder="oceanography, biodiversity, fisheries, Arabian Sea"
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Spatial & Temporal Metadata</CardTitle>
                <CardDescription>
                  Geographic and temporal context for the dataset
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="latitude">Latitude (decimal degrees)</Label>
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <Input
                        id="latitude"
                        type="number"
                        step="0.000001"
                        min="-90"
                        max="90"
                        value={formData.latitude}
                        onChange={(e) => setFormData({...formData, latitude: e.target.value})}
                        placeholder="e.g., 9.9312"
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="longitude">Longitude (decimal degrees)</Label>
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <Input
                        id="longitude"
                        type="number"
                        step="0.000001"
                        min="-180"
                        max="180"
                        value={formData.longitude}
                        onChange={(e) => setFormData({...formData, longitude: e.target.value})}
                        placeholder="e.g., 76.2673"
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="depth">Depth (meters)</Label>
                    <Input
                      id="depth"
                      type="number"
                      min="0"
                      value={formData.depth}
                      onChange={(e) => setFormData({...formData, depth: e.target.value})}
                      placeholder="e.g., 25"
                    />
                  </div>
                  <div>
                    <Label htmlFor="methodology">Methodology *</Label>
                    <Input
                      id="methodology"
                      value={formData.methodology}
                      onChange={(e) => setFormData({...formData, methodology: e.target.value})}
                      placeholder="e.g., CTD profiling, Trawl survey"
                    />
                  </div>
                </div>

                <Separator />

                <div>
                  <Label htmlFor="samplingMethod">Sampling Method</Label>
                  <Input
                    id="samplingMethod"
                    value={formData.samplingMethod}
                    onChange={(e) => setFormData({...formData, samplingMethod: e.target.value})}
                    placeholder="e.g., Random stratified sampling"
                  />
                </div>

                <div>
                  <Label htmlFor="equipment">Equipment Used</Label>
                  <Input
                    id="equipment"
                    value={formData.equipment}
                    onChange={(e) => setFormData({...formData, equipment: e.target.value})}
                    placeholder="e.g., SBE 911plus CTD, RV Sagar Sampada"
                  />
                </div>

                <div>
                  <Label htmlFor="preservationMethod">Preservation Method (for biological samples)</Label>
                  <Input
                    id="preservationMethod"
                    value={formData.preservationMethod}
                    onChange={(e) => setFormData({...formData, preservationMethod: e.target.value})}
                    placeholder="e.g., 95% ethanol, -80°C freezer"
                  />
                </div>

                <div className="bg-blue-50 p-3 rounded-lg">
                  <div className="flex items-start space-x-2">
                    <Info className="h-4 w-4 text-blue-600 mt-0.5" />
                    <div className="text-sm">
                      <p className="font-medium text-blue-900">Metadata Standards</p>
                      <p className="text-blue-700">
                        We follow Darwin Core and Ocean Data Standards for maximum interoperability. 
                        Complete metadata improves data discoverability and reuse.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="validation" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recent Uploads</CardTitle>
              <CardDescription>Monitor upload progress and validation status</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {uploadedFiles.map((file) => (
                  <div key={file.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      {getStatusIcon(file.status)}
                      <div>
                        <p className="font-medium">{file.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {file.type} • {file.size} • {file.timestamp}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                      {file.status === 'uploading' || file.status === 'processing' ? (
                        <div className="w-32">
                          <Progress value={file.progress} />
                          <p className="text-xs text-muted-foreground mt-1">{file.progress.toFixed(0)}%</p>
                        </div>
                      ) : null}
                      
                      <Badge className={getStatusColor(file.status)}>
                        {file.status.charAt(0).toUpperCase() + file.status.slice(1)}
                      </Badge>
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