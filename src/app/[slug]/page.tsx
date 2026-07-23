import React from 'react';
import { ArrowLeft, Building, AlertCircle, FileText, MapPin, ChevronRight, MessageCircle, Send, Share2, Briefcase, Clock, CheckCircle, Download } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { Metadata } from 'next';
import { Merriweather } from 'next/font/google';
import CopyLinkButton from '@/components/CopyLinkButton';

// Configurando a fonte serifada para os títulos
const fonteEditorial = Merriweather({ 
  weight: ['400', '700', '900'],
  subsets: ['latin'],
  display: 'swap',
});

interface Post {
  id: number;
  date: string;
  slug: string;
  title: { rendered: string };
  excerpt: { rendered: string };
  content: { rendered: string };
  _embedded?: {
    'wp:featuredmedia'?: Array<{ source_url: string }>;
    'author'?: Array<{ name: string }>;
    'wp:term'?: Array<Array<{ id: number; name: string; taxonomy: string; slug: string }>>; 
  };
  acf?: {
    status_concurso?: string;
    instituicao?: string;
    banca?: string;
    cargos?: string;
    escolaridade?: string[] | string;
    vagas_total?: string;
    salario_teto?: string;
    link_edital?: string;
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

// --- FUNÇÕES DE INJEÇÃO HTML SEGURA ---
const generateAdHtml = (slotId: string) => `
  <div class="my-8 text-center bg-gray-100 p-4 rounded-lg clear-both">
    <ins class="adsbygoogle" style="display:block" data-ad-client="ca-pub-1488314126637417" data-ad-slot="${slotId}" data-ad-format="auto" data-full-width-responsive="true"></ins>
  </div>
`;

const generateLeiaMaisHtml = (posts: Post[]) => {
  if (!posts || posts.length === 0) return '';
  const lis = posts.map(rel => `
    <li style="margin: 0; padding: 0;">
      <a href="/${rel.slug}" class="text-blue-800 hover:text-blue-600 font-bold text-lg flex items-start group transition-colors" style="text-decoration: none; border-bottom: none;">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mt-0.5 mr-2 flex-shrink-0 group-hover:translate-x-1 transition-transform"><path d="m9 18 6-6-6-6"/></svg>
        <span>${rel.title.rendered}</span>
      </a>
    </li>
  `).join('');

  return `
    <div class="my-8 bg-blue-50/50 border-l-4 border-blue-600 p-6 rounded-r-xl not-prose clear-both">
      <h4 class="font-black text-blue-900 mb-4 flex items-center text-lg uppercase tracking-wide mt-0">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mr-2 text-blue-600"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>
        Leia Também
      </h4>
      <ul class="space-y-4 m-0 p-0 list-none">
        ${lis}
      </ul>
    </div>
  `;
};

// --- FUNÇÕES DE LÓGICA E MOTOR DE STATUS (MOVIDAS PARA CIMA PARA O SEO USAR) ---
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

function formatarDataCurta(dateString: string | undefined) {
  const d = parseAcfDate(dateString);
  if (!d) return '';
  return d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
}

// --- FUNÇÕES DE BUSCA E METADADOS DINÂMICOS (SEO) ---
async function getPost(slug: string) {
  const url = `https://api.clubedoconcurseiro.com.br/wp-json/wp/v2/posts?slug=${slug}&_embed`;
  const res = await fetch(url, { next: { revalidate: 60 } });
  if (!res.ok) return null;
  const posts = await res.json();
  return posts.length > 0 ? posts[0] : null;
}

async function getRelatedPosts(categoryId: number | null, estadoId: number | null, currentPostId: number) {
  try {
    let url = categoryId 
      ? `https://api.clubedoconcurseiro.com.br/wp-json/wp/v2/posts?categories=${categoryId}&exclude=${currentPostId}&per_page=6&_embed` 
      : estadoId 
        ? `https://api.clubedoconcurseiro.com.br/wp-json/wp/v2/posts?estado=${estadoId}&exclude=${currentPostId}&per_page=6&_embed` 
        : `https://api.clubedoconcurseiro.com.br/wp-json/wp/v2/posts?exclude=${currentPostId}&per_page=6&_embed`;
    const res = await fetch(url, { next: { revalidate: 60 } });
    if (!res.ok) return [];
    return await res.json();
  } catch (error) {
    console.error("Erro ao carregar matérias:", error);
    return [];
  }
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const post = await getPost(resolvedParams.slug);
  if (!post) return { title: 'Notícia não encontrada' };
  
  const limpaHtml = (html: string) => html.replace(/<\/?[^>]+(>|$)/g, "").trim();
  let baseTitle = limpaHtml(post.title.rendered);
  
  // SEO Dinâmico ativado!
  const statusSEO = getStatusConcurso(post.acf);
  
  if (statusSEO === 'aguardando_gabarito') {
    baseTitle = `[PROVA HOJE] ${baseTitle} - Gabarito em Atualização`;
  } else if (statusSEO === 'gabarito_liberado') {
    baseTitle = `[GABARITO LIBERADO] ${baseTitle} - Baixe o PDF`;
  } else if (statusSEO === 'resultado_preliminar_liberado' || statusSEO === 'concurso_finalizado') {
    baseTitle = `[RESULTADO] ${baseTitle}`;
  }

  return { title: `${baseTitle} | Portal Concursos` };
}

// --- COMPONENTE DA LINHA DO TEMPO ---
function LinhaDoTempo({ statusAtual }: { statusAtual: string }) {
  const fases = [
    { id: 'edital_publicado_aguardando_inscricao', label: 'Edital Publicado' },
    { id: 'inscricoes_abertas', label: 'Inscrições Abertas' },
    { id: 'inscricoes_encerradas', label: 'Inscrições Encerradas' },
    { id: 'aguardando_gabarito', label: 'Prova Realizada' },
    { id: 'gabarito_liberado', label: 'Gabarito' },
    { id: 'concurso_finalizado', label: 'Resultado Final' },
  ];

  let indexAtual = Math.max(0, fases.findIndex(f => f.id === statusAtual));
  if (statusAtual === 'aguardando_resultado_preliminar' || statusAtual === 'resultado_preliminar_liberado') {
    indexAtual = 4;
  }

  return (
    <div className="w-full py-4 mt-6 hidden md:block">
      <div className="flex items-center justify-between relative px-8">
        <div className="absolute left-8 right-8 top-1/2 transform -translate-y-1/2 h-1 bg-gray-200 z-0"></div>
        <div 
          className="absolute left-8 top-1/2 transform -translate-y-1/2 h-1 bg-emerald-500 z-0 transition-all duration-500"
          style={{ width: `calc(${(indexAtual / (fases.length - 1)) * 100}% - 4rem)` }}
        ></div>

        {fases.map((fase, index) => {
          const isPassado = index < indexAtual;
          const isAtual = index === indexAtual;
          return (
            <div key={fase.id} className="relative z-10 flex flex-col items-center">
              <div className={`w-5 h-5 rounded-full border-[3px] ${
                isPassado ? 'bg-emerald-500 border-emerald-500' : 
                isAtual ? 'bg-white border-emerald-500 ring-4 ring-emerald-50' : 
                'bg-white border-gray-300'
              }`}></div>
              <span className={`text-[10px] uppercase font-bold mt-2 absolute top-6 text-center w-24 ${
                isAtual ? 'text-emerald-700' : 'text-gray-400'
              }`}>
                {fase.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// --- PÁGINA PRINCIPAL ---
export default async function NoticiaPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const post: Post = await getPost(resolvedParams.slug);
  
  if (!post) return <div className="min-h-screen flex items-center justify-center font-bold text-xl">Notícia não encontrada.</div>;

  const termos = post._embedded?.['wp:term']?.flat() || [];
  const bancas = termos.filter(t => t.taxonomy === 'banca'); 
  const estados = termos.filter(t => t.taxonomy === 'estado' || t.taxonomy === 'estados' || t.taxonomy === 'uf');
  const categorias = termos.filter(t => t.taxonomy === 'category');
  
  const cargosRaw = termos.filter(t => t.taxonomy === 'cargo');
  const cargosCompletos = cargosRaw.map(cargo => {
    const nomeLimpo = cargo.name.replace(/\s*\([^)]*\)\s*/g, '').trim();
    const slugLimpo = nomeLimpo.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''); 
    return { ...cargo, name: nomeLimpo, slug: slugLimpo };
  });

  const cargos = cargosCompletos.filter((cargo, index, self) => index === self.findIndex((c) => c.slug === cargo.slug));

  const categoryId = categorias.length > 0 ? categorias[0].id : null;
  const estadoId = estados.length > 0 ? estados[0].id : null;

  const rawExcerpt = post.excerpt?.rendered || '';
  const subtitulo = rawExcerpt.replace(/<\/?[^>]+(>|$)/g, "").replace(/\[&hellip;\]/g, "").replace(/&#8230;/g, "").trim();
  const autor = post._embedded?.author?.[0]?.name || 'Equipe Portal';
  const dataObj = new Date(post.date);
  const dataFormatada = dataObj.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' });
  const horaFormatada = dataObj.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

  const materiasRelacionadas = await getRelatedPosts(categoryId, estadoId, post.id);
  const leiaMaisPosts = materiasRelacionadas.slice(0, 3);
  const footerPosts = materiasRelacionadas.slice(3, 6);

  const schema = {
    "@context": "https://schema.org/",
    "@type": "JobPosting",
    "title": post.title.rendered.replace(/<\/?[^>]+(>|$)/g, ''),
    "description": "Oportunidade para o concurso " + (post.acf?.instituicao || "Portal Concursos"),
    "hiringOrganization": { "@type": "Organization", "name": post.acf?.instituicao || "Portal Concursos" },
    "jobLocation": { "@type": "Place", "address": { "@type": "PostalAddress", "addressLocality": "Brasil" } }
  };

  const imageUrl = post._embedded?.['wp:featuredmedia']?.[0]?.source_url || '/curinga.jpg';
  const acf = post.acf;
  const temFichaTecnica = acf && (acf.instituicao || acf.banca || acf.vagas_total);
  const postUrl = `https://clubedoconcurseiro.com.br/${post.slug}`; 
  const encodedTitle = encodeURIComponent(post.title.rendered.replace(/&#8211;/g, '-').replace(/<\/?[^>]+(>|$)/g, ""));
  const encodedUrl = encodeURIComponent(postUrl);

  let pCount = 0;
  const safeContent = post.content.rendered.replace(/<\/p>/gi, (match) => {
    pCount++;
    if (pCount === 2) return match + generateAdHtml('8755319925');
    if (pCount === 5) return match + generateLeiaMaisHtml(leiaMaisPosts) + generateAdHtml('3204298707');
    return match;
  });

  const status = getStatusConcurso(acf);

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 pb-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <header className="bg-white border-b border-gray-200 py-3">
        <div className="max-w-4xl mx-auto px-4 flex items-center text-xs font-bold text-slate-500 uppercase tracking-wider overflow-x-auto whitespace-nowrap">
          <Link href="/" className="hover:text-blue-600 transition-colors flex items-center">
            <ArrowLeft className="w-3 h-3 mr-1" /> Início
          </Link>
          <ChevronRight className="w-3 h-3 mx-2" />
          <span className="text-blue-600 truncate max-w-[200px] md:max-w-md" dangerouslySetInnerHTML={{ __html: post.title.rendered.replace(/<\/?[^>]+(>|$)/g, "") }} />
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 mt-10">
        <article className="bg-white p-6 md:p-12 rounded-2xl shadow-sm border border-gray-100">
          
          {/* BADGES DINÂMICAS ACIMA DO H1 */}
          {status === 'aguardando_gabarito' && (
            <span className="inline-block bg-red-600 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-md mb-3 shadow-sm">
              Cobertura Pós-Prova
            </span>
          )}
          {status === 'gabarito_liberado' && (
            <span className="inline-block bg-emerald-600 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-md mb-3 shadow-sm">
              Documento Publicado
            </span>
          )}

          <h1 
            className={`${fonteEditorial.className} text-3xl md:text-4xl font-black text-gray-900 mb-4 leading-[1.1] tracking-tight`}
            dangerouslySetInnerHTML={{ __html: post.title.rendered }}
          />

          {subtitulo && (
            <h2 className={`${fonteEditorial.className} text-lg md:text-xl text-gray-600 mb-6 font-normal leading-relaxed`}>
              {subtitulo}
            </h2>
          )}

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 border-b border-gray-200 pb-4 font-sans">
            <div className="flex flex-wrap items-center text-[13px] md:text-sm text-gray-500">
              <span className="font-bold text-gray-800 uppercase tracking-wide mr-2">{autor}</span>
              <span className="hidden md:inline mx-2 text-gray-300">|</span>
              <span>{dataFormatada} às {horaFormatada}</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mr-1 hidden sm:flex items-center">
                <Share2 className="w-3 h-3 mr-1"/> Compartilhar:
              </span>
              <a href={`https://api.whatsapp.com/send?text=${encodedTitle} - ${encodedUrl}`} target="_blank" rel="noopener noreferrer" className="bg-green-500 hover:bg-green-600 text-white p-2 rounded-full transition-colors"><MessageCircle className="w-4 h-4" /></a>
              <a href={`https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}`} target="_blank" rel="noopener noreferrer" className="bg-blue-400 hover:bg-blue-500 text-white p-2 rounded-full transition-colors"><Send className="w-4 h-4" /></a>
              <a href={`https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`} target="_blank" rel="noopener noreferrer" className="bg-slate-800 hover:bg-slate-900 text-white p-2 rounded-full transition-colors"><svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg></a>
              <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`} target="_blank" rel="noopener noreferrer" className="bg-blue-700 hover:bg-blue-800 text-white p-2 rounded-full transition-colors"><svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg></a>
              <CopyLinkButton url={postUrl} />
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-8">
            {bancas.map((banca) => (
              <Link key={banca.slug} href={`/filtro/banca/${banca.slug}`} className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold uppercase hover:bg-blue-200 transition-colors">{banca.name}</Link>
            ))}
            {estados.map((estado) => (
              <Link key={estado.slug} href={`/filtro/${estado.taxonomy}/${estado.slug}`} className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-bold uppercase hover:bg-green-200 transition-colors flex items-center"><MapPin className="w-3 h-3 mr-1" /> {estado.name}</Link>
            ))}
          </div>

          <div className="w-full h-64 md:h-[400px] relative rounded-xl overflow-hidden mb-6 shadow-sm bg-gray-100 border border-gray-200">
            <Image src={imageUrl} alt="Capa da Notícia" fill className="object-cover" priority />
          </div>

          <LinhaDoTempo statusAtual={status} />

          <div className="mt-8 mb-10">
            {status === 'edital_publicado_aguardando_inscricao' && (
              <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl flex items-center gap-3 shadow-sm">
                <FileText className="w-6 h-6 text-slate-500 flex-shrink-0" />
                <div>
                  <h2 className="text-base font-bold text-slate-800">Edital Publicado</h2>
                  <p className="text-[13px] text-slate-600 mt-0.5">
                    {acf?.inscricao_inicio && parseAcfDate(acf.inscricao_inicio) && parseAcfDate(acf.inscricao_inicio)! > new Date() 
                      ? `O edital está disponível e as inscrições começarão no dia ${formatarDataCurta(acf.inscricao_inicio)}.` 
                      : 'Confira as informações no edital e prepare-se para o concurso.'}
                  </p>
                </div>
              </div>
            )}

            {status === 'inscricoes_abertas' && (
              <div className="bg-blue-50 border border-blue-300 p-4 rounded-xl flex items-center gap-3 shadow-sm">
                <AlertCircle className="w-6 h-6 text-blue-600 flex-shrink-0" />
                <div>
                  <h2 className="text-base font-bold text-blue-900">Inscrições Abertas</h2>
                  <p className="text-[13px] text-blue-800 mt-0.5">
                    O período de inscrições está ativo
                    {acf?.inscricao_fim ? ` e vai até o dia ${formatarDataCurta(acf.inscricao_fim)}.` : '.'}
                  </p>
                </div>
              </div>
            )}

            {/* BANNER GABARITO AO VIVO (PULSE) */}
            {status === 'aguardando_gabarito' && (
              <div className="bg-red-50 border border-red-200 p-5 rounded-xl shadow-sm relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-red-500"></div>
                <div className="flex items-start gap-4">
                  <div className="relative flex h-4 w-4 mt-1 flex-shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500"></span>
                  </div>
                  <div>
                    <h2 className="text-base font-black text-red-900 uppercase tracking-tight mb-1">Gabarito em Atualização</h2>
                    <p className="text-[13px] text-red-800 leading-relaxed">
                      As provas estão sendo aplicadas hoje. Nossa equipe está monitorando a publicação da banca organizadora. 
                      <strong> Mantenha esta página aberta</strong> para baixar o gabarito oficial assim que for liberado.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {status === 'gabarito_liberado' && (
              <div className="bg-emerald-50 border border-emerald-300 rounded-xl p-4 shadow-sm flex flex-col md:flex-row justify-between items-center gap-3">
                <div>
                  <h2 className="text-base font-bold text-emerald-900 mb-0.5">Gabarito Oficial Liberado</h2>
                  <p className="text-[13px] text-emerald-800">Clique no botão ao lado para baixar o arquivo em PDF.</p>
                </div>
                <a href={acf?.gabarito_link} target="_blank" rel="noopener noreferrer" className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 px-5 rounded-lg w-full md:w-auto text-center flex items-center justify-center gap-2 transition-colors text-sm">
                  <Download className="w-4 h-4" /> Baixar Gabarito
                </a>
              </div>
            )}

            {status === 'aguardando_resultado_preliminar' && (
              <div className="bg-purple-50 border border-purple-300 rounded-xl p-4 shadow-sm">
                <div className="inline-block px-2.5 py-0.5 bg-purple-600 text-white rounded-full text-[9px] font-bold uppercase tracking-wider mb-2">Atenção Candidato</div>
                <h2 className="text-base font-bold text-purple-900 mb-0.5">Aguardando Resultado Preliminar</h2>
                <p className="text-[13px] text-purple-800 mb-3">A banca organizadora tem previsão de publicar a lista preliminar de notas hoje. Acompanhe as atualizações nesta página.</p>
                <div className="pt-3 border-t border-purple-200">
                  <a href={acf?.gabarito_link} target="_blank" className="text-[13px] text-purple-700 hover:text-purple-900 underline font-medium flex items-center">
                    <Download className="w-3.5 h-3.5 mr-1" /> Consultar Gabarito Anterior
                  </a>
                </div>
              </div>
            )}

            {status === 'resultado_preliminar_liberado' && (
              <div className="bg-blue-50 border border-blue-300 rounded-xl p-4 shadow-sm flex flex-col md:flex-row justify-between items-center gap-3">
                <div>
                  <h2 className="text-base font-bold text-blue-900 mb-0.5">Resultado Preliminar Divulgado</h2>
                  <p className="text-[13px] text-blue-800">A lista com as notas preliminares já está disponível.</p>
                </div>
                <a href={acf?.resultado_preliminar_link} target="_blank" rel="noopener noreferrer" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 px-5 rounded-lg w-full md:w-auto text-center flex items-center justify-center gap-2 transition-colors text-sm">
                  <Download className="w-4 h-4" /> Ver Notas
                </a>
              </div>
            )}

            {status === 'concurso_finalizado' && (
              <div className="bg-slate-50 border border-slate-300 rounded-xl p-4 shadow-sm flex flex-col md:flex-row justify-between items-center gap-3">
                <div>
                  <h2 className="text-base font-bold text-slate-900 mb-0.5">Resultado Final Homologado</h2>
                  <p className="text-[13px] text-slate-700">A lista final de aprovados foi publicada.</p>
                </div>
                <a href={acf?.lista_aprovados_link} target="_blank" rel="noopener noreferrer" className="bg-slate-800 hover:bg-slate-900 text-white font-bold py-2.5 px-5 rounded-lg w-full md:w-auto text-center flex items-center justify-center gap-2 transition-colors text-sm">
                  <CheckCircle className="w-4 h-4" /> Lista de Aprovados
                </a>
              </div>
            )}
          </div>

          <div 
            className="prose prose-lg prose-blue max-w-none text-gray-700"
            dangerouslySetInnerHTML={{ __html: safeContent }}
          />

          {temFichaTecnica && (
            <div className="bg-blue-50 border border-blue-100 rounded-xl p-5 md:p-6 my-8 shadow-sm">
              <h3 className="text-lg font-black text-blue-950 mb-4 flex items-center border-b border-blue-200 pb-3">
                <FileText className="w-5 h-5 mr-2 text-blue-600" /> Resumo do Edital
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-y-5 gap-x-8">
                {acf?.status_concurso && <div className="flex items-start"><AlertCircle className="w-4 h-4 text-blue-500 mt-1 mr-2" /><div><p className="text-[11px] font-bold text-gray-500 uppercase">Status do Post</p><p className="text-sm font-semibold">{acf.status_concurso}</p></div></div>}
                {acf?.instituicao && <div className="flex items-start"><Building className="w-4 h-4 text-blue-500 mt-1 mr-2" /><div><p className="text-[11px] font-bold text-gray-500 uppercase">Instituição</p><p className="text-sm font-semibold">{acf.instituicao}</p></div></div>}
              </div>
            </div>
          )}

          {cargos.length > 0 && (
            <div className="mt-8 pt-6 border-t border-gray-200">
              <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3 flex items-center">
                <Briefcase className="w-3 h-3 mr-2" /> Cargos Relacionados
              </h4>
              <div className="flex flex-wrap gap-2">
                {cargos.map((cargo) => (
                  <Link key={cargo.slug} href={`/filtro/cargo/${cargo.slug}`} className="bg-slate-100 text-slate-700 px-3 py-1.5 rounded-md text-[11px] font-bold hover:bg-slate-200 transition-colors border border-slate-200">
                    {cargo.name}
                  </Link>
                ))}
              </div>
            </div>
          )}

        </article>

        {footerPosts.length > 0 && (
          <section className="mt-10 bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-xl font-black text-slate-900 mb-5 flex items-center border-b border-gray-100 pb-3">
              <FileText className="w-5 h-5 mr-2 text-blue-600" />
              Notícias Relacionadas
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {footerPosts.map((relacionada: Post) => {
                const imgRel = relacionada._embedded?.['wp:featuredmedia']?.[0]?.source_url || '/curinga.jpg';
                
                return (
                  <Link key={relacionada.id} href={`/${relacionada.slug}`} className="bg-gray-50 rounded-xl border border-gray-200 overflow-hidden hover:border-blue-300 hover:shadow-md transition-all group flex flex-col h-full">
                    <div className="h-36 relative w-full overflow-hidden bg-gray-200 border-b border-gray-200 flex-shrink-0">
                      <Image src={imgRel} alt={relacionada.title.rendered.replace(/<\/?[^>]+(>|$)/g, "")} fill className="object-cover group-hover:scale-105 transition-transform duration-300" />
                    </div>
                    <div className="p-4 flex flex-col flex-grow">
                      <h4 className="font-bold text-[15px] text-slate-900 leading-snug mb-2 group-hover:text-blue-700 transition-colors" dangerouslySetInnerHTML={{ __html: relacionada.title.rendered }} />
                      <p className="text-[11px] text-blue-600 font-bold uppercase tracking-wider mt-auto">Ler matéria →</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}