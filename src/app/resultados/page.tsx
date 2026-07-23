import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, CheckCircle, Download, FileText, ChevronRight, Building, Calendar } from 'lucide-react';
import { Merriweather } from 'next/font/google';

// Configurando a fonte serifada para o título principal
const fonteEditorial = Merriweather({ 
  weight: ['400', '700', '900'],
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Gabaritos e Resultados de Concursos | Portal Concursos',
  description: 'Acompanhe as últimas publicações de gabaritos oficiais, resultados preliminares e listas de aprovados dos principais concursos.',
};

interface Post {
  id: number;
  date: string;
  modified: string;
  slug: string;
  title: { rendered: string };
  acf?: {
    instituicao?: string;
    banca?: string;
    inscricao_inicio?: string;
    inscricao_fim?: string;
    data_prova?: string;
    data_gabarito?: string;
    resultado_preliminar?: string;
    gabarito_link?: string;
    resultado_preliminar_link?: string;
    lista_aprovados_link?: string;
  };
}

// --- O MESMO MOTOR DE STATUS E DATAS (PARA MANTER A CONSISTÊNCIA) ---
function parseAcfDate(dateString: string | undefined) {
  if (!dateString) return null;
  const str = dateString.trim();
  
  if (/^\d{8}$/.test(str)) {
    const ano = parseInt(str.substring(0, 4), 10);
    const mes = parseInt(str.substring(4, 6), 10) - 1; 
    const dia = parseInt(str.substring(6, 8), 10);
    return new Date(ano, mes, dia);
  }
  if (/^\d{4}-\d{2}-\d{2}/.test(str)) {
    const [ano, mes, dia] = str.substring(0, 10).split('-');
    return new Date(parseInt(ano, 10), parseInt(mes, 10) - 1, parseInt(dia, 10));
  }
  if (/^\d{2}\/\d{2}\/\d{4}/.test(str)) {
    const [dia, mes, ano] = str.substring(0, 10).split('/');
    return new Date(parseInt(ano, 10), parseInt(mes, 10) - 1, parseInt(dia, 10));
  }
  return null;
}

function getStatusConcurso(acf: any) {
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);

  const inicioInscricao = parseAcfDate(acf?.inscricao_inicio);
  const fimInscricao = parseAcfDate(acf?.inscricao_fim);
  const dataProva = parseAcfDate(acf?.data_prova);
  const dataResultadoPrelim = parseAcfDate(acf?.resultado_preliminar);

  const linkGabarito = acf?.gabarito_link;
  const linkResultadoPrelim = acf?.resultado_preliminar_link;
  const linkAprovados = acf?.lista_aprovados_link;

  if (linkAprovados) return 'concurso_finalizado';
  if (linkResultadoPrelim) return 'resultado_preliminar_liberado';
  if (linkGabarito) {
    if (dataResultadoPrelim && hoje >= dataResultadoPrelim) return 'aguardando_resultado_preliminar';
    return 'gabarito_liberado';
  }
  if (dataProva && hoje >= dataProva) return 'aguardando_gabarito';
  if (fimInscricao && hoje > fimInscricao) return 'inscricoes_encerradas';
  
  if (fimInscricao && hoje <= fimInscricao) {
    if (inicioInscricao && hoje < inicioInscricao) {
      return 'edital_publicado_aguardando_inscricao';
    }
    return 'inscricoes_abertas';
  }
  return 'edital_publicado_aguardando_inscricao';
}

// --- FUNÇÃO DE BUSCA (ORDENADA PELA ÚLTIMA ATUALIZAÇÃO) ---
async function getPostsAtualizados() {
  // O segredo aqui é o & _fields=... no final da URL
  const url = `https://api.clubedoconcurseiro.com.br/wp-json/wp/v2/posts?per_page=100&orderby=modified&order=desc&_fields=id,date,modified,slug,title,acf`;
  
  const res = await fetch(url, { next: { revalidate: 60 } });
  if (!res.ok) return [];
  return await res.json();
}

// --- COMPONENTE DO CARD ---
function ConcursoCard({ post, status, icone: Icone, corClass, labelBtn }: any) {
  const dataAtualizacao = new Date(post.modified).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });
  const tituloLimpo = post.title.rendered.replace(/<\/?[^>]+(>|$)/g, "");

  return (
    <Link href={`/${post.slug}`} className="block group">
      <div className="bg-white rounded-xl border border-gray-200 p-5 hover:border-blue-300 hover:shadow-md transition-all h-full flex flex-col relative overflow-hidden">
        <div className={`absolute top-0 left-0 w-1.5 h-full ${corClass}`}></div>
        
        <div className="flex justify-between items-start mb-3 pl-2">
          {post.acf?.instituicao ? (
            <span className="bg-gray-100 text-gray-600 text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded flex items-center">
              <Building className="w-3 h-3 mr-1" /> {post.acf.instituicao}
            </span>
          ) : (
            <span className="bg-gray-100 text-gray-600 text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded">
              Concurso Público
            </span>
          )}
          <span className="text-[11px] text-gray-400 flex items-center font-medium">
            <Calendar className="w-3 h-3 mr-1" /> {dataAtualizacao}
          </span>
        </div>

        <h3 className="font-bold text-gray-900 leading-snug mb-4 group-hover:text-blue-700 transition-colors pl-2 line-clamp-3">
          {tituloLimpo}
        </h3>

        <div className="mt-auto pl-2 flex items-center text-[13px] font-bold text-gray-700 group-hover:text-blue-700 transition-colors">
          <Icone className="w-4 h-4 mr-1.5" />
          {labelBtn}
          <ChevronRight className="w-4 h-4 ml-auto text-gray-300 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" />
        </div>
      </div>
    </Link>
  );
}

