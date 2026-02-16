'use client';

import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ClassifiedAd, ClassifiedAdSchema, AdCategorySchema } from '@/types';
import { Save, X } from 'lucide-react';

interface AdEditorProps {
  initialData: Partial<ClassifiedAd>;
  onSave: (data: ClassifiedAd) => void;
  onCancel: () => void;
  isSaving?: boolean;
}

export const AdEditor: React.FC<AdEditorProps> = ({
  initialData,
  onSave,
  onCancel,
  isSaving,
}) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ClassifiedAd>({
    resolver: zodResolver(ClassifiedAdSchema),
    defaultValues: {
      id: crypto.randomUUID(),
      timestamp: new Date().toISOString(),
      ...initialData,
    },
  });

  useEffect(() => {
    reset({
      id: crypto.randomUUID(),
      timestamp: new Date().toISOString(),
      ...initialData,
    });
  }, [initialData, reset]);

  return (
    <form
      onSubmit={handleSubmit(onSave)}
      className="w-full max-w-2xl bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden"
    >
      <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
        <h2 className="text-xl font-semibold text-gray-800">Review Extraction</h2>
        <button
          type="button"
          onClick={onCancel}
          className="text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
        {/* Title */}
        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Headline / Title</label>
          <input
            {...register('title')}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
            placeholder="e.g. 2BHK Flat for Sale"
          />
          {errors.title && <p className="text-xs text-red-500">{errors.title.message}</p>}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Category */}
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Category</label>
            <select
              {...register('category')}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            >
              {AdCategorySchema.options.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          {/* Price */}
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Price / Salary</label>
            <input
              {...register('price')}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="e.g. ₹50,00,000"
            />
          </div>
        </div>

        {/* Description */}
        <div className="space-y-1">
          <label className="text-sm font-medium text-gray-700">Description</label>
          <textarea
            {...register('description')}
            rows={4}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none"
            placeholder="Full ad description..."
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Phone */}
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Contact Phone</label>
            <input
              {...register('contact_phone')}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="e.g. 9876543210"
            />
          </div>

          {/* Location */}
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Location</label>
            <input
              {...register('location')}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="e.g. Ernakulam"
            />
          </div>
        </div>
      </div>

      <div className="p-6 bg-gray-50 border-t border-gray-100 flex space-x-4">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 py-3 px-4 border border-gray-300 rounded-xl text-gray-700 font-medium hover:bg-gray-100 transition-colors"
        >
          Discard
        </button>
        <button
          type="submit"
          disabled={isSaving}
          className="flex-1 py-3 px-4 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center space-x-2"
        >
          {isSaving ? (
            <span className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></span>
          ) : (
            <>
              <Save className="w-5 h-5" />
              <span>Save to Sheet</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
};
