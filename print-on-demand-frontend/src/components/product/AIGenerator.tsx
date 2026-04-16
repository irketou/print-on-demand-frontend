'use client';

import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { apiClient } from '@/services/apiClient';
import { useDesignStore } from '@/hooks/useDesignStore';

export default function AIGenerator() {
  const [prompt, setPrompt] = useState('');
  const { setImage } = useDesignStore();

  const mutation = useMutation({
    mutationFn: async (promptText: string) => {
      const res = await apiClient.post('/ai/generate', { prompt: promptText });
      return res.data.imageUrl;
    },
    onSuccess: (imageUrl) => {
      setImage(imageUrl, 'ai');
    },
  });

  return (
    <div className="space-y-2">
      <textarea
        className="w-full border rounded p-2"
        rows={3}
        placeholder="Describe your design... e.g., 'a galaxy cat with neon stars'"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
      />
      <button
        onClick={() => mutation.mutate(prompt)}
        disabled={mutation.isPending || !prompt}
        className="bg-purple-600 text-white px-4 py-2 rounded disabled:opacity-50"
      >
        {mutation.isPending ? 'Generating...' : 'Generate with AI'}
      </button>
    </div>
  );
}
