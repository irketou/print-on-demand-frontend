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
      <section className="py-20 text-center bg-gradient-to-r from-yellow-400 via-blue-500 to-white">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-4 text-white drop-shadow-lg">
            Créez votre design unique
          </h1>
          <p className="text-xl text-gray-800 mb-8 max-w-2xl mx-auto">
            Générez par IA ou importez votre image – personnalisez t-shirts, mugs et plus.
          </p>
          <Link href="/products" className="btn-primary inline-block">
            /products
          </Link>
        </div>
      </section>

      {/* Products Grid */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12 text-blue-600">Produits populaires</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-2xl shadow-xl overflow-hidden hover:scale-105 transition-transform">
              <div className="relative h-64">
                <Image src={product.image} alt={product.name} fill className="object-cover" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold">{product.name}</h3>
                <p className="text-gray-600 mt-2">${product.price}</p>
                <Link href={`/product/${product.id}`} className="btn-secondary inline-block mt-4 w-full text-center">
                  Personnaliser
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
