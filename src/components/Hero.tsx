import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="relative h-[85vh] min-h-[600px] w-full mt-[81px] bg-brand-100 overflow-hidden border-b border-brand-200">
      <div className="absolute inset-0 z-0 flex items-center justify-center">
        <img
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
          alt="Fashion Model"
          className="w-full h-full object-cover object-center opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-50/90 via-brand-50/60 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center items-start pt-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <span className="text-[10px] md:text-xs font-semibold tracking-[0.4em] uppercase text-brand-500 mb-6 block">
            Koleksi Musim Panas 2026
          </span>
          <h1 className="text-6xl md:text-8xl font-serif text-brand-900 leading-tight mb-6 tracking-tight">
            Elegansi <br className="hidden md:block" />
            Dalam <span className="italic font-light">Setiap Jahitan</span>
          </h1>
          <p className="text-lg md:text-xl text-brand-800/80 mb-10 max-w-lg font-light leading-relaxed">
            Temukan gaya berbusana yang menampilkan pesona unikmu. Koleksi terbaru kami didesain khusus untuk wanita modern yang percaya diri.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <button className="bg-brand-900 hover:bg-brand-800 text-brand-50 px-10 py-4 font-bold tracking-[0.2em] uppercase text-[12px] transition-colors duration-300">
              Belanja Sekarang
            </button>
            <button className="border border-brand-200 hover:border-brand-900 text-brand-900 px-10 py-4 font-bold tracking-[0.2em] uppercase text-[12px] transition-colors duration-300">
              Lihat Koleksi
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
