
import React, { useState, useEffect } from 'react';
import type { Settings } from '../types';
import { 
    IconMotionSensor, IconSound, IconTimer, IconGoogleDrive, IconSync, 
    IconServer, IconKey, IconBrain, IconWifi, IconQrCode, IconShieldLock,
    IconLoader, IconCheckCircle, IconCloud
} from './Icons';

import { googleSignIn, logout as googleLogout } from '../services/authService';

interface SettingsPanelProps {
  settings: Settings;
  onSettingsChange: React.Dispatch<React.SetStateAction<Settings>>;
  disabled: boolean;
}

const SettingSlider: React.FC<{
    id: keyof Settings;
    label: string;
    value: number;
    min: number;
    max: number;
    step: number;
    unit?: string;
    onChange: (id: keyof Settings, value: number) => void;
    disabled: boolean;
    icon: React.ReactNode;
}> = ({ id, label, value, min, max, step, unit, onChange, disabled, icon }) => {
    return (
        <div className="space-y-3 p-4 bg-gray-900/40 rounded-xl border border-gray-700/50">
            <div className="flex items-center justify-between">
                <label htmlFor={id} className="flex items-center text-sm font-semibold text-gray-300">
                    {icon}
                    <span>{label}</span>
                </label>
                <span className="text-sm font-mono font-bold bg-cyan-900/40 text-cyan-300 rounded-lg px-3 py-1 min-w-[60px] text-center border border-cyan-500/30">
                    {value}{unit || ''}
                </span>
            </div>
            <div className="flex items-center space-x-4">
                <input
                    type="range"
                    id={id}
                    name={id}
                    min={min}
                    max={max}
                    step={step}
                    value={value}
                    onChange={(e) => onChange(id, parseInt(e.target.value, 10))}
                    disabled={disabled}
                    className="w-full h-2.5 bg-gray-700 rounded-lg appearance-none cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 accent-cyan-500 hover:accent-cyan-400 transition-all"
                />
            </div>
        </div>
    );
};

