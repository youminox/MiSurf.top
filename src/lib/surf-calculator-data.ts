export type SkillLevelId =
  | "debutante"
  | "principiante"
  | "intermedio"
  | "intermedio-avanzado"
  | "avanzado";

export type FitnessLevelId = "baja" | "media" | "buena" | "atleta";
export type WaveConditionId = "pequenas" | "medias" | "potentes";
export type WaterTempId = "muy-fria" | "fria" | "templada" | "calida" | "tropical";

export interface SurfRecommendation {
  minLiters: number;
  maxLiters: number;
  idealLiters: number;
  guildFactor: number;
  boardShape: string;
  boardMaterial: string;
  lengthFeet: string;
  lengthCm: string;
  widthInches: string;
  thicknessInches: string;
  leashRecommendation: string;
  finSetup: string;
  wetsuitThickness: string;
  waxTemp: string;
  technicalSummary: string;
  amazonBoard: {
    name: string;
    queryES: string;
    queryUS: string;
  };
  amazonWetsuit: {
    name: string;
    queryES: string;
    queryUS: string;
  };
  amazonAccessory: {
    name: string;
    queryES: string;
    queryUS: string;
  };
  suggestedArticleSlugs: string[];
}

export const SKILL_LEVELS: { id: SkillLevelId; label: string; desc: string; factor: number }[] = [
  {
    id: "debutante",
    label: "1. Debutante (espumas)",
    desc: "Primeras sesiones aprendiendo a remar y ponerte de pie en espuma.",
    factor: 0.92,
  },
  {
    id: "principiante",
    label: "2. Principiante (olas verdes)",
    desc: "Ya te pones de pie y empiezas a correr la pared de la ola.",
    factor: 0.72,
  },
  {
    id: "intermedio",
    label: "3. Intermedio en progresión",
    desc: "Remas al pico, haces bottom turn y buscas maniobrar con fluidez.",
    factor: 0.54,
  },
  {
    id: "intermedio-avanzado",
    label: "4. Intermedio-Avanzado",
    desc: "Encadenas cutbacks, re-entries y haces pato (duck dive) con soltura.",
    factor: 0.43,
  },
  {
    id: "avanzado",
    label: "5. Avanzado / Experto",
    desc: "Surfeas 3+ días/semana y priorizas respuesta rápida en la pared.",
    factor: 0.37,
  },
];

export const FITNESS_LEVELS: { id: FitnessLevelId; label: string; multiplier: number }[] = [
  { id: "baja", label: "Ocasional / +45 años", multiplier: 1.12 },
  { id: "media", label: "Forma media (1–2 veces/sem)", multiplier: 1.04 },
  { id: "buena", label: "Buena forma / Remada sólida", multiplier: 0.98 },
  { id: "atleta", label: "Atleta / Surfeo frecuente", multiplier: 0.94 },
];

export const WAVE_CONDITIONS: { id: WaveConditionId; label: string; desc: string; multiplier: number }[] = [
  {
    id: "pequenas",
    label: "Pequeñas / Fofas (0.5–1 m)",
    desc: "Verano, Mediterráneo o beach breaks suaves sin mucha fuerza.",
    multiplier: 1.08,
  },
  {
    id: "medias",
    label: "Medias todo terreno (1–1.8 m)",
    desc: "Condiciones habituales del Cantábrico, Cádiz, Canarias o Pacífico.",
    multiplier: 1.0,
  },
  {
    id: "potentes",
    label: "Huecas y potentes (+1.8 m)",
    desc: "Point breaks, reef breaks o marejadas de periodo largo (+13 s).",
    multiplier: 0.95,
  },
];

