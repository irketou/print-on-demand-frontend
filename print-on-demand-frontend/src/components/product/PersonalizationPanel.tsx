'use client';

import { useDesignStore } from '@/hooks/useDesignStore';
import { HexColorPicker } from 'react-colorful';

export default function PersonalizationPanel() {
  const { color, setColor, size, setSize, material, setMaterial } = useDesignStore();

  return (
    <div className="space-y-5 p-5 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-yellow-200">
      <div>
        <label className="block font-semibold text-blue-700 mb-2">Couleur du produit</label>
        <HexColorPicker color={color} onChange={setColor} />
        <p className="text-xs text-gray-500 mt-2">La couleur s'applique en superposition</p>
      </div>
      <div>
        <label className="block font-semibold text-blue-700 mb-2">Taille</label>
        <select value={size} onChange={(e) => setSize(e.target.value)} className="w-full p-2 border border-yellow-300 rounded-lg focus:ring-2 focus:ring-blue-400">
          <option>S</option><option>M</option><option>L</option><option>XL</option>
        </select>
      </div>
      <div>
        <label className="block font-semibold text-blue-700 mb-2">Matière</label>
        <select value={material} onChange={(e) => setMaterial(e.target.value)} className="w-full p-2 border border-yellow-300 rounded-lg">
          <option>Coton</option><option>Polyester</option><option>Lin</option>
        </select>
      </div>
    </div>
  );
}
