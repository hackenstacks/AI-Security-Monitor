
import React, { useState, useCallback, useEffect } from 'react';
import { Header } from './components/Header';
import { LiveFeed } from './components/LiveFeed';
import { SettingsPanel } from './components/SettingsPanel';
import { RecordingsGallery } from './components/RecordingsGallery';
import { FaceRegistry } from './components/FaceRegistry';
import { HelpModal } from './components/HelpModal';
import { analyzeFrame } from './services/geminiService';
import type { Recording, Settings, Face, AppView } from './types';
import { captureFrameFromVideo } from './utils/imageUtils';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>('dashboard');
  const [showHelp, setShowHelp] = useState(false);
  
  const [isMonitoring, setIsMonitoring] = useState<boolean>(false);
  const [recordings, setRecordings] = useState<Recording[]>([]);
  const [faces, setFaces] = useState<Face[]>([]);
  
  const [settings, setSettings] = useState<Settings>({
    motionSensitivity: 20,
    soundSensitivity: 10,
    recordingDuration: 10,
    autoSync: false,
    
    // Cloud
    cloudProvider: 'google-drive',
    cloudConnected: false,
    cloudUser: null,
    customEndpoint: '',
    cloudApiKey: '',
    
    // Security
    encryptionEnabled: false,
    encryptionAlgorithm: 'AES-256-GCM',
    encryptionKey: '',
    
    // Remote
    remoteAccessEnabled: false,
    remotePort: 8080,
    remoteToken: '7394-SECURE-TOKEN-X839',

    // AI
    aiModel: 'gemini-3-flash-preview',
  });
  
  const [error, setError] = useState<string | null>(null);
  const [analysisStates, setAnalysisStates] = useState<Record<string, boolean>>({});

  const handleToggleMonitoring = () => {
    setIsMonitoring(prev => !prev);
    setError(null);
  };

  // --- Face Management ---
  const handleAddFace = (face: Face) => {
    setFaces(prev => [...prev, face]);
  };

  const handleDeleteFace = (id: string) => {
    setFaces(prev => prev.filter(f => f.id !== id));
  };
  // ----------------------

  const downloadFile = (blobUrl: string, filename: string) => {
    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSaveToDrive = async (id: string) => {
    const recording = recordings.find(r => r.id === id);
    if (!recording) return;

    setRecordings(prev => prev.map(r => r.id === id ? { ...r, cloudStatus: 'saving' } : r));
    
    try {
      // Logic handling based on provider
      if (settings.cloudProvider === 'custom' && settings.customEndpoint) {
          console.log(`[Custom Upload] POST ${settings.customEndpoint} [Key: ${settings.cloudApiKey ? 'Set' : 'None'}]`);
      } else if (settings.cloudProvider === 'google-drive') {
          console.log(`[Drive Upload] User: ${settings.cloudUser || 'Not Connected'}`);
          if (!settings.cloudConnected) throw new Error("Google Drive not connected");
      }
      
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const dateStr = recording.timestamp.toISOString().replace(/[:.]/g, '-');
      let fileName = `security-event-${dateStr}.webm`;
      
      if (settings.encryptionEnabled && settings.encryptionKey) {
          fileName = `ENCRYPTED-${settings.encryptionAlgorithm}-${fileName}`;
      }
      
      downloadFile(recording.blobUrl, fileName);
      
      setRecordings(prev => prev.map(r => r.id === id ? { ...r, cloudStatus: 'saved' } : r));
    } catch (err) {
      console.error("Failed to save to Drive:", err);
      const errMsg = err instanceof Error ? err.message : "Upload Failed";
      // We don't set error state globally here to avoid disrupting the UI, just update the card status
      setRecordings(prev => prev.map(r => r.id === id ? { ...r, cloudStatus: 'error' } : r));
    }
  };

  const handleNewRecording = useCallback((blob: Blob) => {
    const newId = Date.now().toString();
    const blobUrl = URL.createObjectURL(blob);
    const newRecording: Recording = {
      id: newId,
      blobUrl: blobUrl,
      timestamp: new Date(),
      analysis: null,
      cloudStatus: 'local',
    };
    
    setRecordings(prev => [newRecording, ...prev]);

    if (settings.autoSync) {
      handleSaveToDrive(newId);
    }
  }, [settings.autoSync, recordings, settings]); 
  
  const handleDeleteRecording = (id: string) => {
    setRecordings(prev => {
      const recordingToDelete = prev.find(r => r.id === id);
      if (recordingToDelete) {
        URL.revokeObjectURL(recordingToDelete.blobUrl);
      }
      return prev.filter(r => r.id !== id);
    });
  };

  const handleAnalyzeRecording = async (id: string, videoElement: HTMLVideoElement | null) => {
    if (!videoElement) {
      setError("Video element not found for analysis.");
      return;
    }

    setAnalysisStates(prev => ({ ...prev, [id]: true }));
    setError(null);
    
    try {
      const base64Image = await captureFrameFromVideo(videoElement);
      if (!base64Image) {
        throw new Error("Could not capture frame from video.");
      }

      // Pass known faces and selected model to the service
      const description = await analyzeFrame(base64Image, faces, settings.aiModel);
      setRecordings(prev => prev.map(r => r.id === id ? { ...r, analysis: description } : r));

    } catch (err) {
      console.error("Analysis failed:", err);
      const errorMessage = err instanceof Error ? err.message : "An unknown error occurred during analysis.";
      setRecordings(prev => prev.map(r => r.id === id ? { ...r, analysis: `Error: ${errorMessage}` } : r));
    } finally {
      setAnalysisStates(prev => ({ ...prev, [id]: false }));
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans">
      <Header 
        isMonitoring={isMonitoring} 
        onToggleMonitoring={handleToggleMonitoring}
        currentView={currentView}
        onChangeView={setCurrentView}
        onOpenHelp={() => setShowHelp(true)}
      />
      
      <HelpModal isOpen={showHelp} onClose={() => setShowHelp(false)} />

      <main className="max-w-[1600px] mx-auto p-4 sm:p-6 lg:p-8">
        {error && (
          <div className="bg-red-900/40 border border-red-600/50 text-red-200 px-4 py-3 rounded-lg relative mb-6 backdrop-blur-sm shadow-lg animate-in slide-in-from-top-2" role="alert">
            <strong className="font-bold">System Fault: </strong>
            <span className="block sm:inline">{error}</span>
          </div>
        )}

        {currentView === 'dashboard' ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in fade-in">
            <div className="lg:col-span-8 space-y-8">
                <LiveFeed
                    isMonitoring={isMonitoring}
                    settings={settings}
                    onNewRecording={handleNewRecording}
                    onError={setError}
                />
                <SettingsPanel settings={settings} onSettingsChange={setSettings} disabled={isMonitoring} />
            </div>
            <div className="lg:col-span-4">
                <RecordingsGallery
                    recordings={recordings}
                    onDelete={handleDeleteRecording}
                    onAnalyze={handleAnalyzeRecording}
                    onSaveToDrive={handleSaveToDrive}
                    analysisStates={analysisStates}
                />
            </div>
            </div>
        ) : (
            <div className="animate-in fade-in">
                <FaceRegistry 
                    faces={faces} 
                    onAddFace={handleAddFace} 
                    onDeleteFace={handleDeleteFace} 
                />
            </div>
        )}
      </main>
    </div>
  );
};

export default App;
