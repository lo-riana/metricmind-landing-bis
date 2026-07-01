export default function Comparison() {
  const comparisons = [
    {
      criterion: "Accès aux données internes",
      generic: "Non natif",
      metricmind: "Oui, via intégration sécurisée",
      advantage: true
    },
    {
      criterion: "Connaissance des métriques métier",
      generic: "Limitée",
      metricmind: "Basée sur vos définitions internes",
      advantage: true
    },
    {
      criterion: "Sécurité des accès",
      generic: "Générique",
      metricmind: "Cloisonnement par rôle et périmètre",
      advantage: true
    },
    {
      criterion: "Réponses data structurées",
      generic: "Non garanties",
      metricmind: "Texte, tableaux, graphiques",
      advantage: true
    },
    {
      criterion: "Personnalisation entreprise",
      generic: "Faible à moyenne",
      metricmind: "Forte",
      advantage: true
    },
    {
      criterion: "Suivi des coûts et usages",
      generic: "Limité",
      metricmind: "Inclus",
      advantage: true
    },
    {
      criterion: "Support et maintenance",
      generic: "Non spécifique",
      metricmind: "Inclus selon l'offre",
      advantage: true
    }
  ];

  return (
    <section className="py-20 px-6 relative">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Pourquoi ne pas simplement utiliser<br />
            <span className="text-gradient">ChatGPT ou Claude ?</span>
          </h2>
        </div>

        <div className="glass rounded-2xl overflow-hidden">
          {/* Table header */}
          <div className="bg-gradient-to-r from-slate-800 to-slate-800/50 p-6 border-b border-white/10">
            <div className="grid grid-cols-3 gap-4">
              <div className="text-slate-400 font-semibold uppercase text-sm">Critère</div>
              <div className="text-center">
                <div className="inline-block px-4 py-2 bg-slate-700/50 rounded-lg">
                  <span className="text-slate-300 font-semibold">LLM généraliste</span>
                </div>
              </div>
              <div className="text-center">
                <div className="inline-block px-4 py-2 bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-500/30 rounded-lg">
                  <span className="text-gradient font-semibold">MetricMind</span>
                </div>
              </div>
            </div>
          </div>

          {/* Table rows */}
          <div className="divide-y divide-white/5">
            {comparisons.map((comparison, index) => (
              <div 
                key={index}
                className="grid grid-cols-3 gap-4 p-6 hover:bg-white/5 transition-colors"
              >
                <div className="text-slate-200 font-medium flex items-center">
                  {comparison.criterion}
                </div>
                <div className="text-center flex items-center justify-center">
                  <span className="text-slate-400">{comparison.generic}</span>
                </div>
                <div className="text-center flex items-center justify-center gap-2">
                  {comparison.advantage && (
                    <svg className="w-5 h-5 text-green-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                  <span className="text-white font-medium">{comparison.metricmind}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile version */}
        <div className="md:hidden space-y-6 mt-8">
          {comparisons.map((comparison, index) => (
            <div key={index} className="glass rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-4">{comparison.criterion}</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400 text-sm">LLM généraliste</span>
                  <span className="text-slate-300">{comparison.generic}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-blue-400 text-sm font-semibold">MetricMind</span>
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-white font-medium">{comparison.metricmind}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
