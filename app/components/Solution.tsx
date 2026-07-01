export default function Solution() {
  const flowSteps = [
    { label: "Utilisateur métier", icon: "👤" },
    { label: "Chat IA", icon: "💬" },
    { label: "LLM sécurisé", icon: "🤖" },
    { label: "Couche sémantique", icon: "📊" },
    { label: "Système d'information", icon: "🗄️" },
    { label: "Réponse fiable", icon: "✓" }
  ];

  return (
    <section id="solution" className="py-20 px-6 relative bg-slate-900/50">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-gradient">MetricMind transforme</span> vos données<br />
            internes en assistant IA métier.
          </h2>
          <p className="text-xl text-slate-300 max-w-4xl mx-auto leading-relaxed mb-12">
            MetricMind connecte un assistant IA personnalisé à vos sources de données internes, 
            à votre couche sémantique et à vos règles métier. Les utilisateurs posent leurs questions 
            en langage naturel, et l'assistant restitue des réponses structurées, traçables et exploitables.
          </p>
        </div>

        {/* Positionnement section */}
        <div className="mb-16">
          <div className="max-w-5xl mx-auto glass rounded-2xl p-8 md:p-10">
            <p className="text-lg text-slate-200 leading-relaxed mb-6">
              MetricMind ne se limite pas à un assistant conversationnel. La solution combine intelligence artificielle, 
              Machine Learning et outils statistiques de prévoyance pour transformer vos données en véritables leviers de décision.
            </p>
            <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-xl p-6 border border-blue-500/20">
              <p className="text-xl text-white leading-relaxed font-medium">
                MetricMind aide les entreprises à passer d'une donnée difficilement exploitable à une intelligence métier 
                activable, prédictive et directement utilisable par les équipes.
              </p>
            </div>
          </div>
        </div>

        {/* Flow diagram */}
        <div className="mb-12">
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-2 mb-8">
            {flowSteps.map((step, index) => (
              <div key={index} className="flex items-center">
                <div className="glass rounded-xl p-6 min-w-[180px] text-center hover:bg-white/10 transition-all">
                  <div className="text-4xl mb-3">{step.icon}</div>
                  <div className="text-sm text-slate-300 font-medium leading-tight">{step.label}</div>
                </div>
                {index < flowSteps.length - 1 && (
                  <div className="hidden md:block mx-2">
                    <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </div>
                )}
                {index < flowSteps.length - 1 && (
                  <div className="md:hidden my-2">
                    <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Value proposition */}
        <div className="text-center">
          <div className="inline-block glass rounded-xl px-8 py-6 max-w-3xl">
            <p className="text-lg text-slate-200 leading-relaxed">
              <span className="text-blue-400 font-semibold">L'objectif n'est pas de remplacer vos outils data,</span> 
              {" "}mais de rendre leur accès plus simple, plus rapide et plus intuitif.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
