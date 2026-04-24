import { Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  cartItemCount: number;
  onOpenCart: () => void;
}

export default function Navbar({ cartItemCount, onOpenCart }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = ['Koleksi Baru', 'Pakaian', 'Aksesoris', 'Jurnal', 'Tentang Kami'];

  return (
    <nav className="fixed top-0 w-full z-40 bg-brand-50/90 backdrop-blur-md border-b border-brand-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Mobile menu button */}
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="p-2 text-brand-900 hover:text-brand-800 focus:outline-none"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>

          {/* Logo */}
          <div className="flex-1 lg:flex-none flex justify-center lg:justify-start">
            <a href="#" className="font-serif text-3xl italic font-normal tracking-tighter lowercase">
              abiya<span className="font-bold uppercase not-italic text-sm tracking-widest ml-1 text-brand-900">fashion</span>
            </a>
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex flex-1 justify-center items-center space-x-8 text-[11px] uppercase tracking-[0.2em] font-semibold">
            {navLinks.map((link) => (
              <a key={link} href="#" className="hover:text-brand-500 transition-colors">
                {link}
              </a>
            ))}
          </div>

          {/* Right Icons */}
          <div className="flex items-center space-x-4 lg:space-x-6 text-[11px] uppercase tracking-[0.2em] font-semibold">
            <button className="hidden sm:block hover:text-brand-500 transition-colors">Cari</button>
            <button className="hidden sm:block hover:text-brand-500 transition-colors">Akun</button>
            <button 
              onClick={onOpenCart}
              className="bg-brand-900 text-brand-50 px-4 py-2 hover:bg-brand-800 transition-colors"
            >
              Tas ({cartItemCount})
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/40 z-40 lg:hidden"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 h-full w-[80%] max-w-sm bg-brand-50 shadow-2xl z-50 lg:hidden flex flex-col"
            >
              <div className="p-4 flex justify-end border-b border-brand-200">
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 text-brand-900 hover:bg-brand-100 rounded-full"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              <div className="flex flex-col py-6 px-4 space-y-6 flex-1 overflow-y-auto">
                <div className="mb-4">
                  <a href="#" className="font-serif text-2xl font-bold tracking-tighter">
                    abiya<span className="font-medium italic text-brand-800">fashion</span>
                  </a>
                </div>
                {navLinks.map((link) => (
                  <a 
                    key={link} 
                    href="#" 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-lg font-medium text-brand-900 border-b border-brand-100 pb-2"
                  >
                    {link}
                  </a>
                ))}
              </div>
              <div className="p-4 border-t border-brand-200 flex justify-around">
                 <button className="flex items-center space-x-2 p-2">
                    <User className="w-5 h-5" />
                    <span>Akun</span>
                 </button>
                 <button className="flex items-center space-x-2 p-2">
                    <Search className="w-5 h-5" />
                    <span>Cari</span>
                 </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}
