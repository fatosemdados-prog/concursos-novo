import React from 'react';
import { Target, Users, BookOpen } from 'lucide-react';

export default function QuemSomosPage() {
  return (
    <div className="bg-white min-h-screen py-16">
      <div className="max-w-3xl mx-auto px-4 prose prose-lg prose-blue">
        <h1 className="text-4xl font-black text-slate-900 mb-8 uppercase tracking-tight">Quem Somos</h1>
        
        <p className="text-slate-600 text-lg leading-relaxed mb-8">
          O <strong>Portal Concursos</strong> nasceu com uma missão clara: democratizar o acesso à informação sobre processos seletivos e editais no Brasil. Somos formados por uma equipe de jornalistas, educadores e especialistas em concursos públicos.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-12 not-prose">
          <div className="bg-blue-50 p-6 rounded-xl border border-blue-100 text-center">
            <Target className="w-8 h-8 text-blue-600 mx-auto mb-4" />
            <h3 className="font-bold text-slate-800 mb-2">Missão</h3>
            <p className="text-sm text-slate-600">Entregar informação rápida, ética e precisa.</p>
          </div>
          <div className="bg-green-50 p-6 rounded-xl border border-green-100 text-center">
            <Users className="w-8 h-8 text-green-600 mx-auto mb-4" />
            <h3 className="font-bold text-slate-800 mb-2">Visão</h3>
            <p className="text-sm text-slate-600">Ser a maior referência em preparação no país.</p>
          </div>
          <div className="bg-orange-50 p-6 rounded-xl border border-orange-100 text-center">
            <BookOpen className="w-8 h-8 text-orange-600 mx-auto mb-4" />
            <h3 className="font-bold text-slate-800 mb-2">Valores</h3>
            <p className="text-sm text-slate-600">Transparência, foco no candidato e credibilidade.</p>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-slate-800 mt-10 mb-4 border-b pb-2">Nossa História</h2>
        <p className="text-slate-600 mb-6">
          Fundado por profissionais que vivenciaram a jornada dos estudos, o portal entende exatamente as dores de quem busca a estabilidade. Por isso, organizamos nossas notícias e ferramentas para economizar o bem mais precioso do candidato: o tempo.
        </p>
      </div>
    </div>
  );
}