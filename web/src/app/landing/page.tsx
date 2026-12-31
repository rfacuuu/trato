'use client';

import { useRef, type FC } from 'react';
import ParticleRays from '@/components/particle/ParticleRays';
import BlurTextRaw from '@/components/particle/BlurText';
import SpotlightCard from '@/components/particle/SpotlightCard';
import { AnimatedBeam } from '@/components/ui/animated-beam';
import { Marquee } from '@/components/ui/marquee';
import { OrbitingCircles } from '@/components/ui/orbiting-circles';
import { HandCoins, Receipt, Vault } from '@phosphor-icons/react';
import './landing.css';

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

/* Los componentes de React Bits son .jsx: se tipan aca con lo que usa la pagina. */
const BlurText = BlurTextRaw as unknown as FC<{
  text: string;
  delay?: number;
  animateBy?: string;
  direction?: string;
  className?: string;
  trigger?: string;
}>;

/* Los colores son los que eligio Facu. Lo que se toco es el reparto de la luz:
   el haz sale de un punto y el negro manda. */
const RAYS = {
  color: '#994dff',
  particleColor: '#76eaff',
  angle: 0,
  spread: 1.75,
  particleCount: 18000,
  sparkle: 1.5,
  rippleStrength: 1.9,
  intro: true,
  intensity: 1.45,
  length: 1.8,
  originX: 0.5,
  rayCount: 4,
  particleSize: 0.7,
  speed: 1.65,
  hoverRadius: 0.18,
  rippleSpeed: 1,
  introDuration: 1.6,
  lightMode: false,
};

const STEPS = [
  {
    n: '01',
    Icon: Vault,
    t: 'The client deposits',
    d: 'They pay once and the money goes into the contract, not into the account of whoever sent the link.',
  },
  {
    n: '02',
    Icon: HandCoins,
    t: 'Each one claims their part',
    d: 'They sign from their own wallet, whenever they want. Nobody has to ask anyone for permission.',
  },
  {
    n: '03',
    Icon: Receipt,
    t: 'The receipt stays',
    d: 'Payer, amount, split and the full hash, read from the chain.',
  },
];

const FEATURES = [
  { t: 'Contract on Stellar', d: 'Soroban, the split in basis points that add up to 10,000.', img: '/landing/features/feature-contract.jpg' },
  { t: 'No account for the client', d: 'Open the link, sign a payment, leave with the receipt.', img: '/landing/features/feature-link.jpg' },
  { t: 'Verifiable receipt', d: 'Every payment leaves its transaction and its QR behind.', img: '/landing/features/feature-receipt.jpg' },
  { t: '36 tests', d: 'Contract and vault, with CI on every push.', img: '/landing/features/feature-tests.jpg' },
];

const STACK = ['Stellar', 'Soroban', 'Rust', 'Next.js', 'Cloudflare Workers'];

const CONTRACTS = [
  { label: 'Testnet', id: 'CDVMCCOVZKMLEC47FPNYRACQXEQ47X4ZPX4DPDXXW2G7RVAOYV5LR44E' },
  { label: 'Mainnet', id: 'CDRLNAL3LHJJ5T7ZGIVZBODQ5GCDDCZP6RGHEZAGKAFNKLE5INLGX6B5' },
  { label: 'Token TST', id: 'CA3H7CUKIDNTTI57E56CURWJ5PARMRPR55ZYOTMULQGEHJLUAAKGW6QI' },
];

