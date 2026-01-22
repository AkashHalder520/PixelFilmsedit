'use client';

import { useRef, useState } from 'react';
import { Image, upload } from '@imagekit/next';

interface ImageUploadProps {
  value: string;
  onChange: (url: string) => void;
  placeholder?: string;
}

export default function ImageUpload({ value, onChange, placeholder }: ImageUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setProgress(0);

    try {
      // Get auth params from API
      const authRes = await fetch('/api/imagekit-auth');
      if (!authRes.ok) throw new Error('Failed to get auth');
      const { signature, expire, token, publicKey } = await authRes.json();

      // Upload using official SDK
      const result = await upload({
        file,
        fileName: file.name,
        signature,
        expire,
        token,
        publicKey,
        onProgress: (event) => {
          setProgress(Math.round((event.loaded / event.total) * 100));
        },
      });

      if (result.url) {
        onChange(result.url);
      }
    } catch (error) {
      console.error('Upload error:', error);
      alert('Upload failed. Please try again.');
    } finally {
      setUploading(false);
      setProgress(0);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  }

 
  return (
    <div>
      <div className="flex gap-3">
        <input
          type="url"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="flex-1 px-4 py-3 bg-zinc-700/50 border border-zinc-600 rounded-lg text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
          placeholder={placeholder || "https://ik.imagekit.io/..."}
        />
        <label className="px-4 py-3 bg-purple-600 text-white rounded-lg cursor-pointer hover:bg-purple-700 transition-colors flex items-center gap-2">
          {uploading ? `${progress}%` : '📤 Upload'}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleUpload}
            className="hidden"
            disabled={uploading}
          />
        </label>
      </div>
      {value && (
        <div className="mt-3 rounded-lg overflow-hidden border border-zinc-600">
          <Image urlEndpoint={process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT} width={500} height={500} src={value} alt="Preview" className="w-full h-40 object-cover" />
        </div>
      )}
    </div>
  );
}
