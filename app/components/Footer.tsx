'use client';

export default function Footer() {
  const scrollToSection = (id: string) => {
    if (typeof window === 'undefined') return;
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/10 bg-slate-950/80 py-12 px-6">
      <div className="container mx-auto max-w-7xl">
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">M</span>
              </div>
              <span className="text-xl font-bold text-gradient">MetricMind</span>
            </div>
            <p className="text-slate-400 leading-relaxed text-sm">
              Des assistants IA connectés à vos données métier.
            </p>
          </div>

          {/* Nav links */}
          <div>
            <h4 className="text-white font-semibold mb-4 uppercase text-xs tracking-wider">Navigation</h4>
            <ul className="space-y-2">
              {[
                { label: 'Solution', id: 'solution' },
                { label: 'Fonctionnalités', id: 'features' },
                { label: 'Tarifs', id: 'pricing' },
                { label: 'Cas client Arkose GPT', id: 'case-study' },
                { label: 'Contact', id: 'contact' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-slate-400 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <div>
            <h4 className="text-white font-semibold mb-4 uppercase text-xs tracking-wider">Prêt à démarrer ?</h4>
            <p className="text-slate-400 text-sm mb-4 leading-relaxed">
              Déployez votre assistant IA métier dès maintenant.
            </p>
            <button
              onClick={() => scrollToSection('contact')}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white px-6 py-2 rounded-lg font-medium text-sm transition-all shadow-lg hover:shadow-blue-500/50"
            >
              Demander une démo
            </button>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 text-center text-slate-500 text-sm">
          © 2026 MetricMind. Tous droits réservés.
        </div>
      </div>
    </footer>
  );
}
