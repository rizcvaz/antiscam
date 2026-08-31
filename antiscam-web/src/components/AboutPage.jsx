import React from 'react';
import { Info, Award, Users } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto w-full py-4 md:py-6 px-2 md:px-0">
      <div className="bg-white border-4 border-[#1a1a1a] p-6 md:p-8 shadow-[6px_6px_0px_0px_#1a1a1a]">
        <h2 className="text-2xl md:text-3xl font-black mb-4 md:mb-6 flex items-center gap-2 md:gap-3 text-[#1a1a1a]">
          <Info className="w-6 h-6 md:w-8 md:h-8 text-[#f5a623]" />
          Tentang AntiScam
        </h2>
        <div className="space-y-3 md:space-y-4 text-sm md:text-base text-[#4a4a4a] font-sans">
          <p>
            <strong className="text-[#1a1a1a]">AntiScam</strong> adalah platform deteksi dini penipuan online 
            yang menggunakan teknologi deteksi untuk menganalisis pola percakapan mencurigakan.
          </p>
          <p>
            tools ini dibangun untuk membantu melindungi masyarakat dari berbagai modus penipuan digital, 
            termasuk rekber palsu, lelang abal-abal, hingga klaim transfer dari luar negeri.
          </p>
          <div className="grid md:grid-cols-2 gap-4 mt-4 md:mt-6 pt-4 md:pt-6 border-t-2 border-[#1a1a1a]/20">
            <div className="flex items-start gap-2 md:gap-3">
              
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}