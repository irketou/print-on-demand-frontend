'use client';

import { useState } from 'react';
import { useDesignStore } from '@/hooks/useDesignStore';
import RegistrationModal from './RegistrationModal';

export default function AIGenerator() {
  const [prompt, setPrompt] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const { setImage } = useDesignStore();

  const handleGenerateClick = () => {
    if (!prompt.trim()) return;
    setIsModalOpen(true);
  };

  const handleGenerateWithEmail = async (email: string) => {
    setIsGenerating(true);
    try {
      // Call our API route instead of Hugging Face directly
      const response = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate image');
      }

      const data = await response.json();
      setImage(data.imageUrl, 'ai');
      setPrompt('');
      setIsModalOpen(false);

      // Here you would typically save the email to your database
      console.log('User registered with email:', email);

    } catch (error) {
      console.error('AI generation failed:', error);
      // Fallback to placeholder for demo
      const fallbackUrl = `https://via.placeholder.com/512x512.png?text=${encodeURIComponent(prompt)}`;
      setImage(fallbackUrl, 'ai');
      setPrompt('');
      setIsModalOpen(false);
      alert('Génération IA temporairement indisponible. Utilisation d\'un placeholder.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <>
      <div className="space-y-3">
        <textarea
          className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-purple-400 focus:border-transparent resize-none"
          rows={3}
          placeholder="Décrivez votre design... ex: 'un chat galactique avec des étoiles néon'"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
        />
        <button
          onClick={handleGenerateClick}
          disabled={!prompt.trim() || isGenerating}
          className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-3 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:from-purple-700 hover:to-pink-700 transition-all"
        >
          {isGenerating ? 'Génération en cours...' : '🎨 Générer avec IA (Gratuit)'}
        </button>
        <p className="text-xs text-gray-500 text-center">
          5 générations gratuites avec inscription
        </p>
      </div>

      <RegistrationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onGenerate={handleGenerateWithEmail}
      />
    </>
  );
}
