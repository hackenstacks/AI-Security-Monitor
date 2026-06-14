
export interface Recording {
  id: string;
  blobUrl: string;
  timestamp: Date;
  analysis: string | null;
  cloudStatus: 'local' | 'saving' | 'saved' | 'error';
}

export interface Settings {
  motionSensitivity: number;
  soundSensitivity: number;
  recordingDuration: number;
  autoSync: boolean;
  
  // Cloud
  cloudProvider: 'google-drive' | 'dropbox' | 'custom';
  cloudConnected: boolean; // New: Track connection state
  cloudUser: string | null; // New: Display connected user
  googleClientId: string; // New: For direct OAuth integration
  customEndpoint: string;
  cloudApiKey: string;
  
  // Security
  encryptionEnabled: boolean;
  encryptionAlgorithm: 'AES-256-GCM' | 'ChaCha20-Poly1305';
  encryptionKey: string;
  
  // Remote Access
  remoteAccessEnabled: boolean;
  remotePort: number;
  remoteToken: string;

  // AI
  aiModel: string;
}

export interface Face {
  id: string;
  name: string;
  imageUrl: string; // Base64 data URI
}

export type AppView = 'dashboard' | 'identities';
