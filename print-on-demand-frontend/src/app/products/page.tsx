import Link from 'next/link';
import Image from 'next/image';

const allProducts = [
  { id: 'tshirt-1', name: 'Classic T-Shirt', price: 19.99, image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500' },
  { id: 'mug-1', name: 'Ceramic Mug', price: 12.99, image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=500' },
  { id: 'hoodie-1', name: 'Cozy Hoodie', price: 39.99, image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500' },
  { id: 'cap-1', name: 'Baseball Cap', price: 15.99, image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=500' },
];

export default function ProductsPage() {
  return (
    <main className="min-h-screen py-12 bg-gradient-to-br from-blue-50 via-white to-yellow-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-blue-600">Tous nos produits</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Découvrez notre collection de produits personnalisables. Choisissez votre favori et créez quelque chose d'unique !
          </p>
        </div>
        <div className="grid md:grid-cols-4 gap-8">
          {allProducts.map((product) => (
            <div key={product.id} className="bg-white rounded-2xl shadow-xl overflow-hidden hover:scale-105 hover:shadow-2xl transition-all duration-300 group">
              <div className="relative h-48 overflow-hidden">
                <Image src={product.image} alt={product.name} fill className="object-cover group-hover:scale-110 transition-transform duration-300" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              <div className="p-6">
                <h3 className="font-bold text-lg text-gray-800 mb-2">{product.name}</h3>
                <p className="text-gray-600 mb-4">${product.price}</p>
                <Link href={`/product/${product.id}`} className="btn-primary inline-block w-full text-center py-2 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200">
                  🎨 Personnaliser
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