export const WATER_TEMPS: {
  id: WaterTempId;
  label: string;
  regions: string;
  wetsuit: string;
  wax: string;
  wetsuitProduct: { name: string; queryES: string; queryUS: string };
}[] = [
  {
    id: "muy-fria",
    label: "< 13 °C (Invierno frío)",
    regions: "Galicia/Cantábrico invierno, sur de Chile, Mar del Plata invierno",
    wetsuit: "5/4 mm con capucha integrada + escarpines 5 mm y guantes",
    wax: "Cold (Fría < 14 °C) sobre capa Basecoat",
    wetsuitProduct: {
      name: "Rip Curl Flashbomb / O'Neill Psycho 5/4 mm",
      queryES: "traje neopreno surf 5/4 mm rip curl oneill",
      queryUS: "5/4mm hooded surf wetsuit rip curl oneill",
    },
  },
  {
    id: "fria",
    label: "13–17 °C (Fría / Templada)",
    regions: "Norte de España otoño-primavera, Lima/Perú invierno, Pichilemu",
    wetsuit: "4/3 mm Chest Zip sellado GBS + escarpines 3 mm opcionales",
    wax: "Cool (14–19 °C) sobre capa Basecoat",
    wetsuitProduct: {
      name: "O'Neill Epic / Rip Curl Dawn Patrol 4/3 mm",
      queryES: "traje neopreno surf 4/3 mm oneill epic rip curl dawn patrol",
      queryUS: "4/3mm chest zip wetsuit oneill epic rip curl dawn patrol",
    },
  },
  {
    id: "templada",
    label: "17–21 °C (Entretiempo)",
    regions: "Canarias todo el año, Cádiz primavera-otoño, Baja California",
    wetsuit: "3/2 mm completo elástico (Chest Zip o Back Zip)",
    wax: "Cool / Warm (17–21 °C)",
    wetsuitProduct: {
      name: "O'Neill Hyperfreak / Reactor-2 3/2 mm",
      queryES: "traje neopreno surf 3/2 mm oneill hyperfreak reactor",
      queryUS: "3/2mm surf wetsuit oneill hyperfreak reactor 2",
    },
  },
  {
    id: "calida",
    label: "21–24 °C (Verano / Cálida)",
    regions: "Verano sur de España, norte de Perú (Máncora), Oaxaca suave",
    wetsuit: "Shorty / Springsuit 2 mm o chaqueta neopreno 1.5 mm + bañador",
    wax: "Warm (20–25 °C)",
    wetsuitProduct: {
      name: "Quiksilver / Roxy Shorty Neopreno 2 mm",
      queryES: "neopreno corto shorty surf 2mm quiksilver roxy oneill",
      queryUS: "2mm springsuit shorty wetsuit oneill quiksilver roxy",
    },
  },
  {
    id: "tropical",
    label: "> 24 °C (Tropical)",
    regions: "Costa Rica, El Salvador, Nicaragua, Panamá, Puerto Escondido, Ecuador",
    wetsuit: "Licra surf protección solar UPF 50+ + gorra surf con barbuquejo",
    wax: "Tropical (> 24 °C) de alta dureza",
    wetsuitProduct: {
      name: "O'Neill Basic Skins / Quiksilver Licra UPF 50+",
      queryES: "camiseta licra surf proteccion solar UPF 50 oneill quiksilver",
      queryUS: "oneill basic skins UPF 50 rash guard surf",
    },
  },
];

