'use client';

import { useDesignStore } from '@/hooks/useDesignStore';
import { HexColorPicker } from 'react-colorful';

export default function PersonalizationPanel() {
  const { color, setColor, size, setSize, material, setMaterial } = useDesignStore();

  return (
    <div className="space-y-6 p-6 bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-yellow-200">
      <h2 className="text-2xl font-bold text-blue-700 mb-4">Personnalisation</h2>

      <div className="space-y-4">
        <div>
          <label className="block font-semibold text-blue-700 mb-3">Couleur du produit</label>
          <div className="flex flex-col items-center space-y-3">
            <HexColorPicker color={color} onChange={setColor} />
            <div className="flex items-center space-x-2">
              <div
                className="w-8 h-8 rounded-full border-2 border-gray-300"
                style={{ backgroundColor: color }}
              ></div>
              <input
                type="text"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                className="border border-gray-300 rounded px-2 py-1 text-sm w-24"
                placeholder="#ffffff"
              />
            </div>
          </div>
          <p className="text-xs text-gray-500 mt-2">La couleur s'applique en superposition sur le produit</p>
        </div>

        <div>
          <label className="block font-semibold text-blue-700 mb-2">Taille</label>
          <select
            value={size}
            onChange={(e) => setSize(e.target.value)}
            className="w-full p-3 border border-yellow-300 rounded-lg focus:ring-2 focus:ring-blue-400 bg-white"
          >
            <option value="S">S - Small</option>
            <option value="M">M - Medium</option>
            <option value="L">L - Large</option>
            <option value="XL">XL - Extra Large</option>
          </select>
        </div>

        <div>
          <label className="block font-semibold text-blue-700 mb-2">Matière</label>
          <select
            value={material}
            onChange={(e) => setMaterial(e.target.value)}
            className="w-full p-3 border border-yellow-300 rounded-lg focus:ring-2 focus:ring-blue-400 bg-white"
          >
            <option value="Cotton">Coton - Confortable et durable</option>
            <option value="Polyester">Polyester - Léger et résistant</option>
            <option value="Lin">Lin - Naturel et respirant</option>
          </select>
        </div>
      </div>
    </div>
  );
}
