import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-blue-600">
          <span className="bg-yellow-400 px-2 py-1 rounded">Print</span>OnDemand
        </Link>
        <nav className="space-x-6">
          <Link href="/products" className="text-gray-700 hover:text-yellow-500">Produits</Link>
          <Link href="/account" className="text-gray-700 hover:text-yellow-500">Mon compte</Link>
          <Link href="/cart" className="text-gray-700 hover:text-yellow-500">Panier 🛒</Link>
        </nav>
      </div>
    </header>
  );
}
