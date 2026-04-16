import { create } from 'zustand';
import { DesignState } from '@/types/product';

interface DesignStore extends DesignState {
  setImage: (url: string, source: 'upload' | 'ai') => void;
  setColor: (color: string) => void;
  setSize: (size: string) => void;
  setMaterial: (material: string) => void;
  reset: () => void;
}

export const useDesignStore = create<DesignStore>((set) => ({
  imageUrl: null,
  source: null,
  color: '#ffffff',
  size: 'M',
  material: 'Cotton',
  setImage: (url, source) => set({ imageUrl: url, source }),
  setColor: (color) => set({ color }),
  setSize: (size) => set({ size }),
  setMaterial: (material) => set({ material }),
  reset: () => set({ imageUrl: null, source: null, color: '#ffffff', size: 'M', material: 'Cotton' }),
}));
