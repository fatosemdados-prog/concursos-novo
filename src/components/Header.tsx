"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Search, Menu, X, ChevronDown, MapPin, Mail } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function Header() {
  const [busca, setBusca] = useState('');
  const [menuAberto, setMenuAberto] = useState(false);
  const [submenuEstadoAberto, setSubmenuEstadoAberto] = useState(false);
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (busca.trim()) {
      router.push(`/pesquisa?q=${encodeURIComponent(busca)}`);
      setMenuAberto(false);
    }
  };

  // Lista completa de todos os 27 estados do Brasil
  const estados = [
    { nome: 'Acre', uf: 'AC', slug: 'acre' },
    { nome: 'Alagoas', uf: 'AL', slug: 'alagoas' },
    { nome: 'Amapá', uf: 'AP', slug: 'amapa' },
    { nome: 'Amazonas', uf: 'AM', slug: 'amazonas' },
    { nome: 'Bahia', uf: 'BA', slug: 'bahia' },
    { nome: 'Ceará', uf: 'CE', slug: 'ceara' },
    { nome: 'Distrito Federal', uf: 'DF', slug: 'distrito-federal' },
    { nome: 'Espírito Santo', uf: 'ES', slug: 'espirito-santo' },
    { nome: 'Goiás', uf: 'GO', slug: 'goias' },
    { nome: 'Maranhão', uf: 'MA', slug: 'maranhao' },
    { nome: 'Mato Grosso', uf: 'MT', slug: 'mato-grosso' },
    { nome: 'Mato Grosso do Sul', uf: 'MS', slug: 'mato-grosso-do-sul' },
    { nome: 'Minas Gerais', uf: 'MG', slug: 'minas-gerais' },
    { nome: 'Pará', uf: 'PA', slug: 'para' },
    { nome: 'Paraíba', uf: 'PB', slug: 'paraiba' },
    { nome: 'Paraná', uf: 'PR', slug: 'parana' },
    { nome: 'Pernambuco', uf: 'PE', slug: 'pernambuco' },
    { nome: 'Piauí', uf: 'PI', slug: 'piaui' },
    { nome: 'Rio de Janeiro', uf: 'RJ', slug: 'rio-de-janeiro' },
    { nome: 'Rio G. do Norte', uf: 'RN', slug: 'rio-grande-do-norte' },
    { nome: 'Rio G. do Sul', uf: 'RS', slug: 'rio-grande-do-sul' },
    { nome: 'Rondônia', uf: 'RO', slug: 'rondonia' },
    { nome: 'Roraima', uf: 'RR', slug: 'roraima' },
    { nome: 'Santa Catarina', uf: 'SC', slug: 'santa-catarina' },
    { nome: 'São Paulo', uf: 'SP', slug: 'sao-paulo' },
    { nome: 'Sergipe', uf: 'SE', slug: 'sergipe' },
    { nome: 'Tocantins', uf: 'TO', slug: 'tocantins' },
  ];

  return (
    <header className="bg-[#0F172A] text-white sticky top-0 z-50 shadow-md">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        
        {/* LOGOTIPO COM IMAGEM */}
        <Link href="/" className="flex items-center">
          <Image 
            src="/logo.png" 
            alt="Logotipo Portal Clube do Concurseiro" 
            width={220} 
            height={60} 
            className="h-10 w-auto object-contain" 
            priority
          />
        </Link>
        
        {/* MENU DESKTOP */}
        <nav className="hidden lg:flex items-center space-x-4 text-[13px] font-bold">
          <Link href="/" className="hover:text-[#D4AF37] transition-colors">INÍCIO</Link>
          
          
          {/* MEGA MENU: POR ESTADO */}
          <div className="relative group">
            <button className="flex items-center hover:text-[#D4AF37] transition-colors py-5 uppercase">
              Por Estado <ChevronDown className="w-4 h-4 ml-1" />
            </button>
            
            {/* PAINEL DO MEGA MENU */}
            <div className="absolute top-full left-0 w-[600px] bg-white border border-gray-100 rounded-b-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 p-6">
              <div className="flex items-center mb-4 pb-2 border-b border-gray-100 text-slate-800">
                <MapPin className="w-5 h-5 mr-2 text-[#D4AF37]" />
                <span className="font-black text-base uppercase tracking-wider">Selecione a Região</span>
              </div>
              
              <div className="grid grid-cols-3 gap-y-3 gap-x-4">
                {estados.map((estado) => (
                  <Link 
                    key={estado.slug}
                    href={`/filtro/estado/${estado.slug}`} 
                    className="flex items-center text-sm text-slate-600 hover:text-[#D4AF37] transition-colors group/item"
                  >
                    <span className="bg-slate-100 text-slate-500 font-black px-2 py-1 rounded text-[10px] mr-2 group-hover/item:bg-[#D4AF37] group-hover/item:text-[#0F172A] transition-colors">
                      {estado.uf}
                    </span>
                    <span className="font-medium truncate">{estado.nome}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <Link href="/bancas" className="hover:text-[#D4AF37] transition-colors">BANCAS</Link>
          <Link href="/noticias" className="hover:text-[#D4AF37] transition-colors">NOTÍCIAS</Link>
          <Link href="/cargos" className="hover:text-[#D4AF37] transition-colors">CARGOS</Link>
          
          {/* NOVAS EDITORIAS */}
          <Link href="/vestibular" className="hover:text-[#D4AF37] transition-colors">VESTIBULAR</Link>
          <Link href="/enem" className="hover:text-[#D4AF37] transition-colors">ENEM</Link>

          {/* CARD/BOTÃO DE CONTATO EM DESTAQUE */}
          <Link 
            href="/contato" 
            className="ml-2 bg-[#D4AF37] hover:bg-[#B8962E] text-[#0F172A] px-4 py-2 rounded-lg flex items-center gap-2 transition-all shadow-sm hover:shadow-md uppercase tracking-wider font-extrabold"
          >
            <Mail className="w-4 h-4" /> Contato
          </Link>
        </nav>
        
        {/* CAMPO DE BUSCA DESKTOP */}
        <div className="hidden xl:flex items-center">
          <form onSubmit={handleSearch} className="relative">
            <input 
              type="text" 
              placeholder="Buscar..." 
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              className="bg-slate-800 text-gray-200 text-sm rounded-full pl-4 pr-10 py-1.5 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] w-48 placeholder-slate-400 border border-slate-700"
            />
            <button type="submit" className="absolute right-3 top-1.5 text-gray-400 hover:text-white transition-colors">
              <Search className="w-4 h-4" />
            </button>
          </form>
        </div>

        {/* BOTÃO DO MENU MOBILE */}
        <div className="lg:hidden flex items-center">
          <button onClick={() => setMenuAberto(!menuAberto)} className="text-gray-300 hover:text-[#D4AF37]">
            {menuAberto ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* MENU MOBILE EXPANSÍVEL */}
      {menuAberto && (
        <div className="lg:hidden bg-[#1E293B] px-4 pt-2 pb-6 border-t border-slate-700 max-h-[85vh] overflow-y-auto shadow-inner">
          <form onSubmit={handleSearch} className="relative w-full mb-6 mt-2">
            <input 
              type="text" 
              placeholder="Buscar concursos..." 
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              className="w-full bg-slate-700 text-white text-sm rounded-lg pl-4 pr-10 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] border border-slate-600"
            />
            <button type="submit" className="absolute right-3 top-2.5 text-gray-400">
              <Search className="w-5 h-5" />
            </button>
          </form>
          
          <div className="flex flex-col space-y-1 text-sm font-bold">
            <Link href="/" onClick={() => setMenuAberto(false)} className="py-2 hover:text-[#D4AF37] border-b border-slate-700/50">INÍCIO</Link>
          
            
            {/* SUBMENU MOBILE (Grade de Tags das UFs) */}
            <div className="py-2 border-b border-slate-700/50">
              <button 
                onClick={() => setSubmenuEstadoAberto(!submenuEstadoAberto)}
                className="flex items-center justify-between w-full text-[#D4AF37]"
              >
                POR ESTADO <ChevronDown className={`w-4 h-4 transition-transform ${submenuEstadoAberto ? 'rotate-180' : ''}`} />
              </button>
              
              {submenuEstadoAberto && (
                <div className="mt-4 flex flex-wrap gap-2 mb-2">
                  {estados.map((estado) => (
                    <Link 
                      key={estado.slug}
                      href={`/filtro/estado/${estado.slug}`} 
                      onClick={() => setMenuAberto(false)}
                      className="bg-slate-700 text-gray-300 hover:text-[#0F172A] hover:bg-[#D4AF37] font-bold text-xs py-2 px-3 rounded flex-grow text-center transition-colors border border-slate-600"
                    >
                      {estado.uf}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link href="/bancas" onClick={() => setMenuAberto(false)} className="py-2 hover:text-[#D4AF37] border-b border-slate-700/50">BANCAS</Link>
            <Link href="/noticias" onClick={() => setMenuAberto(false)} className="py-2 hover:text-[#D4AF37] border-b border-slate-700/50">NOTÍCIAS</Link>
            
            {/* NOVAS EDITORIAS NO MOBILE */}
            <Link href="/vestibular" onClick={() => setMenuAberto(false)} className="py-2 hover:text-[#D4AF37] border-b border-slate-700/50">VESTIBULAR</Link>
            <Link href="/enem" onClick={() => setMenuAberto(false)} className="py-2 hover:text-[#D4AF37]">ENEM E SISU</Link>

            {/* CARD DE CONTATO MOBILE */}
            <div className="pt-6 pb-2">
              <Link 
                href="/contato" 
                onClick={() => setMenuAberto(false)} 
                className="bg-[#D4AF37] hover:bg-[#B8962E] text-[#0F172A] font-extrabold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-md w-full uppercase tracking-widest text-xs"
              >
                <Mail className="w-5 h-5" /> Fale Conosco
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}