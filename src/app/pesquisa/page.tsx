"use client";

import { useSearchParams } from 'next/navigation';
import { useEffect, useState, Suspense } from 'react';
import Link from 'next/link';

// Componente interno para lidar com os parâmetros da URL com segurança
function ResultadosPesquisa() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q'); // Pega o que o usuário digitou na lupa

  const [posts, setPosts] = useState<any[]>([]);
  const [carregando, setCarregando] = useState(false);

  useEffect(() => {
    // Se não houver termo de busca, não faz nada
    if (!query) return;

    async function buscarNoticias() {
      setCarregando(true);
      try {
        // Usa o parâmetro "search=" do WordPress REST API
        const url = `https://api.clubedoconcurseiro.com.br/wp-json/wp/v2/posts?search=${encodeURIComponent(query as string)}&_embed&per_page=12`;
        const res = await fetch(url);
        if (res.ok) {
          const dados = await res.json();
          setPosts(dados);
        }
      } catch (error) {
        console.error("Erro na busca:", error);
      } finally {
        setCarregando(false);
      }
    }

    buscarNoticias();
  }, [query]);

  if (!query) {
    return <div className="text-center py-20 text-gray-500 text-xl">Por favor, digite um termo na busca acima.</div>;
  }

  return (
    <div>
      <h1 className="text-3xl font-black text-slate-900 mb-8">
        Resultados para: <span className="text-blue-600">"{query}"</span>
      </h1>

      {carregando ? (
        <div className="flex justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      ) : posts.length === 0 ? (
        <div className="bg-white p-8 text-center rounded-xl border border-gray-200">
          <h2 className="text-xl font-bold text-gray-700 mb-2">Nenhum resultado encontrado</h2>
          <p className="text-gray-500">Tente pesquisar com palavras diferentes ou mais genéricas.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => {
            const imageUrl = post._embedded?.['wp:featuredmedia']?.[0]?.source_url;
            return (
              <Link 
                key={post.id} 
                href={`/${post.slug}`} 
                className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow group flex flex-col h-full"
              >
                {imageUrl && (
                  <div className="h-48 w-full bg-gray-200 relative overflow-hidden">
                    {/* Usando img normal para simplificar no componente cliente */}
                    <img 
                      src={imageUrl} 
                      alt="" 
                      className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                )}
                <div className="p-5 flex-1 flex flex-col">
                  <h2 
                    className="font-bold text-lg text-slate-900 mb-2 leading-tight"
                    dangerouslySetInnerHTML={{ __html: post.title.rendered }}
                  />
                  <div 
                    className="text-sm text-gray-600 line-clamp-3 mt-auto"
                    dangerouslySetInnerHTML={{ __html: post.excerpt.rendered.replace(/<[^>]+>/g, '').replace(/\[&hellip;\]/g, '') }}
                  />
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

// A página principal precisa envolver o componente com Suspense
// Isso é uma regra estrita do Next.js quando usamos useSearchParams()
export default function PagePesquisa() {
  return (
    <main className="max-w-6xl mx-auto px-4 py-10 min-h-screen">
      <Suspense fallback={<div className="text-center py-20">Carregando busca...</div>}>
        <ResultadosPesquisa />
      </Suspense>
    </main>
  );
}