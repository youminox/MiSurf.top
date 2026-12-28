"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import AmazonButton from "@/components/AmazonButton";
import {
  calculateSurfRecommendation,
  FITNESS_LEVELS,
  SKILL_LEVELS,
  WATER_TEMPS,
  WAVE_CONDITIONS,
  type FitnessLevelId,
  type SkillLevelId,
  type WaterTempId,
  type WaveConditionId,
} from "@/lib/surf-calculator-data";
import { openSurfChat } from "@/lib/chat-constants";

export default function SurfVolumeCalculator({
  publishedSlugs = [],
  compact = false,
}: {
  publishedSlugs?: string[];
  compact?: boolean;
}) {
  const [weightKg, setWeightKg] = useState<number>(72);
  const [heightCm, setHeightCm] = useState<number>(175);
  const [skill, setSkill] = useState<SkillLevelId>("debutante");
  const [fitness, setFitness] = useState<FitnessLevelId>("media");
  const [waves, setWaves] = useState<WaveConditionId>("medias");
  const [waterTemp, setWaterTemp] = useState<WaterTempId>("templada");

  const result = useMemo(
    () =>
      calculateSurfRecommendation({
        weightKg,
        heightCm,
        skill,
        fitness,
        waves,
        waterTemp,
      }),
    [weightKg, heightCm, skill, fitness, waves, waterTemp]
  );

  const publishedSet = useMemo(() => new Set(publishedSlugs), [publishedSlugs]);
  const activeGuideSlugs = result.suggestedArticleSlugs.filter((s) => publishedSet.has(s));

  const weightLb = Math.round(weightKg * 2.20462);
  const totalInches = Math.round(heightCm / 2.54);
  const feet = Math.floor(totalInches / 12);
  const inches = totalInches % 12;

  return (
    <section
      id="calculadora"
      className={`relative z-10 scroll-mt-24 border-y border-[#100d0c]/12 bg-white ${
        compact ? "py-12 sm:py-16" : "py-16 sm:py-24"
      }`}
    >
      <div className="wrap">
        <div className="max-w-3xl">
          <span className="inline-flex rounded-full bg-[#c8101a] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
            Herramienta Técnica Gratuita · Litros y Medidas
          </span>
          <h2 className="ravel-h mt-4 text-4xl sm:text-6xl">
            Calculadora de volumen y tabla.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#100d0c]/80">
            Ajusta tu peso, estatura, condición física, experiencia real y el tipo de olas de tu
            costa para conocer el rango orientativo de <strong>litros (volumen)</strong>, longitud,
            shape ideal, quillas, invento y grosor de neopreno.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Controls Column */}
          <div className="space-y-6 rounded-[2rem] border border-[#100d0c]/12 bg-[#f6eee9] p-6 sm:p-8 lg:col-span-6">
            {/* Weight & Height Sliders */}
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#100d0c]/10 bg-white p-4">
                <div className="flex items-baseline justify-between">
                  <label htmlFor="surf-weight" className="text-xs font-black uppercase tracking-wider text-[#100d0c]">
                    Peso corporal
                  </label>
                  <span className="font-mono text-lg font-black text-[#c8101a]">
                    {weightKg} kg{" "}
                    <span className="text-xs font-semibold text-[#100d0c]/55">({weightLb} lb)</span>
                  </span>
                </div>
                <input
                  id="surf-weight"
                  type="range"
                  min={38}
                  max={125}
                  step={1}
                  value={weightKg}
                  onChange={(e) => setWeightKg(Number(e.target.value))}
                  className="mt-3 h-2 w-full cursor-pointer accent-[#c8101a]"
                />
                <div className="mt-1 flex justify-between font-mono text-[10px] text-[#100d0c]/55">
                  <span>38 kg</span>
                  <span>80 kg</span>
                  <span>125 kg</span>
                </div>
              </div>

              <div className="rounded-2xl border border-[#100d0c]/10 bg-white p-4">
                <div className="flex items-baseline justify-between">
                  <label htmlFor="surf-height" className="text-xs font-black uppercase tracking-wider text-[#100d0c]">
                    Estatura
                  </label>
                  <span className="font-mono text-lg font-black text-[#0a2a9c]">
                    {heightCm} cm{" "}
                    <span className="text-xs font-semibold text-[#100d0c]/55">
                      ({feet}&apos;{inches}&quot;)
                    </span>
                  </span>
                </div>
                <input
                  id="surf-height"
                  type="range"
                  min={140}
                  max={205}
                  step={1}
                  value={heightCm}
                  onChange={(e) => setHeightCm(Number(e.target.value))}
                  className="mt-3 h-2 w-full cursor-pointer accent-[#0a2a9c]"
                />
                <div className="mt-1 flex justify-between font-mono text-[10px] text-[#100d0c]/55">
                  <span>140 cm</span>
                  <span>175 cm</span>
                  <span>205 cm</span>
                </div>
              </div>
            </div>

            {/* Experience Level */}
            <div>
              <p className="text-xs font-black uppercase tracking-wider text-[#100d0c]">
                Nivel real de surf
              </p>
              <div className="mt-2.5 grid gap-2">
                {SKILL_LEVELS.map((lvl) => (
                  <button
                    key={lvl.id}
                    type="button"
                    onClick={() => setSkill(lvl.id)}
                    className={`rounded-xl border px-4 py-2.5 text-left transition-all ${
                      skill === lvl.id
                        ? "border-[#c8101a] bg-[#100d0c] text-white shadow-sm"
                        : "border-[#100d0c]/12 bg-white text-[#100d0c] hover:border-[#c8101a]/50"
                    }`}
                  >
                    <p className="text-sm font-black">{lvl.label}</p>
                    <p
                      className={`text-xs ${
                        skill === lvl.id ? "text-[#ece0d8]/80" : "text-[#100d0c]/65"
                      }`}
                    >
                      {lvl.desc}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* Fitness + Wave Conditions */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-xs font-black uppercase tracking-wider text-[#100d0c]">
                  Condición física / Edad
                </p>
                <div className="mt-2 grid gap-1.5">
                  {FITNESS_LEVELS.map((fit) => (
                    <button
                      key={fit.id}
                      type="button"
                      onClick={() => setFitness(fit.id)}
                      className={`rounded-xl border px-3 py-2 text-left text-xs font-bold transition-colors ${
                        fitness === fit.id
                          ? "border-[#0a2a9c] bg-[#0a2a9c] text-white"
                          : "border-[#100d0c]/12 bg-white text-[#100d0c] hover:border-[#0a2a9c]/50"
                      }`}
                    >
                      {fit.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-black uppercase tracking-wider text-[#100d0c]">
                  Condiciones habituales de olas
                </p>
                <div className="mt-2 grid gap-1.5">
                  {WAVE_CONDITIONS.map((wv) => (
                    <button
                      key={wv.id}
                      type="button"
                      onClick={() => setWaves(wv.id)}
                      className={`rounded-xl border px-3 py-2 text-left transition-colors ${
                        waves === wv.id
                          ? "border-[#7a4a00] bg-[#7a4a00] text-white"
                          : "border-[#100d0c]/12 bg-white text-[#100d0c] hover:border-[#7a4a00]/50"
                      }`}
                    >
                      <p className="text-xs font-black">{wv.label}</p>
                      <p
                        className={`text-[11px] ${
                          waves === wv.id ? "text-[#ece0d8]/85" : "text-[#100d0c]/60"
                        }`}
                      >
                        {wv.desc}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Water Temperature */}
            <div>
              <p className="text-xs font-black uppercase tracking-wider text-[#100d0c]">
                Temperatura habitual del agua (para neopreno y parafina)
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {WATER_TEMPS.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setWaterTemp(t.id)}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors ${
                      waterTemp === t.id
                        ? "border-[#100d0c] bg-[#100d0c] text-white"
                        : "border-[#100d0c]/15 bg-white text-[#100d0c] hover:border-[#c8101a]"
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Live Recommendation Panel */}
          <div className="flex flex-col justify-between space-y-6 rounded-[2rem] border border-[#100d0c]/15 bg-[#100d0c] p-6 text-[#ece0d8] shadow-xl sm:p-8 lg:col-span-6">
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/12 pb-5">
                <div>
                  <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]">
                    Volumen Orientativo Recomendado
                  </p>
                  <p className="mt-1 text-4xl font-black tracking-[-0.04em] text-white sm:text-5xl">
                    {result.minLiters} – {result.maxLiters} L
                  </p>
                  <p className="mt-1 font-mono text-xs text-[#ece0d8]/70">
                    Objetivo óptimo: {result.idealLiters} litros · Guild Factor {result.guildFactor} L/kg
                  </p>
                </div>
                <div className="rounded-2xl border border-white/15 bg-white/8 px-4 py-3 text-right">
                  <p className="font-mono text-[10px] uppercase text-[#ece0d8]/65">Longitud Ideal</p>
                  <p className="text-xl font-black text-white">{result.lengthFeet}</p>
                  <p className="font-mono text-xs text-[#ece0d8]/70">{result.lengthCm}</p>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-white/8 p-4">
                  <p className="font-mono text-[10px] font-bold uppercase text-[#ff9da2]">
                    Shape y Medidas Clave
                  </p>
                  <p className="mt-1 text-base font-black text-white">{result.boardShape}</p>
                  <p className="mt-1 text-xs text-[#ece0d8]/75">
                    Ancho: {result.widthInches} · Grosor: {result.thicknessInches}
                  </p>
                </div>
                <div className="rounded-2xl bg-white/8 p-4">
                  <p className="font-mono text-[10px] font-bold uppercase text-[#9db6ff]">
                    Construcción Recomendada
                  </p>
                  <p className="mt-1 text-sm font-bold text-white">{result.boardMaterial}</p>
                </div>
                <div className="rounded-2xl bg-white/8 p-4">
                  <p className="font-mono text-[10px] font-bold uppercase text-[#f3ca7c]">
                    Invento (Leash) y Quillas
                  </p>
                  <p className="mt-1 text-xs font-bold text-white">Leash: {result.leashRecommendation}</p>
                  <p className="mt-1 text-xs text-[#ece0d8]/75">Quillas: {result.finSetup}</p>
                </div>
                <div className="rounded-2xl bg-white/8 p-4">
                  <p className="font-mono text-[10px] font-bold uppercase text-emerald-300">
                    Neopreno y Parafina
                  </p>
                  <p className="mt-1 text-xs font-bold text-white">{result.wetsuitThickness}</p>
                  <p className="mt-1 text-xs text-[#ece0d8]/75">Cera: {result.waxTemp}</p>
                </div>
              </div>

              <p className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm leading-relaxed text-[#ece0d8]/85">
                {result.technicalSummary}
              </p>

              {/* Amazon Kit Matching the Calculated Specs */}
              <div className="space-y-2.5">
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]">
                  Equipo Compatible en Amazon (ES / USA-Latam)
                </p>
                <div className="grid gap-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white/10 px-4 py-3">
                    <span className="text-xs font-bold text-white">{result.amazonBoard.name}</span>
                    <AmazonButton
                      queryES={result.amazonBoard.queryES}
                      queryUS={result.amazonBoard.queryUS}
                      label="Ver tabla"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#c8101a] px-4 py-1.5 text-xs font-black text-white hover:bg-[#a90c15]"
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white/10 px-4 py-3">
                    <span className="text-xs font-bold text-white">{result.amazonWetsuit.name}</span>
                    <AmazonButton
                      queryES={result.amazonWetsuit.queryES}
                      queryUS={result.amazonWetsuit.queryUS}
                      label="Ver neopreno"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#0a2a9c] px-4 py-1.5 text-xs font-black text-white hover:bg-[#082078]"
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white/10 px-4 py-3">
                    <span className="text-xs font-bold text-white">{result.amazonAccessory.name}</span>
                    <AmazonButton
                      queryES={result.amazonAccessory.queryES}
                      queryUS={result.amazonAccessory.queryUS}
                      label="Ver accesorio"
                      className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-xs font-black text-[#100d0c] hover:bg-[#ece0d8]"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3 border-t border-white/12 pt-4">
              {activeGuideSlugs.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {activeGuideSlugs.map((slug) => (
                    <Link
                      key={slug}
                      href={`/${slug}/`}
                      className="rounded-full border border-white/20 px-3 py-1 text-xs font-bold text-[#ece0d8] hover:border-[#c8101a] hover:text-white"
                    >
                      Leer guía: {slug.replace(/-/g, " ")} →
                    </Link>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() =>
                    openSurfChat(
                      `Peso ${weightKg} kg, mido ${heightCm} cm, nivel ${skill} y surfeo olas ${waves}. La calculadora me da ${result.minLiters}-${result.maxLiters} L (${result.boardShape}). ¿Qué modelo concreto me recomiendas?`
                    )
                  }
                  className="text-xs font-black text-[#ff9da2] underline decoration-2 underline-offset-4 hover:text-white"
                >
                  Consultar este cálculo con el Asesor Surf IA →
                </button>
                {!compact && (
                  <Link
                    href="/calculadora-volumen-tabla/"
                    className="font-mono text-[11px] font-bold text-[#ece0d8]/75 underline hover:text-white"
                  >
                    Abrir en página dedicada
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
