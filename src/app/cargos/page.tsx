import { Metadata } from 'next';
import ListaCargos from './ListaCargos';

export const metadata: Metadata = {
  title: 'Concursos por Cargo | Portal Concursos',
  description: 'Explore os concursos públicos por cargo e encontre a vaga ideal para a sua profissão.',
};

async function getCargos() {
  let todosCargos: any[] = [];
  let pagina = 1;
  let totalPaginas = 1;

  try {
    while (pagina <= totalPaginas) {
      const res = await fetch(`https://api.clubedoconcurseiro.com.br/wp-json/wp/v2/cargo?orderby=count&order=desc&per_page=100&page=${pagina}`, {
        next: { revalidate: 3600 } // Atualiza o cache a cada 1 hora
      });

      if (!res.ok) break;

      // Pega o número total de páginas que o WordPress informa no cabeçalho
      const totalPagesHeader = res.headers.get('x-wp-totalpages');
      if (totalPagesHeader) {
        totalPaginas = parseInt(totalPagesHeader, 10);
      }

      const dados = await res.json();
      todosCargos = [...todosCargos, ...dados];
      
      pagina++;
    }
    return todosCargos;
  } catch (error) {
    console.error('Erro ao buscar cargos:', error);
    return [];
  }
}

export default async function CargosPage() {
  const cargosRaw = await getCargos();
  
  // Limpeza extra: Removemos tags indesejadas (como as que você tinha com números no nome)
  // limpamos os slugs (removendo -1, -2 do final) e removemos cargos vazios (count = 0)
  const cargosAtivos = cargosRaw
    .filter((c: any) => c.count > 0)
    .map((c: any) => {
      // Remove "-1", "-2", etc., apenas do final do slug
      const slugLimpo = c.slug.replace(/-\d+$/, '');
      
      return {
        id: c.id,
        name: c.name.replace(/\s*\([^)]*\)\s*/g, '').trim(), // Limpa os (1), (CR)
        slug: slugLimpo, // Passa a usar o slug unificado
        count: c.count
      };
    });

  // Como a limpeza de nome e slug pode gerar duplicatas (ex: "contador" e "contador-1"),
  // nós filtramos para deixar apenas os únicos, somando o count deles
  const cargosUnicos = Array.from(
    cargosAtivos.reduce((map, obj: any) => {
      if (!map.has(obj.slug)) {
        map.set(obj.slug, { ...obj });
      } else {
        map.get(obj.slug).count += obj.count;
      }
      return map;
    }, new Map()).values()
  ) as any[];

  // Reordena novamente após a soma
  cargosUnicos.sort((a, b) => b.count - a.count);

  return <ListaCargos cargosIniciais={cargosUnicos} />;
}