
import React from 'react';
import { IconCamera, IconCameraOff, IconShieldLock, IconDashboard, IconUserGroup, IconHelp } from './Icons';
import type { AppView } from '../types';

interface HeaderProps {
  isMonitoring: boolean;
  onToggleMonitoring: () => void;
  currentView: AppView;
  onChangeView: (view: AppView) => void;
  onOpenHelp: () => void;
}

export const Header: React.FC<HeaderProps> = ({ isMonitoring, onToggleMonitoring, currentView, onChangeView, onOpenHelp }) => {
  return (
    <header className="bg-gray-800/80 backdrop-blur-md sticky top-0 z-40 shadow-xl border-b border-gray-700">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => onChangeView('dashboard')}>
            <div className="bg-gradient-to-tr from-cyan-600 to-blue-600 p-2 rounded-lg">
                <IconShieldLock className="h-6 w-6 text-white" />
            </div>
            <h1 className="hidden sm:block text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-100 to-gray-400 tracking-tight">
              AI Security Monitor
            </h1>
          </div>

          {/* Navigation */}
          <div className="flex items-center bg-gray-900/50 p-1 rounded-lg border border-gray-700/50">
            <button
                onClick={() => onChangeView('dashboard')}
                className={`flex items-center px-3 py-1.5 rounded-md text-xs font-bold transition-all ${
                    currentView === 'dashboard' 
                    ? 'bg-gray-700 text-white shadow-sm' 
                    : 'text-gray-400 hover:text-white hover:bg-gray-800'
                }`}
            >
                <IconDashboard className="h-4 w-4 mr-2" />
                Dashboard
            </button>
            <button
                onClick={() => onChangeView('identities')}
                className={`flex items-center px-3 py-1.5 rounded-md text-xs font-bold transition-all ${
                    currentView === 'identities' 
                    ? 'bg-orange-600 text-white shadow-sm' 
                    : 'text-gray-400 hover:text-white hover:bg-gray-800'
                }`}
            >
                <IconUserGroup className="h-4 w-4 mr-2" />
                Identities
            </button>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-3">
             <button 
                onClick={onOpenHelp}
                className="p-2 text-gray-400 hover:text-cyan-400 hover:bg-cyan-400/10 rounded-full transition-colors"
                title="Help & Documentation"
            >
                <IconHelp className="h-6 w-6" />
            </button>

            <button
                onClick={onToggleMonitoring}
                className={`flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-lg text-white focus:outline-none transition-all duration-200 ${
                isMonitoring
                    ? 'bg-red-600 hover:bg-red-700 shadow-red-500/20'
                    : 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-500/20'
                }`}
            >
                {isMonitoring ? (
                <IconCameraOff className="h-5 w-5 mr-2" />
                ) : (
                <IconCamera className="h-5 w-5 mr-2" />
                )}
                {isMonitoring ? 'Stop' : 'Start'}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
