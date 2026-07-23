import Link from 'next/link';

// Função para buscar termos de uma taxonomia
async function getTerms(taxonomia: string) {
  const res = await fetch(`https://api.clubedoconcurseiro.com.br/wp-json/wp/v2/${taxonomia}?per_page=20`, { next: { revalidate: 3600 } });
  if (!res.ok) return [];
  return res.json();
}

export default async function Sidebar() {
  const bancas = await getTerms('banca'); // Substitua pelo slug da sua taxonomia
  const cargos = await getTerms('cargo'); // Substitua pelo slug da sua taxonomia

  return (
    <aside className="w-full md:w-64 flex-shrink-0 space-y-8">
      <div>
        <h3 className="font-bold text-gray-900 mb-4 border-b pb-2">Bancas</h3>
        <ul className="space-y-2">
          {bancas.map((item: any) => (
            <li key={item.id}>
              <Link href={`/filtro/banca/${item.slug}`} className="text-gray-600 hover:text-blue-600 transition-colors">
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="font-bold text-gray-900 mb-4 border-b pb-2">Cargos</h3>
        <ul className="space-y-2">
          {cargos.map((item: any) => (
            <li key={item.id}>
              <Link href={`/filtro/cargo/${item.slug}`} className="text-gray-600 hover:text-blue-600 transition-colors">
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}