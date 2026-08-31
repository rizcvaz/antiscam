import React from 'react';
import { 
  ArrowRight, 
  ClipboardPaste, 
  ShieldCheck, 
  Lock
} from 'lucide-react';

export default function HomePage({ onNavigateToAnalyzer }) {
  return (
    <div className="flex flex-col gap-6 md:gap-8 max-w-6xl mx-auto w-full py-4 md:py-6">
      
      {/* Hero Section - Gambar Detektif sebagai Fokus Utama */}
      <section className="bg-white border-4 border-[#1a1a1a] p-8 md:p-16 shadow-[6px_6px_0px_0px_#1a1a1a] text-center flex flex-col items-center gap-4 md:gap-6">
        
     
        <img 
          src="/icon2.png" 
          alt="Detektif AntiScam"
          className="w-32 h-32 md:w-48 md:h-48 object-contain"
        />

        <p className="text-[#4a4a4a] text-base md:text-xl max-w-xl font-sans">
          Analisis percakapan mencurigakan secara instan.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 md:gap-4 mt-2 md:mt-4 w-full sm:w-auto">
          <button
            onClick={onNavigateToAnalyzer}
            className="bg-[#f5a623] text-[#1a1a1a] font-black py-3 md:py-4 px-8 md:px-12 border-4 border-[#1a1a1a] text-sm md:text-lg uppercase flex items-center justify-center gap-2 md:gap-3 shadow-[6px_6px_0px_0px_#1a1a1a] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all w-full sm:w-auto"
          >
            Mulai Analisis <ArrowRight className="w-4 h-4 md:w-6 md:h-6" />
          </button>
        </div>
      </section>

      
      <section className="grid md:grid-cols-3 gap-4 md:gap-6">
        <div className="bg-white border-4 border-[#1a1a1a] p-5 md:p-6 shadow-[6px_6px_0px_0px_#1a1a1a] hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_#1a1a1a] transition-all">
          <div className="bg-[#f5a623] text-[#1a1a1a] w-fit p-2.5 md:p-3 border-2 border-[#1a1a1a] mb-4">
            <ClipboardPaste className="w-5 h-5 md:w-6 md:h-6" />
          </div>
          <h3 className="font-black uppercase text-sm md:text-lg mb-1 text-[#1a1a1a]">Salin & Tempel</h3>
          <p className="text-xs md:text-sm text-[#4a4a4a] font-sans">
            Paste teks chat mencurigakan.
          </p>
        </div>

        <div className="bg-white border-4 border-[#1a1a1a] p-5 md:p-6 shadow-[6px_6px_0px_0px_#1a1a1a] hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_#1a1a1a] transition-all">
          <div className="bg-[#4CAF50] text-white w-fit p-2.5 md:p-3 border-2 border-[#1a1a1a] mb-4">
            <ShieldCheck className="w-5 h-5 md:w-6 md:h-6" />
          </div>
          <h3 className="font-black uppercase text-sm md:text-lg mb-1 text-[#1a1a1a]">Deteksi Pola</h3>
          <p className="text-xs md:text-sm text-[#4a4a4a] font-sans">
            Kenali modus penipuan umum.
          </p>
        </div>

        <div className="bg-white border-4 border-[#1a1a1a] p-5 md:p-6 shadow-[6px_6px_0px_0px_#1a1a1a] hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_#1a1a1a] transition-all">
          <div className="bg-[#e74c3c] text-white w-fit p-2.5 md:p-3 border-2 border-[#1a1a1a] mb-4">
            <Lock className="w-5 h-5 md:w-6 md:h-6" />
          </div>
          <h3 className="font-black uppercase text-sm md:text-lg mb-1 text-[#1a1a1a]">Privasi Aman</h3>
          <p className="text-xs md:text-sm text-[#4a4a4a] font-sans">
            Data tidak disimpan.
          </p>
        </div>
      </section>
    </div>
  );
}