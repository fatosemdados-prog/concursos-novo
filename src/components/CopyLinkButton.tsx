// src/app/[slug]/CopyLinkButton.tsx
'use client';

import { useState } from 'react';
import { Link as LinkIcon, Check } from 'lucide-react';

export default function CopyLinkButton({ url }: { url: string }) {
  const [copiado, setCopiado] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch (err) {
      console.error('Falha ao copiar link', err);
    }
  };

  return (
    <button 
      onClick={handleCopy}
      className={`${copiado ? 'bg-green-600' : 'bg-gray-800 hover:bg-gray-900'} text-white p-2 rounded-full transition-colors flex items-center justify-center`}
      title="Copiar link para Stories/Instagram"
    >
      {copiado ? <Check className="w-4 h-4" /> : <LinkIcon className="w-4 h-4" />}
    </button>
  );
}