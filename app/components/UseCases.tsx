export default function UseCases() {
  const useCases = [
    {
      title: "Finance",
      icon: "💰",
      color: "from-green-500 to-emerald-500",
      questions: [
        "Quelle est l'évolution du chiffre d'affaires ce mois-ci ?",
        "Quels coûts ont le plus augmenté ?",
        "Quelle marge par produit ou région ?"
      ]
    },
    {
      title: "Commerce",
      icon: "📈",
      color: "from-blue-500 to-cyan-500",
      questions: [
        "Quels clients ont généré le plus de revenus ?",
        "Quel segment progresse le plus ?",
        "Quelles ventes sont en baisse ?"
      ]
    },
    {
      title: "Opérations",
      icon: "⚙️",
      color: "from-orange-500 to-red-500",
      questions: [
        "Quels processus prennent le plus de temps ?",
        "Où se situent les principaux blocages ?",
        "Quels indicateurs opérationnels surveiller cette semaine ?"
      ]
    },
    {
      title: "Direction",
      icon: "🎯",
      color: "from-purple-500 to-pink-500",
      questions: [
        "Quels KPI résument la performance actuelle ?",
        "Quels signaux faibles doivent être surveillés ?",
        "Où se situent les principaux risques ?"
      ]
    }
  ];

  return (
    <section className="py-20 px-6 relative">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Des cas d'usage concrets<br />
            <span className="text-gradient">pour chaque équipe.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {useCases.map((useCase, index) => (
            <div 
              key={index}
              className="glass rounded-xl p-6 hover:bg-white/10 transition-all hover:transform hover:scale-105 group"
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${useCase.color} rounded-lg flex items-center justify-center mb-6 text-3xl group-hover:scale-110 transition-transform`}>
                {useCase.icon}
              </div>
              <h3 className="text-2xl font-semibold mb-6 text-white">{useCase.title}</h3>
              <div className="space-y-4">
                <p className="text-sm font-semibold text-slate-400 uppercase tracking-wider">Questions possibles :</p>
                <ul className="space-y-3">
                  {useCase.questions.map((question, qIndex) => (
                    <li key={qIndex} className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                      <span className="text-slate-300 text-sm leading-relaxed">{question}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
