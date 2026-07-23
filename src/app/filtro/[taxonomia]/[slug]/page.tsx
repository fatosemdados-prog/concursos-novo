import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Metadata } from 'next';
import { ArrowLeft, MapPin, Building, Briefcase, Clock, Activity } from 'lucide-react';

// --- CONFIGURAÇÃO DO DATAWRAPPER (SEU CÓDIGO CODUF) ---
const mapaEstadosCODUF: Record<string, string> = {
  'acre': 'AC-01', 'alagoas': 'AL-02', 'amazonas': 'AM-03', 'amapa': 'AP-04',
  'bahia': 'BA-05', 'ceara': 'CE-06', 'distrito-federal': 'DF-07', 'espirito-santo': 'ES-08',
  'goias': 'GO-09', 'maranhao': 'MA-10', 'minas-gerais': 'MG-11', 'mato-grosso-do-sul': 'MS-12',
  'mato-grosso': 'MT-13', 'para': 'PA-14', 'paraiba': 'PB-15', 'pernambuco': 'PE-16',
  'piaui': 'PI-17', 'parana': 'PR-18', 'rio-de-janeiro': 'RJ-19', 'rio-grande-do-norte': 'RN-20',
  'rondonia': 'RO-21', 'roraima': 'RR-22', 'rio-grande-do-sul': 'RS-23', 'santa-catarina': 'SC-24',
  'sergipe': 'SE-25', 'sao-paulo': 'SP-26', 'tocantins': 'TO-27', 'nacional': 'BR-28'
};

interface Post {
  id: number;
  slug: string;
  title: { rendered: string };
  excerpt: { rendered: string };
  date: string;
  _embedded?: {
    'wp:featuredmedia'?: Array<{ source_url: string }>;
  };
}

// --- BUSCA INTELIGENTE COM SUPORTE A PAGINAÇÃO ---
async function getPostsPorFiltro(taxonomia: string, slug: string, page: number) {
  try {
    // 1. Define se o WP está usando o nome no singular ou no plural para a API
    let restBase = taxonomia; // ex: 'estado'
    let urlTermo = `https://api.clubedoconcurseiro.com.br/wp-json/wp/v2/${restBase}?slug=${slug}`;
    let resTermo = await fetch(urlTermo, { next: { revalidate: 60 } });

    // Se falhar no singular, tenta no plural (ex: 'estados'), que é o padrão oculto do WP
    if (!resTermo.ok || (await resTermo.clone().json()).length === 0) {
      restBase = taxonomia.endsWith('s') ? taxonomia : `${taxonomia}s`;
      urlTermo = `https://api.clubedoconcurseiro.com.br/wp-json/wp/v2/${restBase}?slug=${slug}`;
      resTermo = await fetch(urlTermo, { next: { revalidate: 60 } });
    }

    const dadosTermo = await resTermo.json();

    // Se o termo não existir, aborta a busca
    if (!dadosTermo || dadosTermo.length === 0) {
      console.error(`Termo não encontrado no WP: ${slug}`);
      return { posts: [], totalPages: 1 };
    }

    // 2. Extrai o ID numérico (A chave de ouro)
    const termId = dadosTermo[0].id;

    // 3. Busca as notícias usando o ID numérico e o número da página atual
    const urlPosts = `https://api.clubedoconcurseiro.com.br/wp-json/wp/v2/posts?${restBase}=${termId}&_embed&per_page=12&page=${page}`;
    const resPosts = await fetch(urlPosts, { next: { revalidate: 60 } });
    
    if (!resPosts.ok) return { posts: [], totalPages: 1 };
    
    // Captura os dados e o total de páginas retornado pelo WordPress
    const posts = await resPosts.json();
    const totalPagesHeader = resPosts.headers.get('x-wp-totalpages');
    const totalPages = totalPagesHeader ? parseInt(totalPagesHeader, 10) : 1;

    return { posts, totalPages };
    
  } catch (error) {
    console.error("Erro na busca de posts:", error);
    return { posts: [], totalPages: 1 };
  }
}

