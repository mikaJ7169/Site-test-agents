'use client';

import Link from 'next/link';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { RobotIllustration, RobotMarker } from '@/components/robots';
import { productIds, products } from '@/data/products';

export function HomeHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const staticOpacity = useTransform(scrollYProgress, [0, 0.38, 0.68], [1, 1, 0]);
  const operationalOpacity = useTransform(scrollYProgress, [0.28, 0.72], [0, 1]);
  const operationalScale = useTransform(scrollYProgress, [0.28, 0.72], [0.96, 1]);
  const staticScale = useTransform(scrollYProgress, [0, 0.68], [1, 1.04]);

  return (
    <section ref={sectionRef} className="relative h-[175vh] border-b border-subtle" aria-labelledby="hero-title">
      <div className="sticky top-[73px] flex min-h-[calc(100svh-73px)] items-center overflow-hidden py-8 md:py-12">
        <div className="site-container grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="relative z-10 lg:col-span-8">
            <p className="tech-label mb-5 flex items-center gap-3">
              <span className="inline-block h-2 w-2 bg-accent" aria-hidden="true" />
              Prototype de flotte robotique — concept fictif
            </p>
            <h1 id="hero-title" className="max-w-5xl font-display text-[2.55rem] font-bold leading-[1.04] tracking-[-0.035em] text-paper sm:text-6xl lg:text-[5.5rem] lg:leading-[0.98]">
              Trois robots.<br /><span className="text-accent">Une seule intelligence.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              Transformez une consigne simple en mission physique supervisée. H1, R1 et Air forment un concept de flotte coordonnée pour vos environnements logistiques et industriels.
            </p>
            <div className="mt-8 flex flex-col gap-3 min-[420px]:flex-row">
              <Link href="/flotte" className="btn-primary">Configurer ma flotte <span aria-hidden="true">→</span></Link>
              <Link href="/missions#simulateur" className="btn-secondary">Voir une mission <span aria-hidden="true">↘</span></Link>
            </div>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-muted">Simulation locale. Aucun robot connecté, aucune donnée envoyée.</p>
          </div>

          <div className="relative h-[320px] min-w-0 sm:h-[390px] lg:col-span-4 lg:h-[520px]" aria-label="Présentation animée des trois robots">
            <motion.div
              className="absolute inset-0 grid grid-cols-3 items-center gap-1 border-y border-subtle"
              style={reduced ? { opacity: 0 } : { opacity: staticOpacity, scale: staticScale }}
              aria-hidden={reduced ? true : undefined}
            >
              {productIds.map((id, index) => (
                <div key={id} className="flex h-full min-w-0 flex-col justify-center border-r border-subtle px-1 last:border-r-0 sm:px-2">
                  <span className="font-mono text-[10px] text-muted">0{index + 1}</span>
                  <RobotIllustration product={id} className="my-2 w-full" />
                  <span className="text-center font-mono text-xs font-bold text-paper">{id.toUpperCase()}</span>
                  <span className="mt-1 hidden text-center font-mono text-[9px] uppercase leading-relaxed text-muted min-[420px]:block">{products[id].role}</span>
                </div>
              ))}
            </motion.div>

            <motion.div
              className="absolute inset-0 border border-line bg-surface"
              style={reduced ? { opacity: 1, scale: 1 } : { opacity: operationalOpacity, scale: operationalScale }}
              initial={false}
            >
              <div className="flex items-center justify-between border-b border-subtle px-3 py-2 font-mono text-[10px] uppercase tracking-wider text-muted">
                <span>Mission / entrepôt</span><span className="text-accent">Simulation</span>
              </div>
              <svg viewBox="0 0 400 400" className="h-[calc(100%-41px)] w-full" role="img" aria-labelledby="hero-map-title hero-map-desc">
                <title id="hero-map-title">Mise en situation opérationnelle fictive</title>
                <desc id="hero-map-desc">H1 et R1 suivent des trajectoires au sol tandis qu’Air inspecte la zone. Des obstacles et une zone opérateur sont délimités.</desc>
                <defs>
                  <pattern id="hero-zone" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                    <line x1="0" y1="0" x2="0" y2="8" stroke="#666B62" strokeWidth="2" />
                  </pattern>
                </defs>
                {[80, 160, 240, 320].map((value) => <path key={'v' + value} d={'M' + value + ' 0V400'} stroke="#242720" />)}
                {[80, 160, 240, 320].map((value) => <path key={'h' + value} d={'M0 ' + value + 'H400'} stroke="#242720" />)}
                <rect x="264" y="64" width="102" height="92" fill="url(#hero-zone)" stroke="#B9BBB2" strokeDasharray="5 4" />
                <text x="315" y="52" textAnchor="middle" fill="#B9BBB2" fontSize="10" fontFamily="monospace">ZONE OPÉRATEUR</text>
                <rect x="134" y="166" width="74" height="54" fill="#1D201C" stroke="#B9BBB2" />
                <path d="M134 166L208 220M208 166L134 220" stroke="#666B62" />
                <text x="171" y="238" textAnchor="middle" fill="#B9BBB2" fontSize="10" fontFamily="monospace">OBSTACLE</text>
                <path d="M46 294Q190 238 350 294" stroke="#FFD21F" strokeWidth="2" strokeDasharray="6 6" fill="none" />
                <path d="M48 338Q210 292 348 338" stroke="#B9BBB2" strokeWidth="2" strokeDasharray="3 6" fill="none" />
                <path d="M46 102Q200 30 352 102" stroke="#FFD21F" strokeWidth="2" strokeDasharray="6 6" fill="none" />
                <RobotMarker product="air" x={352} y={102} />
                <RobotMarker product="r1" x={350} y={294} />
                <RobotMarker product="h1" x={348} y={338} />
                <text x="24" y="382" fill="#B9BBB2" fontSize="10" fontFamily="monospace">TRAJECTOIRES FICTIVES — VALIDATION HUMAINE</text>
              </svg>
            </motion.div>
          </div>
        </div>
        <div className="absolute bottom-3 left-1/2 hidden -translate-x-1/2 items-center gap-3 font-mono text-[10px] uppercase tracking-widest text-muted md:flex" aria-hidden="true">
          <span>Défiler pour activer la mission</span><span className="text-accent">↓</span>
        </div>
      </div>
    </section>
  );
}
