import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Metadata } from 'next';
import { ArrowLeft, Newspaper, Clock } from 'lucide-react';

export const metadata: Metadata = {
  title: "Notícias e Dicas de Estudos | Portal Concursos",
  description: "Fique por dentro das últimas notícias, autorizações de concursos e dicas para sua aprovação.",
};

async function getNoticias() {
  try {
    // Buscamos as últimas 18 notícias do site
    const url = 'https://api.clubedoconcurseiro.com.br/wp-json/wp/v2/posts?per_page=18&_embed';
    const res = await fetch(url, { next: { revalidate: 60 } });
    
    if (!res.ok) return [];
    return await res.json();
  } catch (error) {
    console.error("Erro ao buscar notícias:", error);
    return [];
  }
}

export default async function NoticiasPage() {
  const posts = await getNoticias();

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 pb-20">
      
      {/* CABEÇALHO */}
      <div className="bg-slate-900 text-white pt-10 pb-16">
        <div className="max-w-6xl mx-auto px-4">
          <Link href="/" className="inline-flex items-center text-slate-400 hover:text-white text-sm font-semibold mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" /> Voltar ao Início
          </Link>
          
          <div className="flex items-center space-x-3 mb-4">
            <Newspaper className="w-6 h-6 text-blue-400" />
            <span className="text-sm font-bold tracking-widest uppercase text-slate-300">
              Redação e Informação
            </span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-black text-white leading-tight tracking-tight mb-4">
            Notícias e Dicas
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl">
            Acompanhe o que acontece no mundo dos concursos públicos. Autorizações, nomeações e dicas para acelerar sua aprovação.
          </p>
        </div>
      </div>

      <main className="max-w-6xl mx-auto px-4 -mt-8 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post: any) => {
            const imageUrl = post._embedded?.['wp:featuredmedia']?.[0]?.source_url;
            const dataObj = new Date(post.date);
            const dataFormatada = dataObj.toLocaleDateString('pt-BR');
            
            return (
              <Link 
                key={post.id} 
                href={`/${post.slug}`} 
                className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group flex flex-col h-full"
              >
                {imageUrl && (
                  <div className="h-52 w-full relative overflow-hidden bg-gray-100">
                    <Image 
                      src={imageUrl} 
                      alt="Capa" 
                      fill 
                      className="object-cover group-hover:scale-105 transition-transform duration-500" 
                    />
                  </div>
                )}
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center text-slate-400 text-xs font-bold mb-4">
                    <Clock className="w-3 h-3 mr-1" />
                    {dataFormatada}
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
      </main>
    </div>
  );
}
