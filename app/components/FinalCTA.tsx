'use client';

import { useState, useEffect } from 'react';

export default function FinalCTA() {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    companySize: '',
    message: ''
  });

  // Écoute l'événement émis par le bouton Enterprise de Pricing.tsx
  useEffect(() => {
    const handler = (e: Event) => {
      const level = (e as CustomEvent<string>).detail;
      setFormData((prev) => ({
        ...prev,
        message: `Niveau Enterprise souhaité : ${level}`,
      }));
    };
    window.addEventListener('enterprise-selected', handler);
    return () => window.removeEventListener('enterprise-selected', handler);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Formulaire de contact à connecter
    alert('Formulaire de contact à connecter. Données : ' + JSON.stringify(formData, null, 2));
  };

  return (
    <section id="contact" className="py-20 px-6 relative">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/20 to-transparent pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
      <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>

      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Prêt à transformer vos données<br />
            <span className="text-gradient">en assistant IA métier ?</span>
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Déployez un assistant IA personnalisé pour vos équipes finance, commerciales, opérations ou direction.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left side - CTAs */}
          <div className="space-y-8">
            <div className="glass rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-white mb-4">Demander une démonstration</h3>
              <p className="text-slate-300 mb-6 leading-relaxed">
                Découvrez comment MetricMind peut s'intégrer à votre environnement et répondre aux besoins de vos équipes.
              </p>
              <button 
                onClick={() => document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' })}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all shadow-lg hover:shadow-blue-500/50 transform hover:scale-105"
              >
                Demander une démo
              </button>
            </div>

            <div className="glass rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-white mb-4">Découvrir Arkose GPT</h3>
              <p className="text-slate-300 mb-6 leading-relaxed">
                Consultez notre premier cas client et découvrez comment Arkose & Co utilise MetricMind.
              </p>
              <a 
                href="#arkose-gpt"
                className="block w-full text-center glass hover:bg-white/10 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all"
              >
                Voir le cas client
              </a>
            </div>

            <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-2xl p-8 border border-blue-500/20">
              <div className="flex items-start gap-4">
                <svg className="w-8 h-8 text-blue-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                <div>
                  <h4 className="text-lg font-semibold text-white mb-2">Déploiement rapide</h4>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    Un premier assistant peut être opérationnel en quelques semaines selon votre configuration.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right side - Contact form */}
          <div id="contact-form" className="glass rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-white mb-6">Remplissez le formulaire</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">
                  Nom *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-slate-800/50 border border-white/10 rounded-lg focus:outline-none focus:border-blue-500 text-white placeholder-slate-500 transition-colors"
                  placeholder="Votre nom"
                />
              </div>

              <div>
                <label htmlFor="company" className="block text-sm font-medium text-slate-300 mb-2">
                  Entreprise *
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-slate-800/50 border border-white/10 rounded-lg focus:outline-none focus:border-blue-500 text-white placeholder-slate-500 transition-colors"
                  placeholder="Nom de votre entreprise"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">
                  Email professionnel *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-slate-800/50 border border-white/10 rounded-lg focus:outline-none focus:border-blue-500 text-white placeholder-slate-500 transition-colors"
                  placeholder="votre.email@entreprise.com"
                />
              </div>

              <div>
                <label htmlFor="companySize" className="block text-sm font-medium text-slate-300 mb-2">
                  Taille de l'entreprise *
                </label>
                <select
                  id="companySize"
                  name="companySize"
                  value={formData.companySize}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-slate-800/50 border border-white/10 rounded-lg focus:outline-none focus:border-blue-500 text-white transition-colors"
                >
                  <option value="">Sélectionnez...</option>
                  <option value="1-50">1-50 employés</option>
                  <option value="51-200">51-200 employés</option>
                  <option value="201-1000">201-1000 employés</option>
                  <option value="1000+">1000+ employés</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-3 bg-slate-800/50 border border-white/10 rounded-lg focus:outline-none focus:border-blue-500 text-white placeholder-slate-500 transition-colors resize-none"
                  placeholder="Parlez-nous de votre projet ou de vos besoins..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all shadow-lg hover:shadow-blue-500/50 transform hover:scale-105"
              >
                Envoyer la demande
              </button>

              <p className="text-xs text-slate-400 text-center mt-4">
                * Champs obligatoires
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
