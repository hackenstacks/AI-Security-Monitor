
import React from 'react';
import { IconClose, IconCamera, IconMotionSensor, IconBrain, IconCloud, IconUserGroup, IconShieldLock } from './Icons';

interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HelpModal: React.FC<HelpModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-gray-900 border border-cyan-500/50 rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto custom-scrollbar relative">
        <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-gray-800 hover:bg-red-500/20 text-gray-400 hover:text-red-500 rounded-full transition-all"
        >
            <IconClose className="h-6 w-6" />
        </button>

        <div className="p-8">
            <div className="flex items-center space-x-4 mb-8">
                <div className="p-3 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl shadow-lg shadow-cyan-500/20">
                    <IconShieldLock className="h-10 w-10 text-white" />
                </div>
                <div>
                    <h2 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
                        AI Security Monitor
                    </h2>
                    <p className="text-gray-400 font-medium">Ultimate Guide & Documentation 📚</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700 hover:border-cyan-500/30 transition-all">
                    <div className="flex items-center mb-3 text-cyan-400">
                        <IconCamera className="h-6 w-6 mr-2" />
                        <h3 className="text-lg font-bold">Live Monitoring 🎥</h3>
                    </div>
                    <p className="text-gray-400 text-sm leading-relaxed">
                        The core of the system. We use your device's camera to keep a watchful eye. 
                        Simply click <span className="text-green-400 font-bold">Start Monitoring</span> and the system goes into active mode.
                    </p>
                </div>

                <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700 hover:border-purple-500/30 transition-all">
                    <div className="flex items-center mb-3 text-purple-400">
                        <IconMotionSensor className="h-6 w-6 mr-2" />
                        <h3 className="text-lg font-bold">Smart Detection ⚡</h3>
                    </div>
                    <p className="text-gray-400 text-sm leading-relaxed">
                        Advanced algorithms analyze every pixel for movement and listen for sound spikes. 
                        Adjust sensitivity in <span className="text-yellow-400 font-bold">Settings</span> to avoid false alarms from your cat! 🐱
                    </p>
                </div>

                <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700 hover:border-emerald-500/30 transition-all">
                    <div className="flex items-center mb-3 text-emerald-400">
                        <IconCloud className="h-6 w-6 mr-2" />
                        <h3 className="text-lg font-bold">Cloud Sync ☁️</h3>
                    </div>
                    <p className="text-gray-400 text-sm leading-relaxed">
                        Never lose evidence. Enable <span className="text-emerald-400 font-bold">Auto-Sync</span> to automatically upload clips to your preferred storage provider or Google Drive immediately after capture.
                    </p>
                </div>

                <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700 hover:border-pink-500/30 transition-all">
                    <div className="flex items-center mb-3 text-pink-400">
                        <IconBrain className="h-6 w-6 mr-2" />
                        <h3 className="text-lg font-bold">AI Analysis 🧠</h3>
                    </div>
                    <p className="text-gray-400 text-sm leading-relaxed">
                        Powered by <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 font-bold">Gemini 1.5</span>. 
                        Click "Smart Analyze" on any clip to get a detailed breakdown of what happened, including identifying people!
                    </p>
                </div>
            </div>

            <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-2xl p-8 border border-gray-700 mb-8">
                 <div className="flex items-center mb-6 text-orange-400">
                    <IconUserGroup className="h-8 w-8 mr-3" />
                    <h3 className="text-2xl font-bold">Identity Management 👥</h3>
                </div>
                <div className="space-y-4 text-gray-300">
                    <p>
                        Teach the AI to recognize your family, friends, or employees!
                    </p>
                    <ol className="list-decimal list-inside space-y-2 text-sm ml-2">
                        <li>Navigate to the <span className="font-bold text-white">Identities</span> tab.</li>
                        <li>Upload a clear photo of the person.</li>
                        <li>Assign a name (e.g., "Mom", "The Boss").</li>
                        <li>Next time the AI analyzes a video, it will tell you if they were spotted! 🕵️‍♂️</li>
                    </ol>
                </div>
            </div>

            <div className="border-t border-gray-800 pt-6">
                <h4 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-4">Advanced Configuration</h4>
                <p className="text-xs text-gray-500">
                    Power users can configure custom API endpoints for storage, set encryption keys for local data, and choose between different Gemini models for analysis (Flash for speed, Pro for detail).
                </p>
            </div>
        </div>
      </div>
    </div>
  );
};
