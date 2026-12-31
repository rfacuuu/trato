'use client';

import { useRef, type FC } from 'react';
import ParticleRays from '@/components/particle/ParticleRays';
import BlurTextRaw from '@/components/particle/BlurText';
import SpotlightCard from '@/components/particle/SpotlightCard';
import { AnimatedBeam } from '@/components/ui/animated-beam';
import { HandCoins, Receipt, Vault } from '@phosphor-icons/react';
import CardNav from '@/components/cardnav/CardNav';
import ElectricLogo from '@/components/electriclogo/ElectricLogo';
import ChromaGrid from '@/components/chromagrid/ChromaGrid';
import StarBorder from '@/components/starborder/StarBorder';
import SwarmCursor from '@/components/swarmcursor/SwarmCursor';
import DarkVeil from '@/components/darkveil/DarkVeil';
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



/* Los tres items del navbar: secciones reales de esta pagina y links que existen. */
const NAV_ITEMS = [
  {
    label: 'How it works',
    description: 'Deposit, claim, receipt.',
    links: [
      { label: 'Three steps', href: '#steps' },
      { label: 'What is inside', href: '#inside' },
    ],
  },
  {
    label: 'Contracts',
    description: 'Read straight from Stellar.',
    links: [
      { label: 'Testnet', href: 'https://stellar.expert/explorer/testnet/contract/CDVMCCOVZKMLEC47FPNYRACQXEQ47X4ZPX4DPDXXW2G7RVAOYV5LR44E' },
      { label: 'Mainnet', href: 'https://stellar.expert/explorer/public/contract/CDRLNAL3LHJJ5T7ZGIVZBODQ5GCDDCZP6RGHEZAGKAFNKLE5INLGX6B5' },
    ],
  },
  {
    label: 'More',
    description: 'The code and who built it.',
    links: [
      { label: 'Repo', href: 'https://github.com/rfacuuu/trato' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/nfacundoromero' },
    ],
  },
];


/* Las cuatro features en el ChromaGrid. Los colores salen de la paleta de Trato:
   violeta #994dff, glow #8935f7 y lila #ecc7ff, nada de los hex del demo. */
const CHROMA_ITEMS = [
  {
    image: `${base}/landing/features/feature-contract.jpg`,
    title: 'Contract on Stellar',
    subtitle: 'Soroban, the split in basis points that add up to 10,000.',
    accent: '#994dff',
    borderColor: '#8935f7',
  },
  {
    image: `${base}/landing/features/feature-link.jpg`,
    title: 'No account for the client',
    subtitle: 'Open the link, sign a payment, leave with the receipt.',
    accent: '#994dff',
    borderColor: '#8935f7',
  },
  {
    image: `${base}/landing/features/feature-receipt.jpg`,
    title: 'Verifiable receipt',
    subtitle: 'Every payment leaves its transaction and its QR behind.',
    accent: '#994dff',
    borderColor: '#8935f7',
  },
  {
    image: `${base}/landing/features/feature-tests.jpg`,
    title: '36 tests',
    subtitle: 'Contract and vault, with CI on every push.',
    accent: '#994dff',
    borderColor: '#8935f7',
  },
];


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
      <div className="lp-nav">
        <CardNav
          logo={`${base}/brand/trato-lockup-blanco.svg`}
          logoAlt="Trato"
          items={NAV_ITEMS}
          cta={{ label: 'Enter the app', href: `${base}/proyectos/` }}
          cardEffect="fade"
          openOn="click"
          surface="solid"
          stagger={0.12}
          bounce={0}
          menuLabel={false}
          speed={1}
          cardHeight={176}
          maxWidth={800}
          intro
        />
      </div>
      <section className="lp-hero">
        <div className="hero-swarm" aria-hidden="true">
          <SwarmCursor count={50} size={1.6} spread={80} swirl={0.24} clickEffect="burst" />
        </div>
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
            <StarBorder
              color="#7c3aed"
              trailColor="#a855f7"
              duration={4}
              direction="clockwise"
              stars={1}
              trailLength={0.3}
              thickness={1}
              radius={12}
              glow={0.6}
              hover="lap"
              sparkle={false}
              clickPulse
              theme="dark"
            >
              <a className="btn" href={`${base}/proyectos/`}>
                Enter the app
              </a>
            </StarBorder>
          </div>
        </div>
      </section>


      <section className="electrico" aria-hidden="true">
        <div style={{ width: '100%', height: '480px', position: 'relative' }}>
          <ElectricLogo
            src={`${base}/brand/trato-simbolo.svg`}
            color="#ecc7ff"
            glowColor="#8935f7"
            scale={0.6}
            strands={4}
            bend={0.45}
            crackle={1.5}
            arcs={0.75}
            speed={2.5}
            interactive
            intensity={1}
            glow={1.1}
            thickness={1.5}
            flicker={0.6}
            fill={0}
            cursorIntensity={1.55}
            cursorRadius={100}
          />
        </div>
      </section>

      <section className="pasos" id="steps">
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


      <section className="adentro" id="inside">
        <h2>
          <BlurText text="What is inside" delay={60} animateBy="words" direction="top" trigger="load" />
        </h2>
        <ChromaGrid
          items={CHROMA_ITEMS}
          columns={4}
          minCardWidth={180}
          gap={12}
          radius={260}
          aspectRatio="1 / 1"
          cardRadius={22}
          showInfo
          frame={false}
          softness={0.6}
          damping={0.45}
          fadeOut={0.6}
          grayscale={0}
          dim={0.12}
          glow={0.5}
          borderGlow={1}
          reveal="card"
        />
      </section>

      <section className="contratos" id="contracts">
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
        <div className="pie-veil" aria-hidden="true">
          <DarkVeil
            color="#6b12ff"
            speed={0.5}
            scale={1}
            rotation={0}
            flow={1}
            warp={0}
            variation={0}
            sheen={0}
            glow={0.4}
            brightness={1}
            grain={0.03}
            quality={0.5}
            fade={0}
            opacity={1}
            mouseInteraction
            mouseStrength={1}
            intro
            lightMode={false}
          />
        </div>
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
