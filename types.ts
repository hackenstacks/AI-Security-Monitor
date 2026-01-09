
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
  // Advanced Cloud Settings
  cloudProvider: 'google-drive' | 'dropbox' | 'custom';
  customEndpoint: string;
  cloudApiKey: string;
  encryptionKey: string;
  // AI Settings
  aiModel: string;
}

export interface Face {
  id: string;
  name: string;
  imageUrl: string; // Base64 data URI
}

export type AppView = 'dashboard' | 'identities';
