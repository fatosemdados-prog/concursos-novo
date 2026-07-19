import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-800">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
        
        {/* Coluna da Marca */}
        <div className="md:col-span-5">
          
          {/* LOGOTIPO COM IMAGEM */}
          <Link href="/" className="flex items-center mb-6">
            <Image 
              src="/logo.png" 
              alt="Logotipo Portal FiiBrasil" 
              width={220} 
              height={60} 
              className="h-10 w-auto object-contain" 
            />
          </Link>
          
          <p className="text-sm leading-relaxed mb-6 max-w-md">
            O seu portal completo e atualizado sobre concursos públicos, editais, vestibulares e preparação para a sua aprovação.
          </p>
          <div className="flex flex-col space-y-2 text-sm">
            <span className="flex items-center gap-2"><Mail className="w-4 h-4 text-blue-500" /> contato@fiibrasil.com</span>
            <span className="flex items-center gap-2"><MapPin className="w-4 h-4 text-blue-500" /> Brasil</span>
          </div>
        </div>

        {/* Coluna Institucional */}
        <div className="md:col-span-3">
          <h3 className="text-white font-bold mb-4 uppercase tracking-widest text-xs">Institucional</h3>
          <ul className="space-y-3 text-sm">
            <li><Link href="/quem-somos" className="hover:text-blue-400 transition-colors">Quem Somos</Link></li>
            <li><Link href="/contato" className="hover:text-blue-400 transition-colors">Fale Conosco</Link></li>
            <li><Link href="/privacidade" className="hover:text-blue-400 transition-colors">Política de Privacidade</Link></li>
          </ul>
        </div>

        {/* Coluna de Acesso Rápido */}
        <div className="md:col-span-4">
          <h3 className="text-white font-bold mb-4 uppercase tracking-widest text-xs">Acesso Rápido</h3>
          <ul className="space-y-3 text-sm">
            <li><Link href="/editais" className="hover:text-blue-400 transition-colors">Editais Abertos</Link></li>
            <li><Link href="/bancas" className="hover:text-blue-400 transition-colors">Bancas Organizadoras</Link></li>
            <li><Link href="/vestibular" className="hover:text-blue-400 transition-colors">Vestibular e Enem</Link></li>
          </ul>
        </div>

      </div>

      <div className="max-w-6xl mx-auto px-4 mt-12 pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between text-xs">
        <p>&copy; {new Date().getFullYear()} Portal FiiBrasil. Todos os direitos reservados.</p>
        <p className="mt-2 md:mt-0">Feito com foco na sua aprovação.</p>
      </div>
    </footer>
  );
}