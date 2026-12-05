'use client';

import React, { useState, useRef } from 'react';
import { createClient } from '@/lib/supabase/client';

type MediaFolder = 'hero' | 'events' | 'testimonials' | 'heads' | 'room' | 'courses';

interface MediaPreset {
  maxWidth: number;
  maxHeight: number;
  hint: string;
}

const FOLDER_PRESETS: Record<MediaFolder, MediaPreset> = {
  hero: {
    maxWidth: 1920,
    maxHeight: 1080,
    hint: 'Recommended: 1920 × 1080 px (16:9)',
  },
  events: {
    maxWidth: 1200,
    maxHeight: 900,
    hint: 'Recommended: 1200 × 900 px (4:3)',
  },
  room: {
    maxWidth: 1000,
    maxHeight: 750,
    hint: 'Recommended: 1000 × 750 px (4:3)',
  },
  heads: {
    maxWidth: 800,
    maxHeight: 1000,
    hint: 'Recommended: 800 × 1000 px (4:5 portrait)',
  },
  testimonials: {
    maxWidth: 600,
    maxHeight: 600,
    hint: 'Recommended: 600 × 600 px (1:1 square)',
  },
  courses: {
    maxWidth: 1200,
    maxHeight: 750,
    hint: 'Recommended: 1200 × 750 px (16:10)',
  },
};

async function resizeImageProportionally(
  file: File,
  maxWidth: number,
  maxHeight: number
): Promise<{ blob: Blob; ext: string }> {
  const fallbackExt = file.name.split('.').pop() || 'jpg';

  if (
    !file.type.startsWith('image/') ||
    file.type === 'image/svg+xml' ||
    file.type === 'image/gif'
  ) {
    return { blob: file, ext: fallbackExt };
  }

  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error('Failed to decode image'));
      image.src = objectUrl;
    });

    const scale = Math.min(1, maxWidth / img.naturalWidth, maxHeight / img.naturalHeight);
    const targetWidth = Math.max(1, Math.round(img.naturalWidth * scale));
    const targetHeight = Math.max(1, Math.round(img.naturalHeight * scale));

    // Skip re-encoding if already within bounds and under 350 KB
    if (scale === 1 && file.size <= 350 * 1024) {
      return { blob: file, ext: fallbackExt };
    }

    const canvas = document.createElement('canvas');
    canvas.width = targetWidth;
    canvas.height = targetHeight;

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return { blob: file, ext: fallbackExt };
    }

    ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

    const webpBlob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, 'image/webp', 0.85)
    );

    if (webpBlob) {
      return { blob: webpBlob, ext: 'webp' };
    }

    return { blob: file, ext: fallbackExt };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

interface MediaUploaderProps {
  label: string;
  accept: string;
  folder: MediaFolder;
  currentUrl?: string;
  recommendedSize?: string;
  onUploadComplete: (url: string) => void;
}

export function MediaUploader({
  label,
  accept,
  folder,
  currentUrl,
  recommendedSize,
  onUploadComplete,
}: MediaUploaderProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [progressText, setProgressText] = useState<string | null>(null);
  const [errorText, setErrorText] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const supabase = createClient();

  const preset = FOLDER_PRESETS[folder];
  const isVideo = accept.includes('video');
  const sizeHint =
    recommendedSize ||
    (isVideo
      ? 'Recommended: MP4 video, 16:9 (1920 × 1080 px)'
      : `${preset.hint} · Auto-resized proportionally without cropping`);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsUploading(true);
      setErrorText(null);

      let uploadBody: Blob = file;
      let ext = file.name.split('.').pop() || 'bin';

      if (file.type.startsWith('image/')) {
        setProgressText('Optimizing image size...');
        const resized = await resizeImageProportionally(
          file,
          preset.maxWidth,
          preset.maxHeight
        );
        uploadBody = resized.blob;
        ext = resized.ext;
      }

      setProgressText('Uploading to storage...');

      // Generate a clean sanitized unique filename
      const cleanName = `${Date.now()}-${Math.random().toString(36).substring(2, 7)}.${ext}`;
      const filePath = `${folder}/${cleanName}`;

      const { error: uploadError } = await supabase.storage
        .from('academy-media')
        .upload(filePath, uploadBody, {
          cacheControl: '3600',
          upsert: true,
        });

      if (uploadError) {
        throw uploadError;
      }

      // Fetch public CDN URL
      const { data } = supabase.storage.from('academy-media').getPublicUrl(filePath);
      onUploadComplete(data.publicUrl);
      setProgressText(null);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Upload failed';
      setErrorText(`Upload error: ${message}`);
      setProgressText(null);
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <label className="text-xs font-sans font-semibold uppercase tracking-wider text-[#19181D]">
        {label}
      </label>

      <div className="flex flex-col items-start gap-2.5">
        {currentUrl && (
          <div className="w-36 aspect-[4/3] bg-[#EBDBCD] border border-[#19181D]/20 overflow-hidden relative">
            {isVideo ? (
              <video src={currentUrl} className="w-full h-full object-contain" muted />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={currentUrl} alt="Preview" className="w-full h-full object-contain" />
            )}
          </div>
        )}

        <div className="w-full flex flex-col gap-1.5">
          <input
            ref={fileInputRef}
            type="file"
            accept={accept}
            onChange={handleFileChange}
            disabled={isUploading}
            className="text-xs font-sans file:mr-3 file:py-1.5 file:px-3 file:border file:border-[#19181D] file:bg-[#F5EFE3] file:text-[#19181D] file:font-semibold hover:file:bg-[#FE6500] file:transition-colors file:cursor-pointer disabled:opacity-50"
          />
          <span className="text-[11px] font-mono text-[#5D5B62] leading-relaxed">
            {sizeHint}
          </span>
          {progressText && (
            <span className="text-[11px] font-sans text-[#FE6500] animate-pulse">
              {progressText}
            </span>
          )}
          {errorText && (
            <span className="text-[11px] font-sans text-red-600">
              {errorText}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