// Formatação do Título
function formatarTitulo(slug: string) {
  return slug
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export async function generateMetadata({ params }: { params: Promise<{ taxonomia: string, slug: string }> }): Promise<Metadata> {
  const { taxonomia, slug } = await params;
  return { title: `Concursos em ${formatarTitulo(slug)} | Portal Concursos` };
}

// Recebendo os searchParams para pegar a variável ?page=X da URL
export default async function FiltroPage({ 
  params,
  searchParams 
}: { 
  params: Promise<{ taxonomia: string, slug: string }>,
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const { taxonomia, slug } = await params;
  const resolvedSearchParams = await searchParams;
  
  // Define a página atual (Padrão: 1)
  const currentPage = Number(resolvedSearchParams.page) || 1;
  
  // Extrai os posts e o total de páginas da nossa nova função
  const { posts, totalPages } = await getPostsPorFiltro(taxonomia, slug, currentPage);
  
  const tituloFormatado = formatarTitulo(slug);
  const ehPaginaEstado = taxonomia === 'estado' || taxonomia === 'estados' || taxonomia === 'uf';
  const codigoDW = ehPaginaEstado ? mapaEstadosCODUF[slug] : null;

  // Rota base para os botões de paginação
  const baseUrl = `/filtro/${taxonomia}/${slug}`;

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 pb-20">
      
      {/* CABEÇALHO DO FILTRO */}
      <div className="bg-slate-900 text-white pt-10 pb-16">
        <div className="max-w-6xl mx-auto px-4">
          <Link href="/" className="inline-flex items-center text-slate-400 hover:text-white text-sm font-semibold mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" /> Voltar ao Início
          </Link>
          
          <div className="flex items-center space-x-3 mb-4">
            {taxonomia === 'banca' && <Building className="w-6 h-6 text-blue-400" />}
            {taxonomia === 'cargo' && <Briefcase className="w-6 h-6 text-blue-400" />}
            {ehPaginaEstado && <MapPin className="w-6 h-6 text-green-400" />}
            <span className="text-sm font-bold tracking-widest uppercase text-slate-300">
              {ehPaginaEstado ? 'Concursos por Estado' : `Filtro por ${taxonomia}`}
            </span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-black text-white leading-tight tracking-tight">
            {tituloFormatado}
          </h1>
        </div>
      </div>

      <main className="max-w-6xl mx-auto px-4 -mt-8 relative z-10">
        
        {/* --- INFOGRÁFICO DATAWRAPPER --- */}
        {codigoDW && currentPage === 1 && ( // Esconde o mapa em páginas > 1 para dar foco nas notícias antigas
          <div className="mb-16 bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
            <div className="bg-blue-50/50 p-8 md:p-10 border-b border-gray-100">
              <div className="flex items-center space-x-2 text-blue-700 font-bold text-sm tracking-wide uppercase mb-4">
                <Clock className="w-5 h-5" />
                <span>Atualização Diária</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4 leading-tight">
                Panorama de Oportunidades em {tituloFormatado}
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed max-w-3xl">
                Acompanhe abaixo o painel interativo com os principais concursos públicos, processos seletivos e editais previstos na região. Nossa equipe de jornalismo de dados consolida estas informações diariamente para garantir que você tenha a visão mais precisa do cenário atual.
              </p>
            </div>
            <div className="p-4 md:p-10">
              <div className="w-full relative bg-white rounded-xl" style={{ minHeight: '650px' }}>
                <iframe 
                  src={`https://datawrapper.dwcdn.net/gcMK5/5/?search=${codigoDW}`}
                  title={`Mapa de concursos - ${tituloFormatado}`}
                  className="absolute top-0 left-0 w-full h-full border-0"
                  loading="lazy"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        )}

        {/* --- LISTAGEM DE NOTÍCIAS --- */}
        <div className="flex items-center mb-8 pb-4 border-b-2 border-slate-200">
          <Activity className="w-6 h-6 mr-3 text-blue-600" />
          <h2 className="text-2xl font-black text-slate-900">
            {ehPaginaEstado ? `Últimas publicações em ${tituloFormatado}` : 'Últimas Notícias'}
            {currentPage > 1 && <span className="text-slate-400 text-lg ml-2 font-normal">(Página {currentPage})</span>}
          </h2>
        </div>

        {posts.length === 0 ? (
          <div className="bg-white p-12 text-center rounded-2xl shadow-sm border border-gray-200">
            <h3 className="text-xl font-bold text-slate-700 mb-2">Nenhum concurso encontrado</h3>
            <p className="text-gray-500">No momento, não temos editais em andamento ou notícias recentes para esta seleção.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post: any) => {
              // IMAGEM CURINGA APLICADA AQUI
              const imageUrl = post._embedded?.['wp:featuredmedia']?.[0]?.source_url || '/curinga.jpg';
              
              const dataObj = new Date(post.date);
              const dataFormatada = dataObj.toLocaleDateString('pt-BR');
              
              return (
                <Link 
                  key={post.id} 
                  href={`/${post.slug}`} 
                  className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group flex flex-col h-full"
                >
                  {/* DIV SEMPRE RENDERIZADA E COM ALT DINÂMICO */}
                  <div className="h-52 w-full relative overflow-hidden bg-gray-100">
                    <Image 
                      src={imageUrl} 
                      alt={post.title.rendered.replace(/<\/?[^>]+(>|$)/g, "")} 
                      fill 
                      className="object-cover group-hover:scale-105 transition-transform duration-500" 
                    />
                  </div>
                  
                  <div className="p-6 flex-1 flex flex-col">
                    <span className="inline-block px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-bold mb-4 self-start">
                      {dataFormatada}
                    </span>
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

        {/* --- CONTROLES DE PAGINAÇÃO --- */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between border-t border-gray-200 pt-8 mt-12 mb-8">
            {currentPage > 1 ? (
              <Link 
                href={`${baseUrl}?page=${currentPage - 1}`}
                className="px-5 py-2.5 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 font-bold transition-colors"
              >
                ← Anterior
              </Link>
            ) : <div /> /* Div vazia para alinhar os elementos nas pontas */}

            <span className="text-gray-500 font-medium text-sm">
              Página {currentPage} de {totalPages}
            </span>

            {currentPage < totalPages ? (
              <Link 
                href={`${baseUrl}?page=${currentPage + 1}`}
                className="px-5 py-2.5 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 font-bold transition-colors"
              >
                Próxima →
              </Link>
            ) : <div />}
          </div>
        )}

      </main>
    </div>
  );
}