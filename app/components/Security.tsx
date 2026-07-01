'use client';

import { useState, useEffect, useRef } from 'react';

/* ── helpers ── */
function useInView(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

function ShieldIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
        d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  );
}

function CheckBullet({ text, active = true }: { text: string; active?: boolean }) {
  return (
    <li className="flex items-start gap-2.5">
      <span className={`mt-0.5 flex-shrink-0 w-4 h-4 rounded-full flex items-center justify-center
        ${active ? 'bg-green-500/20 text-green-400' : 'bg-white/5 text-slate-600'}`}>
        <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
        </svg>
      </span>
      <span className="text-sm text-slate-300 leading-snug">{text}</span>
    </li>
  );
}

/* ── Accordion card ── */
interface BlockProps {
  icon: React.ReactNode;
  iconColor: string;
  title: string;
  summary: string;
  bullets: string[];
  delay?: number;
  visible: boolean;
}

function SecurityBlock({ icon, iconColor, title, summary, bullets, delay = 0, visible }: BlockProps) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className={`glass rounded-2xl p-6 flex flex-col transition-all duration-700 hover:border-white/20
        ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="flex items-start gap-4 mb-3">
        <div className={`w-11 h-11 rounded-xl flex-shrink-0 flex items-center justify-center ${iconColor}`}>
          {icon}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-base font-bold text-white leading-snug">{title}</h3>
        </div>
      </div>
      <p className="text-sm text-slate-300 leading-relaxed mb-4">{summary}</p>

      {/* Accordion toggle */}
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 text-xs text-blue-400 hover:text-blue-300 transition-colors font-medium mt-auto"
      >
        <svg className={`w-4 h-4 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
          fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
        {open ? 'Masquer les détails' : 'Voir les détails techniques'}
      </button>

      <div className={`overflow-hidden transition-all duration-400 ${open ? 'max-h-96 mt-4' : 'max-h-0'}`}>
        <ul className="space-y-2 border-t border-white/10 pt-4">
          {bullets.map((b) => <CheckBullet key={b} text={b} />)}
        </ul>
      </div>
    </div>
  );
}

/* ── Data ── */
const BLOCKS: Omit<BlockProps, 'delay' | 'visible'>[] = [
  {
    icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" /></svg>,
    iconColor: 'bg-blue-500/20 text-blue-400',
    title: 'Accès strictement contrôlé',
    summary: 'Les utilisateurs se connectent uniquement via un compte Google professionnel autorisé. Chaque accès est vérifié, chaque rôle est encadré, et les actions sensibles sont tracées.',
    bullets: ['Connexion via Google OAuth 2.0', 'Liste blanche d\'e-mails autorisés', 'Rôles : administrateur, utilisateur, lecteur', 'Sessions sécurisées par JWT + cookies httpOnly/secure', 'Contrôle d\'accès global basé sur les rôles (RBAC)'],
  },
  {
    icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>,
    iconColor: 'bg-purple-500/20 text-purple-400',
    title: 'Données cloisonnées et auditables',
    summary: 'Chaque utilisateur ne voit que ses propres conversations et actions. Des quotas et des journaux d\'audit permettent de contrôler l\'usage, les coûts et la traçabilité.',
    bullets: ['Isolation des données par utilisateur', 'Protection contre les accès non autorisés entre comptes', 'Quotas journaliers et mensuels (tokens & euros)', 'Rate limiting anti-abus', 'Journal d\'audit : connexions, messages, actions sensibles'],
  },
  {
    icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>,
    iconColor: 'bg-cyan-500/20 text-cyan-400',
    title: 'Échanges chiffrés de bout en bout',
    summary: 'Les communications sont protégées par HTTPS/TLS, avec des en-têtes de sécurité renforcés et un contrôle strict des origines autorisées.',
    bullets: ['HTTPS / TLS obligatoire', 'CORS verrouillé sur l\'origine du front', 'En-têtes de sécurité renforcés (HSTS, CSP…)', 'Chiffrement TLS de la base de données', 'Vérification de certificat activable via CA dédié'],
  },
  {
    icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18" /></svg>,
    iconColor: 'bg-orange-500/20 text-orange-400',
    title: 'IA sous garde-fous',
    summary: 'Le modèle ne peut pas accéder librement aux données. Il travaille uniquement à travers une couche métier contrôlée, avec validation des paramètres et protection contre les injections.',
    bullets: ['Validation stricte des paramètres générés par le modèle', 'Protection contre l\'injection SQL / GraphQL', 'Validation globale des entrées (anti mass-assignment)', 'Limite de taille des requêtes (anti-DoS)', 'Refus des données personnelles et PII', 'Uniquement des résultats issus de requêtes vérifiées'],
  },
  {
    icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
    iconColor: 'bg-green-500/20 text-green-400',
    title: 'Données hébergées en Europe',
    summary: 'Les données business sont stockées en Europe, chez OVHcloud, opérateur français soumis au droit européen et au RGPD.',
    bullets: ['PostgreSQL hébergé chez OVHcloud (France)', 'Infrastructure de stockage en Europe', 'Conformité RGPD', 'Architecture compatible déploiement en zone UE', 'Maîtrise du lieu d\'hébergement et des accès'],
  },
  {
    icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" /></svg>,
    iconColor: 'bg-emerald-500/20 text-emerald-400',
    title: "L'IA ne voit jamais les données brutes",
    summary: 'Le modèle ne reçoit pas les tables sources, les identifiants clients, les noms ou les e-mails. Il travaille uniquement sur des métriques agrégées et anonymisées.',
    bullets: ['Accès via un Semantic Layer dbt', 'Liste blanche de métriques et dimensions métier', 'Pas d\'accès direct aux tables sources', 'Pas d\'identifiants clients transmis au modèle', 'Application du principe de minimisation des données'],
  },
  {
    icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>,
    iconColor: 'bg-violet-500/20 text-violet-400',
    title: 'Architecture IA flexible et souveraine',
    summary: "La solution utilise actuellement Gemini via API, mais l'architecture est découplée et permet une bascule future vers un modèle européen ou auto-hébergé si la politique de données l'exige.",
    bullets: ['Modèle actuel : Google Gemini API', 'Seules des métriques agrégées et anonymes transitent', 'Aucune donnée personnelle envoyée au modèle', 'Bascule future possible vers Mistral ou modèle auto-hébergé', 'Architecture pensée pour évoluer sans refonte majeure'],
  },
  {
    icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>,
    iconColor: 'bg-rose-500/20 text-rose-400',
    title: 'Secrets protégés, audit réalisé',
    summary: 'Les clés techniques et variables sensibles sont isolées du code source. Un audit de sécurité a permis de renforcer plusieurs points critiques.',
    bullets: ['Secrets stockés dans des variables d\'environnement', 'Fichiers .env exclus du dépôt Git', 'Historique Git vérifié', '.gitignore renforcé anti-fuite', 'Audit sécurité réalisé'],
  },
];

