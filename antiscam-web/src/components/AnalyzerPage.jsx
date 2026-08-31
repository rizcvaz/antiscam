import React, { useState } from 'react';
import { 
  ArrowLeft, 
  FileSearch, 
  ClipboardPaste, 
  Upload, 
  Send, 
  RefreshCw, 
  AlertTriangle
} from 'lucide-react';

export default function AnalyzerPage({ onBackToHome }) {
  const [activeTab, setActiveTab] = useState('paste');
  const [inputText, setInputText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  
  const [showDetective, setShowDetective] = useState(false);

  const handleAnalyze = () => {
    if (!inputText.trim()) return;
    
    setIsAnalyzing(true);
    setResult(null);
    setShowDetective(true);

    setTimeout(() => {
      setIsAnalyzing(false);
      setShowDetective(false);
      setResult({
        isScam: true,
        score: '85%',
        reason: 'Terdeteksi indikasi penipuan modus lelang/transfer langsung dari luar negeri (TKW/TKI) tanpa mekanisme rekber resmi.'
      });
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto w-full py-4 md:py-6 px-2 md:px-0">
      <button
        onClick={onBackToHome}
        className="mb-3 md:mb-4 flex items-center gap-1.5 md:gap-2 text-xs md:text-sm font-bold bg-[#f5f0eb] text-[#1a1a1a] px-3 md:px-4 py-1.5 md:py-2 border-2 border-[#1a1a1a] hover:bg-[#e8e0d8] transition-all shadow-[4px_4px_0px_0px_#1a1a1a]"
      >
        <ArrowLeft className="w-3.5 h-3.5 md:w-4 md:h-4" /> Kembali
      </button>

      <div className="bg-white border-4 border-[#1a1a1a] p-4 md:p-8 shadow-[6px_6px_0px_0px_#1a1a1a]">
        <h2 className="text-xl md:text-3xl font-black mb-4 md:mb-6 flex items-center gap-2 md:gap-3 text-[#1a1a1a]">
          <FileSearch className="w-6 h-6 md:w-8 md:h-8 text-[#f5a623]" />
          Analisis Percakapan
        </h2>
        
        <div className="flex flex-wrap gap-2 md:gap-3 mb-4 md:mb-6">
          <button
            onClick={() => setActiveTab('paste')}
            className={`flex items-center gap-1.5 md:gap-2 px-3 md:px-5 py-2 md:py-3 font-bold border-2 border-[#1a1a1a] transition-all text-xs md:text-sm ${
              activeTab === 'paste'
                ? 'bg-[#f5a623] text-[#1a1a1a] shadow-[4px_4px_0px_0px_#1a1a1a]'
                : 'bg-[#f5f0eb] text-[#1a1a1a] hover:bg-[#e8e0d8]'
            }`}
          >
            <ClipboardPaste className="w-3.5 h-3.5 md:w-4 md:h-4" /> Salin Tempel
          </button>
          <button
            onClick={() => setActiveTab('upload')}
            className={`flex items-center gap-1.5 md:gap-2 px-3 md:px-5 py-2 md:py-3 font-bold border-2 border-[#1a1a1a] transition-all text-xs md:text-sm ${
              activeTab === 'upload'
                ? 'bg-[#f5a623] text-[#1a1a1a] shadow-[4px_4px_0px_0px_#1a1a1a]'
                : 'bg-[#f5f0eb] text-[#1a1a1a] hover:bg-[#e8e0d8]'
            }`}
          >
            <Upload className="w-3.5 h-3.5 md:w-4 md:h-4" /> Upload Export WA
          </button>
        </div>

        {activeTab === 'paste' ? (
          <div className="flex flex-col gap-2 md:gap-3">
            <label className="text-xs md:text-sm font-bold text-[#1a1a1a]">
              Tempel percakapan yang dicurigai di bawah ini:
            </label>
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Contoh:&#10;[16.59] Penjual: Masih bisa transfer hari ini?&#10;[17.00] Pembeli: Bentar mas, saya masih di luar..."
              className="w-full h-40 md:h-52 bg-[#f5f0eb] border-2 border-[#1a1a1a] p-3 md:p-4 text-sm text-[#1a1a1a] focus:outline-none focus:border-[#f5a623] resize-none font-mono shadow-[4px_4px_0px_0px_#1a1a1a]"
            />
          </div>
        ) : (
          <div className="border-4 border-[#1a1a1a] p-6 md:p-10 text-center bg-[#f5f0eb] flex flex-col items-center justify-center gap-3 md:gap-4 shadow-[4px_4px_0px_0px_#1a1a1a]">
            <Upload className="w-10 h-10 md:w-12 md:h-12 text-[#f5a623]" />
            <p className="text-xs md:text-sm font-bold text-[#1a1a1a]">Unggah File .txt Export Chat WhatsApp</p>
            <input 
              type="file" 
              accept=".txt" 
              className="text-[10px] md:text-xs text-[#4a4a4a] file:mr-3 md:file:mr-4 file:py-1.5 md:file:py-2 file:px-3 md:file:px-4 file:border-2 file:border-[#1a1a1a] file:bg-[#f5a623] file:text-[#1a1a1a] file:font-bold hover:file:cursor-pointer file:hover:bg-[#e0991a] file:text-xs md:file:text-sm" 
            />
          </div>
        )}

        <button
          onClick={handleAnalyze}
          disabled={isAnalyzing || !inputText.trim()}
          className="mt-4 md:mt-6 w-full bg-[#f5a623] text-[#1a1a1a] font-black py-3 md:py-4 px-4 md:px-6 border-2 border-[#1a1a1a] text-sm md:text-lg uppercase flex items-center justify-center gap-2 shadow-[6px_6px_0px_0px_#1a1a1a] hover:shadow-none hover:translate-x-1 hover:translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          {isAnalyzing ? (
            <>
              <RefreshCw className="w-4 h-4 md:w-5 md:h-5 animate-spin" /> Menganalisis...
            </>
          ) : (
            <>
              <Send className="w-4 h-4 md:w-5 md:h-5" /> Analisis Sekarang
            </>
          )}
        </button>

        {result && (
          <div className={`mt-6 md:mt-8 border-4 border-[#1a1a1a] p-4 md:p-6 shadow-[6px_6px_0px_0px_#1a1a1a] ${result.isScam ? 'bg-[#e74c3c]' : 'bg-[#4CAF50]'}`}>
            <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
              <AlertTriangle className="w-5 h-5 md:w-7 md:h-7 text-white" />
              <h3 className="font-black text-base md:text-2xl uppercase text-white">
                {result.isScam ? 'Terdeteksi Indikasi Scam!' : '✅ Percakapan Aman'}
              </h3>
            </div>
            <p className="text-xs md:text-sm font-bold text-white mb-1 md:mb-2">Tingkat Risiko: {result.score}</p>
            <p className="text-xs md:text-sm bg-[#1a1a1a] text-white p-3 md:p-4 border-2 border-[#1a1a1a] font-sans">
              {result.reason}
            </p>
          </div>
        )}
      </div>

      {showDetective && (
        <div className="fixed inset-0 z-60 flex items-center justify-center bg-[#1a1a1a]/50 backdrop-blur-sm">
          <div className="flex flex-col items-center gap-6">
            <img 
              src="/icon.png" 
              alt="Detektif"
              className="w-32 h-32 md:w-48 md:h-48 object-contain"
            />
            
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 md:w-4 md:h-4 bg-[#f5a623] rounded-full animate-bounce [animation-delay:-0.3s]"></span>
              <span className="w-3 h-3 md:w-4 md:h-4 bg-[#f5a623] rounded-full animate-bounce [animation-delay:-0.15s]"></span>
              <span className="w-3 h-3 md:w-4 md:h-4 bg-[#f5a623] rounded-full animate-bounce"></span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}