export default function Landing() {
  const trackRef = useRef<HTMLDivElement>(null);
  const node1 = useRef<HTMLSpanElement>(null);
  const node2 = useRef<HTMLSpanElement>(null);
  const node3 = useRef<HTMLSpanElement>(null);

  return (
    <main className="lp">
      <section className="hero">
        <div className="hero-rays">
          <div style={{ width: '100%', height: '600px', position: 'relative' }}>
            <ParticleRays {...RAYS} style={{ width: '100%', height: '100%' }} />
          </div>
        </div>
        <div className="hero-inner">
          <h1 className="hero-title">
            <BlurText text="The split is paid by the contract." delay={70} animateBy="words" direction="top" />
          </h1>
          <p className="sub">One job, several people, one pot of money nobody has to split by hand.</p>
          <div className="cta">
            <a className="btn" href={`${base}/proyectos/`}>
              Enter the app
            </a>
          </div>
        </div>
      </section>

      <section className="orbe" aria-hidden="true">
        <div className="orbe-stage">
          <span className="orbe-halo" />
          <span className="orbe-ring orbe-ring--1" />
          <span className="orbe-ring orbe-ring--2" />
          <span className="orbe-core">
            <img src={`${base}/brand/trato-simbolo.svg`} alt="" width={44} height={44} />
          </span>
          <OrbitingCircles radius={104} duration={26} iconSize={7} path={false}>
            <span className="orbe-dot" />
          </OrbitingCircles>
          <OrbitingCircles radius={104} duration={26} reverse iconSize={7} path={false}>
            <span className="orbe-dot orbe-dot--cian" />
          </OrbitingCircles>
        </div>
      </section>

      <section className="pasos">
        <h2>
          <BlurText text="Three steps" delay={60} animateBy="words" direction="top" trigger="load" />
        </h2>
        <div className="pasos-wrap" ref={trackRef}>
          <div className="nodos">
            <span className="nodo" ref={node1} />
            <span className="nodo" ref={node2} />
            <span className="nodo" ref={node3} />
          </div>
          <AnimatedBeam
            containerRef={trackRef}
            fromRef={node1}
            toRef={node2}
            curvature={0}
            pathColor="#8f7cc4"
            pathWidth={1}
            pathOpacity={0.28}
            gradientStartColor="#994dff"
            gradientStopColor="#76eaff"
            duration={3.2}
          />
          <AnimatedBeam
            containerRef={trackRef}
            fromRef={node2}
            toRef={node3}
            curvature={0}
            pathColor="#8f7cc4"
            pathWidth={1}
            pathOpacity={0.28}
            gradientStartColor="#994dff"
            gradientStopColor="#76eaff"
            duration={3.2}
            delay={1.6}
          />
          <div className="grid3">
            {STEPS.map((p) => (
              <SpotlightCard className="card" key={p.n} style={{}} intensity={0.55} spotlightSize={320} spotlightColor="rgba(153, 77, 255, 0.45)">
                <p.Icon className="paso-icon" size={30} weight="bold" aria-hidden="true" />
                <span className="num">{p.n}</span>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      <section className="stack" aria-label="Built with">
        <Marquee repeat={2} pauseOnHover className="stack-marquee">
          {STACK.map((s) => (
            <span className="stack-item" key={s}>
              {s === 'Stellar' ? <img src={`${base}/brand/stellar.svg`} alt="" width={16} height={16} /> : null}
              {s}
            </span>
          ))}
        </Marquee>
      </section>

      <section className="adentro">
        <h2>
          <BlurText text="What is inside" delay={60} animateBy="words" direction="top" trigger="load" />
        </h2>
        <div className="grid4">
          {FEATURES.map((f) => (
            <SpotlightCard className="mini" key={f.t} style={{}} intensity={0.5} spotlightSize={280} spotlightColor="rgba(118, 234, 255, 0.35)">
              {f.img ? (
                <img className="feature-img" src={`${base}${f.img}`} alt="" width={320} height={320} loading="lazy" />
              ) : null}
              <h3>{f.t}</h3>
              <p>{f.d}</p>
            </SpotlightCard>
          ))}
        </div>
      </section>

      <section className="contratos">
        <h2>
          <BlurText text="Contracts" delay={60} animateBy="words" direction="top" trigger="load" />
        </h2>
        <div className="contratos-lista">
          {CONTRACTS.map((c) => (
            <div className="contrato" key={c.label}>
              <span className="contrato-label">{c.label}</span>
              <code className="contrato-id">{c.id}</code>
            </div>
          ))}
        </div>
      </section>

      <footer className="pie">
        <img src={`${base}/brand/trato-lockup-blanco.svg`} alt="Trato" height={18} />
        <p>Built for creative work on Stellar.</p>
        <nav className="pie-links">
          <a href="https://x.com/facundoromeroar">X</a>
          <a href="https://www.linkedin.com/in/nfacundoromero">LinkedIn</a>
          <a href="https://github.com/rfacuuu/trato">Repo</a>
          <a href={`${base}/`}>Site</a>
        </nav>
      </footer>
    </main>
  );
}
