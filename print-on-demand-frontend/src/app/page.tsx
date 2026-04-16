import Link from 'next/link';
import Image from 'next/image';

// Mock product data – later replace with real API
const products = [
  { id: 'tshirt-1', name: 'Classic T-Shirt', price: 19.99, image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500', color: '#ffffff' },
  { id: 'mug-1', name: 'Ceramic Mug', price: 12.99, image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=500', color: '#ffffff' },
  { id: 'hoodie-1', name: 'Cozy Hoodie', price: 39.99, image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500', color: '#1e293b' },
];

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 text-center bg-gradient-to-r from-yellow-400 via-blue-500 to-purple-600 overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative container mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white drop-shadow-2xl animate-pulse">
            Créez votre design unique
          </h1>
          <p className="text-xl md:text-2xl text-gray-100 mb-8 max-w-3xl mx-auto drop-shadow-lg">
            Générez par IA ou importez votre image – personnalisez t-shirts, mugs et plus avec notre outil intuitif.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/products" className="btn-primary inline-block text-lg px-8 py-4 shadow-2xl hover:shadow-3xl transform hover:scale-110 transition-all duration-300">
              🛍️ Découvrir les produits
            </Link>
            <Link href="/product/tshirt-1" className="btn-secondary inline-block text-lg px-8 py-4 shadow-2xl hover:shadow-3xl transform hover:scale-110 transition-all duration-300">
              🎨 Commencer à créer
            </Link>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent"></div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-blue-600">Pourquoi nous choisir ?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100 shadow-lg hover:shadow-xl transition-shadow">
              <div className="text-5xl mb-4">🤖</div>
              <h3 className="text-xl font-bold mb-2">IA Générative</h3>
              <p className="text-gray-600">Créez des designs uniques avec notre IA avancée</p>
            </div>
            <div className="text-center p-6 rounded-2xl bg-gradient-to-br from-yellow-50 to-yellow-100 shadow-lg hover:shadow-xl transition-shadow">
              <div className="text-5xl mb-4">🎨</div>
              <h3 className="text-xl font-bold mb-2">Personnalisation Facile</h3>
              <p className="text-gray-600">Redimensionnez, colorez et positionnez votre design parfaitement</p>
            </div>
            <div className="text-center p-6 rounded-2xl bg-gradient-to-br from-purple-50 to-purple-100 shadow-lg hover:shadow-xl transition-shadow">
              <div className="text-5xl mb-4">⚡</div>
              <h3 className="text-xl font-bold mb-2">Qualité Premium</h3>
              <p className="text-gray-600">Impression haute qualité sur des produits durables</p>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-blue-600">Produits populaires</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {products.map((product) => (
              <div key={product.id} className="bg-white rounded-2xl shadow-xl overflow-hidden hover:scale-105 hover:shadow-2xl transition-all duration-300 group">
                <div className="relative h-64 overflow-hidden">
                  <Image src={product.image} alt={product.name} fill className="object-cover group-hover:scale-110 transition-transform duration-300" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{product.name}</h3>
                  <p className="text-gray-600 mb-4">${product.price}</p>
                  <Link href={`/product/${product.id}`} className="btn-secondary inline-block w-full text-center py-3 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200">
                    ✏️ Personnaliser
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
