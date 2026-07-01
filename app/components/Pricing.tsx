'use client';

import { useState, useEffect, useRef } from 'react';

/* ─────────────────────────────────────────────
   DATA
───────────────────────────────────────────── */

const ALL_ENTERPRISE_FEATURES = [
  'Utilisateurs et volumes personnalisés',
  'SSO',
  'Gestion avancée des rôles',
  'Sécurité renforcée',
  'SLA',
  'Connexion à sources sensibles',
  'Audit logs avancés',
  'Gouvernance des accès',
  'Environnements multi-départements',
  'Prévisions statistiques avancées',
  'Détection d\'anomalies',
  'Tableaux de bord prédictifs',
  'Analyse de tendances métier',
  'Modèles de Machine Learning personnalisés',
  'Automatisations métier avancées',
  'Alertes intelligentes',
  'Génération automatique de rapports',
  'Workflows validés par rôle',
  'Support premium',
  'Architecture dédiée',
  'Hébergement ou environnement spécifique',
  'SLA renforcé',
  'Roadmap produit personnalisée',
  'Accompagnement stratégique',
  'Conformité avancée',
  'Intégrations complexes',
];

const ENTERPRISE_LEVELS = [
  {
    id: 0,
    name: 'Enterprise Core',
    setup: '22 000 €',
    monthly: '4 900 €',
    isCustom: false,
    unlocked: 5,   // first N features active
  },
  {
    id: 1,
    name: 'Enterprise Advanced',
    setup: '27 900 €',
    monthly: '6 500 €',
    isCustom: false,
    unlocked: 9,
  },
  {
    id: 2,
    name: 'Enterprise Predictive',
    setup: '32 900 €',
    monthly: '7 900 €',
    isCustom: false,
    unlocked: 13,
  },
  {
    id: 3,
    name: 'Enterprise Automation',
    setup: '39 900 €',
    monthly: '9 900 €',
    isCustom: false,
    unlocked: 19,
  },
  {
    id: 4,
    name: 'Enterprise Custom',
    setup: 'Sur devis',
    monthly: 'Sur mesure',
    isCustom: true,
    unlocked: 26,
  },
];

const PILOT_FEATURES = [
  'Jusqu\'à 15 utilisateurs',
  'Jusqu\'à 2 000 questions par mois',
  '1 cas d\'usage principal',
  '1 source de données connectée',
  'Interface de chat simple',
  'Support standard',
];

const BUSINESS_FEATURES = [
  'Jusqu\'à 150 utilisateurs',
  'Jusqu\'à 20 000 questions par mois',
  'Plusieurs cas d\'usage métier',
  'Assistant IA personnalisé',
  'Connexion à plusieurs sources de données',
  'Premiers modules d\'analyse prédictive',
  'Suivi des KPI métier',
  'Visualisations avancées',
  'Support prioritaire',
];

/* ─────────────────────────────────────────────
   SMALL COMPONENTS
───────────────────────────────────────────── */

function CheckIcon({ active }: { active: boolean }) {
  return (
    <span
      className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center transition-all duration-500 ${
        active
          ? 'bg-green-500/20 text-green-400 shadow-[0_0_6px_rgba(74,222,128,0.4)]'
          : 'bg-white/5 text-slate-600'
      }`}
    >
      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
      </svg>
    </span>
  );
}

function AnimatedPrice({ value, sub }: { value: string; sub: string }) {
  const [display, setDisplay] = useState(value);
  const [fade, setFade] = useState(false);
  const prev = useRef(value);

  useEffect(() => {
    if (prev.current === value) return;
    setFade(true);
    const t = setTimeout(() => {
      setDisplay(value);
      setFade(false);
      prev.current = value;
    }, 180);
    return () => clearTimeout(t);
  }, [value]);

  return (
    <div
      className={`transition-all duration-200 ${
        fade ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
      }`}
    >
      <span className="text-3xl font-bold text-gradient">{display}</span>
      <span className="text-slate-400 text-sm ml-1">HT</span>
      <p className="text-xs text-slate-400 mt-0.5">{sub}</p>
    </div>
  );
}

/* ─────────────────────────────────────────────
   PILOT CARD
───────────────────────────────────────────── */

function PilotCard({ visible }: { visible: boolean }) {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div
      className={`glass rounded-2xl p-8 flex flex-col transition-all duration-700 hover:border-white/20 hover:-translate-y-1 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: visible ? '0ms' : '0ms' }}
    >
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-white mb-1">Pilot</h3>
        <p className="text-sm text-slate-400">Premier pas dans la donnée conversationnelle</p>
      </div>

      <div className="mb-6 space-y-1">
        <div className="flex items-baseline gap-2">
          <span className="text-4xl font-bold text-gradient">7 900 €</span>
          <span className="text-slate-400 text-sm">HT</span>
        </div>
        <p className="text-xs text-slate-400">de déploiement</p>
        <div className="flex items-baseline gap-2 mt-2">
          <span className="text-xl font-semibold text-white">+ 1 490 €</span>
          <span className="text-slate-400 text-sm">HT / mois</span>
        </div>
      </div>

      <p className="text-slate-300 text-sm leading-relaxed mb-6">
        Pour tester un premier cas d'usage IA data sur un périmètre limité, avec un déploiement rapide et contrôlé.
      </p>

      <div className="border-t border-white/10 pt-5 mb-6 flex-1">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">Inclus</p>
        <ul className="space-y-3">
          {PILOT_FEATURES.map((f) => (
            <li key={f} className="flex items-start gap-3">
              <CheckIcon active />
              <span className="text-slate-200 text-sm leading-snug">{f}</span>
            </li>
          ))}
        </ul>
      </div>

      <button
        onClick={scrollToContact}
        className="w-full py-3 rounded-xl font-semibold text-sm glass hover:bg-white/10 text-white transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-white/5"
      >
        Demander une démo
      </button>
    </div>
  );
}

