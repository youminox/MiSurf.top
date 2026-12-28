export const SITE_DOMAIN = "MiSurf.top";
export const SITE_NAME = "Mi Surf";
export const SITE_URL = "https://misurf.top";
export const SITE_TAGLINE =
  "Guía de Surf, Calculadora de Volumen de Tabla, Neoprenos, Quillas y Accesorios";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";
export const LAUNCH_DATE_ISO = "2026-12-28";
export const ITEMS_PER_HUB_PAGE = 24;

export const LEGAL_OWNER = {
  name: "CARLOS EDEN LINGAN BORJA",
  shortName: "Charlie Lingan",
  address: "Lima, Peru",
  email: "info@charlielingan.com",
  officialUrl: "https://charlielingan.com",
  domain: SITE_DOMAIN,
  url: SITE_URL,
};

export interface ClusterMeta {
  id: string;
  name: string;
  shortName: string;
  icon: string;
  badge: string;
  accent: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
}

export const CLUSTERS: ClusterMeta[] = [
  {
    id: "tablas-softboards-surfskate",
    name: "Tablas de Surf, Softboards y Entrenamiento Surfskate",
    shortName: "Tablas y Surfskate",
    icon: "🏄",
    badge: "Catch Surf Odysea · Tahe Dura-Tec · South Bay · CBC · Carver CX/C7 · YOW · Indo Board",
    accent: "#c8101a",
    description:
      "Análisis técnicos de tablas softboard de iniciación, evolutivas epoxy, surfskates y balance boards en Amazon, junto a guías de volumen en litros, shapes, rocker y técnica en el agua.",
    seoTitle: "Tablas de Surf, Softboards, Evolutivas y Surfskates (Catch Surf, Tahe, Carver, YOW)",
    seoDescription:
      "Compara Catch Surf Odysea Log y Skipper, Tahe Mini Malibu, South Bay Board Co., Carver CX/C7, YOW Meraki e Indo Board en Amazon España y USA/Latam.",
  },
  {
    id: "trajes-neopreno-termicos",
    name: "Trajes de Neopreno, Escarpines y Licras UV",
    shortName: "Neoprenos y Térmicos",
    icon: "🌊",
    badge: "O'Neill Hyperfreak & Epic · Rip Curl Dawn Patrol & Flashbomb · Quiksilver · Roxy · Vissla · Xcel",
    accent: "#0a2a9c",
    description:
      "Comparativas de neoprenos 4/3 mm, 3/2 mm, shortys, escarpines, guantes, capuchas y licras UPF 50+ para todas las temperaturas de agua de España y Latinoamérica.",
    seoTitle: "Trajes de Neopreno de Surf, Escarpines y Licras UV (O'Neill, Rip Curl, Quiksilver, Vissla)",
    seoDescription:
      "Analizamos O'Neill Reactor-2, Epic y Hyperfreak, Rip Curl Dawn Patrol y Flashbomb, Quiksilver Everyday Sessions, Roxy Syncro, Billabong Absolute y Vissla 7 Seas.",
  },
  {
    id: "quillas-sistemas-surf",
    name: "Quillas de Surf (FCS II, Futures y Single Fin)",
    shortName: "Quillas y Sistemas",
    icon: "🦈",
    badge: "FCS II Performer & Accelerator · Futures Alpha & AM1 · Ho Stevie! Honeycomb · Dorsal Single Fin",
    accent: "#0a2a9c",
    description:
      "Rankings y análisis de juegos thruster, twin fin keel, quad, quillas centrales para longboard y quillas blandas de seguridad, además de compatibilidad entre cajas FCS II y Futures.",
    seoTitle: "Quillas de Surf FCS II, Futures, Twin Fin y Single Fin en Amazon",
    seoDescription:
      "Compara FCS II Performer, Accelerator, Carver y Mick Fanning, Futures Alpha y AM1 Honeycomb, Ho Stevie! y quillas centrales Dorsal para elegir el flex y talla exactos.",
  },
  {
    id: "inventos-leashes-grips",
    name: "Inventos (Leashes / Correas) y Grips de Tracción",
    shortName: "Inventos y Grips",
    icon: "🪢",
    badge: "Dakine Kainui & Kaimana · FCS Freedom Helix · Creatures Reliance · Gorilla Grip · Octopus · XM",
    accent: "#c8101a",
    description:
      "Guías de compra de inventos resistentes de uretano para tabla corta y longboard, pads traseros y grips delanteros de EVA, medidas ideales y colocación exacta sin despegarse.",
    seoTitle: "Inventos de Surf (Leashes) y Grips de Tracción (Dakine, FCS, Creatures, Gorilla Grip)",
    seoDescription:
      "Descubre los mejores inventos Dakine Kainui y Kaimana, FCS Freedom Helix y Essential, Creatures Reliance Pro, XM Surf More y grips Gorilla Grip y Bruce Irons.",
  },
  {
    id: "ceras-parafinas-reparacion",
    name: "Ceras (Parafinas), Limpieza y Reparación UV",
    shortName: "Ceras y Reparación",
    icon: "🧼",
    badge: "Mr. Zog's Sex Wax · Sticky Bumps · Fu Wax · Matunas · Pickle Wax · Solarez Epoxy/PU · Phix Doctor",
    accent: "#7a4a00",
    description:
      "Análisis de parafinas por temperatura del agua, opciones ecológicas biodegradables, quitaceras en seco y resinas solares UV para reparar toques en epoxy EPS y fibra PU con seguridad.",
    seoTitle: "Ceras de Surf, Parafinas y Kits de Reparación Solarez (Sex Wax, Sticky Bumps, Fu Wax)",
    seoDescription:
      "Compara Sex Wax Quick Humps, Sticky Bumps, Fu Wax, Matunas, Pickle Wax Remover y kits Solarez UV Epoxy vs Polyester para mantener tu tabla siempre lista.",
  },
  {
    id: "fundas-transporte-seguridad",
    name: "Fundas de Tabla, Bacas de Coche y Seguridad",
    shortName: "Fundas y Transporte",
    icon: "🚐",
    badge: "Dakine Daylight · FCS Day & Travel 2 · FCS Cam Lock Soft Racks · Ho Stevie! · Northcore Keypod 5G",
    accent: "#100d0c",
    description:
      "Comparativas de fundas calcetín, fundas térmicas diarias, boardbags acolchadas de viaje en avión, bacas blandas universales, soportes de pared y candados de llaves para playa.",
    seoTitle: "Fundas para Tablas de Surf, Bacas Blandas de Coche y Candados de Llaves en Amazon",
    seoDescription:
      "Analizamos Dakine Daylight, FCS Day y Travel 2, Ho Stevie! Surfboard Sock y Soft Racks, FCS Cam Lock, Northcore Keypod 5G y soportes StoreYourBoard.",
  },
  {
    id: "ponchos-cambiadores-secado",
    name: "Ponchos Cambiadores, Mochilas Estancas y Secado",
    shortName: "Ponchos y Secado",
    icon: "🧥",
    badge: "Rip Curl & Slowtide Ponchos · Surflogic Pro Hanger · Ho Stevie! Changing Mat · Earth Pak · RinseKit",
    accent: "#9e3315",
    description:
      "Guías de ponchos cambiadores de algodón, microfibra e impermeables cortavientos, perchas anchas para neopreno, bolsas cambiadoras anti-arena, mochilas estancas y duchas portátiles.",
    seoTitle: "Ponchos Cambiadores de Surf, Perchas para Neopreno, Mochilas Estancas y Duchas Portátiles",
    seoDescription:
      "Compara ponchos Rip Curl, Slowtide y Ho Stevie!, percha Surflogic Wetsuit Pro Hanger, esterillas cambiadoras, mochilas Earth Pak y duchas RinseKit en Amazon.",
  },
  {
    id: "relojes-mareas-salud-destinos",
    name: "Relojes de Mareas, Salud del Surfista y Destinos",
    shortName: "Relojes, Salud y Destinos",
    icon: "🧭",
    badge: "Casio G-Shock GBX-100 · Garmin Instinct 2 Surf · Rip Curl Rifles · SurfEars · Suntribe · Spots ES/Latam",
    accent: "#0a2a9c",
    description:
      "Análisis de relojes de mareas y GPS, tapones acústicos contra el oído de surfista, protectores solares minerales de zinc y guías de los mejores destinos de surf en España y Latinoamérica.",
    seoTitle: "Relojes de Mareas de Surf, SurfEars, Protección Solar y Mejores Destinos España y Latam",
    seoDescription:
      "Compara Casio G-Shock GBX-100 y GLX-5600, Garmin Instinct 2 Surf, SurfEars, sticks de zinc Suntribe y explora guías de spots en España, México, Costa Rica, Perú y Chile.",
  },
];

export function getClusterById(id: string): ClusterMeta | undefined {
  return CLUSTERS.find((c) => c.id === id);
}
