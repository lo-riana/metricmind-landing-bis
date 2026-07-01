export default function AdvancedFeatures() {
  const mlModules = [
    {
      name: "Analyse prédictive",
      description: "Modèles de prévision basés sur l'historique : ventes, trésorerie, tendances métier.",
      color: "from-cyan-500 to-blue-500"
    },
    {
      name: "Détection d'anomalies",
      description: "Identification automatique des écarts et comportements inhabituels dans vos données.",
      color: "from-pink-500 to-purple-500"
    },
    {
      name: "Prévisions statistiques",
      description: "Modèles statistiques avancés : saisonnalité, corrélations, intervalles de confiance.",
      color: "from-emerald-500 to-green-500"
    }
  ];

  const modules = [
    {
      name: "Data Assistant",
      description: "Assistant conversationnel connecté aux données internes.",
      color: "from-blue-500 to-cyan-500"
    },
    {
      name: "Role-Based Access",
      description: "Gestion des permissions et cloisonnement des données selon les profils utilisateurs.",
      color: "from-purple-500 to-pink-500"
    },
    {
      name: "Analytics Dashboard",
      description: "Suivi des usages, des questions posées, des coûts API et de la qualité des réponses.",
      color: "from-green-500 to-emerald-500"
    },
    {
      name: "Expert Agents",
      description: "Agents spécialisés par métier : finance, ventes, opérations, direction, RH ou support client.",
      color: "from-orange-500 to-red-500"
    },
    {
      name: "Connecteurs SI",
      description: "Connexion possible à CRM, ERP, data warehouse, fichiers internes, outils BI ou bases SQL.",
      color: "from-indigo-500 to-blue-500"
    },
    {
      name: "Extensions IA",
      description: "Ajout progressif d'extensions métier, comme des modules de reporting automatique, d'alerte, de génération de synthèse ou d'analyse prédictive.",
      color: "from-violet-500 to-purple-500"
    }
  ];

  return (
    <section className="py-20 px-6 relative bg-slate-900/50">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Une base produit <span className="text-gradient">évolutive,</span><br />
            adaptable à chaque entreprise.
          </h2>
          <p className="text-xl text-slate-300 max-w-4xl mx-auto leading-relaxed">
            MetricMind fonctionne comme une plateforme modulaire. Une première version peut être déployée rapidement, 
            puis enrichie avec des fonctionnalités supplémentaires selon les besoins de l'entreprise.
          </p>
        </div>

        {/* ML & Prévoyance modules */}
        <div className="mb-12">
          <h3 className="text-2xl font-semibold text-center mb-2 text-white">Machine Learning & prévoyance</h3>
          <p className="text-center text-slate-400 mb-8 text-sm">
            Modules implémentables selon les besoins de l'entreprise
          </p>
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {mlModules.map((module, index) => (
              <div 
                key={index}
                className="glass rounded-xl p-6 hover:bg-white/10 transition-all group"
              >
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 bg-gradient-to-br ${module.color} rounded-lg flex-shrink-0 flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold mb-2 text-white">{module.name}</h4>
                    <p className="text-sm text-slate-300 leading-relaxed">{module.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Standard modules */}
        <div className="mb-12">
          <h3 className="text-2xl font-semibold text-center mb-8 text-white">Modules disponibles</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {modules.map((module, index) => (
              <div 
                key={index}
                className="glass rounded-xl p-6 hover:bg-white/10 transition-all group"
              >
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 bg-gradient-to-br ${module.color} rounded-lg flex-shrink-0 flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold mb-2 text-white">{module.name}</h4>
                    <p className="text-sm text-slate-300 leading-relaxed">{module.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center">
          <div className="inline-block glass rounded-xl px-8 py-6 max-w-3xl">
            <div className="flex items-center gap-3 justify-center">
              <svg className="w-6 h-6 text-blue-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-slate-200 leading-relaxed">
                Les intégrations Slack, Teams, Notion ou Google Workspace peuvent être proposées en extension selon les besoins.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
