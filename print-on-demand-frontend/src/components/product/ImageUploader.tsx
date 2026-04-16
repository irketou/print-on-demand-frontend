'use client';

import { useDropzone } from 'react-dropzone';
import { useMutation } from '@tanstack/react-query';
import { apiClient } from '@/services/apiClient';
import { useDesignStore } from '@/hooks/useDesignStore';

export default function ImageUploader() {
  const { setImage } = useDesignStore();

  const mutation = useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append('design', file);
      const res = await apiClient.post('/upload/design', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      return res.data.imageUrl;
    },
    onSuccess: (imageUrl) => {
      setImage(imageUrl, 'upload');
    },
  });

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: { 'image/*': ['.png', '.jpg', '.jpeg'] },
    maxSize: 5 * 1024 * 1024,
    onDrop: (files) => {
      if (files[0]) mutation.mutate(files[0]);
    },
  });

  return (
    <div
      {...getRootProps()}
      className={`border-2 border-dashed rounded p-4 text-center cursor-pointer ${isDragActive ? 'border-blue-500 bg-blue-50' : 'border-gray-300'}`}
    >
      <input {...getInputProps()} />
      {isDragActive ? <p>Drop your image here...</p> : <p>Drag & drop or click to upload (max 5MB)</p>}
      {mutation.isPending && <p className="text-sm mt-2">Uploading...</p>}
    </div>
  );
}
