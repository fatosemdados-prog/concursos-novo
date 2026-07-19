import React from 'react';

export default function PrivacidadePage() {
  return (
    <div className="bg-white min-h-screen py-16">
      <div className="max-w-3xl mx-auto px-4 prose prose-slate">
        <h1 className="text-4xl font-black text-slate-900 mb-8 uppercase tracking-tight">Política de Privacidade</h1>
        <p className="text-sm text-slate-400 mb-8">Última atualização: {new Date().toLocaleDateString('pt-BR')}</p>

        <section className="space-y-6 text-slate-600">
          <p>
            A sua privacidade é importante para nós. É política do Portal Concursos respeitar a sua privacidade em relação a qualquer informação sua que possamos coletar no site.
          </p>

          <h2 className="text-xl font-bold text-slate-800 mt-8 mb-4">1. Coleta de Dados</h2>
          <p>
            Solicitamos informações pessoais apenas quando realmente precisamos delas para lhe fornecer um serviço. Fazemo-lo por meios justos e legais, com o seu conhecimento e consentimento. Também informamos por que estamos coletando e como será usado.
          </p>

          <h2 className="text-xl font-bold text-slate-800 mt-8 mb-4">2. Uso de Cookies e Google AdSense</h2>
          <p>
            O Google, como fornecedor de terceiros, utiliza cookies para exibir anúncios no nosso site. O uso do cookie DART pelo Google permite que ele exiba anúncios para nossos usuários com base em suas visitas a este e a outros sites na Internet.
          </p>
          <ul className="list-disc pl-6 space-y-2 mt-4">
            <li>Usamos cookies para entender e salvar as preferências do usuário para visitas futuras.</li>
            <li>Você pode desativar o uso de cookies nas opções do seu navegador.</li>
          </ul>

          <h2 className="text-xl font-bold text-slate-800 mt-8 mb-4">3. Segurança dos Dados</h2>
          <p>
            Apenas retemos as informações coletadas pelo tempo necessário para fornecer o serviço solicitado. Quando armazenamos dados, os protegemos dentro de meios comercialmente aceitáveis ​​para evitar perdas e roubos, bem como acesso, divulgação, cópia ou uso não autorizado.
          </p>

          <h2 className="text-xl font-bold text-slate-800 mt-8 mb-4">4. Links de Terceiros</h2>
          <p>
            O nosso site pode ter links para sites externos que não são operados por nós. Esteja ciente de que não temos controle sobre o conteúdo e práticas desses sites e não podemos aceitar responsabilidade por suas respectivas políticas de privacidade.
          </p>

          <div className="mt-12 bg-blue-50 p-6 rounded-lg border border-blue-100">
            <h3 className="font-bold text-blue-900 mb-2">Contato sobre Privacidade</h3>
            <p className="text-sm text-blue-800">
              Se você tiver alguma dúvida sobre como lidamos com dados do usuário e informações pessoais, entre em contato através do e-mail <strong>contato@portalconcursos.com.br</strong>.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}