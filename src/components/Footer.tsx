export default function Footer() {
  return (
    <footer className="bg-brand-900 text-brand-50 pt-16 pb-8 mt-0 border-t-8 border-brand-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <h2 className="font-serif text-3xl font-normal tracking-tighter text-brand-50 mb-6 lowercase italic">
              abiya<span className="font-bold uppercase not-italic text-sm tracking-widest ml-1 text-brand-500">fashion</span>
            </h2>
            <p className="text-brand-300 mb-6 leading-relaxed text-sm">
              Mendefinisikan ulang gaya berbusana wanita dengan pakaian berkualitas tinggi yang merepresentasikan pesona dirimu.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-bold text-brand-500 mb-6 uppercase tracking-[0.2em] text-[11px]">Belanja</h3>
            <ul className="space-y-4 text-brand-300 text-sm">
              <li><a href="#" className="hover:text-brand-50 transition-colors">Koleksi Baru</a></li>
              <li><a href="#" className="hover:text-brand-50 transition-colors">Pakaian</a></li>
              <li><a href="#" className="hover:text-brand-50 transition-colors">Aksesoris</a></li>
              <li><a href="#" className="hover:text-brand-50 transition-colors">Diskon</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-brand-500 mb-6 uppercase tracking-[0.2em] text-[11px]">Layanan</h3>
            <ul className="space-y-4 text-brand-300 text-sm">
              <li><a href="#" className="hover:text-brand-50 transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-brand-50 transition-colors">Status Pesanan</a></li>
              <li><a href="#" className="hover:text-brand-50 transition-colors">Pengembalian</a></li>
              <li><a href="#" className="hover:text-brand-50 transition-colors">Hubungi Kami</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-bold text-brand-500 mb-6 uppercase tracking-[0.2em] text-[11px]">Buletin Kami</h3>
            <p className="text-brand-300 mb-4 text-sm">Dapatkan info koleksi terbaru dan penawaran eksklusif.</p>
            <form className="flex mt-4">
              <input 
                type="email" 
                placeholder="Alamat email Anda" 
                className="bg-brand-800/30 border border-brand-800 px-4 py-3 text-brand-50 w-full focus:outline-none focus:border-brand-500 placeholder:text-brand-300/40 text-sm"
              />
              <button 
                type="button" 
                className="bg-brand-50 text-brand-900 px-5 py-3 font-bold text-[11px] uppercase tracking-widest hover:bg-brand-500 hover:text-brand-50 transition-colors"
              >
                Daftar
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-brand-800 mt-12 flex flex-col md:flex-row justify-between items-center text-xs text-brand-300/60 uppercase tracking-widest font-semibold">
          <p>&copy; {new Date().getFullYear()} Abiya Fashion.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-brand-50 uppercase">Syarat</a>
            <a href="#" className="hover:text-brand-50 uppercase">Privasi</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
