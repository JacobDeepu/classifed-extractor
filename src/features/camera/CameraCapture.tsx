'use client';

import React, { useRef, useState } from 'react';
import { Camera, RefreshCw, Upload } from 'lucide-react';
import { compressImage } from '@/utils/image';

interface CameraCaptureProps {
  onImageCaptured: (base64Image: string) => void;
  isLoading?: boolean;
}

export const CameraCapture: React.FC<CameraCaptureProps> = ({ onImageCaptured, isLoading }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      const compressedBase64 = await compressImage(file);
      setPreview(compressedBase64);
      onImageCaptured(compressedBase64);
    } catch (error) {
      console.error('Error processing image:', error);
      alert('Failed to process image. Please try again.');
    }
  };

  const triggerCapture = () => {
    fileInputRef.current?.click();
  };

  const resetCapture = () => {
    setPreview(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="flex flex-col items-center justify-center w-full space-y-4">
      <input
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        ref={fileInputRef}
        onChange={handleFileChange}
      />

      {!preview ? (
        <button
          onClick={triggerCapture}
          disabled={isLoading}
          className="flex flex-col items-center justify-center w-64 h-64 border-2 border-dashed border-gray-300 rounded-2xl hover:border-blue-500 hover:bg-blue-50 transition-all duration-200"
        >
          <Camera className="w-12 h-12 text-gray-400 mb-2" />
          <span className="text-sm font-medium text-gray-600">Snap Classified Ad</span>
          <span className="text-xs text-gray-400 mt-1">Uses native camera</span>
        </button>
      ) : (
        <div className="relative w-full max-w-sm">
          <img
            src={preview}
            alt="Preview"
            className="w-full rounded-2xl shadow-lg border border-gray-200"
          />
          <div className="absolute top-2 right-2 flex space-x-2">
            <button
              onClick={triggerCapture}
              className="p-2 bg-white/80 backdrop-blur rounded-full shadow-md hover:bg-white"
              title="Retake"
            >
              <RefreshCw className="w-5 h-5 text-gray-700" />
            </button>
          </div>
        </div>
      )}
      
      {isLoading && (
        <div className="flex items-center space-x-2 text-blue-600 animate-pulse">
          <Upload className="w-5 h-5" />
          <span className="text-sm font-medium">Extracting data...</span>
        </div>
      )}
    </div>
  );
};
