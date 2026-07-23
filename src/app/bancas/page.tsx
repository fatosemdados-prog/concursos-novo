import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { ArrowLeft, Building, ChevronRight, FileText } from 'lucide-react';

export const metadata: Metadata = {
  title: "Diretório de Bancas Organizadoras | Portal Concursos",
  description: "Encontre concursos públicos e editais organizados pelas principais bancas do Brasil.",
};

// Interface para o formato de dados que o WordPress devolve das taxonomias
interface Banca {
  id: number;
  count: number; // Quantidade de posts que essa banca tem
  name: string;
  slug: string;
}

// --- BUSCA DINÂMICA DE BANCAS ---
async function getBancas(): Promise<Banca[]> {
  try {
    // Pede até 100 bancas, ordenando pelas maiores (com mais concursos) primeiro
    let url = 'https://api.clubedoconcurseiro.com.br/wp-json/wp/v2/banca?per_page=100&orderby=count&order=desc';
    let res = await fetch(url, { next: { revalidate: 3600 } }); // Atualiza de hora em hora
    
    // Tenta no plural caso o WordPress tenha salvo a rota assim
    if (!res.ok) {
      url = 'https://api.clubedoconcurseiro.com.br/wp-json/wp/v2/bancas?per_page=100&orderby=count&order=desc';
      res = await fetch(url, { next: { revalidate: 3600 } });
    }

    if (!res.ok) return [];
    
    const dados = await res.json();
    
    // Filtra para mostrar apenas bancas que tenham pelo menos 1 concurso cadastrado
    // Se quiser mostrar TODAS (até as vazias), basta remover o .filter()
    return dados.filter((banca: Banca) => banca.count > 0);
    
  } catch (error) {
    console.error("Erro ao buscar bancas:", error);
    return [];
  }
}

export default async function BancasPage() {
  const bancas = await getBancas();

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 pb-20">
      
      {/* CABEÇALHO DO DIRETÓRIO */}
      <div className="bg-slate-900 text-white pt-10 pb-16">
        <div className="max-w-6xl mx-auto px-4">
          <Link href="/" className="inline-flex items-center text-slate-400 hover:text-white text-sm font-semibold mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" /> Voltar ao Início
          </Link>
          
          <div className="flex items-center space-x-3 mb-4">
            <Building className="w-6 h-6 text-blue-400" />
            <span className="text-sm font-bold tracking-widest uppercase text-slate-300">
              Diretório Completo
            </span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-black text-white leading-tight tracking-tight mb-4">
            Bancas Organizadoras
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl">
            Selecione a instituição organizadora para visualizar os editais abertos, provas anteriores e notícias relacionadas ao perfil de avaliação.
          </p>
        </div>
      </div>

      <main className="max-w-6xl mx-auto px-4 -mt-8 relative z-10">
        
        {/* PAINEL BRANCO COM A GRADE DE BANCAS */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 md:p-10">
          
          {bancas.length === 0 ? (
            <div className="text-center py-10">
              <p className="text-xl text-gray-500 font-bold">Carregando dados das bancas ou nenhuma banca encontrada.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {bancas.map((banca) => (
                <Link 
                  key={banca.id} 
                  href={`/filtro/banca/${banca.slug}`}
                  className="flex items-center justify-between p-5 rounded-xl border border-gray-100 bg-gray-50 hover:bg-blue-50 hover:border-blue-200 transition-all group"
                >
                  <div className="flex flex-col">
                    <span className="font-bold text-lg text-slate-800 group-hover:text-blue-700 transition-colors">
                      {banca.name}
                    </span>
                    <span className="text-xs font-semibold text-slate-500 mt-1 flex items-center">
                      <FileText className="w-3 h-3 mr-1" />
                      {banca.count} {banca.count === 1 ? 'concurso' : 'concursos'}
                    </span>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                    <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-white" />
                  </div>
                </Link>
              ))}
            </div>
          )}
          
        </div>

      </main>
    </div>
  );
}