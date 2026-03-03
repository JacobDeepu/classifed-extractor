"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { Camera, RefreshCw } from "lucide-react";
import { compressImage } from "@/utils/image";

interface CameraCaptureProps {
  onImageCaptured: (base64Image: string) => void;
  isLoading?: boolean;
}

export const CameraCapture: React.FC<CameraCaptureProps> = ({
  onImageCaptured,
  isLoading,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      const compressedBase64 = await compressImage(file);
      setPreview(compressedBase64);
      onImageCaptured(compressedBase64);
    } catch (error) {
      console.error("Error processing image:", error);
      alert("Failed to process image. Please try again.");
    }
  };

  const triggerCapture = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="flex flex-col items-center justify-center w-full space-y-6">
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
          className="flex flex-col items-center justify-center w-72 h-72 border-2 border-dashed border-border rounded-3xl bg-white hover:bg-secondary hover:border-primary transition-all duration-300 group shadow-sm"
        >
          <div className="bg-secondary p-5 rounded-full mb-4 group-hover:scale-110 transition-transform duration-300">
            <Camera className="w-10 h-10 text-primary" />
          </div>
          <span className="text-lg font-bold text-foreground">Snap Ad</span>
          <span className="text-sm text-muted-foreground mt-1">
            Tap to open camera
          </span>
        </button>
      ) : (
        <div className="relative w-full max-w-sm animate-in fade-in zoom-in-95 duration-500">
          <Image
            src={preview}
            alt="Preview"
            width={400}
            height={400}
            className="w-full h-auto rounded-3xl shadow-xl border-4 border-white object-cover"
            unoptimized
          />
          <div className="absolute -top-3 -right-3 flex space-x-2">
            <button
              onClick={triggerCapture}
              className="p-3 bg-white rounded-full shadow-lg hover:bg-secondary transition-colors border border-border"
              title="Retake"
            >
              <RefreshCw className="w-6 h-6 text-foreground" />
            </button>
          </div>
        </div>
      )}

      {isLoading && (
        <div className="flex items-center space-x-3 bg-white px-6 py-3 rounded-full shadow-sm border border-border animate-bounce">
          <div className="w-2 h-2 bg-primary rounded-full animate-ping" />
          <span className="text-sm font-bold text-foreground tracking-wide">
            Processing Image...
          </span>
        </div>
      )}
    </div>
  );
};
