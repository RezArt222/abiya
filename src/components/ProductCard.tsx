import { motion } from 'motion/react';
import { ShoppingBag } from 'lucide-react';
import { Product } from '../types';
import { formatIDR } from '../data';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      className="group flex flex-col"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-brand-100 mb-4 cursor-pointer">
        {product.isNew && (
          <span className="absolute top-3 left-3 bg-brand-50 text-brand-900 text-[10px] font-bold uppercase py-1 px-3 z-10 tracking-wider">
            Baru
          </span>
        )}
        {product.originalPrice && (
          <span className="absolute top-3 right-3 bg-red-500 text-white text-[10px] font-bold uppercase py-1 px-3 z-10 tracking-wider">
            Diskon
          </span>
        )}
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-in-out group-hover:scale-105"
        />
        
        {/* Add to cart overlay - desktop */}
        <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hidden md:block">
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(product);
            }}
            className="w-full bg-brand-900 text-brand-50 py-3 uppercase tracking-[0.2em] text-[10px] font-bold hover:bg-brand-800 transition-colors flex items-center justify-center gap-2"
          >
            <ShoppingBag className="w-3 h-3" />
            Tambah
          </button>
        </div>
      </div>
      
      <div className="flex flex-col gap-1 px-1 mt-2">
        <span className="text-[9px] uppercase tracking-[0.4em] text-brand-800 mb-1">
          {product.category}
        </span>
        <h3 className="text-lg font-serif text-brand-900 group-hover:text-brand-500 transition-colors">
          {product.name}
        </h3>
        <div className="flex items-center gap-3 mt-1">
          <span className="text-sm font-medium text-brand-900">{formatIDR(product.price)}</span>
          {product.originalPrice && (
             <span className="text-[11px] text-brand-800 line-through decoration-brand-200">
                {formatIDR(product.originalPrice)}
             </span>
          )}
        </div>
        
        {/* Add to cart button - mobile only */}
        <button 
          onClick={() => onAddToCart(product)}
          className="mt-3 w-full bg-brand-900 text-brand-50 py-3 text-[10px] uppercase font-bold tracking-[0.2em] flex items-center justify-center gap-2 md:hidden"
        >
          <ShoppingBag className="w-3 h-3" />
          Beli
        </button>
      </div>
    </motion.div>
  );
}