/* ─────────────────────────────────────────────
   BUSINESS CARD
───────────────────────────────────────────── */

function BusinessCard({ visible }: { visible: boolean }) {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div
      className={`relative rounded-2xl p-8 flex flex-col transition-all duration-700 border-2 border-blue-500 bg-gradient-to-b from-blue-600/15 to-purple-600/15 shadow-2xl shadow-blue-500/20 hover:-translate-y-2 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: visible ? '100ms' : '0ms' }}
    >
      {/* Glow ring */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-blue-500/10 to-purple-500/10 pointer-events-none" />
      
      {/* Badge */}
      <div className="absolute -top-4 left-1/2 -translate-x-1/2">
        <span className="inline-block px-5 py-1.5 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-xs font-bold rounded-full shadow-lg shadow-blue-500/40 uppercase tracking-wider">
          Recommandé
        </span>
      </div>

      <div className="mb-6 mt-2">
        <h3 className="text-2xl font-bold text-white mb-1">Business</h3>
        <p className="text-sm text-slate-400">L'offre complète pour PME, ETI et scale-ups</p>
      </div>

      <div className="mb-6 space-y-1">
        <div className="flex items-baseline gap-2">
          <span className="text-4xl font-bold text-gradient">14 900 €</span>
          <span className="text-slate-400 text-sm">HT</span>
        </div>
        <p className="text-xs text-slate-400">de déploiement</p>
        <div className="flex items-baseline gap-2 mt-2">
          <span className="text-xl font-semibold text-white">+ 2 900 €</span>
          <span className="text-slate-400 text-sm">HT / mois</span>
        </div>
      </div>

      <p className="text-slate-300 text-sm leading-relaxed mb-6">
        Offre recommandée pour PME, ETI et scale-ups souhaitant connecter plusieurs sources de données et déployer un assistant IA métier sécurisé.
      </p>

      <div className="border-t border-white/10 pt-5 mb-6 flex-1">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">Inclus</p>
        <ul className="space-y-3">
          {BUSINESS_FEATURES.map((f) => (
            <li key={f} className="flex items-start gap-3">
              <CheckIcon active />
              <span className="text-white text-sm leading-snug">{f}</span>
            </li>
          ))}
        </ul>
      </div>

      <button
        onClick={scrollToContact}
        className="w-full py-3.5 rounded-xl font-bold text-sm bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white transition-all hover:-translate-y-0.5 shadow-lg shadow-blue-500/40 hover:shadow-blue-500/60"
      >
        Choisir Business
      </button>
    </div>
  );
}

/* ─────────────────────────────────────────────
   ENTERPRISE CARD
───────────────────────────────────────────── */

function EnterpriseCard({ visible }: { visible: boolean }) {
  const [levelIdx, setLevelIdx] = useState(0);
  const [prevIdx, setPrevIdx] = useState(0);
  const [newlyUnlocked, setNewlyUnlocked] = useState<Set<string>>(new Set());
  const level = ENTERPRISE_LEVELS[levelIdx];

  const scrollToContact = () => {
    // Pré-remplit le champ message du formulaire avec le niveau sélectionné
    window.dispatchEvent(
      new CustomEvent('enterprise-selected', { detail: level.name })
    );
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSlider = (e: React.ChangeEvent<HTMLInputElement>) => {
    const next = Number(e.target.value);
    if (next === levelIdx) return;

    // Determine newly unlocked features
    const prevUnlocked = new Set(
      ALL_ENTERPRISE_FEATURES.slice(0, ENTERPRISE_LEVELS[levelIdx].unlocked)
    );
    const nextUnlocked = new Set(
      ALL_ENTERPRISE_FEATURES.slice(0, ENTERPRISE_LEVELS[next].unlocked)
    );
    const flash = new Set<string>();
    nextUnlocked.forEach((f) => { if (!prevUnlocked.has(f)) flash.add(f); });
    setNewlyUnlocked(flash);

    setPrevIdx(levelIdx);
    setLevelIdx(next);
    setTimeout(() => setNewlyUnlocked(new Set()), 1200);
  };

  const pct = (levelIdx / (ENTERPRISE_LEVELS.length - 1)) * 100;

  return (
    <div
      className={`glass rounded-2xl p-8 flex flex-col transition-all duration-700 hover:border-purple-500/40 hover:-translate-y-1 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: visible ? '200ms' : '0ms' }}
    >
      {/* Header */}
      <div className="mb-5">
        <div className="flex items-center gap-3 mb-1">
          <h3 className="text-2xl font-bold text-white">Enterprise</h3>
          <span className="text-xs px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 font-semibold border border-purple-500/30">
            Configurable
          </span>
        </div>
        <p className="text-sm text-slate-400">
          Pour les grandes organisations avec volumes importants, exigences de sécurité avancées et besoins métier complexes.
        </p>
      </div>

      {/* Animated price */}
      <div className="mb-5 space-y-1">
        <AnimatedPrice
          value={level.isCustom ? 'Sur devis' : level.setup}
          sub={level.isCustom ? 'déploiement sur mesure' : 'de déploiement'}
        />
        <div className="flex items-baseline gap-2 mt-2">
          <AnimatedPrice
            value={level.isCustom ? '' : `+ ${level.monthly}`}
            sub={level.isCustom ? '' : 'HT / mois'}
          />
          {level.isCustom && (
            <span className="text-xl font-semibold text-white">Abonnement sur mesure</span>
          )}
        </div>
      </div>

      {/* Slider */}
      <div className="mb-6">
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
          Configurez votre niveau Enterprise
        </p>

        {/* Slider track */}
        <div className="relative mb-3">
          <input
            type="range"
            min={0}
            max={ENTERPRISE_LEVELS.length - 1}
            step={1}
            value={levelIdx}
            onChange={handleSlider}
            className="w-full h-2 appearance-none rounded-full cursor-pointer enterprise-slider"
            style={{
              background: `linear-gradient(to right, #6366f1 0%, #a855f7 ${pct}%, rgba(255,255,255,0.1) ${pct}%, rgba(255,255,255,0.1) 100%)`,
            }}
          />
        </div>

        {/* Level labels */}
        <div className="flex justify-between text-xs text-slate-500 mb-3 px-0.5">
          {ENTERPRISE_LEVELS.map((l, i) => (
            <button
              key={l.id}
              onClick={() => {
                const synth = { target: { value: String(i) } } as React.ChangeEvent<HTMLInputElement>;
                handleSlider(synth);
              }}
              className={`transition-colors hover:text-slate-300 ${
                i === levelIdx ? 'text-purple-400 font-semibold' : ''
              }`}
            >
              {l.name.replace('Enterprise ', '')}
            </button>
          ))}
        </div>

        {/* Selected level badge */}
        <div className="text-center">
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-purple-500/30 text-purple-200">
            Niveau sélectionné : {level.name}
          </span>
        </div>
      </div>

      {/* Feature list */}
      <div className="border-t border-white/10 pt-5 mb-6 flex-1">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">Fonctionnalités incluses</p>
        <ul className="space-y-2.5 max-h-72 overflow-y-auto pr-1 scrollbar-thin">
          {ALL_ENTERPRISE_FEATURES.map((f, i) => {
            const active = i < level.unlocked;
            const isNew = newlyUnlocked.has(f);
            return (
              <li
                key={f}
                className={`flex items-start gap-3 transition-all duration-500 ${
                  active ? 'opacity-100' : 'opacity-35'
                } ${isNew ? 'animate-flash-green' : ''}`}
              >
                <CheckIcon active={active} />
                <span
                  className={`text-sm leading-snug transition-colors duration-500 ${
                    active ? 'text-slate-200' : 'text-slate-500'
                  }`}
                >
                  {f}
                </span>
                {isNew && (
                  <span className="ml-auto text-xs text-green-400 font-semibold animate-fade-in-quick">
                    Nouveau
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      {/* Security badges */}
      <div className="mb-5 border-t border-white/10 pt-5">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Inclus dans Enterprise</p>
        <div className="flex flex-wrap gap-2">
          {[
            { label: 'Infrastructure IA sécurisée', color: 'bg-blue-500/15 border-blue-500/25 text-blue-300' },
            { label: 'Hébergement européen', color: 'bg-green-500/15 border-green-500/25 text-green-300' },
            { label: 'Accès RBAC & audit logs', color: 'bg-purple-500/15 border-purple-500/25 text-purple-300' },
            { label: 'Semantic Layer contrôlé', color: 'bg-cyan-500/15 border-cyan-500/25 text-cyan-300' },
          ].map((badge) => (
            <span
              key={badge.label}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-semibold ${badge.color}`}
            >
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5}
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              {badge.label}
            </span>
          ))}
        </div>
      </div>

      {/* CTA */}
      <button
        onClick={scrollToContact}
        className="w-full py-3.5 rounded-xl font-bold text-sm bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white transition-all hover:-translate-y-0.5 shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50"
      >
        Construire mon offre Enterprise
      </button>
    </div>
  );
}

/* ─────────────────────────────────────────────
   MAIN SECTION
───────────────────────────────────────────── */

export default function Pricing() {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="pricing" ref={sectionRef} className="py-24 px-6 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-blue-600/8 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/3 w-[400px] h-[400px] bg-purple-600/8 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-gradient-radial from-indigo-500/5 to-transparent blur-3xl" />
      </div>

      <div className="container mx-auto max-w-7xl relative z-10">
        {/* Heading */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Une tarification claire,
            <br />
            <span className="text-gradient">adaptée à votre niveau de maturité.</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto leading-relaxed">
            De la première expérimentation à une intégration complète avec Machine Learning et automatisations — une progression naturelle selon vos besoins.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid lg:grid-cols-3 gap-8 items-start mb-12">
          <PilotCard visible={visible} />
          <BusinessCard visible={visible} />
          <EnterpriseCard visible={visible} />
        </div>

        {/* Footer note */}
        <div
          className={`text-center transition-all duration-700 delay-300 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <div className="inline-block glass rounded-xl px-8 py-5 max-w-3xl">
            <p className="text-slate-300 text-sm leading-relaxed">
              Les coûts LLM sont inclus dans les limites d'usage de chaque offre.
              Des volumes supplémentaires peuvent être ajoutés selon les besoins.
            </p>
          </div>
        </div>
      </div>

      {/* Slider styles injected globally */}
      <style>{`
        .enterprise-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 22px;
          height: 22px;
          border-radius: 50%;
          background: linear-gradient(135deg, #6366f1, #a855f7);
          cursor: pointer;
          box-shadow: 0 0 0 3px rgba(168,85,247,0.25), 0 0 12px rgba(99,102,241,0.5);
          transition: box-shadow 0.2s;
        }
        .enterprise-slider::-webkit-slider-thumb:hover {
          box-shadow: 0 0 0 5px rgba(168,85,247,0.35), 0 0 20px rgba(99,102,241,0.7);
        }
        .enterprise-slider::-moz-range-thumb {
          width: 22px;
          height: 22px;
          border-radius: 50%;
          border: none;
          background: linear-gradient(135deg, #6366f1, #a855f7);
          cursor: pointer;
          box-shadow: 0 0 0 3px rgba(168,85,247,0.25), 0 0 12px rgba(99,102,241,0.5);
        }
        .enterprise-slider:focus {
          outline: none;
        }
        @keyframes flashGreen {
          0%   { background-color: rgba(74,222,128,0.15); }
          50%  { background-color: rgba(74,222,128,0.25); }
          100% { background-color: transparent; }
        }
        .animate-flash-green {
          animation: flashGreen 1.2s ease-out;
          border-radius: 6px;
          padding: 2px 4px;
          margin: -2px -4px;
        }
        @keyframes fadeInQuick {
          from { opacity: 0; transform: translateX(4px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        .animate-fade-in-quick {
          animation: fadeInQuick 0.4s ease-out;
        }
        .scrollbar-thin::-webkit-scrollbar {
          width: 4px;
        }
        .scrollbar-thin::-webkit-scrollbar-track {
          background: rgba(255,255,255,0.04);
          border-radius: 4px;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb {
          background: rgba(168,85,247,0.4);
          border-radius: 4px;
        }
      `}</style>
    </section>
  );
}
