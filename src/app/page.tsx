'use client';

import { useState } from 'react';
import { CameraCapture } from '@/features/camera/CameraCapture';
import { AdEditor } from '@/features/editor/AdEditor';
import { ClassifiedAd } from '@/types';
import { Layout } from 'lucide-react';

export default function Home() {
  const [isExtracting, setIsExtracting] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [extractedData, setExtractedData] = useState<Partial<ClassifiedAd> | null>(null);

  const handleImageCaptured = async (base64Image: string) => {
    setIsExtracting(true);
    try {
      const response = await fetch('/api/extract', {
        method: 'POST',
        body: JSON.stringify({ image: base64Image }),
        headers: {
          'Content-Type': 'application/json',
        },
      });

      const result = await response.json();
      if (result.data) {
        setExtractedData(result.data);
      } else {
        throw new Error(result.error || 'Failed to extract data');
      }
    } catch (error) {
      console.error('Capture error:', error);
      alert('Failed to extract data from image. Please try again.');
    } finally {
      setIsExtracting(false);
    }
  };

  const handleSave = async (data: ClassifiedAd) => {
    setIsSaving(true);
    try {
      const response = await fetch('/api/save', {
        method: 'POST',
        body: JSON.stringify(data),
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        alert('Data saved successfully to Google Sheets!');
        setExtractedData(null); // Reset for next capture
      } else {
        const result = await response.json();
        throw new Error(result.error || 'Failed to save data');
      }
    } catch (error) {
      console.error('Save error:', error);
      const message = error instanceof Error ? error.message : 'Unknown error occurred';
      alert(`Error saving: ${message}`);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col items-center p-4 md:p-8">
      <header className="w-full max-w-4xl flex items-center justify-between mb-8">
        <div className="flex items-center space-x-3">
          <div className="bg-blue-600 p-2 rounded-xl shadow-lg shadow-blue-200">
            <Layout className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
            Classified<span className="text-blue-600">Extractor</span>
          </h1>
        </div>
      </header>

      <div className="w-full max-w-4xl flex flex-col items-center">
        {!extractedData ? (
          <div className="mt-12 text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Digitize Ads Instantly</h2>
            <p className="text-gray-500 mb-12 max-w-md mx-auto">
              Snap a photo of any classified ad. AI will extract the details and save them directly to your Excel.
            </p>
            <CameraCapture 
              onImageCaptured={handleImageCaptured} 
              isLoading={isExtracting} 
            />
          </div>
        ) : (
          <div className="w-full flex flex-col items-center">
            <AdEditor
              initialData={extractedData}
              onSave={handleSave}
              onCancel={() => setExtractedData(null)}
              isSaving={isSaving}
            />
          </div>
        )}
      </div>

      <footer className="mt-auto pt-12 text-sm text-gray-400">
        &copy; 2026 Classified Extractor MVP
      </footer>
    </main>
  );
}
