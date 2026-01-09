
import React, { useState } from 'react';
import type { Settings } from '../types';
import { IconMotionSensor, IconSound, IconTimer, IconGoogleDrive, IconSync, IconServer, IconKey, IconBrain } from './Icons';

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
  const [showAdvanced, setShowAdvanced] = useState(false);

  const handleChange = (id: keyof Settings, value: any) => {
    onSettingsChange(prev => ({ ...prev, [id]: value }));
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
                            <p className="text-[10px] text-gray-500">Auto-upload to configured storage</p>
                        </div>
                    </div>
                    <button
                        onClick={() => handleChange('autoSync', !settings.autoSync)}
                        disabled={disabled}
                        className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                            settings.autoSync ? 'bg-emerald-600' : 'bg-gray-700'
                        } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                        <span
                            className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                                settings.autoSync ? 'translate-x-5' : 'translate-x-0'
                            }`}
                        />
                    </button>
                </div>
            </div>
        </div>

        {/* Toggle Advanced */}
        <div>
            <button 
                onClick={() => setShowAdvanced(!showAdvanced)}
                className="text-xs text-gray-500 hover:text-cyan-400 underline decoration-dotted transition-colors"
            >
                {showAdvanced ? 'Hide Advanced Configuration' : 'Show Advanced Configuration'}
            </button>
        </div>

        {/* Advanced Settings */}
        {showAdvanced && (
            <div className="p-6 bg-gray-900/50 rounded-xl border border-gray-700 space-y-6 animate-in slide-in-from-top-4 fade-in">
                
                {/* AI Model Selection */}
                <div>
                    <h3 className="text-sm font-bold text-gray-400 mb-3 uppercase tracking-wider flex items-center">
                        <IconBrain className="h-4 w-4 mr-2" /> AI Intelligence Level
                    </h3>
                    <div className="grid grid-cols-2 gap-4">
                        <button
                            onClick={() => handleChange('aiModel', 'gemini-3-flash-preview')}
                            disabled={disabled}
                            className={`p-3 rounded-lg border text-sm text-left transition-all ${
                                settings.aiModel === 'gemini-3-flash-preview' 
                                ? 'bg-cyan-500/20 border-cyan-500 text-cyan-200' 
                                : 'bg-gray-800 border-gray-700 text-gray-400 hover:border-gray-600'
                            }`}
                        >
                            <span className="font-bold block">Gemini 3 Flash</span>
                            <span className="text-xs opacity-70">Fastest response, efficient.</span>
                        </button>
                        <button
                            onClick={() => handleChange('aiModel', 'gemini-3-pro-preview')}
                            disabled={disabled}
                            className={`p-3 rounded-lg border text-sm text-left transition-all ${
                                settings.aiModel === 'gemini-3-pro-preview' 
                                ? 'bg-purple-500/20 border-purple-500 text-purple-200' 
                                : 'bg-gray-800 border-gray-700 text-gray-400 hover:border-gray-600'
                            }`}
                        >
                            <span className="font-bold block">Gemini 3 Pro</span>
                            <span className="text-xs opacity-70">Max reasoning & detail.</span>
                        </button>
                    </div>
                </div>

                <div className="border-t border-gray-700 pt-4">
                    <h3 className="text-sm font-bold text-gray-400 mb-3 uppercase tracking-wider flex items-center">
                        <IconServer className="h-4 w-4 mr-2" /> Custom Cloud Storage
                    </h3>
                    
                    <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-medium text-gray-500 mb-1">Provider URL</label>
                                <input
                                    type="text"
                                    value={settings.customEndpoint}
                                    onChange={(e) => handleChange('customEndpoint', e.target.value)}
                                    placeholder="https://api.myserver.com/upload"
                                    disabled={disabled}
                                    className="w-full bg-gray-800 border border-gray-600 rounded px-3 py-2 text-sm text-gray-300 focus:border-cyan-500 outline-none"
                                />
                            </div>
                             <div>
                                <label className="block text-xs font-medium text-gray-500 mb-1">Storage API Key</label>
                                <input
                                    type="password"
                                    value={settings.cloudApiKey}
                                    onChange={(e) => handleChange('cloudApiKey', e.target.value)}
                                    placeholder="sk_..."
                                    disabled={disabled}
                                    className="w-full bg-gray-800 border border-gray-600 rounded px-3 py-2 text-sm text-gray-300 focus:border-cyan-500 outline-none"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-700 pt-4">
                    <h3 className="text-sm font-bold text-gray-400 mb-3 uppercase tracking-wider flex items-center">
                        <IconKey className="h-4 w-4 mr-2" /> Local Encryption
                    </h3>
                    <div>
                        <label className="block text-xs font-medium text-gray-500 mb-1">Encryption Key (AES-256)</label>
                        <input
                            type="password"
                            value={settings.encryptionKey}
                            onChange={(e) => handleChange('encryptionKey', e.target.value)}
                            placeholder="Enter secure passphrase..."
                            disabled={disabled}
                            className="w-full bg-gray-800 border border-gray-600 rounded px-3 py-2 text-sm text-gray-300 focus:border-cyan-500 outline-none font-mono"
                        />
                         <p className="text-[10px] text-gray-500 mt-1 italic">
                            Used to encrypt recordings before saving to local disk or cloud.
                        </p>
                    </div>
                </div>
            </div>
        )}
      </div>
    </div>
  );
};
