import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0F172A] text-slate-300 py-12 border-t-2 border-[#D4AF37]">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
        
        {/* Coluna da Marca */}
        <div className="md:col-span-5">
          
          {/* LOGOTIPO COM IMAGEM */}
          <Link href="/" className="flex items-center mb-6">
            <Image 
              src="/logo.png" 
              alt="Logotipo Portal Clube do Concurseiro" 
              width={220} 
              height={60} 
              className="h-10 w-auto object-contain" 
            />
          </Link>
          
          <p className="text-sm leading-relaxed mb-6 max-w-md text-slate-400">
            O seu portal completo e atualizado sobre concursos públicos, editais, vestibulares e preparação para a sua aprovação.
          </p>
          <div className="flex flex-col space-y-2 text-sm text-slate-400">
            <span className="flex items-center gap-2"><Mail className="w-4 h-4 text-[#D4AF37]" /> contato@clubedoconcurseiro.com.br</span>
            <span className="flex items-center gap-2"><MapPin className="w-4 h-4 text-[#D4AF37]" /> Brasil</span>
          </div>
        </div>

        {/* Coluna Institucional */}
        <div className="md:col-span-3">
          <h3 className="text-white font-bold mb-4 uppercase tracking-widest text-xs">Institucional</h3>
          <ul className="space-y-3 text-sm text-slate-400">
            <li><Link href="/quem-somos" className="hover:text-[#D4AF37] transition-colors">Quem Somos</Link></li>
            <li><Link href="/contato" className="hover:text-[#D4AF37] transition-colors">Fale Conosco</Link></li>
            <li><Link href="/privacidade" className="hover:text-[#D4AF37] transition-colors">Política de Privacidade</Link></li>
          </ul>
        </div>

        {/* Coluna de Acesso Rápido */}
        <div className="md:col-span-4">
          <h3 className="text-white font-bold mb-4 uppercase tracking-widest text-xs">Acesso Rápido</h3>
          <ul className="space-y-3 text-sm text-slate-400">
            <li><Link href="/editais" className="hover:text-[#D4AF37] transition-colors">Editais Abertos</Link></li>
            <li><Link href="/bancas" className="hover:text-[#D4AF37] transition-colors">Bancas Organizadoras</Link></li>
            <li><Link href="/vestibular" className="hover:text-[#D4AF37] transition-colors">Vestibular e Enem</Link></li>
          </ul>
        </div>

      </div>

      <div className="max-w-6xl mx-auto px-4 mt-12 pt-8 border-t border-slate-800/60 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500">
        <p>&copy; {new Date().getFullYear()} Portal Clube do Concurseiro. Todos os direitos reservados.</p>
        <p className="mt-2 md:mt-0">Feito com foco na sua aprovação por Cristiano Alvarenga.</p>
      </div>
    </footer>
  );
}