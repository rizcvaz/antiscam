import React, { useState } from 'react';

import Header from './components/Header';
import HomePage from './components/HomePage';
import AnalyzerPage from './components/AnalyzerPage';
import AboutPage from './components/AboutPage';
import ContactPage from './components/ContactPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigateToAnalyzer={() => setCurrentPage('analyzer')} />;
      case 'analyzer':
        return <AnalyzerPage onBackToHome={() => setCurrentPage('home')} />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      default:
        return <HomePage onNavigateToAnalyzer={() => setCurrentPage('analyzer')} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f0eb] text-[#1a1a1a] flex flex-col p-3 md:p-6 font-mono">
      <Header activePage={currentPage} onPageChange={setCurrentPage} />
      
      <main className="flex-1 flex flex-col justify-center">
        {renderPage()}
      </main>

      <footer className="text-center text-[10px] md:text-xs text-[#4a4a4a] mt-6 md:mt-8 border-t-2 border-[#1a1a1a]/10 pt-3 md:pt-4 max-w-6xl mx-auto w-full">
        <p>© 2026 AntiScam — Platform Deteksi Dini Penipuan Online v1.0</p>
      </footer>
    </div>
  );
}