'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Search, Briefcase, ChevronRight, PlusCircle } from 'lucide-react';

interface Cargo {
  id: number;
  name: string;
  slug: string;
  count: number;
}

export default function ListaCargos({ cargosIniciais }: { cargosIniciais: Cargo[] }) {
  const [busca, setBusca] = useState('');
  const [itensVisiveis, setItensVisiveis] = useState(40); // Começa mostrando 40

  // Filtro em tempo real: ignora acentos e maiúsculas/minúsculas
  const cargosFiltrados = cargosIniciais.filter(cargo => {
    const nomeLimpo = cargo.name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    const buscaLimpa = busca.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    return nomeLimpo.includes(buscaLimpa);
  });

  // Recorta a lista para mostrar apenas a quantidade definida no estado
  const cargosParaMostrar = cargosFiltrados.slice(0, itensVisiveis);

  // Função disparada ao digitar na busca
  const handleBusca = (e: React.ChangeEvent<HTMLInputElement>) => {
    setBusca(e.target.value);
    setItensVisiveis(40); // Reseta a quantidade visível para 40 ao fazer uma nova busca
  };

  // Função disparada ao clicar em "Carregar mais"
  const carregarMais = () => {
    setItensVisiveis(prev => prev + 40);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 pb-20">
      
      {/* --- CABEÇALHO --- */}
      <div className="bg-slate-900 text-white pt-10 pb-24">
        <div className="max-w-6xl mx-auto px-4">
          <Link href="/" className="inline-flex items-center text-slate-400 hover:text-white text-sm font-semibold mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" /> Voltar ao Início
          </Link>
          
          <div className="flex items-center space-x-3 mb-4">
            <Briefcase className="w-6 h-6 text-blue-400" />
            <span className="text-sm font-bold tracking-widest uppercase text-slate-300">
              Navegar por Cargos
            </span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-black text-white leading-tight tracking-tight mb-8">
            Encontre oportunidades pelo <span className="text-blue-500">seu Cargo</span>
          </h1>

          {/* --- BARRA DE BUSCA INTERNA --- */}
          <div className="relative max-w-2xl">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-6 w-6 text-gray-400" />
            </div>
            <input
              type="text"
              className="block w-full pl-12 pr-4 py-4 rounded-xl bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-blue-500/50 shadow-lg text-lg font-medium transition-all"
              placeholder="Ex: Enfermeiro, Psicólogo, Professor..."
              value={busca}
              onChange={handleBusca}
            />
          </div>
        </div>
      </div>

      {/* --- LISTAGEM DE CAIXINHAS (GRID) --- */}
      <main className="max-w-6xl mx-auto px-4 -mt-12 relative z-10">
        {cargosFiltrados.length === 0 ? (
          <div className="bg-white p-12 text-center rounded-2xl shadow-sm border border-gray-200">
            <h3 className="text-xl font-bold text-slate-700 mb-2">Nenhum cargo encontrado</h3>
            <p className="text-gray-500">Não encontramos nenhum cargo correspondente a &quot;{busca}&quot;.</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {cargosParaMostrar.map((cargo) => (
                <Link 
                  key={cargo.slug}
                  href={`/filtro/cargo/${cargo.slug}`}
                  className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm hover:shadow-md hover:border-blue-300 hover:-translate-y-1 transition-all group flex flex-col justify-between h-full"
                >
                  <div>
                    <h3 className="font-bold text-slate-800 text-lg mb-1 group-hover:text-blue-700 transition-colors line-clamp-2 capitalize">
                      {cargo.name.toLowerCase()}
                    </h3>
                    <p className="text-xs font-bold text-blue-600 uppercase tracking-wider mt-2 bg-blue-50 inline-block px-2 py-1 rounded">
                      {cargo.count} {cargo.count === 1 ? 'Vaga / Edital' : 'Vagas / Editais'}
                    </p>
                  </div>
                  <div className="mt-4 flex justify-end">
                    <div className="w-8 h-8 rounded-full bg-slate-50 group-hover:bg-blue-100 flex items-center justify-center transition-colors">
                      <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {/* --- BOTÃO CARREGAR MAIS --- */}
            {cargosFiltrados.length > itensVisiveis && (
              <div className="mt-12 flex justify-center pb-8">
                <button
                  onClick={carregarMais}
                  className="bg-white border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white font-bold py-3 px-8 rounded-full shadow-sm hover:shadow-lg transition-all flex items-center gap-2 group"
                >
                  <PlusCircle className="w-5 h-5 text-blue-600 group-hover:text-white transition-colors" />
                  Mostrar mais cargos
                </button>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}