'use client';

import { useDropzone } from 'react-dropzone';
import { useDesignStore } from '@/hooks/useDesignStore';

export default function ImageUploader() {
  const { setImage } = useDesignStore();

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: { 'image/*': ['.png', '.jpg', '.jpeg'] },
    maxSize: 5 * 1024 * 1024,
    onDrop: (files) => {
      if (files[0]) {
        const reader = new FileReader();
        reader.onload = (e) => {
          const result = e.target?.result as string;
          if (result) {
            setImage(result, 'upload');
          }
        };
        reader.readAsDataURL(files[0]);
      }
    },
  });

  return (
    <div
      {...getRootProps()}
      className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all duration-200 hover:border-blue-400 ${
        isDragActive ? 'border-blue-500 bg-blue-50 scale-105' : 'border-gray-300 hover:bg-gray-50'
      }`}
    >
      <input {...getInputProps()} />
      <div className="space-y-2">
        <div className="text-4xl">📁</div>
        {isDragActive ? (
          <p className="text-blue-600 font-medium">Déposez votre image ici...</p>
        ) : (
          <p className="text-gray-600">Glissez-déposez ou cliquez pour télécharger<br/><span className="text-sm">Max 5MB (PNG, JPG, JPEG)</span></p>
        )}
      </div>
    </div>
  );
}
