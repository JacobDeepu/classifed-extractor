"use client";

import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ClassifiedAd, ClassifiedAdSchema } from "@/types";
import { Save, X, Phone, MapPin, Tag, AlignLeft, IndianRupee, Type, Mail, Database, ChevronDown } from "lucide-react";
import { useState } from "react";
import { cn } from "@/utils/cn";

interface AdEditorProps {
  initialData: Partial<ClassifiedAd>;
  onSave: (data: ClassifiedAd) => void;
  onCancel: () => void;
  isSaving?: boolean;
}

export function generateUUID() {
  // Try crypto.randomUUID if available (secure contexts)
  try {
    if (typeof crypto !== "undefined" && crypto.randomUUID) {
      return crypto.randomUUID();
    }
  } catch {
    // Ignore error and fallback
  }

  // Fallback for non-secure contexts or when crypto.randomUUID is not available
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

export const AdEditor: React.FC<AdEditorProps> = ({
  initialData,
  onSave,
  onCancel,
  isSaving,
}) => {
  const [showRaw, setShowRaw] = useState(false);
  
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ClassifiedAd>({
    resolver: zodResolver(ClassifiedAdSchema),
    mode: "onChange"
  });

  useEffect(() => {
    reset({
      id: generateUUID(),
      timestamp: new Date().toISOString(),
      contact_email: "",
      raw_text: "",
      metadata: {},
      ...initialData,
    });
  }, [initialData, reset]);

  return (
    <form
      onSubmit={handleSubmit(onSave)}
      className="w-full max-w-lg bg-white rounded-2xl shadow-xl border border-border overflow-hidden flex flex-col animate-in fade-in slide-in-from-bottom-2 duration-300"
    >
      {/* Header - Fixed Compact */}
      <div className="px-4 py-3 border-b border-border flex justify-between items-center bg-secondary/10 shrink-0">
        <div className="flex items-center gap-2">
          <div className="bg-primary/20 p-1.5 rounded-lg">
            <AlignLeft className="w-4 h-4 text-primary" />
          </div>
          <h2 className="text-sm font-black text-foreground uppercase tracking-wider">
            Review Extraction
          </h2>
        </div>
        <button
          type="button"
          onClick={onCancel}
          className="p-1 hover:bg-secondary rounded-md transition-colors"
        >
          <X className="w-5 h-5 text-muted-foreground" />
        </button>
      </div>

      {/* Single Scrollable Area with Dense Layout */}
      <div className="p-4 space-y-4 max-h-[60vh] overflow-y-auto custom-scrollbar overflow-x-hidden">
        
        {/* Row 1: Headline - Most Important */}
        <div className="space-y-1">
          <label className="text-[10px] font-black text-muted-foreground ml-1 uppercase flex items-center gap-1">
            <Type className="w-3 h-3" /> Headline / Title
          </label>
          <input
            {...register("title")}
            className="w-full p-2.5 bg-muted border border-border rounded-xl focus:ring-2 focus:ring-primary focus:bg-white outline-none transition-all text-sm font-bold"
            placeholder="Ad Title"
          />
          {errors.title && (
            <p className="text-[10px] text-red-500 font-bold ml-1">{errors.title.message}</p>
          )}
        </div>

        {/* Row 2: Category & Price */}
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="text-[10px] font-black text-muted-foreground ml-1 uppercase flex items-center gap-1">
              <Tag className="w-3 h-3" /> Category
            </label>
            <input
              {...register("category")}
              className="w-full p-2.5 bg-muted border border-border rounded-xl focus:ring-2 focus:ring-primary focus:bg-white outline-none transition-all text-sm font-bold"
              placeholder="e.g. Job"
            />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-black text-muted-foreground ml-1 uppercase flex items-center gap-1">
              <IndianRupee className="w-3 h-3" /> Price
            </label>
            <input
              {...register("price")}
              className="w-full p-2.5 bg-muted border border-border rounded-xl focus:ring-2 focus:ring-primary focus:bg-white outline-none transition-all text-sm font-bold text-primary"
              placeholder="Price"
            />
          </div>
        </div>

        {/* Row 3: Description - Large & Readable */}
        <div className="space-y-1">
          <label className="text-[10px] font-black text-muted-foreground ml-1 uppercase flex items-center gap-1">
            <AlignLeft className="w-3 h-3" /> Description
          </label>
          <textarea
            {...register("description")}
            rows={5}
            className="w-full p-3 bg-muted border border-border rounded-xl focus:ring-2 focus:ring-primary focus:bg-white outline-none transition-all text-xs font-semibold leading-relaxed resize-none"
            placeholder="Full ad text..."
          />
          {errors.description && (
            <p className="text-[10px] text-red-500 font-bold ml-1">{errors.description.message}</p>
          )}
        </div>

        {/* Row 4: Phone & Email */}
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="text-[10px] font-black text-muted-foreground ml-1 uppercase flex items-center gap-1">
              <Phone className="w-3 h-3" /> Phone
            </label>
            <input
              {...register("contact_phone")}
              className="w-full p-2.5 bg-muted border border-border rounded-xl focus:ring-2 focus:ring-primary focus:bg-white outline-none transition-all text-sm font-bold"
              placeholder="Phone"
            />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-black text-muted-foreground ml-1 uppercase flex items-center gap-1">
              <Mail className="w-3 h-3" /> Email
            </label>
            <input
              {...register("contact_email")}
              className="w-full p-2.5 bg-muted border border-border rounded-xl focus:ring-2 focus:ring-primary focus:bg-white outline-none transition-all text-sm font-bold"
              placeholder="Email"
            />
          </div>
        </div>

        {/* Row 5: Location */}
        <div className="space-y-1">
          <label className="text-[10px] font-black text-muted-foreground ml-1 uppercase flex items-center gap-1">
            <MapPin className="w-3 h-3" /> Location
          </label>
          <input
            {...register("location")}
            className="w-full p-2.5 bg-muted border border-border rounded-xl focus:ring-2 focus:ring-primary focus:bg-white outline-none transition-all text-sm font-bold"
            placeholder="e.g. Ernakulam"
          />
        </div>

        {/* Expandable Raw Text for verification */}
        <div className="pt-2">
          <button 
            type="button"
            onClick={() => setShowRaw(!showRaw)}
            className="flex items-center gap-1.5 text-[10px] font-black text-muted-foreground uppercase tracking-widest hover:text-primary transition-colors"
          >
            <Database className="w-3 h-3" /> Raw Extraction Data
            <ChevronDown className={cn("w-3 h-3 transition-transform", showRaw && "rotate-180")} />
          </button>
          {showRaw && (
            <div className="mt-2 p-3 bg-secondary/10 border border-border rounded-xl animate-in fade-in slide-in-from-top-1 duration-200">
              <textarea
                {...register("raw_text")}
                rows={3}
                readOnly
                className="w-full bg-transparent border-none outline-none text-[10px] font-mono text-muted-foreground resize-none leading-relaxed"
              />
            </div>
          )}
        </div>
      </div>

      {/* Primary Action Footer */}
      <div className="p-3 bg-secondary/5 border-t border-border shrink-0">
        <button
          type="submit"
          disabled={isSaving}
          className="w-full py-3.5 bg-primary text-primary-foreground rounded-2xl font-black text-sm uppercase tracking-widest hover:opacity-90 active:scale-[0.98] disabled:opacity-50 transition-all flex items-center justify-center gap-2 shadow-md shadow-primary/20"
        >
          {isSaving ? (
            <span className="animate-spin rounded-full h-4 w-4 border-2 border-white/30 border-t-white"></span>
          ) : (
            <>
              <Save className="w-4 h-4" />
              <span>Confirm & Save</span>
            </>
          )}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="w-full mt-2 py-2 text-[10px] font-black text-muted-foreground uppercase tracking-widest hover:text-red-500 transition-colors"
        >
          Skip this ad
        </button>
      </div>
    </form>
  );
};
