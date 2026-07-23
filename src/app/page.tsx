import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { AlertCircle, Newspaper, ArrowRight, Briefcase, GraduationCap, BookOpen } from 'lucide-react';

// --- CONFIGURAÇÃO (ATUALIZE OS IDs ABAIXO) ---
const ID_DESTAQUE = 7053; 
const ID_EDITAIS = 56;  
const ID_CARREIRA = 116;    // Substitua pelo ID de Carreira
const ID_VESTIBULAR = 7054;  // Substitua pelo ID de Vestibular
const ID_ENEM = 7055;        // Substitua pelo ID de Enem e Sisu

const BANCA_LOGOS = [
  { name: 'Cebraspe', slug: 'cebraspe', img: '/logos/cebraspe.png' },
  { name: 'FGV', slug: 'fgv', img: '/logos/fgv.png' },
  { name: 'Vunesp', slug: 'vunesp', img: '/logos/vunesp.png' },
  { name: 'FCC', slug: 'fcc', img: '/logos/fcc.png' },
];

async function getHomeData() {
  try {
    const [destaquesRes, editaisRes, vestibularRes, carreirasRes, enemRes, postsRes, tickerRes] = await Promise.all([
      fetch(`https://clubedoconcurseiro.com.br/wp-json/wp/v2/posts?categories=${ID_DESTAQUE}&per_page=4&_embed`, { next: { revalidate: 60 } }),
      fetch(`https://clubedoconcurseiro.com.br/wp-json/wp/v2/posts?categories=${ID_EDITAIS}&per_page=3&_embed`, { next: { revalidate: 60 } }),
      fetch(`https://clubedoconcurseiro.com.br/wp-json/wp/v2/posts?categories=${ID_VESTIBULAR}&per_page=4&_embed`, { next: { revalidate: 60 } }),
      fetch(`https://clubedoconcurseiro.com.br/wp-json/wp/v2/posts?categories=${ID_CARREIRA}&per_page=3&_embed`, { next: { revalidate: 60 } }),
      fetch(`https://clubedoconcurseiro.com.br/wp-json/wp/v2/posts?categories=${ID_ENEM}&per_page=3&_embed`, { next: { revalidate: 60 } }),
      fetch('https://clubedoconcurseiro.com.br/wp-json/wp/v2/posts?per_page=6&_embed', { next: { revalidate: 60 } }),
      fetch('https://clubedoconcurseiro.com.br/wp-json/wp/v2/posts?per_page=5', { next: { revalidate: 60 } })
    ]);
 
    return { 
      destaques: await destaquesRes.json(), 
      editais: await editaisRes.json(), 
      vestibular: await vestibularRes.json(),
      carreiras: await carreirasRes.json(),
      enem: await enemRes.json(),
      posts: await postsRes.json(),
      ticker: await tickerRes.json()
    };
  } catch (error) {
    return { destaques: [], editais: [], vestibular: [], carreiras: [], enem: [], posts: [], ticker: [] };
  }
}

