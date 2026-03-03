"use client";

import { useState } from "react";
import { CameraCapture } from "@/features/camera/CameraCapture";
import { AdEditor } from "@/features/editor/AdEditor";
import { ClassifiedAd } from "@/types";
import { Layout } from "lucide-react";
import { cn } from "@/utils/cn";

export default function Home() {
  const [isExtracting, setIsExtracting] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [extractedAds, setExtractedAds] = useState<ClassifiedAd[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(-1);
  const [totalInSession, setTotalInSession] = useState<number>(0);

  const handleImageCaptured = async (base64Image: string) => {
    setIsExtracting(true);
    try {
      const response = await fetch("/api/extract", {
        method: "POST",
        body: JSON.stringify({ image: base64Image }),
        headers: { "Content-Type": "application/json" },
      });

      const result = await response.json();
      if (result.data && Array.isArray(result.data)) {
        setExtractedAds(result.data);
        setTotalInSession(result.data.length);
        setCurrentIndex(0); // Start reviewing the first ad
      } else {
        throw new Error(result.error || "Failed to extract data");
      }
    } catch (error) {
      console.error("Capture error:", error);
      alert("Failed to extract data. Please try again.");
    } finally {
      setIsExtracting(false);
    }
  };

  const handleSave = async (data: ClassifiedAd) => {
    setIsSaving(true);
    try {
      const response = await fetch("/api/save", {
        method: "POST",
        body: JSON.stringify(data),
        headers: { "Content-Type": "application/json" },
      });

      if (response.ok) {
        if (currentIndex < extractedAds.length - 1) {
          setCurrentIndex((prev) => prev + 1);
        } else {
          // Finished all ads
          setExtractedAds([]);
          setCurrentIndex(-1);
          setTotalInSession(0);
          alert("All ads saved successfully!");
        }
      } else {
        const result = await response.json();
        throw new Error(result.error || "Failed to save data");
      }
    } catch (error: unknown) {
      console.error("Save error:", error);

      const message = error instanceof Error ? error.message : "Unknown error";
      alert(`Error saving: ${message}`);
    } finally {
      setIsSaving(false);
    }
  };

  const handleSkip = () => {
    if (currentIndex < extractedAds.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setExtractedAds([]);
      setCurrentIndex(-1);
      setTotalInSession(0);
    }
  };

  return (
    <main className="min-h-screen bg-background flex flex-col items-center p-4 md:p-8">
      <header className="w-full max-w-4xl flex items-center justify-between mb-8">
        <div className="flex items-center space-x-3">
          <div className="bg-primary p-2.5 rounded-2xl shadow-sm">
            <Layout className="w-6 h-6 text-primary-foreground" />
          </div>
          <h1 className="text-2xl font-bold text-foreground tracking-tight">
            Classified<span className="text-primary">Extractor</span>
          </h1>
        </div>
        {currentIndex !== -1 && (
          <div className="flex items-center space-x-2 bg-secondary/50 px-5 py-2.5 rounded-2xl border border-primary/20 shadow-sm animate-in fade-in slide-in-from-top-2 duration-500">
            <div className="flex -space-x-1">
              {Array.from({ length: Math.min(totalInSession, 3) }).map(
                (_, i) => (
                  <div
                    key={i}
                    className={cn(
                      "w-2.5 h-2.5 rounded-full border border-white transition-colors",
                      i < currentIndex ? "bg-green-500" : "bg-primary/40",
                    )}
                  />
                ),
              )}
            </div>
            <span className="text-xs font-bold text-foreground tracking-tight uppercase">
              AD {currentIndex + 1} OF {totalInSession}
            </span>
          </div>
        )}
      </header>

      <div className="w-full max-w-lg flex flex-col items-center flex-1">
        {currentIndex === -1 ? (
          <div className="text-center animate-in fade-in slide-in-from-bottom-4 duration-700 mt-12">
            <h2 className="text-4xl font-extrabold text-foreground mb-4 leading-tight">
              Digitize Ads <br className="md:hidden" /> Instantly
            </h2>
            <p className="text-muted-foreground mb-12 max-w-md mx-auto text-lg leading-relaxed">
              Snap a photo of classified ads. Our AI will extract details for
              your review.
            </p>
            <CameraCapture
              onImageCaptured={handleImageCaptured}
              isLoading={isExtracting}
            />
          </div>
        ) : (
          <div className="w-full flex flex-col items-center animate-in fade-in zoom-in-95 duration-500">
            <div className="w-full mb-6 flex justify-between items-end px-2">
              <div className="space-y-1">
                <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">
                  Current Task
                </span>
                <h3 className="text-xl font-bold text-foreground">
                  Verify Info
                </h3>
              </div>
              <div className="text-right">
                <span className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em]">
                  Progress
                </span>
                <p className="text-sm font-bold text-foreground">
                  {currentIndex + 1} / {totalInSession}
                </p>
              </div>
            </div>

            <AdEditor
              key={`${currentIndex}-${extractedAds[currentIndex]?.id || "ad"}`}
              initialData={extractedAds[currentIndex]}
              onSave={handleSave}
              onCancel={handleSkip}
              isSaving={isSaving}
            />
            <button
              onClick={() => {
                if (confirm("Are you sure you want to discard all progress?")) {
                  setExtractedAds([]);
                  setCurrentIndex(-1);
                }
              }}
              className="mt-8 text-xs font-bold text-muted-foreground/60 hover:text-red-500 transition-all uppercase tracking-widest py-2 px-4 rounded-xl hover:bg-red-50"
            >
              Cancel Session
            </button>
          </div>
        )}
      </div>

      <footer className="mt-12 py-8 text-sm text-muted-foreground font-medium">
        &copy; 2026 Classified Extractor
      </footer>
    </main>
  );
}