export function calculateSurfRecommendation(params: {
  weightKg: number;
  heightCm: number;
  skill: SkillLevelId;
  fitness: FitnessLevelId;
  waves: WaveConditionId;
  waterTemp: WaterTempId;
}): SurfRecommendation {
  const skillObj = SKILL_LEVELS.find((s) => s.id === params.skill) || SKILL_LEVELS[0];
  const fitObj = FITNESS_LEVELS.find((f) => f.id === params.fitness) || FITNESS_LEVELS[1];
  const waveObj = WAVE_CONDITIONS.find((w) => w.id === params.waves) || WAVE_CONDITIONS[1];
  const tempObj = WATER_TEMPS.find((t) => t.id === params.waterTemp) || WATER_TEMPS[2];

  const heightBonus = params.heightCm > 183 ? 1.04 : params.heightCm < 162 ? 0.96 : 1.0;
  const effectiveFactor = Number(
    (skillObj.factor * fitObj.multiplier * waveObj.multiplier * heightBonus).toFixed(2)
  );

  let rawLiters = params.weightKg * effectiveFactor;

  if (params.skill === "debutante") {
    rawLiters = Math.max(58, Math.min(92, rawLiters));
  } else if (params.skill === "principiante") {
    rawLiters = Math.max(46, Math.min(76, rawLiters));
  } else if (params.skill === "intermedio") {
    rawLiters = Math.max(32, Math.min(58, rawLiters));
  } else if (params.skill === "intermedio-avanzado") {
    rawLiters = Math.max(25, Math.min(46, rawLiters));
  } else {
    rawLiters = Math.max(22, Math.min(40, rawLiters));
  }

  const idealLiters = Math.round(rawLiters);
  const spread = params.skill === "debutante" || params.skill === "principiante" ? 5 : 3;
  const minLiters = Math.max(21, idealLiters - spread);
  const maxLiters = idealLiters + spread;

  if (params.skill === "debutante") {
    const isHeavyOrTall = params.weightKg >= 78 || params.heightCm >= 180;
    return {
      minLiters,
      maxLiters,
      idealLiters,
      guildFactor: effectiveFactor,
      boardShape: isHeavyOrTall ? "Softboard / Corchopán Long 8'0\"–8'6\"" : "Softboard / Corchopán 7'6\"–8'0\"",
      boardMaterial: "Espuma EVA de alta densidad (Soft-Top) con 2–3 stringers internos",
      lengthFeet: isHeavyOrTall ? "8'0\" – 8'6\"" : "7'6\" – 8'0\"",
      lengthCm: isHeavyOrTall ? "244 – 259 cm" : "229 – 244 cm",
      widthInches: "22\" – 23.5\"",
      thicknessInches: "3.1\" – 3.5\"",
      leashRecommendation: isHeavyOrTall ? "8'0\" o 9'0\" × 7 mm (Regular)" : "8'0\" × 7 mm (Regular)",
      finSetup: "Thruster (3 quillas blandas flexibles de seguridad)",
      wetsuitThickness: tempObj.wetsuit,
      waxTemp: tempObj.wax,
      technicalSummary:
        "En esta etapa el volumen manda por encima de la estética: una tabla blanda ancha y estable te permite remar sin hundir la nariz, coger el triple de espumas y evitar golpes dolorosos durante tus primeras 30 sesiones.",
      amazonBoard: {
        name: "Catch Surf Odysea Log / CBC Classic 8'0\" Softboard",
        queryES: "tabla de surf softboard 8 pies principiantes espuma",
        queryUS: "8ft soft top foam surfboard beginner catch surf cbc",
      },
      amazonWetsuit: tempObj.wetsuitProduct,
      amazonAccessory: {
        name: "Dakine / Ho Stevie! Leash 8 pies + Cera Sex Wax",
        queryES: "invento leash tabla surf 8 pies dakine fcs",
        queryUS: "8ft surfboard leash dakine ho stevie",
      },
      suggestedArticleSlugs: [
        "mejores-tablas-surf-principiantes",
        "catch-surf-odysea-log",
        "mejores-trajes-neopreno-surf",
        "mejores-inventos-leashes-surf",
      ],
    };
  }

  if (params.skill === "principiante") {
    const isHeavy = params.weightKg >= 80;
    return {
      minLiters,
      maxLiters,
      idealLiters,
      guildFactor: effectiveFactor,
      boardShape: isHeavy ? "Mini Malibu / Funboard 7'6\"–7'10\"" : "Evolutiva / Funboard 7'0\"–7'4\"",
      boardMaterial: "Epoxy rígida ultrarresistente (Dura-Tec / EPS) o Softboard evolutivo",
      lengthFeet: isHeavy ? "7'6\" – 7'10\"" : "7'0\" – 7'4\"",
      lengthCm: isHeavy ? "229 – 239 cm" : "213 – 224 cm",
      widthInches: "21.25\" – 22.5\"",
      thicknessInches: "2.8\" – 3.1\"",
      leashRecommendation: "7'0\" u 8'0\" × 7 mm (All-Round)",
      finSetup: "Thruster (3 quillas FCS II Performer o Futures Alpha)",
      wetsuitThickness: tempObj.wetsuit,
      waxTemp: tempObj.wax,
      technicalSummary:
        "Una evolutiva o Mini Malibu mantiene la remada fácil del corchopán pero aporta cantos más perfilados para entrar antes en olas verdes, empezar a trazar la pared y girar apoyando el pie trasero.",
      amazonBoard: {
        name: "Tahe Outdoors Mini Malibu 7'3\" / 7'9\" Dura-Tec",
        queryES: "tabla surf tahe mini malibu bic evolutiva",
        queryUS: "tahe mini malibu funboard surfboard epoxy",
      },
      amazonWetsuit: tempObj.wetsuitProduct,
      amazonAccessory: {
        name: "FCS Essential 7' Leash + Dakine Daylight Surfboard Bag",
        queryES: "funda tabla surf 7 pies evolutiva dakine fcs",
        queryUS: "7ft funboard surfboard bag dakine daylight",
      },
      suggestedArticleSlugs: [
        "tahe-mini-malibu-dura-tec",
        "mejores-tablas-surf-principiantes",
        "mejores-quillas-surf-fcs-futures",
        "mejores-fundas-tablas-surf",
      ],
    };
  }

  if (params.skill === "intermedio") {
    const isSmallWaves = params.waves === "pequenas";
    return {
      minLiters,
      maxLiters,
      idealLiters,
      guildFactor: effectiveFactor,
      boardShape: isSmallWaves ? "Mid-Length / Egg o Fish ancho 6'4\"–6'10\"" : "Hybrid / Mid-Length 6'2\"–6'8\"",
      boardMaterial: "Epoxy EPS ligero o Poliéster PU con refuerzo de carbono en cola",
      lengthFeet: isSmallWaves ? "6'4\" – 6'10\"" : "6'2\" – 6'8\"",
      lengthCm: isSmallWaves ? "193 – 208 cm" : "188 – 203 cm",
      widthInches: "20.5\" – 21.5\"",
      thicknessInches: "2.55\" – 2.75\"",
      leashRecommendation: "6'0\" o 7'0\" × 6.5–7 mm",
      finSetup: isSmallWaves ? "Twin Fin Keel o 2+1 para fluidez" : "Thruster FCS II Performer / Futures Alpha",
      wetsuitThickness: tempObj.wetsuit,
      waxTemp: tempObj.wax,
      technicalSummary:
        "En progresión intermedia el objetivo es reducir longitud sin perder la entrada temprana a la ola. Un Mid-Length o híbrido generoso en el pecho te permite encadenar giros amplios y preparar la transición al pato.",
      amazonBoard: {
        name: "Catch Surf Odysea Skipper / South Bay Board Co. Hybrid",
        queryES: "tabla surf fish hibrida catch surf south bay",
        queryUS: "catch surf odysea skipper south bay hybrid surfboard",
      },
      amazonWetsuit: tempObj.wetsuitProduct,
      amazonAccessory: {
        name: "FCS II Performer PC Thruster + Grip Dakine / Gorilla",
        queryES: "quillas fcs ii performer thruster surf",
        queryUS: "fcs ii performer pc thruster surfboard fins",
      },
      suggestedArticleSlugs: [
        "catch-surf-odysea-skipper",
        "fcs-ii-performer-thruster",
        "mejores-grips-traccion-tabla-surf",
        "mejores-surfskates-entrenar-surf",
      ],
    };
  }

  if (params.skill === "intermedio-avanzado") {
    const isSmall = params.waves === "pequenas";
    return {
      minLiters,
      maxLiters,
      idealLiters,
      guildFactor: effectiveFactor,
      boardShape: isSmall ? "Fish / Groveler 5'8\"–6'0\"" : "Shortboard Hybrid / All-Round 5'10\"–6'2\"",
      boardMaterial: "Epoxy EPS (olas suaves) o PU clásico (olas con fuerza y viento)",
      lengthFeet: isSmall ? "5'8\" – 6'0\"" : "5'10\" – 6'2\"",
      lengthCm: isSmall ? "173 – 183 cm" : "178 – 188 cm",
      widthInches: "19.5\" – 20.5\"",
      thicknessInches: "2.4\" – 2.6\"",
      leashRecommendation: "6'0\" × 6 mm (Pro Comp o Regular)",
      finSetup: isSmall ? "Quad o Twin Fin Keel" : "Thruster FCS II Accelerator / Futures AM1 Honeycomb",
      wetsuitThickness: tempObj.wetsuit,
      waxTemp: tempObj.wax,
      technicalSummary:
        "Con este volumen puedes hundir la tabla cómodamente en el pato (duck dive) y clavar el canto en bottom turns verticales, manteniendo el colchón de flotación justo para no quedarte clavado en secciones planas.",
      amazonBoard: {
        name: "Carver CX / YOW Meraki Surfskate (tecnificación en seco)",
        queryES: "surfskate carver cx yow meraki entrenamiento surf",
        queryUS: "carver cx surfskate yow meraki surf trainer",
      },
      amazonWetsuit: tempObj.wetsuitProduct,
      amazonAccessory: {
        name: "Dakine Kainui / FCS Freedom Helix 6' + Grip 3 piezas",
        queryES: "invento surf 6 pies dakine kainui fcs freedom helix",
        queryUS: "dakine kainui 6ft surf leash fcs freedom helix",
      },
      suggestedArticleSlugs: [
        "mejores-quillas-surf-fcs-futures",
        "dakine-kainui-team-leash",
        "oneill-hyperfreak-chest-zip",
        "mejores-relojes-mareas-surf",
      ],
    };
  }

  return {
    minLiters,
    maxLiters,
    idealLiters,
    guildFactor: effectiveFactor,
    boardShape:
      params.waves === "potentes"
        ? "Shortboard Performance / Step-Up 6'0\"–6'4\""
        : "Shortboard Performance 5'9\"–6'0\"",
    boardMaterial: "Poliéster PU de alto rendimiento o Epoxy Carbon-Strip",
    lengthFeet: params.waves === "potentes" ? "6'0\" – 6'4\"" : "5'9\" – 6'0\"",
    lengthCm: params.waves === "potentes" ? "183 – 193 cm" : "175 – 183 cm",
    widthInches: "18.75\" – 19.5\"",
    thicknessInches: "2.25\" – 2.45\"",
    leashRecommendation:
      params.waves === "potentes" ? "6'0\"–7'0\" × 7 mm (Kainui Heavy)" : "6'0\" × 5.5–6 mm (Comp)",
    finSetup: "Thruster FCS II Mick Fanning / Carver o Futures AM1 / Techflex",
    wetsuitThickness: tempObj.wetsuit,
    waxTemp: tempObj.wax,
    technicalSummary:
      "Un rango compacto de litros maximiza la sensibilidad bajo los pies, el agarre en paredes huecas y la velocidad en cambios de canto, asumiendo una remada entrenada y lectura precisa del pico.",
    amazonBoard: {
      name: "Indo Board Original + Carver CX (entrenamiento técnico)",
      queryES: "indo board balance board surf carver surfskate",
      queryUS: "indo board original balance trainer surf",
    },
    amazonWetsuit: tempObj.wetsuitProduct,
    amazonAccessory: {
      name: "Casio G-Shock GBX-100 / SurfEars + Fu Wax",
      queryES: "casio g-shock gbx-100 reloj mareas surf",
      queryUS: "casio g-shock gbx-100 tide watch surf",
    },
    suggestedArticleSlugs: [
      "mejores-relojes-mareas-surf",
      "tapones-oidos-surf-surfears",
      "mejores-ceras-parafinas-surf",
      "kits-reparacion-tablas-surf-solarez",
    ],
  };
}
