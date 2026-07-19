"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Verifica se o usuário já aceitou os cookies anteriormente
    const consent = localStorage.getItem('cookie_consent');
    if (!consent) {
      setIsVisible(true);
    }
  }, []);

  const acceptCookies = () => {
    localStorage.setItem('cookie_consent', 'true');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 w-full bg-slate-900 border-t border-slate-700 text-slate-300 p-4 z-50 shadow-2xl">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
        <div className="text-sm">
          Utilizamos cookies para personalizar conteúdo e melhorar a sua experiência no site. Ao continuar navegando, você concorda com a nossa{' '}
          <Link href="/privacidade" className="text-blue-400 hover:text-blue-300 font-bold underline">
            Política de Privacidade
          </Link>.
        </div>
        <button 
          onClick={acceptCookies} 
          className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 px-8 rounded-lg whitespace-nowrap transition-colors uppercase tracking-wider text-sm"
        >
          Entendi e Aceito
        </button>
      </div>
    </div>
  );
}