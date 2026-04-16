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
    <main className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8 text-blue-600">Tous nos produits</h1>
      <div className="grid md:grid-cols-4 gap-6">
        {allProducts.map((product) => (
          <div key={product.id} className="bg-white rounded-xl shadow p-4">
            <div className="relative h-48 mb-4">
              <Image src={product.image} alt={product.name} fill className="object-cover rounded" />
            </div>
            <h3 className="font-bold text-lg">{product.name}</h3>
            <p className="text-gray-600">${product.price}</p>
            <Link href={`/product/${product.id}`} className="btn-primary inline-block mt-3 w-full text-center text-sm">
              Personnaliser
            </Link>
          </div>
        ))}
      </div>
    </main>
  );
}
