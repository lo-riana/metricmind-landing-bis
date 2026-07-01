export default function PricingJustification() {
  const valueComponents = [
    {
      title: "Cadrage métier",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
      ),
      description: "Analyse de vos besoins, cas d'usage et définition des métriques"
    },
    {
      title: "Connexion aux données",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      description: "Intégration à vos systèmes, bases de données et outils existants"
    },
    {
      title: "Sécurité et permissions",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      ),
      description: "Configuration des accès, rôles et cloisonnement des données"
    },
    {
      title: "Interface utilisateur",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      description: "Personnalisation de l'interface et adaptation à votre identité"
    },
    {
      title: "Support et amélioration continue",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ),
      description: "Maintenance, mises à jour et accompagnement utilisateurs"
    }
  ];

  return (
    <section className="py-20 px-6 relative bg-slate-900/50">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Vous ne payez pas un chatbot.<br />
            <span className="text-gradient">Vous financez une solution IA intégrée.</span>
          </h2>
          <p className="text-xl text-slate-300 max-w-4xl mx-auto leading-relaxed">
            Le coût brut d'un LLM est faible. La vraie valeur de MetricMind repose sur l'intégration aux systèmes internes, 
            la personnalisation métier, la gouvernance des indicateurs, la sécurité, la maintenance et l'accompagnement à l'adoption.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {valueComponents.map((component, index) => (
            <div 
              key={index}
              className="glass rounded-xl p-6 hover:bg-white/10 transition-all"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-lg flex-shrink-0 flex items-center justify-center text-blue-400">
                  {component.icon}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">{component.title}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{component.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <div className="inline-block glass rounded-xl px-8 py-6 max-w-3xl">
            <div className="flex items-start gap-4">
              <svg className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
              </svg>
              <div className="text-left">
                <p className="text-slate-200 leading-relaxed mb-2">
                  <span className="font-semibold text-white">Exemple concret :</span> Pour une entreprise de 150 utilisateurs, 
                  l'offre Business revient à moins de 20 € par utilisateur et par mois, hors frais de déploiement, 
                  tout en incluant une solution personnalisée et maintenue.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
