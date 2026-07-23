import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { GraduationCap, Clock } from 'lucide-react';

// --- CONFIGURAÇÃO ---
const ID_VESTIBULAR = 16; // COLOQUE AQUI O ID DA SUA CATEGORIA "VESTIBULAR"

async function getVestibularPosts() {
  try {
    // Busca 13 posts: 1 para o super destaque e 12 para o feed
    const res = await fetch(`https://api.clubedoconcurseiro.com.br/wp-json/wp/v2/posts?categories=${ID_VESTIBULAR}&per_page=13&_embed`, { 
      next: { revalidate: 60 } 
    });
    return await res.json();
  } catch (error) {
    console.error("Erro ao carregar Vestibular:", error);
    return [];
  }
}

export default async function VestibularPage() {
  const posts = await getVestibularPosts();

  if (!posts || posts.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-500 font-bold">Nenhuma notícia encontrada nesta categoria.</p>
      </div>
    );
  }

  const postDestaque = posts[0];
  const postsFeed = posts.slice(1); // Pega do segundo post em diante

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* CABEÇALHO DA EDITORIA */}
      <div className="bg-orange-600 text-white py-12">
        <div className="max-w-6xl mx-auto px-4 flex items-center gap-4">
          <div className="bg-white/20 p-3 rounded-2xl backdrop-blur-sm">
            <GraduationCap className="w-10 h-10" />
          </div>
          <div>
            <h1 className="text-4xl font-black uppercase tracking-tight">Vestibular</h1>
            <p className="text-orange-100 mt-2 text-lg">Notícias, processos seletivos e prazos das principais universidades.</p>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 mt-8">
        
        {/* 1. MANCHETE PRINCIPAL (DESTAQUE) */}
        <section className="mb-12">
          <Link href={`/${postDestaque.slug}`} className="group block relative h-[450px] w-full rounded-2xl overflow-hidden bg-slate-200 shadow-md">
            {postDestaque._embedded?.['wp:featuredmedia']?.[0]?.source_url && (
              <Image 
                src={postDestaque._embedded['wp:featuredmedia'][0].source_url} 
                alt="Destaque Vestibular" 
                fill 
                className="object-cover group-hover:scale-105 transition-transform duration-700" 
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-8 md:p-12 flex flex-col justify-end">
              <span className="bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full self-start mb-4 uppercase tracking-widest">Em Destaque</span>
              <h2 className="text-3xl md:text-5xl font-black text-white leading-tight mb-4 group-hover:text-orange-300 transition-colors" dangerouslySetInnerHTML={{ __html: postDestaque.title.rendered }} />
              <div className="text-gray-300 text-sm md:text-base line-clamp-2 max-w-3xl" dangerouslySetInnerHTML={{ __html: postDestaque.excerpt.rendered.replace(/<\/?[^>]+(>|$)/g, "") }} />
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
              <Link key={`vest-${post.id}`} href={`/${post.slug}`} className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-lg transition-all group flex flex-col h-full overflow-hidden">
                {/* Imagem do Card */}
                <div className="w-full h-48 bg-gray-200 relative overflow-hidden">
                  {post._embedded?.['wp:featuredmedia']?.[0]?.source_url && (
                    <Image 
                      src={post._embedded['wp:featuredmedia'][0].source_url} 
                      alt="Capa" 
                      fill 
                      className="object-cover group-hover:scale-105 transition-transform duration-500" 
                    />
                  )}
                </div>
                {/* Conteúdo do Card */}
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center gap-1 text-xs font-bold text-slate-400 mb-3">
                    <Clock className="w-3 h-3" />
                    <span>{new Date(post.date).toLocaleDateString('pt-BR')}</span>
                  </div>
                  <h4 className="font-bold text-lg text-slate-800 mb-3 group-hover:text-orange-600 transition-colors leading-snug" dangerouslySetInnerHTML={{ __html: post.title.rendered }} />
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