export default async function HomePage() {
  const { destaques, editais, vestibular, carreiras, enem, posts, ticker } = await getHomeData();

  return (
    <div className="min-h-screen bg-gray-50 pb-20 overflow-x-hidden">
      
      {/* ANIMAÇÃO TICKER */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes marquee {
          0% { transform: translateX(100vw); }
          100% { transform: translateX(-100%); }
        }
        .animate-marquee {
          display: inline-block;
          animation: marquee 80s linear infinite;
          white-space: nowrap;
        }
      `}} />

      {/* 1. TICKER */}
      <div className="bg-red-700 text-white py-2 border-b border-red-800 relative flex items-center h-10 w-full overflow-hidden">
        <div className="absolute left-0 z-10 bg-red-700 h-full flex items-center px-4 shadow-[10px_0_15px_-3px_rgba(185,28,28,1)]">
          <span className="bg-white text-red-700 text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-widest">Plantão</span>
        </div>
        <div className="flex-1 overflow-hidden pl-24">
          <div className="animate-marquee flex items-center">
            {ticker.map((p: any) => (
              <React.Fragment key={`ticker-${p.id}`}>
                <Link href={`/${p.slug}`} className="font-medium text-sm hover:underline whitespace-nowrap">
                  {p.title.rendered.replace(/&#8211;/g, '-').replace(/<\/?[^>]+(>|$)/g, "")}
                </Link>
                <span className="mx-12 text-red-400 font-black">•</span>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* 2. LOGOS BANCAS */}
      <section className="bg-white py-6 border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 flex justify-center items-center gap-12 overflow-x-auto">
          {BANCA_LOGOS.map((banca) => (
            <Link key={banca.name} href={`/filtro/banca/${banca.slug}`} className="opacity-60 hover:opacity-100 transition-opacity flex-shrink-0 flex items-center justify-center">
              <img src={banca.img} alt={banca.name} className="h-14 w-auto object-contain" />
            </Link>
          ))}
        </div>
      </section>

      {/* 3. HERO GRID (DESTAQUES) */}
      <section className="bg-white border-b border-gray-200 py-8">
        <div className="max-w-6xl mx-auto px-4">
          {destaques.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              <Link href={`/${destaques[0].slug}`} className="md:col-span-8 group block relative h-[400px] w-full rounded-2xl overflow-hidden bg-gray-200">
                {destaques[0]._embedded?.['wp:featuredmedia']?.[0]?.source_url && (
                  <Image src={destaques[0]._embedded['wp:featuredmedia'][0].source_url} alt="Destaque" fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-8 flex flex-col justify-end">
                  <span className="bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full self-start mb-3 uppercase tracking-widest">Principal</span>
                  <h2 className="text-3xl font-black text-white leading-tight" dangerouslySetInnerHTML={{ __html: destaques[0].title.rendered }} />
                </div>
              </Link>

              <div className="md:col-span-4 grid grid-cols-1 gap-6">
                {destaques.slice(1, 4).map((post: any) => (
                  <Link key={post.id} href={`/${post.slug}`} className="group flex gap-4 items-center">
                    <div className="w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden bg-gray-200 relative">
                       {post._embedded?.['wp:featuredmedia']?.[0]?.source_url && <Image src={post._embedded['wp:featuredmedia'][0].source_url} alt="Thumb" fill className="object-cover group-hover:scale-110 transition-transform" />}
                    </div>
                    <h3 className="font-bold text-sm text-slate-800 line-clamp-3 leading-tight group-hover:text-blue-600" dangerouslySetInnerHTML={{ __html: post.title.rendered }} />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 4. EDITAIS ABERTOS */}
      <section className="py-12 bg-gray-100 border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-black text-slate-900 flex items-center gap-2">
              <AlertCircle className="text-green-600" /> Editais Abertos
            </h2>
            <Link href="/editais" className="text-sm font-bold text-blue-600 flex items-center hover:underline">
              Ver todos <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {editais.map((post: any) => (
              <Link key={`edital-${post.id}`} href={`/${post.slug}`} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all">
                <h3 className="font-bold text-slate-800 mb-2 leading-tight" dangerouslySetInnerHTML={{ __html: post.title.rendered }} />
                <span className="text-[10px] font-bold text-green-600 uppercase tracking-widest bg-green-50 px-2 py-1 rounded mt-4 inline-block">Inscrições Abertas</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. VESTIBULAR (NOVO) - Layout Horizontal */}
      <section className="py-12 bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-black text-slate-900 flex items-center gap-2">
              <GraduationCap className="text-orange-500" /> Vestibular e Processos Seletivos
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {vestibular.map((post: any) => (
              <Link key={`vest-${post.id}`} href={`/${post.slug}`} className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all group flex h-32 overflow-hidden">
                <div className="w-1/3 bg-gray-200 relative overflow-hidden flex-shrink-0">
                  {post._embedded?.['wp:featuredmedia']?.[0]?.source_url && (
                    <Image src={post._embedded['wp:featuredmedia'][0].source_url} alt="Capa" fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  )}
                </div>
                <div className="p-4 flex flex-col justify-center flex-1">
                  <span className="text-[10px] font-bold text-orange-500 uppercase tracking-widest mb-1">Seleção</span>
                  <h3 className="font-bold text-sm md:text-base text-slate-800 line-clamp-2 group-hover:text-orange-600 transition-colors" dangerouslySetInnerHTML={{ __html: post.title.rendered }} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CARREIRA (Formato Padrão com Imagem) */}
      <section className="py-12 bg-gray-50 border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-black text-slate-900 flex items-center gap-2">
              <Briefcase className="text-indigo-600" /> Carreira e Preparação
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {carreiras.map((post: any) => (
              <Link key={`carreira-${post.id}`} href={`/${post.slug}`} className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-lg transition-all group flex flex-col h-full overflow-hidden">
                <div className="w-full h-48 bg-gray-200 relative overflow-hidden">
                  {post._embedded?.['wp:featuredmedia']?.[0]?.source_url && (
                    <Image src={post._embedded['wp:featuredmedia'][0].source_url} alt="Capa Carreira" fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  )}
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="font-bold text-lg text-slate-800 mb-3 group-hover:text-indigo-600 transition-colors" dangerouslySetInnerHTML={{ __html: post.title.rendered }} />
                  <div className="text-sm text-gray-500 line-clamp-2 mt-auto" dangerouslySetInnerHTML={{ __html: post.excerpt.rendered.replace(/<\/?[^>]+(>|$)/g, "") }} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. ENEM E SISU (NOVO) - Estilo Caixa de Foco sem Imagem */}
      <section className="py-12 bg-blue-50 border-b border-blue-100">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-black text-blue-900 flex items-center gap-2">
              <BookOpen className="text-blue-600" /> Enem e Sisu
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {enem.map((post: any) => (
              <Link key={`enem-${post.id}`} href={`/${post.slug}`} className="bg-white p-6 rounded-xl border-l-4 border-l-blue-600 shadow-sm hover:shadow-md transition-all group flex flex-col">
                 <h3 className="font-bold text-slate-800 mb-3 leading-tight group-hover:text-blue-600 transition-colors" dangerouslySetInnerHTML={{ __html: post.title.rendered }} />
                 <div className="text-sm text-gray-600 line-clamp-3 mt-auto" dangerouslySetInnerHTML={{ __html: post.excerpt.rendered.replace(/<\/?[^>]+(>|$)/g, "") }} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FEED PRINCIPAL (8/4 com a Lista Lateral) */}
      <main className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* COLUNA ESQUERDA: FEED GERAL */}
        <div className="lg:col-span-8">
          <h2 className="text-2xl font-black text-slate-900 mb-8 flex items-center gap-2">
            <Newspaper className="text-blue-600" /> Últimas Atualizações
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {posts.map((post: any) => (
              <Link key={`post-${post.id}`} href={`/${post.slug}`} className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-lg transition-all group flex flex-col h-full overflow-hidden">
                 <div className="w-full h-48 bg-gray-200 relative overflow-hidden">
                    {post._embedded?.['wp:featuredmedia']?.[0]?.source_url && (
                      <Image src={post._embedded['wp:featuredmedia'][0].source_url} alt="Capa" fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                    )}
                 </div>
                 <div className="p-5 flex flex-col flex-grow">
                   <span className="text-xs font-bold text-slate-400 mb-2">{new Date(post.date).toLocaleDateString('pt-BR')}</span>
                   <h3 className="font-bold text-lg text-slate-800 mb-3 group-hover:text-blue-600 transition-colors" dangerouslySetInnerHTML={{ __html: post.title.rendered }} />
                   <div className="text-sm text-gray-500 line-clamp-3 mt-auto" dangerouslySetInnerHTML={{ __html: post.excerpt.rendered.replace(/<\/?[^>]+(>|$)/g, "").replace(/\[&hellip;\]/g, "") }} />
                 </div>
              </Link>
            ))}
          </div>
        </div>

        {/* COLUNA DIREITA: LISTA EXPRESSO */}
        <aside className="lg:col-span-4">
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm sticky top-8">
            <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-6 flex items-center border-b pb-4">
              <span className="w-2 h-2 bg-red-600 rounded-full mr-2 animate-pulse"></span>
              Lista Expresso
            </h3>
            <ul className="space-y-6">
              {ticker.map((post: any, i: number) => (
                <li key={`expresso-${post.id}`} className="group">
                  <Link href={`/${post.slug}`} className="flex gap-4">
                    <span className="text-3xl font-black text-gray-200 group-hover:text-blue-600 transition-colors">0{i+1}</span>
                    <span className="font-bold text-sm text-slate-700 leading-tight group-hover:text-blue-600 transition-colors" dangerouslySetInnerHTML={{ __html: post.title.rendered }} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>

      </main>
    </div>
  );
}