export const SettingsPanel: React.FC<SettingsPanelProps> = ({ settings, onSettingsChange, disabled }) => {
  const [activeTab, setActiveTab] = useState<'cloud' | 'security' | 'api'>('cloud');
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);

  const handleChange = (id: keyof Settings, value: any) => {
    onSettingsChange(prev => ({ ...prev, [id]: value }));
  };

  const generateToken = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~';
    let token = '';
    for (let i = 0; i < 32; i++) {
        token += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    handleChange('remoteToken', token);
  };

  const handleAuth = async () => {
    setIsAuthenticating(true);
    try {
        const result = await googleSignIn(settings.googleClientId, settings.cloudUser || undefined);
        if (result && result.email) {
            handleChange('cloudConnected', true);
            handleChange('cloudUser', result.email);
        }
    } catch (err) {
        console.error("Login failed", err);
    } finally {
        setIsAuthenticating(false);
    }
  };

  const handleDisconnect = async () => {
    await googleLogout();
    handleChange('cloudConnected', false);
    handleChange('cloudUser', null);
  };

  return (
    <div className={`bg-gray-800 rounded-xl shadow-2xl p-4 sm:p-6 border border-gray-700 transition-all duration-300 ${disabled ? 'ring-1 ring-yellow-500/20' : ''}`}>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-100">System Configuration</h2>
        {disabled && (
            <div className="flex items-center text-xs font-bold text-yellow-500 uppercase tracking-widest bg-yellow-500/10 px-3 py-1 rounded-full border border-yellow-500/20">
                Monitoring Active
            </div>
        )}
      </div>
      
      <div className="space-y-6">
        {/* Basic Settings */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <SettingSlider
                    id="motionSensitivity"
                    label="Visual Threshold"
                    value={settings.motionSensitivity}
                    min={1}
                    max={100}
                    step={1}
                    onChange={handleChange as any}
                    disabled={disabled}
                    icon={<IconMotionSensor className="h-5 w-5 mr-3 text-cyan-400" />}
                />
                <SettingSlider
                    id="soundSensitivity"
                    label="Acoustic Sensitivity"
                    value={settings.soundSensitivity}
                    min={1}
                    max={100}
                    step={1}
                    onChange={handleChange as any}
                    disabled={disabled}
                    icon={<IconSound className="h-5 w-5 mr-3 text-cyan-400" />}
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <SettingSlider
                    id="recordingDuration"
                    label="Capture Window"
                    value={settings.recordingDuration}
                    min={5}
                    max={300}
                    step={5}
                    unit="s"
                    onChange={handleChange as any}
                    disabled={disabled}
                    icon={<IconTimer className="h-5 w-5 mr-3 text-cyan-400" />}
                />

                <div className="p-4 bg-gray-900/40 rounded-xl border border-gray-700/50 flex items-center justify-between">
                    <div className="flex items-center">
                        <IconSync className="h-5 w-5 mr-3 text-emerald-400" />
                        <div>
                            <p className="text-sm font-semibold text-gray-300">Auto Cloud Sync</p>
                            <p className="text-[10px] text-gray-500">Auto-upload events</p>
                        </div>
                    </div>
                    <button
                        onClick={() => handleChange('autoSync', !settings.autoSync)}
                        disabled={disabled}
                        className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                            settings.autoSync ? 'bg-emerald-600' : 'bg-gray-700'
                        } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                        <span className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${settings.autoSync ? 'translate-x-5' : 'translate-x-0'}`} />
                    </button>
                </div>
            </div>
        </div>

        {/* Toggle Advanced */}
        <div className="flex items-center justify-between pt-2">
            <button 
                onClick={() => setShowAdvanced(!showAdvanced)}
                className="text-xs text-gray-500 hover:text-cyan-400 underline decoration-dotted transition-colors"
            >
                {showAdvanced ? 'Hide Advanced Controls' : 'Show Advanced Controls'}
            </button>
        </div>

        {/* Advanced Settings Area */}
        {showAdvanced && (
            <div className="bg-gray-900/80 rounded-xl border border-gray-700 overflow-hidden animate-in slide-in-from-top-4 fade-in">
                {/* Tabs */}
                <div className="flex border-b border-gray-700">
                    <button 
                        onClick={() => setActiveTab('cloud')}
                        className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider flex items-center justify-center transition-colors ${activeTab === 'cloud' ? 'bg-gray-800 text-emerald-400 border-b-2 border-emerald-500' : 'text-gray-500 hover:text-gray-300'}`}
                    >
                        <IconCloud className="h-4 w-4 mr-2" /> Storage
                    </button>
                    <button 
                        onClick={() => setActiveTab('security')}
                        className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider flex items-center justify-center transition-colors ${activeTab === 'security' ? 'bg-gray-800 text-red-400 border-b-2 border-red-500' : 'text-gray-500 hover:text-gray-300'}`}
                    >
                        <IconShieldLock className="h-4 w-4 mr-2" /> Encryption
                    </button>
                    <button 
                        onClick={() => setActiveTab('api')}
                        className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider flex items-center justify-center transition-colors ${activeTab === 'api' ? 'bg-gray-800 text-orange-400 border-b-2 border-orange-500' : 'text-gray-500 hover:text-gray-300'}`}
                    >
                        <IconWifi className="h-4 w-4 mr-2" /> Remote API
                    </button>
                </div>

                <div className="p-6">
                    {/* Cloud Storage Tab */}
                    {activeTab === 'cloud' && (
                        <div className="space-y-6">
                            <div className="flex items-center space-x-4 mb-4">
                                <button
                                    onClick={() => handleChange('cloudProvider', 'google-drive')}
                                    className={`flex-1 p-3 rounded-lg border text-sm font-bold flex items-center justify-center ${settings.cloudProvider === 'google-drive' ? 'bg-emerald-900/30 border-emerald-500 text-emerald-400' : 'bg-gray-800 border-gray-700 text-gray-400 hover:border-gray-600'}`}
                                >
                                    <IconGoogleDrive className="h-5 w-5 mr-2" /> Google Drive
                                </button>
                                <button
                                    onClick={() => handleChange('cloudProvider', 'custom')}
                                    className={`flex-1 p-3 rounded-lg border text-sm font-bold flex items-center justify-center ${settings.cloudProvider === 'custom' ? 'bg-cyan-900/30 border-cyan-500 text-cyan-400' : 'bg-gray-800 border-gray-700 text-gray-400 hover:border-gray-600'}`}
                                >
                                    <IconServer className="h-5 w-5 mr-2" /> Custom API
                                </button>
                            </div>

                            {settings.cloudProvider === 'google-drive' ? (
                                <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700 text-center">
                                    {settings.cloudConnected ? (
                                        <div className="space-y-3">
                                            <div className="flex flex-col items-center text-emerald-500">
                                                <IconCheckCircle className="h-12 w-12 mb-2" />
                                                <p className="font-bold">Google Drive Connected</p>
                                            </div>
                                            <p className="text-sm text-gray-400">Linked Account: <span className="text-white font-mono">{settings.cloudUser}</span></p>
                                            <button 
                                                onClick={handleDisconnect}
                                                className="px-4 py-2 bg-red-500/10 text-red-400 text-xs font-bold rounded hover:bg-red-500/20 transition-colors"
                                            >
                                                Disconnect Account
                                            </button>
                                        </div>
                                    ) : (
                                        <div className="space-y-4 py-6 text-left flex flex-col items-center">
                                            <p className="text-gray-400 text-sm text-center mb-2">Connect your Google Account to automatically upload recorded security events to Drive.</p>
                                            
                                            <button
                                                onClick={handleAuth}
                                                disabled={isAuthenticating}
                                                className="gsi-material-button hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                                                style={{
                                                    backgroundColor: '#ffffff',
                                                    color: '#3c4043',
                                                    border: 'none',
                                                    borderRadius: '4px',
                                                    padding: '0 16px',
                                                    height: '40px',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    boxShadow: '0 1px 2px 0 rgba(60,64,67,0.30), 0 1px 3px 1px rgba(60,64,67,0.15)',
                                                    cursor: 'pointer',
                                                    fontWeight: 500,
                                                    fontSize: '14px',
                                                    fontFamily: '"Google Sans",Roboto,Arial,sans-serif',
                                                }}
                                            >
                                                <div className="flex items-center">
                                                    <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="w-[18px] h-[18px] mr-3">
                                                        <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
                                                        <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
                                                        <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
                                                        <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
                                                        <path fill="none" d="M0 0h48v48H0z"></path>
                                                    </svg>
                                                    <span>{isAuthenticating ? 'Connecting...' : 'Sign in with Google'}</span>
                                                </div>
                                            </button>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <div className="space-y-4 animate-in fade-in">
                                    <div>
                                        <label className="block text-xs font-medium text-gray-500 mb-1">S3/WebDAV Endpoint</label>
                                        <input
                                            type="text"
                                            value={settings.customEndpoint}
                                            onChange={(e) => handleChange('customEndpoint', e.target.value)}
                                            placeholder="https://api.my-private-cloud.com/upload"
                                            className="w-full bg-gray-800 border border-gray-600 rounded px-3 py-2 text-sm text-gray-300 focus:border-cyan-500 outline-none font-mono"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-medium text-gray-500 mb-1">Bearer Token / API Key</label>
                                        <input
                                            type="password"
                                            value={settings.cloudApiKey}
                                            onChange={(e) => handleChange('cloudApiKey', e.target.value)}
                                            placeholder="sk_live_..."
                                            className="w-full bg-gray-800 border border-gray-600 rounded px-3 py-2 text-sm text-gray-300 focus:border-cyan-500 outline-none font-mono"
                                        />
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Security Tab */}
                    {activeTab === 'security' && (
                        <div className="space-y-6">
                            <div className="flex items-center justify-between p-3 bg-red-900/20 border border-red-500/30 rounded-lg">
                                <div className="flex items-center">
                                    <IconShieldLock className="h-6 w-6 text-red-500 mr-3" />
                                    <div>
                                        <p className="text-sm font-bold text-gray-200">Encryption Layer</p>
                                        <p className="text-[10px] text-red-400">Zero-Knowledge Architecture</p>
                                    </div>
                                </div>
                                <div className="relative inline-block w-10 mr-2 align-middle select-none transition duration-200 ease-in">
                                    <input 
                                        type="checkbox" 
                                        name="toggle" 
                                        id="enc-toggle" 
                                        checked={settings.encryptionEnabled}
                                        onChange={() => handleChange('encryptionEnabled', !settings.encryptionEnabled)}
                                        className="toggle-checkbox absolute block w-5 h-5 rounded-full bg-white border-4 appearance-none cursor-pointer checked:right-0 right-5"
                                    />
                                    <label htmlFor="enc-toggle" className={`toggle-label block overflow-hidden h-5 rounded-full cursor-pointer ${settings.encryptionEnabled ? 'bg-red-600' : 'bg-gray-700'}`}></label>
                                </div>
                            </div>

                            {settings.encryptionEnabled && (
                                <div className="space-y-4 animate-in fade-in">
                                    <div>
                                        <label className="block text-xs font-medium text-gray-500 mb-1">Protocol</label>
                                        <select 
                                            value={settings.encryptionAlgorithm}
                                            onChange={(e) => handleChange('encryptionAlgorithm', e.target.value)}
                                            className="w-full bg-gray-800 border border-gray-600 rounded px-3 py-2 text-sm text-gray-300 focus:border-red-500 outline-none"
                                        >
                                            <option value="AES-256-GCM">AES-256-GCM (Military Grade)</option>
                                            <option value="ChaCha20-Poly1305">ChaCha20-Poly1305 (Mobile Optimized)</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-medium text-gray-500 mb-1">Passphrase</label>
                                        <div className="relative">
                                            <IconKey className="absolute left-3 top-2.5 h-4 w-4 text-gray-500" />
                                            <input
                                                type="password"
                                                value={settings.encryptionKey}
                                                onChange={(e) => handleChange('encryptionKey', e.target.value)}
                                                placeholder="Enter a strong secret..."
                                                className="w-full bg-gray-800 border border-gray-600 rounded pl-10 pr-3 py-2 text-sm text-gray-300 focus:border-red-500 outline-none font-mono"
                                            />
                                        </div>
                                        <div className="mt-2 h-1 w-full bg-gray-700 rounded-full overflow-hidden">
                                            <div 
                                                className={`h-full transition-all duration-500 ${settings.encryptionKey.length > 12 ? 'bg-green-500 w-full' : settings.encryptionKey.length > 6 ? 'bg-yellow-500 w-2/3' : 'bg-red-500 w-1/3'}`} 
                                            />
                                        </div>
                                        <p className="text-[10px] text-gray-500 mt-1">Strength: {settings.encryptionKey.length > 12 ? 'Excellent' : 'Weak'}</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* API Tab */}
                    {activeTab === 'api' && (
                        <div className="space-y-6">
                            <div className="flex items-center justify-between p-3 bg-orange-900/20 border border-orange-500/30 rounded-lg">
                                <div className="flex items-center">
                                    <IconWifi className="h-6 w-6 text-orange-500 mr-3" />
                                    <div>
                                        <p className="text-sm font-bold text-gray-200">Secure API Gateway</p>
                                        <p className="text-[10px] text-orange-400">Remote Access & Monitoring</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => handleChange('remoteAccessEnabled', !settings.remoteAccessEnabled)}
                                    className={`px-3 py-1 rounded text-xs font-bold transition-colors ${settings.remoteAccessEnabled ? 'bg-orange-500 text-white' : 'bg-gray-700 text-gray-400'}`}
                                >
                                    {settings.remoteAccessEnabled ? 'ENABLED' : 'DISABLED'}
                                </button>
                            </div>

                            {settings.remoteAccessEnabled && (
                                <div className="space-y-4 animate-in fade-in">
                                    <div className="bg-black/40 p-4 rounded-lg border border-gray-700 font-mono text-xs text-green-400">
                                        <div className="flex justify-between border-b border-gray-700 pb-2 mb-2">
                                            <span>STATUS: ONLINE</span>
                                            <span>PORT: {settings.remotePort}</span>
                                        </div>
                                        <div className="space-y-1">
                                            <p><span className="text-gray-500">IP:</span> 192.168.1.42</p>
                                            <p><span className="text-gray-500">PROTOCOL:</span> WSS/HTTPS</p>
                                            <p><span className="text-gray-500">UPTIME:</span> 00:42:12</p>
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-xs font-medium text-gray-500 mb-1">Access Token</label>
                                        <div className="flex space-x-2">
                                            <input
                                                type="text"
                                                readOnly
                                                value={settings.remoteToken}
                                                className="flex-1 bg-gray-800 border border-gray-600 rounded px-3 py-2 text-xs text-gray-300 focus:border-orange-500 outline-none font-mono tracking-tighter"
                                            />
                                            <button 
                                                onClick={generateToken}
                                                className="px-3 bg-gray-700 hover:bg-gray-600 rounded text-gray-300 text-xs font-bold"
                                            >
                                                Regen
                                            </button>
                                        </div>
                                    </div>

                                    <div className="border border-dashed border-gray-700 rounded-lg p-4 flex items-center justify-center space-x-4 bg-gray-800/30 cursor-pointer hover:bg-gray-800/50 transition-colors">
                                        <IconQrCode className="h-16 w-16 text-white" />
                                        <div className="text-left">
                                            <p className="font-bold text-gray-200">Mobile Pairing</p>
                                            <p className="text-xs text-gray-500 max-w-[150px]">Scan to connect via the companion app.</p>
                                        </div>
                                    </div>
                                    
                                    <div className="text-center">
                                        <a href="#" className="text-xs text-orange-400 hover:text-orange-300 underline">Open Web Interface &rarr;</a>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        )}
      </div>
    </div>
  );
};
