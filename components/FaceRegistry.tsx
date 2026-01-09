
import React, { useState, useRef } from 'react';
import type { Face } from '../types';
import { IconUserGroup, IconDelete, IconCamera, IconCheckCircle } from './Icons';

interface FaceRegistryProps {
  faces: Face[];
  onAddFace: (face: Face) => void;
  onDeleteFace: (id: string) => void;
}

export const FaceRegistry: React.FC<FaceRegistryProps> = ({ faces, onAddFace, onDeleteFace }) => {
  const [name, setName] = useState('');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && selectedImage) {
      onAddFace({
        id: Date.now().toString(),
        name,
        imageUrl: selectedImage
      });
      setName('');
      setSelectedImage(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-4 lg:p-8">
        <div className="bg-gray-800 rounded-2xl shadow-2xl overflow-hidden border border-gray-700">
            <div className="p-8 border-b border-gray-700 bg-gradient-to-r from-gray-800 to-gray-900">
                <div className="flex items-center space-x-3">
                    <div className="p-3 bg-orange-500/20 rounded-lg text-orange-400">
                        <IconUserGroup className="h-8 w-8" />
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-gray-100">Identity Registry</h2>
                        <p className="text-gray-400 text-sm">Manage known faces for AI recognition.</p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-8">
                {/* Add New Face Form */}
                <div className="lg:col-span-1">
                    <form onSubmit={handleSubmit} className="bg-gray-900/50 p-6 rounded-xl border border-gray-700 space-y-4">
                        <h3 className="text-lg font-bold text-gray-200 mb-4">Add New Identity</h3>
                        
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-1">Name</label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="e.g. John Doe"
                                className="w-full bg-gray-800 border border-gray-600 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-1">Reference Photo</label>
                            <div 
                                onClick={() => fileInputRef.current?.click()}
                                className={`w-full aspect-square rounded-lg border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition-all overflow-hidden relative ${
                                    selectedImage ? 'border-orange-500' : 'border-gray-600 hover:border-gray-500 hover:bg-gray-800'
                                }`}
                            >
                                {selectedImage ? (
                                    <img src={selectedImage} alt="Preview" className="w-full h-full object-cover" />
                                ) : (
                                    <div className="text-center text-gray-500">
                                        <IconCamera className="h-8 w-8 mx-auto mb-2" />
                                        <span className="text-xs">Click to upload photo</span>
                                    </div>
                                )}
                                <input
                                    type="file"
                                    ref={fileInputRef}
                                    onChange={handleFileChange}
                                    accept="image/*"
                                    className="hidden"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={!name || !selectedImage}
                            className="w-full py-3 bg-orange-600 hover:bg-orange-500 disabled:bg-gray-700 disabled:text-gray-500 text-white font-bold rounded-lg transition-all shadow-lg active:scale-95"
                        >
                            Register Identity
                        </button>
                    </form>
                </div>

                {/* Faces Grid */}
                <div className="lg:col-span-2">
                    <h3 className="text-lg font-bold text-gray-200 mb-4 flex items-center justify-between">
                        <span>Known Individuals</span>
                        <span className="text-sm font-normal bg-gray-700 px-2 py-1 rounded-md text-gray-300">{faces.length} Registered</span>
                    </h3>
                    
                    {faces.length === 0 ? (
                        <div className="h-64 flex flex-col items-center justify-center text-gray-500 bg-gray-900/30 rounded-xl border-2 border-dashed border-gray-700">
                            <IconUserGroup className="h-12 w-12 mb-3 opacity-50" />
                            <p>No identities registered yet.</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
                            {faces.map(face => (
                                <div key={face.id} className="relative group">
                                    <div className="aspect-square rounded-xl overflow-hidden border border-gray-700 shadow-md">
                                        <img src={face.imageUrl} alt={face.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-100" />
                                        <div className="absolute bottom-0 left-0 right-0 p-3">
                                            <p className="text-white font-bold text-sm truncate">{face.name}</p>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => onDeleteFace(face.id)}
                                        className="absolute top-2 right-2 p-1.5 bg-red-600 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg hover:bg-red-500"
                                        title="Remove identity"
                                    >
                                        <IconDelete className="h-4 w-4" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    </div>
  );
};