/* ── Flow diagram ── */
const FLOW_STEPS = [
  { label: 'Utilisateur autorisé', icon: '👤', color: 'from-blue-500 to-blue-600' },
  { label: 'Auth Google + RBAC', icon: '🔑', color: 'from-purple-500 to-purple-600' },
  { label: 'API sécurisée', icon: '🔒', color: 'from-cyan-500 to-cyan-600' },
  { label: 'Semantic Layer dbt', icon: '📊', color: 'from-emerald-500 to-emerald-600' },
  { label: 'Métriques agrégées', icon: '⚡', color: 'from-orange-500 to-orange-600' },
  { label: 'Modèle IA', icon: '🤖', color: 'from-violet-500 to-violet-600' },
];

function FlowDiagram({ visible }: { visible: boolean }) {
  return (
    <div className={`transition-all duration-700 delay-300 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
      <div className="glass rounded-2xl p-6 md:p-8">
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider text-center mb-6">
          Architecture de sécurité — flux contrôlé
        </p>
        {/* Steps */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-3 md:gap-1 mb-4">
          {FLOW_STEPS.map((step, i) => (
            <div key={i} className="flex md:flex-row flex-col items-center gap-1 md:gap-1">
              <div className="flex flex-col items-center gap-2">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center text-xl shadow-lg`}>
                  {step.icon}
                </div>
                <span className="text-xs text-slate-300 text-center font-medium max-w-[80px] leading-tight">
                  {step.label}
                </span>
              </div>
              {i < FLOW_STEPS.length - 1 && (
                <svg className="w-5 h-5 text-slate-600 hidden md:block mx-1 flex-shrink-0 mb-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              )}
              {i < FLOW_STEPS.length - 1 && (
                <svg className="w-5 h-5 text-slate-600 md:hidden my-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              )}
            </div>
          ))}
        </div>
        {/* Key callout */}
        <div className="mt-6 flex items-start gap-3 bg-orange-500/10 border border-orange-500/20 rounded-xl px-5 py-4">
          <svg className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-sm text-orange-200">
            <span className="font-semibold">Point clé :</span> Le modèle d'IA ne se connecte jamais directement à la base de données. Il accède uniquement aux métriques agrégées exposées par le Semantic Layer.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ── Reinforced Recently panel ── */
const REINFORCED = [
  { label: 'Injection SQL / GraphQL via l\'IA', detail: 'Validation stricte et échappement des paramètres' },
  { label: 'Cloisonnement des données', detail: 'Vérification de propriété sur les conversations' },
  { label: 'Intégrité des entrées', detail: 'Validation globale, limite de taille, anti mass-assignment' },
  { label: 'Transport BDD chiffré', detail: 'Certificat TLS activable sur la connexion PostgreSQL' },
  { label: 'Secrets & dépôt', detail: '.gitignore durci, aucune fuite détectée dans l\'historique' },
];

const ROADMAP = [
  'Activation stricte de la vérification du certificat de la base',
  'Contrats de validation DTO formels sur chaque point d\'entrée API',
  'Option modèle IA souverain ou européen (Mistral / auto-hébergé)',
  'Rotation et révocation de session renforcées',
];

function RecentAndRoadmap({ visible }: { visible: boolean }) {
  return (
    <div className={`grid md:grid-cols-2 gap-6 transition-all duration-700 delay-500 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
      {/* Reinforced */}
      <div className="glass rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-green-500/20 border border-green-500/30 text-green-300">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
            Renforcé récemment
          </span>
        </div>
        <div className="space-y-3">
          {REINFORCED.map((r) => (
            <div key={r.label} className="flex items-start gap-3 bg-white/3 rounded-lg px-3 py-2.5">
              <svg className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
              <div>
                <p className="text-sm font-semibold text-white leading-snug">{r.label}</p>
                <p className="text-xs text-slate-400 mt-0.5">{r.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Roadmap */}
      <div className="glass rounded-2xl p-6">
        <div className="flex items-center gap-3 mb-5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-500/20 border border-blue-500/30 text-blue-300">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
            Roadmap sécurité
          </span>
        </div>
        <p className="text-xs text-slate-400 mb-4 leading-relaxed">
          MetricMind suit une logique d'amélioration continue. Ces prochaines étapes sont identifiées et en cours de planification.
        </p>
        <ul className="space-y-3">
          {ROADMAP.map((item, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="flex-shrink-0 w-5 h-5 rounded-full bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-xs font-bold text-blue-300 mt-0.5">
                {i + 1}
              </span>
              <span className="text-sm text-slate-300 leading-snug">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ── Main export ── */
export default function Security() {
  const { ref, visible } = useInView(0.08);

  return (
    <section id="security" className="py-24 px-6 relative overflow-hidden bg-slate-900/60">
      {/* Background blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[400px] bg-blue-600/6 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[400px] bg-green-600/6 rounded-full blur-3xl" />
      </div>

      <div ref={ref} className="container mx-auto max-w-7xl relative z-10">

        {/* ── Header ── */}
        <div className={`text-center mb-14 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-green-500/15 border border-green-500/25 mb-6">
            <ShieldIcon />
            <span className="text-green-300 text-sm font-semibold tracking-wide">Enterprise-ready · Conçu pour les exigences IT & sécurité</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-5">
            Sécurité &{' '}
            <span className="text-gradient">Souveraineté des données</span>
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed mb-4">
            Vos données restent protégées. <span className="text-white font-medium">L'IA ne voit que ce qu'elle doit voir.</span>
          </p>
          <p className="text-slate-400 max-w-2xl mx-auto text-base leading-relaxed">
            Une infrastructure IA protégée, maîtrisée et conçue pour les environnements professionnels — compréhensible par un dirigeant, crédible pour une équipe IT.
          </p>

          {/* Three pillars */}
          <div className={`flex flex-wrap justify-center gap-4 mt-8 transition-all duration-700 delay-100 ${visible ? 'opacity-100' : 'opacity-0'}`}>
            {[
              { label: 'Sécurité d\'accès', color: 'bg-blue-500/15 border-blue-500/25 text-blue-300' },
              { label: 'Protection des données', color: 'bg-purple-500/15 border-purple-500/25 text-purple-300' },
              { label: 'Souveraineté européenne', color: 'bg-green-500/15 border-green-500/25 text-green-300' },
            ].map((p) => (
              <span key={p.label} className={`inline-flex items-center gap-2 px-5 py-2 rounded-full border text-sm font-semibold ${p.color}`}>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                {p.label}
              </span>
            ))}
          </div>
        </div>

        {/* ── Flow diagram ── */}
        <div className="mb-12">
          <FlowDiagram visible={visible} />
        </div>

        {/* ── 8 blocks grid ── */}
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-5 mb-12">
          {BLOCKS.map((block, i) => (
            <SecurityBlock key={i} {...block} delay={i * 60} visible={visible} />
          ))}
        </div>

        {/* ── Reinforced + Roadmap ── */}
        <div className="mb-12">
          <RecentAndRoadmap visible={visible} />
        </div>

        {/* ── Conclusion banner ── */}
        <div className={`transition-all duration-700 delay-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <div className="relative rounded-2xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-green-600/20" />
            <div className="absolute inset-0 border border-white/10 rounded-2xl" />
            <div className="relative px-8 py-8 text-center">
              <p className="text-lg md:text-xl font-semibold text-white leading-relaxed mb-3">
                Accès contrôlé · Données cloisonnées · Échanges chiffrés ·{' '}
                <span className="text-gradient">Hébergement européen</span> · IA limitée aux métriques agrégées.
              </p>
              <p className="text-slate-300 text-base leading-relaxed">
                Notre approche : donner la puissance de l'IA aux équipes métier,{' '}
                <span className="text-white font-medium">sans jamais perdre le contrôle sur la donnée.</span>
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
