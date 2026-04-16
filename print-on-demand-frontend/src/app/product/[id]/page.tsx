import { notFound } from 'next/navigation';
import ProductPreview from '@/components/product/ProductPreview';
import ImageUploader from '@/components/product/ImageUploader';
import PersonalizationPanel from '@/components/product/PersonalizationPanel';
import AIGenerator from '@/components/product/AIGenerator';

const productsDB: Record<string, { name: string; mockupUrl: string; basePrice: number }> = {
  'tshirt-1': { name: 'Classic T-Shirt', mockupUrl: 'https://via.placeholder.com/400x500/ffffff/000000?text=T-Shirt', basePrice: 19.99 },
  'mug-1': { name: 'Ceramic Mug', mockupUrl: 'https://via.placeholder.com/400x400/ffffff/000000?text=Mug', basePrice: 12.99 },
  'hoodie-1': { name: 'Cozy Hoodie', mockupUrl: 'https://via.placeholder.com/400x500/1e293b/ffffff?text=Hoodie', basePrice: 39.99 },
  'cap-1': { name: 'Baseball Cap', mockupUrl: 'https://via.placeholder.com/400x300/ffffff/000000?text=Cap', basePrice: 15.99 },
};

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductPage({ params }: PageProps) {
  const { id } = await params;
  const product = productsDB[id];

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen py-8 bg-gradient-to-br from-yellow-50 via-white to-blue-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-blue-600">
            Personnalisez votre {product.name}
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Ajoutez votre design unique et personnalisez les couleurs, tailles et matériaux
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Product Preview */}
          <div className="flex justify-center sticky top-8">
            <div className="transform hover:scale-105 transition-transform duration-300">
              <ProductPreview baseImageUrl={product.mockupUrl} />
            </div>
          </div>

          {/* Customization Panel */}
          <div className="space-y-6">
            {/* Upload or Generate Image */}
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-yellow-200">
              <h2 className="text-2xl font-bold mb-4 text-blue-700 flex items-center">
                <span className="mr-2">🎨</span> Votre design
              </h2>
              <div className="space-y-4">
                <ImageUploader />
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-300"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-4 bg-white text-gray-500">ou</span>
                  </div>
                </div>
                <AIGenerator />
              </div>
            </div>

            {/* Personalization Options */}
            <PersonalizationPanel />

            {/* Add to Cart */}
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-yellow-200">
              <div className="flex justify-between items-center mb-4">
                <span className="text-lg font-semibold text-gray-700">Prix total:</span>
                <span className="text-3xl font-bold text-blue-600">${product.basePrice}</span>
              </div>
              <button className="btn-primary w-full py-4 text-lg font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200">
                🛒 Ajouter au panier
              </button>
              <p className="text-xs text-gray-500 text-center mt-2">
                Livraison gratuite • Retours faciles • Qualité garantie
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
