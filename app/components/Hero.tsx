'use client';

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="pt-32 pb-20 px-6 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-950/20 to-transparent pointer-events-none"></div>
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
      <div className="absolute top-40 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>

      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Interrogez vos données,<br />
            <span className="text-gradient">pas vos équipes data.</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-300 max-w-4xl mx-auto mb-10 leading-relaxed">
            MetricMind déploie des assistants IA personnalisés connectés aux systèmes d'information internes des entreprises. 
            Vos équipes posent leurs questions en langage naturel et obtiennent des réponses fiables, rapides et sécurisées.
          </p>

          <div className="mb-10">
            <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed">
              <span className="text-gradient font-semibold">De vos données à vos décisions : l'IA prédictive au service de votre croissance.</span>
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <button 
              onClick={() => scrollToSection('contact')}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all shadow-lg hover:shadow-blue-500/50 transform hover:scale-105"
            >
              Demander une démo
            </button>
            <button 
              onClick={() => scrollToSection('case-study')}
              className="glass hover:bg-white/10 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all"
            >
              Découvrir Arkose GPT
            </button>
          </div>

          {/* Three key arguments */}
          <div className="flex flex-wrap justify-center gap-8 mb-16">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span className="text-slate-300 font-medium">Sans SQL</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
              <span className="text-slate-300 font-medium">Données gouvernées</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
              <span className="text-slate-300 font-medium">Déploiement sécurisé</span>
            </div>
          </div>
        </div>

        {/* Chat Interface Mockup */}
        <div className="max-w-5xl mx-auto">
          <div className="glass rounded-2xl p-6 shadow-2xl">
            {/* Chat header */}
            <div className="flex items-center gap-3 pb-4 border-b border-white/10 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-white">Assistant MetricMind</h3>
                <p className="text-sm text-slate-400">Connecté à vos données internes</p>
              </div>
              <div className="ml-auto flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-sm text-slate-400">En ligne</span>
              </div>
            </div>

            {/* User question */}
            <div className="mb-6">
              <div className="flex justify-end mb-2">
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl rounded-tr-sm px-5 py-3 max-w-2xl">
                  <p className="text-white">Quel a été le chiffre d'affaires par région ce trimestre ?</p>
                </div>
              </div>
            </div>

            {/* AI Response */}
            <div className="mb-4">
              <div className="flex justify-start mb-2">
                <div className="bg-slate-800/80 rounded-2xl rounded-tl-sm px-5 py-4 max-w-3xl">
                  <p className="text-slate-200 mb-4">
                    Voici les résultats consolidés par région, basés sur les métriques validées dans votre couche sémantique :
                  </p>
                  
                  {/* Data table */}
                  <div className="glass rounded-lg overflow-hidden mb-4">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-white/10">
                          <th className="text-left py-3 px-4 text-slate-300 font-semibold">Région</th>
                          <th className="text-right py-3 px-4 text-slate-300 font-semibold">CA Q1 2026</th>
                          <th className="text-right py-3 px-4 text-slate-300 font-semibold">Évolution</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b border-white/5">
                          <td className="py-3 px-4 text-slate-200">Île-de-France</td>
                          <td className="text-right py-3 px-4 text-slate-200">4,2M€</td>
                          <td className="text-right py-3 px-4 text-green-400">+12%</td>
                        </tr>
                        <tr className="border-b border-white/5">
                          <td className="py-3 px-4 text-slate-200">Auvergne-Rhône-Alpes</td>
                          <td className="text-right py-3 px-4 text-slate-200">2,8M€</td>
                          <td className="text-right py-3 px-4 text-green-400">+8%</td>
                        </tr>
                        <tr className="border-b border-white/5">
                          <td className="py-3 px-4 text-slate-200">Nouvelle-Aquitaine</td>
                          <td className="text-right py-3 px-4 text-slate-200">1,9M€</td>
                          <td className="text-right py-3 px-4 text-orange-400">+2%</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 text-slate-200 font-semibold">Total</td>
                          <td className="text-right py-3 px-4 text-slate-200 font-semibold">8,9M€</td>
                          <td className="text-right py-3 px-4 text-green-400 font-semibold">+9%</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <div className="flex items-start gap-2 text-xs text-slate-400">
                    <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Source : Base consolidée · Métriques : définition finance 2026 · Périmètre : activité France</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
