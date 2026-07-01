'use client';

import Image from 'next/image';
import { useState, useEffect } from 'react';

export default function CaseStudy() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const screenshots = [
    {
      src: "/arkose-home.png",
      alt: "Interface conversationnelle Arkose GPT",
      caption: "Interface conversationnelle"
    },
    {
      src: "/arkose-vocal.png",
      alt: "Mode vocal et KPI instantanés Arkose GPT",
      caption: "Mode vocal et KPI instantanés"
    },
    {
      src: "/arkose-data.png",
      alt: "Visualisation des résultats Arkose GPT",
      caption: "Visualisation des résultats"
    }
  ];

  const benefits = [
    "Accès aux données en langage naturel, sans SQL",
    "Visualisation immédiate des réponses sous forme de tableaux ou graphiques",
    "Mode vocal pour interroger les données en situation de mobilité",
    "Tableaux exportables pour réutilisation dans d'autres outils",
    "Historique des conversations pour retrouver facilement les analyses passées",
    "Traçabilité des sources et des règles métier appliquées"
  ];

  const openLightbox = (index: number) => {
    setSelectedImage(index);
    document.body.style.overflow = 'hidden'; // Empêche le scroll
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    document.body.style.overflow = 'unset'; // Réactive le scroll
  };

  const navigateImage = (direction: 'prev' | 'next') => {
    if (selectedImage === null) return;
    
    if (direction === 'prev') {
      setSelectedImage(selectedImage === 0 ? screenshots.length - 1 : selectedImage - 1);
    } else {
      setSelectedImage(selectedImage === screenshots.length - 1 ? 0 : selectedImage + 1);
    }
  };

  // Gestion des touches clavier
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedImage === null) return;

      switch (e.key) {
        case 'Escape':
          closeLightbox();
          break;
        case 'ArrowLeft':
          navigateImage('prev');
          break;
        case 'ArrowRight':
          navigateImage('next');
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImage]);

  return (
    <>
      <section id="case-study" className="py-20 px-6 relative bg-gradient-to-b from-slate-900/50 to-slate-900/80">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <div className="inline-block px-4 py-2 bg-blue-500/20 rounded-full mb-6">
              <span className="text-blue-400 font-semibold text-sm uppercase tracking-wider">Premier cas client</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-gradient">Arkose GPT,</span><br />
              notre premier déploiement concret
            </h2>
          </div>

          <div className="max-w-6xl mx-auto">
            <div className="glass rounded-2xl p-8 md:p-12">
              <p className="text-xl text-slate-200 leading-relaxed mb-12 text-center">
                Arkose GPT est le premier assistant IA métier conçu à partir du modèle MetricMind. 
                Il permet aux équipes d'Arkose & Co d'interroger leurs données internes en langage naturel, 
                tout en conservant une gouvernance forte des indicateurs et une maîtrise des accès.
              </p>

              {/* Screenshots */}
              <div className="grid md:grid-cols-3 gap-6 mb-12">
                {screenshots.map((screenshot, index) => (
                  <button
                    key={index}
                    onClick={() => openLightbox(index)}
                    className="bg-slate-800/50 rounded-xl p-4 border border-white/5 hover:border-blue-500/50 transition-all group cursor-pointer"
                  >
                    <div className="aspect-video bg-slate-700/50 rounded-lg mb-4 flex items-center justify-center relative overflow-hidden">
                      <Image
                        src={screenshot.src}
                        alt={screenshot.alt}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      {/* Overlay hover */}
                      <div className="absolute inset-0 bg-blue-500/0 group-hover:bg-blue-500/10 transition-all flex items-center justify-center">
                        <svg className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                        </svg>
                      </div>
                    </div>
                    <p className="text-sm text-slate-300 text-center font-medium group-hover:text-white transition-colors">
                      {screenshot.caption}
                    </p>
                  </button>
                ))}
              </div>

              {/* Benefits */}
              <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-xl p-8 border border-blue-500/20 mb-10">
                <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-3">
                  <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Bénéfices constatés
                </h3>
                <ul className="grid md:grid-cols-2 gap-4">
                  {benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start gap-3 text-slate-200">
                      <svg className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Reusability note */}
              <div className="mb-8">
                <div className="glass rounded-xl px-8 py-6">
                  <div className="flex items-start gap-4">
                    <svg className="w-6 h-6 text-purple-400 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    <p className="text-slate-200 leading-relaxed">
                      <span className="font-semibold text-white">Architecture réutilisable :</span> Les briques techniques 
                      développées pour Arkose GPT (connecteurs data, couche sémantique, interface conversationnelle) 
                      sont maintenant réutilisables pour d'autres clients, réduisant les délais et coûts de déploiement.
                    </p>
                  </div>
                </div>
              </div>

              <div className="text-center">
                <a 
                  href="#contact"
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white px-8 py-4 rounded-lg font-semibold transition-all shadow-lg hover:shadow-blue-500/50 group"
                >
                  <span>Voir Arkose GPT en action</span>
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage !== null && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fadeIn"
          onClick={closeLightbox}
        >
          {/* Backdrop avec flou */}
          <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-md"></div>

          {/* Contenu de la modal */}
          <div className="relative z-10 max-w-7xl w-full" onClick={(e) => e.stopPropagation()}>
            {/* Bouton fermer */}
            <button
              onClick={closeLightbox}
              className="absolute -top-12 right-0 text-white hover:text-blue-400 transition-colors flex items-center gap-2 glass px-4 py-2 rounded-lg"
            >
              <span className="text-sm font-medium">Fermer</span>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Navigation précédent */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                navigateImage('prev');
              }}
              className="absolute left-4 top-1/2 -translate-y-1/2 glass p-3 rounded-full hover:bg-white/20 transition-all text-white"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Image */}
            <div className="glass rounded-2xl p-4 shadow-2xl">
              <div className="relative w-full" style={{ aspectRatio: '16/9' }}>
                <Image
                  src={screenshots[selectedImage].src}
                  alt={screenshots[selectedImage].alt}
                  fill
                  className="object-contain rounded-lg"
                  quality={100}
                />
              </div>
              <p className="text-center text-white font-medium mt-4 text-lg">
                {screenshots[selectedImage].caption}
              </p>
              <p className="text-center text-slate-400 text-sm mt-2">
                {selectedImage + 1} / {screenshots.length}
              </p>
            </div>

            {/* Navigation suivant */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                navigateImage('next');
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 glass p-3 rounded-full hover:bg-white/20 transition-all text-white"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Indication clavier */}
            <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 flex gap-4 text-slate-400 text-sm">
              <span className="flex items-center gap-2">
                <kbd className="glass px-2 py-1 rounded text-xs">←</kbd> Précédent
              </span>
              <span className="flex items-center gap-2">
                <kbd className="glass px-2 py-1 rounded text-xs">→</kbd> Suivant
              </span>
              <span className="flex items-center gap-2">
                <kbd className="glass px-2 py-1 rounded text-xs">ESC</kbd> Fermer
              </span>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
      `}</style>
    </>
  );
}