// --- PÁGINA PRINCIPAL ---
export default async function ResultadosPage() {
  const posts: Post[] = await getPostsAtualizados();

  // Calcula o status de todos os posts e cria um array enriquecido
  const postsComStatus = posts.map(post => ({
    ...post,
    statusCalculado: getStatusConcurso(post.acf)
  }));

  // Filtra as categorias de interesse
  const gabaritos = postsComStatus.filter(p => p.statusCalculado === 'gabarito_liberado' || p.statusCalculado === 'aguardando_resultado_preliminar');
  const resultadosPreliminares = postsComStatus.filter(p => p.statusCalculado === 'resultado_preliminar_liberado');
  const resultadosFinais = postsComStatus.filter(p => p.statusCalculado === 'concurso_finalizado');

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 pb-16">
      <header className="bg-white border-b border-gray-200 py-3">
        <div className="max-w-6xl mx-auto px-4 flex items-center text-xs font-bold text-slate-500 uppercase tracking-wider overflow-x-auto whitespace-nowrap">
          <Link href="/" className="hover:text-blue-600 transition-colors flex items-center">
            <ArrowLeft className="w-3 h-3 mr-1" /> Início
          </Link>
          <ChevronRight className="w-3 h-3 mx-2" />
          <span className="text-blue-600">Gabaritos e Resultados</span>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 mt-10">
        <div className="mb-12 text-center md:text-left">
          <h1 className={`${fonteEditorial.className} text-3xl md:text-5xl font-black text-gray-900 mb-4 tracking-tight`}>
            Painel de Resultados
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl">
            Acompanhe as últimas publicações de gabaritos oficiais, notas preliminares e listas de aprovados.
          </p>
        </div>

        {/* SEÇÃO 1: GABARITOS */}
        {gabaritos.length > 0 && (
          <section className="mb-14">
            <div className="flex items-center mb-6 border-b border-emerald-200 pb-2">
              <Download className="w-6 h-6 text-emerald-600 mr-2" />
              <h2 className="text-2xl font-black text-emerald-950 uppercase tracking-tight">Gabaritos Liberados</h2>
              <span className="ml-3 bg-emerald-100 text-emerald-700 text-xs font-bold px-2.5 py-0.5 rounded-full">{gabaritos.length}</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {gabaritos.map(post => (
                <ConcursoCard 
                  key={post.id} 
                  post={post} 
                  icone={Download} 
                  corClass="bg-emerald-500" 
                  labelBtn="Baixar Gabarito" 
                />
              ))}
            </div>
          </section>
        )}

        {/* SEÇÃO 2: RESULTADOS PRELIMINARES */}
        {resultadosPreliminares.length > 0 && (
          <section className="mb-14">
            <div className="flex items-center mb-6 border-b border-blue-200 pb-2">
              <FileText className="w-6 h-6 text-blue-600 mr-2" />
              <h2 className="text-2xl font-black text-blue-950 uppercase tracking-tight">Resultados Preliminares</h2>
              <span className="ml-3 bg-blue-100 text-blue-700 text-xs font-bold px-2.5 py-0.5 rounded-full">{resultadosPreliminares.length}</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {resultadosPreliminares.map(post => (
                <ConcursoCard 
                  key={post.id} 
                  post={post} 
                  icone={FileText} 
                  corClass="bg-blue-500" 
                  labelBtn="Ver Notas" 
                />
              ))}
            </div>
          </section>
        )}

        {/* SEÇÃO 3: RESULTADOS FINAIS */}
        {resultadosFinais.length > 0 && (
          <section className="mb-10">
            <div className="flex items-center mb-6 border-b border-slate-200 pb-2">
              <CheckCircle className="w-6 h-6 text-slate-700 mr-2" />
              <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Concursos Finalizados</h2>
              <span className="ml-3 bg-slate-200 text-slate-700 text-xs font-bold px-2.5 py-0.5 rounded-full">{resultadosFinais.length}</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {resultadosFinais.map(post => (
                <ConcursoCard 
                  key={post.id} 
                  post={post} 
                  icone={CheckCircle} 
                  corClass="bg-slate-700" 
                  labelBtn="Lista de Aprovados" 
                />
              ))}
            </div>
          </section>
        )}

        {/* MENSAGEM SE TUDO ESTIVER VAZIO (Fallback) */}
        {gabaritos.length === 0 && resultadosPreliminares.length === 0 && resultadosFinais.length === 0 && (
          <div className="text-center py-20 bg-white rounded-2xl border border-gray-200">
            <FileText className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-500">Nenhum resultado recente encontrado</h3>
            <p className="text-gray-400 mt-2">As publicações de gabaritos e notas aparecerão aqui automaticamente.</p>
          </div>
        )}
      </main>
    </div>
  );
}