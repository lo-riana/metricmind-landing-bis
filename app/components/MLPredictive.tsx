export default function MLPredictive() {
  const capabilities = [
    {
      title: "Analyse prédictive",
      description: "Anticipez les tendances futures à partir de l'historique de vos données : prévision de ventes, évolution du churn, projections de trésorerie.",
      icon: "📈",
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: "Détection d'anomalies",
      description: "Identifiez automatiquement les comportements inhabituels dans vos données : pics anormaux, baisses inattendues, écarts par rapport aux tendances.",
      icon: "🔍",
      color: "from-purple-500 to-pink-500"
    },
    {
      title: "Prévisions statistiques",
      description: "Générez des modèles statistiques robustes pour éclairer vos décisions : saisonnalité, corrélations, intervalles de confiance.",
      icon: "📊",
      color: "from-green-500 to-emerald-500"
    },
    {
      title: "Aide à la décision",
      description: "Transformez vos données en recommandations actionnables : scénarios d'optimisation, allocation de ressources, planification stratégique.",
      icon: "🎯",
      color: "from-orange-500 to-red-500"
    }
  ];

  return (
    <section className="py-20 px-6 relative bg-gradient-to-b from-slate-900/80 to-slate-900/50">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            De l'analyse <span className="text-gradient">à la prévision</span>
          </h2>
          <p className="text-xl text-slate-300 max-w-4xl mx-auto leading-relaxed">
            MetricMind intègre des capacités avancées de Machine Learning pour aller au-delà de l'analyse descriptive. 
            La solution permet de prévoir, détecter et anticiper les évolutions de votre activité, 
            en transformant vos données historiques en intelligence prédictive.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {capabilities.map((capability, index) => (
            <div 
              key={index}
              className="glass rounded-2xl p-8 hover:bg-white/10 transition-all group"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className={`w-16 h-16 bg-gradient-to-br ${capability.color} rounded-xl flex items-center justify-center text-3xl flex-shrink-0 group-hover:scale-110 transition-transform`}>
                  {capability.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-3">{capability.title}</h3>
                </div>
              </div>
              <p className="text-slate-300 leading-relaxed">
                {capability.description}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="inline-block glass rounded-xl px-8 py-6 max-w-3xl">
            <p className="text-slate-200 leading-relaxed">
              Ces fonctionnalités de Machine Learning s'intègrent naturellement dans l'assistant conversationnel, 
              permettant aux utilisateurs de poser des questions prédictives en langage naturel.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
