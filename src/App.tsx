import { useState } from "react";
import { AuthProvider, useAuth } from "./components/AuthProvider";
import { AuthModal } from "./components/AuthModal";
import { UserProfile } from "./components/UserProfile";
import { CrossModuleAnalysis } from "./components/CrossModuleAnalysis";
import { Sidebar } from "./components/Sidebar";
import { Dashboard } from "./components/Dashboard";
import { DataIngestion } from "./components/DataIngestion";
import { SpeciesIdentification } from "./components/SpeciesIdentification";
import { MolecularData } from "./components/MolecularData";
import { OceanographicData } from "./components/OceanographicData";
import { MorphometricAnalysis } from "./components/MorphometricAnalysis";
import { SpatialMapping } from "./components/SpatialMapping";
import { Reports } from "./components/Reports";
import { TeamManagement } from "./components/TeamManagement";
import { Notifications } from "./components/Notifications";
import { HelpDocumentation } from "./components/HelpDocumentation";
import { SystemSettings } from "./components/SystemSettings";
import { Toaster } from "./components/ui/sonner";
import { Button } from "./components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./components/ui/card";
import { Waves, Database, Dna, Fish, MapPin, BarChart3 } from "lucide-react";

function AppContent() {
  const { user, loading } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showAuthModal, setShowAuthModal] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'data-ingestion':
        return <DataIngestion />;
      case 'species-identification':
        return <SpeciesIdentification />;
      case 'molecular-data':
        return <MolecularData />;
      case 'oceanographic':
        return <OceanographicData />;
      case 'morphometrics':
        return <MorphometricAnalysis />;
      case 'mapping':
        return <SpatialMapping />;
      case 'cross-analysis':
        return <CrossModuleAnalysis />;
      case 'reports':
        return <Reports />;
      case 'team':
        return <TeamManagement />;
      case 'notifications':
        return <Notifications />;
      case 'settings':
        return <SystemSettings />;
      case 'help':
        return <HelpDocumentation />;
      case 'profile':
        return <UserProfile />;
      default:
        return <Dashboard />;
    }
  };

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-background">
        <div className="text-center space-y-4">
          <Waves className="h-8 w-8 animate-pulse mx-auto text-blue-600" />
          <p className="text-muted-foreground">Loading CMLRE Marine Data Platform...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-teal-50">
        <div className="max-w-4xl mx-auto p-8">
          <div className="text-center space-y-8">
            <div className="space-y-4">
              <div className="flex items-center justify-center">
                <Waves className="h-16 w-16 text-blue-600" />
              </div>
              <h1 className="text-4xl font-bold tracking-tight">CMLRE Marine Data Platform</h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Advanced AI-driven unified data platform for marine research, species identification, 
                and sustainable ocean resource management
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-8">
              <Card>
                <CardHeader className="text-center">
                  <Database className="h-8 w-8 mx-auto text-blue-600" />
                  <CardTitle>Unified Data Integration</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Seamlessly integrate oceanographic, fisheries, taxonomic, and molecular data 
                    from multiple sources into a single platform.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="text-center">
                  <Dna className="h-8 w-8 mx-auto text-green-600" />
                  <CardTitle>AI Species Identification</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Advanced machine learning algorithms for automated species identification 
                    using morphometric analysis and eDNA sequencing.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="text-center">
                  <BarChart3 className="h-8 w-8 mx-auto text-purple-600" />
                  <CardTitle>Interactive Analytics</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Real-time data visualization, cross-disciplinary analysis, and 
                    comprehensive reporting tools for marine research insights.
                  </CardDescription>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-4">
              <Button 
                size="lg" 
                onClick={() => setShowAuthModal(true)}
                className="px-8 py-3 text-lg"
              >
                Access Platform
              </Button>
              <p className="text-sm text-muted-foreground">
                Centre for Marine Living Resources and Ecology<br />
                Ministry of Earth Sciences, Government of India
              </p>
            </div>
          </div>
        </div>

        <AuthModal open={showAuthModal} onOpenChange={setShowAuthModal} />
      </div>
    );
  }

  return (
    <div className="h-screen flex bg-background">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="flex-1 overflow-auto">
        <div className="p-6">
          {renderContent()}
        </div>
      </main>
      <Toaster />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}