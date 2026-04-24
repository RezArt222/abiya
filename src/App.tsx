import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import Cart from './components/Cart';
import Footer from './components/Footer';
import { products } from './data';
import { Product, CartItem } from './types';

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const cartItemCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  const handleAddToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (id: string, newQuantity: number) => {
    if (newQuantity < 1) {
      handleRemoveItem(id);
      return;
    }
    setCartItems(prev => 
      prev.map(item => item.id === id ? { ...item, quantity: newQuantity } : item)
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  return (
    <div className="min-h-screen flex flex-col bg-brand-50">
      <Navbar 
        cartItemCount={cartItemCount} 
        onOpenCart={() => setIsCartOpen(true)} 
      />
      
      <main className="flex-1 flex flex-col">
        <Hero />
        
        <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="flex flex-col items-center mb-16">
             <span className="text-brand-800 font-semibold uppercase tracking-[0.4em] text-[10px] mb-6">Tren Sekarang</span>
             <h2 className="text-4xl md:text-5xl font-serif text-center">Pilihan Terbaik</h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-12">
            {products.map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        </section>

        {/* Benefits Section */}
        <section className="bg-brand-100 py-16 border-t border-brand-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-center px-12 md:px-0">
             <div className="flex flex-col items-center">
                <h3 className="font-serif text-xl mb-3">Pengiriman Cepat</h3>
                <p className="text-brand-800 text-sm max-w-[250px]">Gratis ongkir untuk pesanan di atas Rp 500.000 ke seluruh Indonesia.</p>
             </div>
             <div className="flex flex-col items-center">
                <h3 className="font-serif text-xl mb-3">Kualitas Premium</h3>
                <p className="text-brand-800 text-sm max-w-[250px]">Bahan pilihan dengan jahitan yang rapi dan tahan lama.</p>
             </div>
             <div className="flex flex-col items-center">
                <h3 className="font-serif text-xl mb-3">Pengembalian Mudah</h3>
                <p className="text-brand-800 text-sm max-w-[250px]">Garansi 7 hari pengembalian jika barang tidak sesuai ekspektasi.</p>
             </div>
          </div>
        </section>
      </main>

      <Footer />

      <Cart 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
      />
    </div>
  );
}
