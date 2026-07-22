import React from 'react';
import { Mail, MapPin, Send } from 'lucide-react';

export default function ContatoPage() {
  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl font-black text-slate-900 mb-6 uppercase tracking-tight">Fale Conosco</h1>
        <p className="text-slate-600 mb-10 text-lg">Tem alguma dúvida, sugestão de pauta ou quer anunciar conosco? Preencha o formulário abaixo.</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="md:col-span-2 bg-white p-8 rounded-2xl shadow-sm border border-gray-200">
    <form action="https://formsubmit.co/contato@clubedoconcurseiro.com.br" method="POST" className="space-y-6">
  {/* Desativa o captcha chato e escolhe a página de sucesso */}
  <input type="hidden" name="_captcha" value="false" />
  <input type="hidden" name="_next" value="https://clubedoconcurseiro.com.br/contato?sucesso=true" />

  <div>
    <label className="block text-sm font-bold text-slate-700 mb-2">Nome Completo</label>
    <input type="text" name="nome" required className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none" placeholder="Seu nome" />
  </div>
  <div>
    <label className="block text-sm font-bold text-slate-700 mb-2">E-mail</label>
    <input type="email" name="email" required className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none" placeholder="seu@email.com" />
  </div>
  <div>
    <label className="block text-sm font-bold text-slate-700 mb-2">Mensagem</label>
    <textarea name="mensagem" required rows={5} className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none" placeholder="Como podemos ajudar?"></textarea>
  </div>
  <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg flex items-center gap-2 transition-colors">
    <Send className="w-4 h-4" /> Enviar Mensagem
  </button>
</form>
          </div>

          <div className="space-y-6">
            <div className="bg-slate-900 text-white p-6 rounded-2xl">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2"><Mail className="w-5 h-5 text-blue-400" /> E-mail Direto</h3>
              <p className="text-slate-300 text-sm">contato@clubedoconcurseiro.com.br</p>
            </div>
            <div className="bg-slate-100 p-6 rounded-2xl border border-gray-200">
              <h3 className="font-bold text-lg mb-4 text-slate-800 flex items-center gap-2"><MapPin className="w-5 h-5 text-blue-600" /> Redação</h3>
              <p className="text-slate-600 text-sm">Nossa equipe atua de forma 100% remota em todo o Brasil para trazer as informações em tempo real.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}