import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Metadata } from 'next';
import { ArrowLeft, FileText, Clock, AlertCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: "Editais Abertos | Portal Concursos",
  description: "Confira todos os concursos públicos com inscrições abertas.",
};

interface Post {
  id: number;
  slug: string;
  title: { rendered: string };
  excerpt: { rendered: string };
  date: string;
  acf?: {
    status_concurso?: string;
    inscricao_ate?: string; // Novo campo de data do ACF
  };
  _embedded?: {
    'wp:featuredmedia'?: Array<{ source_url: string }>;
  };
}

// --- BUSCA DE EDITAIS COM FILTRO AUTOMÁTICO DE DATA ---
async function getEditaisAbertos(): Promise<Post[]> {
  try {
    // Aumentei para 100 para garantir que pega um bom volume de editais recentes
    const url = 'https://api.clubedoconcurseiro.com.br/wp-json/wp/v2/posts?categories=15009&per_page=100&_embed';
    const res = await fetch(url, { next: { revalidate: 3600 } }); // Cache de 1 hora
    
    if (!res.ok) return [];
    
    const posts: Post[] = await res.json();
    
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0); // Zera as horas para comparar apenas os dias

    // Filtro inteligente: Verifica a data primeiro, se não tiver, usa o status antigo
    return posts.filter(post => {
      const dataFimTexto = post.acf?.inscricao_ate;

      // 1. Se TEM a data cadastrada no ACF (formato YYYYMMDD)
      if (dataFimTexto && dataFimTexto.length === 8) {
        const ano = parseInt(dataFimTexto.substring(0, 4), 10);
        const mes = parseInt(dataFimTexto.substring(4, 6), 10) - 1; // JS conta mês de 0 a 11
        const dia = parseInt(dataFimTexto.substring(6, 8), 10);
        
        const dataEncerramento = new Date(ano, mes, dia);
        
        // Só retorna se a data de encerramento for hoje ou no futuro
        return dataEncerramento >= hoje;
      }

      // 2. Plano B (Fallback): Se NÃO tem data, mantém o seu filtro antigo para não sumir nada
      if (post.acf?.status_concurso) {
        return post.acf.status_concurso.toLowerCase().includes('aberto');
      }

      return false; // Se não tem data nem status, esconde.
    });
  } catch (error) {
    console.error("Erro ao buscar editais:", error);
    return [];
  }
}

export default async function EditaisPage() {
  const editais = await getEditaisAbertos();

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 pb-20">
      
      {/* CABEÇALHO */}
      <div className="bg-slate-900 text-white pt-10 pb-16">
        <div className="max-w-6xl mx-auto px-4">
          <Link href="/" className="inline-flex items-center text-slate-400 hover:text-white text-sm font-semibold mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" /> Voltar ao Início
          </Link>
          
          <div className="flex items-center space-x-3 mb-4">
            <AlertCircle className="w-6 h-6 text-yellow-400" />
            <span className="text-sm font-bold tracking-widest uppercase text-slate-300">
              Oportunidades
            </span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-black text-white leading-tight tracking-tight mb-4">
            Editais Abertos
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl">
            Abaixo listamos os concursos com inscrições ativas. Prepare-se com antecedência e acompanhe as atualizações diárias.
          </p>
        </div>
      </div>

      <main className="max-w-6xl mx-auto px-4 -mt-8 relative z-10">
        
        {editais.length === 0 ? (
          <div className="bg-white p-12 text-center rounded-2xl shadow-sm border border-gray-200">
            <h3 className="text-xl font-bold text-slate-700 mb-2">Nenhum edital aberto encontrado</h3>
            <p className="text-gray-500">Estamos trabalhando para atualizar o sistema. Tente novamente mais tarde.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {editais.map((post) => {
              // Correção da Imagem Curinga aplicada aqui
              const imageUrl = post._embedded?.['wp:featuredmedia']?.[0]?.source_url || '/curinga.jpg';
              
              // Formata a exibição do prazo final
              let dataExibicao = 'Prazo não informado';
              if (post.acf?.inscricao_ate && post.acf.inscricao_ate.length === 8) {
                const dia = post.acf.inscricao_ate.substring(6, 8);
                const mes = post.acf.inscricao_ate.substring(4, 6);
                const ano = post.acf.inscricao_ate.substring(0, 4);
                dataExibicao = `Até ${dia}/${mes}/${ano}`;
              } else {
                // Se não tiver data de fim, mostra a data de publicação da notícia
                const dataObj = new Date(post.date);
                dataExibicao = `Publicado em ${dataObj.toLocaleDateString('pt-BR')}`;
              }
              
              return (
                <Link 
                  key={post.id} 
                  href={`/${post.slug}`} 
                  className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group flex flex-col h-full"
                >
                  <div className="h-52 w-full relative overflow-hidden bg-gray-100">
                    <Image 
                      src={imageUrl} 
                      alt={post.title.rendered.replace(/<\/?[^>]+(>|$)/g, "")} 
                      fill 
                      className="object-cover group-hover:scale-105 transition-transform duration-500" 
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center justify-between mb-4">
                      <span className="inline-block px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold uppercase tracking-wider">
                        Inscrições Abertas
                      </span>
                      <span className="text-xs font-bold text-slate-500 flex items-center">
                        <Clock className="w-3 h-3 mr-1" />
                        {dataExibicao}
                      </span>
                    </div>
                    
                    <h3 
                      className="font-bold text-xl text-slate-900 mb-3 leading-tight group-hover:text-blue-600 transition-colors"
                      dangerouslySetInnerHTML={{ __html: post.title.rendered }}
                    />
                    <div 
                      className="text-sm text-gray-600 line-clamp-3 mt-auto leading-relaxed"
                      dangerouslySetInnerHTML={{ __html: post.excerpt.rendered.replace(/<\/?[^>]+(>|$)/g, "").replace(/\[&hellip;\]/g, "") }}
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}