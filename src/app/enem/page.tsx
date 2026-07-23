import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { BookOpen, Clock } from 'lucide-react';

// --- CONFIGURAÇÃO ---
const ID_ENEM = 7744; // COLOQUE AQUI O ID DA SUA CATEGORIA "ENEM E SISU"

async function getEnemPosts() {
  try {
    const res = await fetch(`https://api.clubedoconcurseiro.com.br/wp-json/wp/v2/posts?categories=${ID_ENEM}&per_page=13&_embed`, { 
      next: { revalidate: 60 } 
    });
    return await res.json();
  } catch (error) {
    console.error("Erro ao carregar Enem:", error);
    return [];
  }
}

export default async function EnemPage() {
  const posts = await getEnemPosts();

  if (!posts || posts.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-500 font-bold">Nenhuma notícia encontrada nesta categoria.</p>
      </div>
    );
  }

  const postDestaque = posts[0];
  const postsFeed = posts.slice(1);

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* CABEÇALHO DA EDITORIA (Azul escuro para diferenciar) */}
      <div className="bg-blue-800 text-white py-12 border-b-4 border-blue-500">
        <div className="max-w-6xl mx-auto px-4 flex items-center gap-4">
          <div className="bg-white/10 p-3 rounded-2xl backdrop-blur-sm border border-white/20">
            <BookOpen className="w-10 h-10 text-blue-200" />
          </div>
          <div>
            <h1 className="text-4xl font-black uppercase tracking-tight">Enem e Sisu</h1>
            <p className="text-blue-200 mt-2 text-lg">Preparação, notas de corte, cronogramas e tudo sobre os programas do MEC.</p>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 mt-8">
        
        {/* 1. MANCHETE PRINCIPAL (DESTAQUE) */}
        <section className="mb-12">
          <Link href={`/${postDestaque.slug}`} className="group block relative h-[450px] w-full rounded-2xl overflow-hidden bg-blue-100 shadow-md">
            {postDestaque._embedded?.['wp:featuredmedia']?.[0]?.source_url && (
              <Image 
                src={postDestaque._embedded['wp:featuredmedia'][0].source_url} 
                alt="Destaque Enem" 
                fill 
                className="object-cover group-hover:scale-105 transition-transform duration-700" 
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-blue-950/90 via-blue-900/40 to-transparent p-8 md:p-12 flex flex-col justify-end">
              <span className="bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full self-start mb-4 uppercase tracking-widest shadow-sm">Cobertura Principal</span>
              <h2 className="text-3xl md:text-5xl font-black text-white leading-tight mb-4 group-hover:text-blue-300 transition-colors" dangerouslySetInnerHTML={{ __html: postDestaque.title.rendered }} />
              <div className="text-blue-100 text-sm md:text-base line-clamp-2 max-w-3xl" dangerouslySetInnerHTML={{ __html: postDestaque.excerpt.rendered.replace(/<\/?[^>]+(>|$)/g, "") }} />
            </div>
          </Link>
        </section>

        {/* 2. FEED DE ATUALIZAÇÕES */}
        <section>
          <div className="flex items-center gap-2 mb-8 border-b-2 border-gray-200 pb-2">
            <h3 className="text-2xl font-black text-slate-800">Últimas Atualizações</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {postsFeed.map((post: any) => (
              <Link key={`enem-${post.id}`} href={`/${post.slug}`} className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-lg transition-all group flex flex-col h-full overflow-hidden hover:border-blue-200">
                <div className="w-full h-48 bg-gray-200 relative overflow-hidden border-b border-gray-100">
                  {post._embedded?.['wp:featuredmedia']?.[0]?.source_url && (
                    <Image 
                      src={post._embedded['wp:featuredmedia'][0].source_url} 
                      alt="Capa" 
                      fill 
                      className="object-cover group-hover:scale-105 transition-transform duration-500" 
                    />
                  )}
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center gap-1 text-xs font-bold text-slate-400 mb-3">
                    <Clock className="w-3 h-3" />
                    <span>{new Date(post.date).toLocaleDateString('pt-BR')}</span>
                  </div>
                  <h4 className="font-bold text-lg text-slate-800 mb-3 group-hover:text-blue-700 transition-colors leading-snug" dangerouslySetInnerHTML={{ __html: post.title.rendered }} />
                  <div className="text-sm text-gray-500 line-clamp-3 mt-auto" dangerouslySetInnerHTML={{ __html: post.excerpt.rendered.replace(/<\/?[^>]+(>|$)/g, "").replace(/\[&hellip;\]/g, "") }} />
                </div>
              </Link>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}