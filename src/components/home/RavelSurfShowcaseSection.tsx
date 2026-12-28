"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { scrollToCalculator } from "@/lib/chat-constants";

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

export default function RavelSurfShowcaseSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const visual1Ref = useRef<HTMLDivElement | null>(null);
  const visual2Ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const path = pathRef.current;
    const svg = svgRef.current;
    if (!section || !path || !svg) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let totalLen = 0;
    let secTop = 0;
    let secHeight = 1;
    let rafId = 0;

    function buildThread() {
      if (!section || !path || !svg || !visual1Ref.current || !visual2Ref.current) return;
      const rect = section.getBoundingClientRect();
      const W = rect.width;
      const H = rect.height;
      secTop = rect.top + window.scrollY;
      secHeight = Math.max(1, H);

      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      const strokeW = Math.max(5, W * 0.0065);
      path.setAttribute("stroke-width", strokeW.toFixed(2));

      const isMobile = W <= 760;
      const startX = isMobile ? W - 9 : W - 26;

      const r1 = visual1Ref.current.getBoundingClientRect();
      const r2 = visual2Ref.current.getBoundingClientRect();
      const p1 = { x: r1.left - rect.left + r1.width / 2, y: r1.top - rect.top + r1.height / 2 };
      const p2 = { x: r2.left - rect.left + r2.width / 2, y: r2.top - rect.top + r2.height / 2 };

      const pts: { x: number; y: number }[] = isMobile
        ? [
            { x: startX, y: 0 },
            p1,
            { x: startX, y: p1.y + (p2.y - p1.y) * 0.45 },
            p2,
            { x: startX, y: H },
          ]
        : [
            { x: startX, y: 0 },
            p1,
            p2,
            { x: W * 0.5, y: H },
          ];

      let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1];
        const b = pts[i];
        const m = (b.y - a.y) * 0.55;
        d += ` C ${a.x.toFixed(1)} ${(a.y + m).toFixed(1)}, ${b.x.toFixed(1)} ${(b.y - m).toFixed(1)}, ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
      }

      path.setAttribute("d", d);
      totalLen = path.getTotalLength();
      path.style.strokeDasharray = `${totalLen}`;
      if (reducedMotion) {
        path.style.strokeDashoffset = "0";
      } else {
        updateDash();
      }
    }

    function updateDash() {
      if (!path || totalLen <= 0) return;
      if (reducedMotion) {
        path.style.strokeDashoffset = "0";
        return;
      }
      const prog = clamp((window.scrollY + window.innerHeight * 0.72 - secTop) / secHeight, 0, 1);
      path.style.strokeDashoffset = `${(totalLen * (1 - prog)).toFixed(1)}`;
    }

    function onScroll() {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateDash);
    }

    buildThread();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", buildThread, { passive: true });
    window.addEventListener("load", buildThread, { passive: true });
    document.fonts?.ready.then(buildThread).catch(() => {});

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", buildThread);
      window.removeEventListener("load", buildThread);
    };
  }, []);

  return (
    <section id="equipamiento-clave" ref={sectionRef}>
      {/* Self-drawing Continuous Red Surf Leash */}
      <svg id="yarn" ref={svgRef} aria-hidden="true">
        <path
          ref={pathRef}
          fill="none"
          stroke="#c8101a"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <div className="showcase-inner">
        <h2
          className="ravel-h"
          style={{ fontSize: "clamp(46px, 8.6vw, 160px)" }}
        >
          Dos pilares.
          <br />
          Una sola sesión.
        </h2>

        {/* Row 1: Surfboard & Volume (#la-tabla) */}
        <article id="la-tabla" className="row">
          <div ref={visual1Ref} className="row-visual">
            <svg
              viewBox="0 0 600 600"
              width="1000"
              height="1000"
              className="h-auto w-full max-w-[520px] drop-shadow-[0_24px_38px_rgba(16,13,12,0.18)]"
              role="img"
              aria-label="Ilustración técnica de tabla de surf evolutiva con alma de madera, quillas thruster cobalto y pad de tracción"
            >
              {/* Soft coastal circular halo */}
              <circle cx="300" cy="300" r="235" fill="#f7efe8" stroke="#100d0c" strokeWidth="4" />
              <path d="M90 365 Q210 315 300 355 T510 345" fill="none" stroke="#0a2a9c" strokeWidth="4" strokeOpacity="0.22" />
              <path d="M110 415 Q230 375 320 405 T495 395" fill="none" stroke="#7a4a00" strokeWidth="3.5" strokeOpacity="0.2" />

              {/* Angled Surfboard */}
              <g transform="translate(300 300) rotate(-32)">
                <path
                  d="M 0 -235 C 74 -175, 92 -45, 76 120 C 68 188, 44 218, 28 232 L -28 232 C -44 218, -68 188, -76 120 C -92 -45, -74 -175, 0 -235 Z"
                  fill="#ffffff"
                  stroke="#100d0c"
                  strokeWidth="5"
                />
                {/* Cobalt & Ochre graphic band */}
                <path
                  d="M -78 -35 L 78 -35 L 74 42 L -74 42 Z"
                  fill="#0a2a9c"
                  fillOpacity="0.92"
                />
                <path
                  d="M -74 42 L 74 42 L 66 86 L -66 86 Z"
                  fill="#d9a955"
                  fillOpacity="0.92"
                />
                {/* Wood Stringer */}
                <line x1="0" y1="-230" x2="0" y2="230" stroke="#7a4a00" strokeWidth="4.5" />
                {/* EVA Tail Traction Pad */}
                <rect x="-40" y="138" width="80" height="76" rx="12" fill="#100d0c" />
                <line x1="-26" y1="154" x2="26" y2="154" stroke="#c8101a" strokeWidth="3" />
                <line x1="-26" y1="170" x2="26" y2="170" stroke="#ece0d8" strokeWidth="2" strokeOpacity="0.45" />
                <line x1="-26" y1="186" x2="26" y2="186" stroke="#ece0d8" strokeWidth="2" strokeOpacity="0.45" />
                {/* Leash plug */}
                <circle cx="0" cy="222" r="5" fill="#c8101a" />
                {/* Side Thruster Fin Callout */}
                <path
                  d="M 88 90 Q 134 110 120 164 Q 96 142 84 146 Z"
                  fill="#c8101a"
                  stroke="#100d0c"
                  strokeWidth="4"
                />
              </g>
            </svg>
          </div>

          <div className="row-copy">
            <h3>La Tabla.</h3>
            <p>
              Softboards de alta densidad, evolutivas epoxy y quillas calibradas al milímetro.
              Empieza por tus litros reales y multiplica las olas que remas en cada baño.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <button type="button" onClick={scrollToCalculator} className="btn text-base">
                Calcular mis litros
              </button>
              <Link href="/categoria/tablas-softboards-surfskate/" className="more">
                Ver tablas y surfskates
              </Link>
            </div>
          </div>
        </article>

        {/* Row 2: Wetsuit & Thermal Seal (#el-neopreno) */}
        <article id="el-neopreno" className="row">
          <div
            className="row-copy"
            style={{ paddingLeft: "clamp(0px, 5vw, 90px)" }}
          >
            <h3>El Cobalto.</h3>
            <p>
              Neopreno limestone elástico, cierre Chest Zip y costuras selladas GBS. Diseñado para
              aguantar el viento offshore del Cantábrico, las corrientes frías del Pacífico sur y
              sesiones largas sin fatiga en los hombros.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <Link href="/categoria/trajes-neopreno-termicos/" className="more">
                Explorar neoprenos 4/3 y 3/2
              </Link>
            </div>
          </div>

          <div ref={visual2Ref} className="row-visual row-visual-order2" style={{ order: 2 }}>
            <svg
              viewBox="0 0 600 600"
              width="1000"
              height="1000"
              className="h-auto w-full max-w-[520px] drop-shadow-[0_24px_38px_rgba(16,13,12,0.18)]"
              role="img"
              aria-label="Ilustración técnica de traje de neopreno chest zip azul cobalto y negro con costuras térmicas selladas"
            >
              <rect x="65" y="65" width="470" height="470" rx="56" fill="#f7efe8" stroke="#100d0c" strokeWidth="4" />

              {/* Full Wetsuit Technical Silhouette */}
              <g transform="translate(300 305)">
                {/* Torso & Sleeves */}
                <path
                  d="M -42 -192 L 42 -192 L 62 -162 L 154 -116 L 132 -66 L 74 -92 L 68 35 L 84 195 L 30 198 L 8 65 L -8 65 L -30 198 L -84 195 L -68 35 L -74 -92 L -132 -66 L -154 -116 L -62 -162 Z"
                  fill="#100d0c"
                  stroke="#100d0c"
                  strokeWidth="5"
                  strokeLinejoin="round"
                />
                {/* Cobalt Thermal Chest Panel */}
                <path
                  d="M -54 -152 L 54 -152 L 62 -25 C 25 -5, -25 -5, -62 -25 Z"
                  fill="#0a2a9c"
                />
                {/* Chest Zip Red Seal Line */}
                <path
                  d="M -52 -140 Q 0 -122 52 -140"
                  fill="none"
                  stroke="#c8101a"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
                {/* Kneepad reinforcements */}
                <rect x="-72" y="102" width="40" height="44" rx="10" fill="#292422" stroke="#0a2a9c" strokeWidth="3" />
                <rect x="32" y="102" width="40" height="44" rx="10" fill="#292422" stroke="#0a2a9c" strokeWidth="3" />
                {/* GBS Seam Stitching highlights */}
                <path
                  d="M -62 -25 L -66 45 M 62 -25 L 66 45"
                  stroke="#ece0d8"
                  strokeWidth="2.5"
                  strokeDasharray="6 6"
                  strokeOpacity="0.6"
                />
              </g>
            </svg>
          </div>
        </article>
      </div>
    </section>
  );
}
