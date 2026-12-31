/* ==========================================================================
   LR profesional-estudio
   Catálogo Educativo Profesional — 9 Líneas, 14 Productos, 20 Kits y Rutinas
   REGLA ESTRICTA: CERO PRECIOS, CERO COSTOS, CERO MONEDAS.
   ========================================================================== */

const WHATSAPP_NUMBER = "593995510724";

function getWhatsAppUrl(itemName, extraContext = "") {
  const base = `Hola LR profesional-estudio, deseo información sobre ${itemName}`;
  const full = extraContext ? `${base}. ${extraContext}` : base;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(full)}`;
}

/* --------------------------------------------------------------------------
   1. PALETAS CAMALEÓNICAS POR LÍNEA (9 LÍNEAS)
   -------------------------------------------------------------------------- */
const LINES = [
  {
    id: "ecoplastia-natural",
    number: "01",
    name: "Ecoplastia Natural",
    shortName: "Ecoplastia Natural",
    layout: "full-light",
    tagline: "Dominio absoluto para cabellos naturales, afro y resistentes",
    heroHeadline: "Alisado orgánico de alto desempeño para fibras resistentes.",
    heroDesc:
      "Formulación profesional diseñada para transformar cabellos naturales, gruesos y afro en melenas lisas, disciplinadas y con un brillo refinado sin sacrificar suavidad.",
    badge: "Alisado de Alto Poder",
    theme: {
      primary: "#1D4ED8",
      secondary: "#C8A96A",
      bg: "#F7F8FC",
      surface: "#FFFFFF",
      ink: "#0F172A",
      muted: "#52525B",
      rgb: "29, 78, 216",
      secondaryRgb: "200, 169, 106",
      isDark: false,
      studioBg: "radial-gradient(ellipse at 72% 45%, rgba(29, 78, 216, 0.12) 0%, rgba(200, 169, 106, 0.14) 38%, rgba(247, 248, 252, 0) 72%), linear-gradient(180deg, #FBFBFD 0%, #F2F5FC 100%)",
      halo: "radial-gradient(circle, rgba(29, 78, 216, 0.22) 0%, rgba(200, 169, 106, 0.16) 45%, transparent 72%)"
    },
    generalProtocol: [
      "Lavar el cabello de 2 a 3 veces con Shampoo Antiresiduos Paso 01 para abrir la cutícula.",
      "Retirar el exceso de humedad con toalla o secador hasta dejar un 80% seco.",
      "Aplicar Ecoplastia Natural mecha por mecha respetando 1 cm desde la raíz.",
      "Dejar actuar según el grosor y resistencia de la fibra capilar (40 a 60 minutos).",
      "Secar al 100% con secador y sellar con plancha profesional en mechones finos."
    ],
    featuredImage: "assets/fotos-png/ecoplastia-natural-1l.png",
    featuredFallback: "assets/products/ecoplastia-natural-1l.jpg",
    featuredMockup: {
      type: "bottle",
      primary: "#1D4ED8",
      secondary: "#C8A96A",
      cap: "#0F172A",
      labelBg: "#0F172A",
      labelText: "#F4F7FC",
      brand: "LR",
      title: "ECO PLASTIA",
      subtitle: "02 NATURAL · 1L",
      accent: "#C8A96A"
    },
    kitsFilterKey: "alisado-completo"
  },
  {
    id: "ecoplastia-blond",
    number: "02",
    name: "Eco Plastia Blond",
    shortName: "Eco Plastia Blond",
    layout: "full-light",
    tagline: "Alisado orgánico con efecto matiz inteligente para rubios",
    heroHeadline: "Liso impecable y tono frío protegido en un solo ritual.",
    heroDesc:
      "Especialmente formulada para cabellos rubios, teñidos y decolorados. Neutraliza reflejos cálidos no deseados mientras alisa y devuelve luminosidad espejo.",
    badge: "Especial Rubios & Matiz",
    theme: {
      primary: "#0EA5E9",
      secondary: "#7C3AED",
      bg: "#F3F4FF",
      surface: "#FFFFFF",
      ink: "#1E1B4B",
      muted: "#4C4A78",
      rgb: "14, 165, 233",
      secondaryRgb: "124, 58, 237",
      isDark: false,
      studioBg: "radial-gradient(ellipse at 28% 45%, rgba(14, 165, 233, 0.14) 0%, rgba(124, 58, 237, 0.14) 42%, rgba(243, 244, 255, 0) 75%), linear-gradient(180deg, #F3F4FF 0%, #ECEEFF 100%)",
      halo: "radial-gradient(circle, rgba(124, 58, 237, 0.24) 0%, rgba(14, 165, 233, 0.18) 46%, transparent 72%)"
    },
    generalProtocol: [
      "Lavar suavemente con Shampoo 01 Blond para limpiar impurezas y preparar el matiz.",
      "Retirar humedad al 80% sin friccionar la fibra sensibilizada.",
      "Aplicar Eco Plastia Blond 02 en mechas delgadas controlando el tiempo de exposición visualmente.",
      "Enjuagar parcialmente si se requiere matiz suave, secar al 100% y planchar a temperatura controlada (180°C – 200°C).",
      "Finalizar con Extreme Repair Blonde para sellar cutículas y fijar el tono."
    ],
    featuredImage: "assets/fotos-png/eco-plastia-blond-1l.png",
    featuredFallback: "assets/products/eco-plastia-blond.jpg",
    featuredMockup: {
      type: "bottle",
      primary: "#0EA5E9",
      secondary: "#7C3AED",
      cap: "#1E1B4B",
      labelBg: "#F3F4FF",
      labelText: "#1E1B4B",
      brand: "LR",
      title: "ECO BLOND",
      subtitle: "EFECTO MATIZ · 1L",
      accent: "#7C3AED"
    },
    kitsFilterKey: "rubios-matiz"
  },
  {
    id: "luxurio",
    number: "03",
    name: "Línea Luxurio",
    shortName: "Luxurio",
    layout: "bento-2-light",
    tagline: "Textura en gel, nutrición botánica y brillo espejo duradero",
    heroHeadline: "Tecnología en gel y activos orgánicos para un liso radiante.",
    heroDesc:
      "Un sistema completo con textura ligera de máxima absorción, mascarilla reconstructora con miel, coco y linaza, y escudo térmico SOS para el día a día.",
    badge: "Fórmula en Gel + Botánicos",
    theme: {
      primary: "#65A30D",
      secondary: "#10B981",
      tertiary: "#EAB308",
      bg: "#F4FBF6",
      surface: "#FFFFFF",
      ink: "#142912",
      muted: "#445B41",
      rgb: "101, 163, 13",
      secondaryRgb: "16, 185, 129",
      isDark: false,
      studioBg: "radial-gradient(ellipse at 50% 0%, rgba(16, 185, 129, 0.11) 0%, rgba(234, 179, 8, 0.08) 45%, transparent 72%), linear-gradient(180deg, #F5FBF6 0%, #EEF8F1 100%)",
      halo: "radial-gradient(circle, rgba(101, 163, 13, 0.22) 0%, rgba(234, 179, 8, 0.14) 50%, transparent 74%)"
    },
    generalProtocol: [
      "Limpiar profundamente con Shampoo Hidratante Luxurio sin resecar la fibra.",
      "Aplicar Keratina Luxy Gel distribuyendo con peine fino gracias a su textura uniforme.",
      "Dejar actuar, secar y sellar térmicamente con precisión.",
      "Reconstruir y sellar el brillo espejo con Mascarilla Capilar Luxurio.",
      "Proteger diariamente antes del secador o plancha con Termoprotector SOS."
    ],
    featuredImage: "assets/fotos-png/keratina-luxy-gel.png",
    featuredFallback: "assets/products/keratina-luxy-gel.jpg",
    featuredMockup: {
      type: "bottle",
      primary: "#65A30D",
      secondary: "#10B981",
      cap: "#142912",
      labelBg: "#142912",
      labelText: "#F2FBF5",
      brand: "LUXURIO",
      title: "LUXY GEL",
      subtitle: "PASO 2 · 1L",
      accent: "#EAB308"
    },
    kitsFilterKey: "alisado-completo"
  },
  {
    id: "laxl-sin-formol",
    number: "04",
    name: "LAXL Profesional (Sin Formol)",
    shortName: "LAXL Sin Formol",
    layout: "pro-dark-bento",
    tagline: "Alisado con ácido glioxílico, libre de formol y sin sal",
    heroHeadline: "Disciplina, salud capilar y confort profesional sin formol.",
    heroDesc:
      "Línea profesional formulada con ácido glioxílico, aloe vera, pantenol y colágeno. Alisa y repolariza sin vapores irritantes, cuidando tanto al estilista como a la clienta.",
    badge: "0% Formol · Ácido Glioxílico",
    theme: {
      primary: "#0284C7",
      secondary: "#38BDF8",
      bg: "#0B1120",
      surface: "#121A2E",
      ink: "#F8FAFC",
      muted: "#94A3B8",
      rgb: "2, 132, 199",
      secondaryRgb: "56, 189, 248",
      isDark: true,
      studioBg: "radial-gradient(ellipse at 50% 0%, rgba(2, 132, 199, 0.22) 0%, rgba(15, 23, 42, 0.6) 52%, #070B14 100%)",
      halo: "radial-gradient(circle, rgba(2, 132, 199, 0.34) 0%, rgba(56, 189, 248, 0.14) 50%, transparent 72%)"
    },
    generalProtocol: [
      "Lavar con Shampoo Sin Sal LAXL con aloe vera para limpiar suavemente.",
      "Aplicar Keratina Sin Formol LAXL respetando 1 cm de cuero cabelludo.",
      "Dejar actuar según diagnóstico, secar y sellar con plancha profesional.",
      "Reconstruir y activar el brillo con el Repolarizador LAXL sin formol."
    ],
    featuredImage: "assets/fotos-png/keratina-sin-formol-laxl.png",
    featuredFallback: "assets/products/repolarizador-laxl.jpg",
    featuredMockup: {
      type: "bottle",
      primary: "#0F172A",
      secondary: "#0284C7",
      cap: "#0284C7",
      labelBg: "#F8FAFC",
      labelText: "#0F172A",
      brand: "LAXL",
      title: "SIN FORMOL",
      subtitle: "ÁCIDO GLIOXÍLICO · 1L",
      accent: "#0284C7"
    },
    kitsFilterKey: "postcuidado"
  },
  {
    id: "laxl-cristal-botox",
    number: "05",
    name: "LAXL Cristal & Botox",
    shortName: "Cristal & Botox",
    layout: "bento-2-dark",
    tagline: "Brillo espejo extremo y rejuvenecimiento intensivo con argán",
    heroHeadline: "Sedosidad de impacto y restauración térmica de salón.",
    heroDesc:
      "Dos potencias para estilistas exigentes: Cristal Keratina para un liso con acabado espejo extremo y Botox Alisante con argán que rejuvenece, controla frizz y reduce volumen.",
    badge: "Brillo Espejo & Botox",
    theme: {
      primary: "#DC2626",
      secondary: "#F87171",
      bg: "#090A0E",
      surface: "#12141B",
      ink: "#F9FAFB",
      muted: "#A1A1AA",
      rgb: "220, 38, 38",
      secondaryRgb: "248, 113, 113",
      isDark: true,
      studioBg: "radial-gradient(ellipse at 50% 0%, rgba(220, 38, 38, 0.2) 0%, rgba(17, 24, 39, 0.5) 55%, #07080B 100%)",
      halo: "radial-gradient(circle, rgba(220, 38, 38, 0.32) 0%, rgba(17, 24, 39, 0.12) 52%, transparent 74%)"
    },
    generalProtocol: [
      "Realizar diagnóstico de porosidad y lavar con shampoo limpiador o sin sal según técnica.",
      "Aplicar Cristal Keratina o Botox Alisante Capilar de medios a puntas y distribuir con peine fino.",
      "Respetar el tiempo de pose para permitir la penetración de lípidos y argán.",
      "Secar con cepillo y cauterizar con plancha profesional para activar el brillo espejo."
    ],
    featuredImage: "assets/fotos-png/cristal-keratina.png",
    featuredFallback: "assets/products/cristal-keratina.jpg",
    featuredMockup: {
      type: "bottle",
      primary: "#111827",
      secondary: "#DC2626",
      cap: "#DC2626",
      labelBg: "#111827",
      labelText: "#FFFFFF",
      brand: "LAXL",
      title: "CRISTAL",
      subtitle: "KERATINA & BOTOX",
      accent: "#DC2626"
    },
    kitsFilterKey: "alisado-completo"
  },
  {
    id: "keratina-argan",
    number: "06",
    name: "Keratina de Argán",
    shortName: "Keratina Argán",
    layout: "full-dark",
    tagline: "Colágeno + oro líquido de argán con efecto Brillo de Oro",
    heroHeadline: "Nutrición dorada que alisa, fortalece e ilumina cada hebra.",
    heroDesc:
      "Keratina orgánica enriquecida con aceite de argán y colágeno hidrolizado. Devuelve elasticidad, suavidad aterciopelada y un resplandor dorado inconfundible.",
    badge: "Efecto Brillo de Oro",
    theme: {
      primary: "#D97706",
      secondary: "#FBBF24",
      bg: "#090704",
      surface: "#15110A",
      ink: "#FFFBEB",
      muted: "#C4B59A",
      rgb: "217, 119, 6",
      secondaryRgb: "251, 191, 36",
      isDark: true,
      studioBg: "radial-gradient(ellipse at 70% 45%, rgba(217, 119, 6, 0.28) 0%, rgba(120, 53, 15, 0.16) 45%, #070503 82%)",
      halo: "radial-gradient(circle, rgba(245, 158, 11, 0.34) 0%, rgba(217, 119, 6, 0.14) 50%, transparent 74%)"
    },
    generalProtocol: [
      "Preparar la hebra con Shampoo Anti-Residuos enriquecido con colágeno y argán.",
      "Secar al 80% y aplicar Keratina de Argán por cuadrantes finos.",
      "Dejar actuar 40 a 50 minutos para nutrir el córtex capilar.",
      "Brushing completo y sellado con plancha para despertar el efecto Brillo de Oro."
    ],
    featuredImage: "assets/fotos-png/keratina-argan.png",
    featuredFallback: "assets/products/keratina-argan.jpg",
    featuredMockup: {
      type: "bottle",
      primary: "#111827",
      secondary: "#D97706",
      cap: "#D97706",
      labelBg: "#111827",
      labelText: "#FEF3C7",
      brand: "LR",
      title: "ARGÁN GOLD",
      subtitle: "KERATINA ORGÁNICA · 1L",
      accent: "#F59E0B"
    },
    kitsFilterKey: "alisado-completo"
  },
  {
    id: "tratamientos-express",
    number: "07",
    name: "Tratamientos Express & Selladores",
    shortName: "Express & Selladores",
    layout: "bento-2-light",
    tagline: "Rescate inmediato de puntas, sellado de seda y cirugía capilar en ampolla",
    heroHeadline: "Dosis concentradas de reparación instantánea y acabado sedoso.",
    heroDesc:
      "Soluciones focalizadas de rápida acción para cabellos quebradizos, secos o con puntas abiertas: Elixir Magic de argán y seda, y Ampolla de Botox Cirugía Capilar.",
    badge: "Rescate & Sellado Express",
    theme: {
      primary: "#EA580C",
      secondary: "#15803D",
      bg: "#FFF9F4",
      surface: "#FFFFFF",
      ink: "#23140A",
      muted: "#6B4E3D",
      rgb: "234, 88, 12",
      secondaryRgb: "21, 128, 61",
      isDark: false,
      studioBg: "radial-gradient(ellipse at 20% 20%, rgba(234, 88, 12, 0.11) 0%, rgba(21, 128, 61, 0.08) 55%, transparent 80%), linear-gradient(180deg, #FFF9F4 0%, #FFF3E8 100%)",
      halo: "radial-gradient(circle, rgba(234, 88, 12, 0.22) 0%, rgba(21, 128, 61, 0.14) 50%, transparent 74%)"
    },
    generalProtocol: [
      "Para uso diario: aplicar 2 a 3 gotas de Elixir Magic de medios a puntas sobre cabello húmedo o seco.",
      "Para rescate intensivo: aplicar la Ampolla de Botox Cirugía Capilar sobre cabello limpio y húmedo.",
      "Masajear suavemente para activar la penetración y dejar actuar de 10 a 15 minutos con gorro térmico.",
      "Enjuagar (en el caso de la ampolla) o finalizar con brushing para un sellado inmediato."
    ],
    featuredImage: "assets/fotos-png/elixir-magic.png",
    featuredFallback: "assets/products/elixir-magic.jpg",
    featuredMockup: {
      type: "elixir",
      primary: "#EA580C",
      secondary: "#15803D",
      cap: "#111827",
      labelBg: "#111827",
      labelText: "#FFF7ED",
      brand: "ELIXIR",
      title: "MAGIC",
      subtitle: "SEDA & ARGÁN · 70ML",
      accent: "#F97316"
    },
    kitsFilterKey: "postcuidado"
  },
  {
    id: "divina-princess",
    number: "08",
    name: "Divina Princess (Especial Niñas)",
    shortName: "Divina Princess",
    layout: "bento-2-light",
    tagline: "Fórmulas suaves con extracto de semilla de uva pensadas para niñas",
    heroHeadline: "Cuidado delicado, control de frizz y suavidad para la hebra infantil.",
    heroDesc:
      "Desarrollada especialmente para el cabello delicado de las niñas. Fórmulas sutiles con antioxidantes de semilla de uva que desenredan, disciplinan e hidratan con total suavidad.",
    badge: "Especial Infantil · Semilla de Uva",
    theme: {
      primary: "#DB2777",
      secondary: "#F472B6",
      tertiary: "#E11D48",
      bg: "#FFF4F8",
      surface: "#FFFFFF",
      ink: "#3B0A23",
      muted: "#7D4361",
      rgb: "219, 39, 119",
      secondaryRgb: "244, 114, 182",
      isDark: false,
      studioBg: "radial-gradient(ellipse at 50% 0%, rgba(244, 114, 182, 0.18) 0%, rgba(219, 39, 119, 0.08) 50%, transparent 78%), linear-gradient(180deg, #FFF5F9 0%, #FCEBF3 100%)",
      halo: "radial-gradient(circle, rgba(219, 39, 119, 0.22) 0%, rgba(244, 114, 182, 0.16) 50%, transparent 74%)"
    },
    generalProtocol: [
      "Lavar delicadamente con Shampoo Luxelixir Paso 1 sin irritar el cuero cabelludo.",
      "En protocolo alisante en gel: aplicar Divina Princess mecha por mecha manteniendo distancia prudente de raíz.",
      "Nutrir con My Love Hidratación Perfecta Paso 3 para un desenredo sin tirones.",
      "Sellar suavemente utilizando Protector Térmico SOS antes de cualquier herramienta de calor."
    ],
    featuredImage: "assets/fotos-png/kit-divas-princess-gel.png",
    featuredFallback: "assets/products/kit-divas-princess-gel.jpg",
    featuredMockup: {
      type: "bottle",
      primary: "#DB2777",
      secondary: "#F472B6",
      cap: "#FFFFFF",
      labelBg: "#FFF1F7",
      labelText: "#9D174D",
      brand: "LR KIDS",
      title: "DIVINA PRINCESS",
      subtitle: "SEMILLA DE UVA · 500ML",
      accent: "#E11D48"
    },
    kitsFilterKey: "especial-ninas"
  },
  {
    id: "brasilena-especializada",
    number: "09",
    name: "Línea Brasileña Especializada",
    shortName: "Línea Brasileña",
    layout: "bento-2-brazil",
    tagline: "Cera Fría Marroquí, Células Madres, Chocolate y Cirugía Plástica",
    heroHeadline: "Cuatro rituales brasileños de alto impacto para salón.",
    heroDesc:
      "Tratamientos profesionales de reestructuración, revitalización y alisado progresivo sobre bases de alto rendimiento: selecciona el ritual exacto para cada diagnóstico.",
    badge: "Edición Salón Brasileño",
    theme: {
      primary: "#9333EA",
      secondary: "#C026D3",
      bg: "#09090D",
      surface: "#12121A",
      ink: "#F8FAFC",
      muted: "#A1A1B5",
      rgb: "147, 51, 234",
      secondaryRgb: "192, 38, 211",
      isDark: true,
      studioBg: "radial-gradient(ellipse at 50% 0%, rgba(147, 51, 234, 0.22) 0%, rgba(192, 38, 211, 0.1) 45%, #09090D 82%)",
      halo: "radial-gradient(circle, rgba(147, 51, 234, 0.34) 0%, rgba(192, 38, 211, 0.16) 50%, transparent 74%)"
    },
    subThemes: {
      marroqui: { primary: "#9333EA", secondary: "#C084FC", rgb: "147, 51, 234", label: "Cera Fría Marroquí", kitId: "kit-cera-fria-marroqui" },
      celulas: { primary: "#65A30D", secondary: "#A3E635", rgb: "101, 163, 13", label: "Células Madres", kitId: "kit-celulas-madres" },
      chocolate: { primary: "#78350F", secondary: "#D97706", rgb: "180, 95, 26", label: "Keratina de Chocolate", kitId: "kit-keratina-chocolate" },
      cirugia: { primary: "#C026D3", secondary: "#F472B6", rgb: "192, 38, 211", label: "Cirugía Plástica Capilar", kitId: "kit-cirugia-plastica" }
    },
    generalProtocol: [
      "Lavar el cabello con el Shampoo Pre-Tratamiento del kit para abrir cutículas y remover residuos.",
      "Secar al 80% y dividir en cuatro cuadrantes ordenados.",
      "Aplicar el activo brasileño correspondiente respetando 1 cm desde el cuero cabelludo.",
      "Dejar actuar entre 30 y 45 minutos, secar completamente con cepillo y sellar con plancha en mechas finas."
    ],
    featuredImage: "assets/fotos-png/kit-cera-fria-marroqui.png",
    featuredFallback: "assets/products/kit-cera-fria-marroqui.jpg",
    featuredMockup: {
      type: "kit2",
      colors: ["#9333EA", "#181826"],
      labels: ["CERA FRÍA 1L", "SHAMPOO 1L"],
      accent: "#9333EA"
    },
    kitsFilterKey: "linea-brasilena"
  }
];

/* --------------------------------------------------------------------------
   2. PRODUCTOS INDIVIDUALES POR LÍNEA (14 PRODUCTOS)
   -------------------------------------------------------------------------- */
const PRODUCTS = [
  // SECCIÓN 1 — ECOPLASTIA NATURAL
  {
    id: "ecoplastia-natural-1l",
    kind: "product",
    lineId: "ecoplastia-natural",
    name: "Ecoplastia Natural – 1 Litro",
    size: "1 Litro",
    subtitle: "Alisante profesional para cabellos naturales, afro y resistentes",
    image: "assets/fotos-png/ecoplastia-natural-1l.png",
    fallbackImage: "assets/products/ecoplastia-natural-1l.jpg",
    mockup: {
      type: "bottle",
      primary: "#1D4ED8",
      secondary: "#C8A96A",
      cap: "#0F172A",
      labelBg: "#0F172A",
      labelText: "#F4F7FC",
      brand: "LR",
      title: "ECO PLASTIA",
      subtitle: "02 NATURAL · 1L",
      accent: "#C8A96A"
    },
    purpose:
      "Alisante especializado diseñado para dominar y transformar cabellos naturales, afro y de alta resistencia. Aporta un acabado liso duradero, controlado, sedoso y con un brillo elegante.",
    benefits: [
      "Alisado efectivo y uniforme incluso en cabellos afro o muy resistentes.",
      "Reduce volumen extremo y elimina el encrespamiento desde la primera sesión.",
      "Aporta suavidad al tacto, soltura natural y brillo luminoso.",
      "Alto rendimiento profesional por su presentación de 1 Litro."
    ],
    idealHair: "Cabellos naturales, gruesos, afro, crespos y resistentes.",
    actives: [
      "Complejo alisante orgánico Ecoplastia",
      "Agentes emolientes de sellado cuticular",
      "Acondicionadores de brillo y control de frizz"
    ],
    steps: [
      "Lavar el cabello 2 veces con Shampoo Antiresiduos Paso 01 para abrir la cutícula.",
      "Retirar el exceso de humedad con toalla o secador hasta dejar un 80% seco.",
      "Aplicar Ecoplastia Natural mecha por mecha respetando 1 cm desde la raíz.",
      "Dejar actuar entre 45 y 60 minutos según la resistencia de la fibra.",
      "Secar completamente al 100% con secador y cepillo.",
      "Sellar en mechones finos con plancha profesional (10 a 15 pasadas por mecha según diagnóstico)."
    ],
    stylistTips: [
      "Realiza siempre prueba de mechón para definir el tiempo de exposición y temperatura de plancha.",
      "Mantén los mechones transparentes al planchar: la precisión térmica define el acabado espejo.",
      "Recomienda a la clienta mantenimiento con shampoo sin sal para maximizar los meses de duración."
    ]
  },

  // SECCIÓN 2 — ECO PLASTIA BLOND
  {
    id: "eco-plastia-blond-1l",
    kind: "product",
    lineId: "ecoplastia-blond",
    name: "Eco Plastia Blond – 1 Litro",
    size: "1 Litro",
    subtitle: "Alisante orgánico con efecto matiz para rubios y decolorados",
    image: "assets/fotos-png/eco-plastia-blond-1l.png",
    fallbackImage: "assets/products/eco-plastia-blond.jpg",
    mockup: {
      type: "bottle",
      primary: "#0EA5E9",
      secondary: "#7C3AED",
      cap: "#1E1B4B",
      labelBg: "#F3F4FF",
      labelText: "#1E1B4B",
      brand: "LR",
      title: "ECO BLOND",
      subtitle: "EFECTO MATIZ · 1L",
      accent: "#7C3AED"
    },
    purpose:
      "Alisante orgánico profesional especialmente formulado para cabellos teñidos, rubios y decolorados. Su efecto matiz ayuda a conservar y realzar el tono frío mientras alisa y aporta brillo espejo.",
    benefits: [
      "Efecto matizador integrado que previene tonos amarillentos o anaranjados durante el alisado.",
      "Alisa y disciplina fibras procesadas cuidando su elasticidad.",
      "Aporta suavidad sedosa y brillo saludable en mechas y balayage.",
      "Presentación profesional de 1 Litro para múltiples servicios de salón."
    ],
    idealHair: "Cabellos rubios, platinados, con mechas, balayage, teñidos o decolorados.",
    actives: [
      "Activos alisantes orgánicos suaves",
      "Pigmentos matizadores equilibrantes",
      "Emolientes protectores para fibra decolorada"
    ],
    steps: [
      "Lavar suavemente con Shampoo 01 Blond para limpiar sin resecar el cabello decolorado.",
      "Retirar la humedad al 80% con secador en temperatura tibia.",
      "Aplicar Eco Plastia Blond mecha a mecha respetando 1 cm de la raíz y peinar uniformemente.",
      "Dejar actuar de 30 a 45 minutos vigilando el tono en cabellos muy porosos o platinados.",
      "Enjuagar ligeramente si se desea controlar la intensidad del matiz y secar al 100%.",
      "Planchar en mechas finas a temperatura controlada (180°C – 200°C) para proteger el color."
    ],
    stylistTips: [
      "Nunca excedas 200°C en cabellos decolorados para evitar barrido de pigmento o sensibilidad.",
      "Acompaña el servicio con Extreme Repair Blonde para reponer lípidos y sellar el brillo.",
      "Ideal para clientas que desean alisar su balayage sin perder la pureza del rubio."
    ]
  },

  // SECCIÓN 3 — LÍNEA LUXURIO
  {
    id: "keratina-luxy-gel",
    kind: "product",
    lineId: "luxurio",
    name: "Keratina Luxy Gel – 1 Litro",
    size: "1 Litro · Paso 2",
    subtitle: "Alisante profesional con exclusiva textura en gel",
    image: "assets/fotos-png/keratina-luxy-gel.png",
    fallbackImage: "assets/products/keratina-luxy-gel.jpg",
    mockup: {
      type: "bottle",
      primary: "#65A30D",
      secondary: "#10B981",
      cap: "#142912",
      labelBg: "#142912",
      labelText: "#F2FBF5",
      brand: "LUXURIO",
      title: "LUXY GEL",
      subtitle: "PASO 2 · 1L",
      accent: "#EAB308"
    },
    purpose:
      "Alisante profesional cuya exclusiva textura en gel facilita la aplicación uniforme, evita el desperdicio de producto y optimiza la absorción en la fibra capilar para lograr un liso brillante y sedoso.",
    benefits: [
      "Textura en gel ligera que se desliza y distribuye uniformemente mecha por mecha.",
      "Favorece una absorción más rápida y homogénea en la fibra capilar.",
      "Acabado 100% liso, uniforme y con hermoso efecto de brillo.",
      "Menor saturación al peinar y secar durante el trabajo en salón."
    ],
    idealHair: "Todo tipo de cabello que busca alisado uniforme, ligereza y brillo intenso.",
    actives: [
      "Base alisante profesional en matriz gelificada",
      "Polímeros de alineación cuticular",
      "Agentes acondicionadores de brillo uniforme"
    ],
    steps: [
      "Lavar el cabello con Shampoo Hidratante Luxurio Paso 1 y retirar el exceso de agua.",
      "Secar al 80% y dividir el cabello en secciones limpias.",
      "Aplicar Keratina Luxy Gel Paso 2 con brocha y peine fino, respetando 1 cm de raíz.",
      "Dejar actuar de 40 a 50 minutos según el tipo de hebra.",
      "Secar completamente con secador y sellar con plancha profesional en mechones finos.",
      "Finalizar con Mascarilla Luxurio Paso 3 para sellar el brillo espejo."
    ],
    stylistTips: [
      "Gracias a su textura en gel necesitas menos cantidad por mecha: no satures en exceso.",
      "Peinar bien después de aplicar garantiza que el gel envuelva cada hebra sin apelmazar."
    ]
  },
  {
    id: "shampoo-hidratante-luxurio",
    kind: "product",
    lineId: "luxurio",
    name: "Shampoo Hidratante Luxurio – 1 Litro",
    size: "1 Litro · Paso 1",
    subtitle: "Limpieza profunda + hidratación sin sensación de resequedad",
    image: "assets/fotos-png/shampoo-hidratante-luxurio.png",
    fallbackImage: "assets/products/shampoo-hidratante-luxurio.jpg",
    mockup: {
      type: "bottle",
      primary: "#10B981",
      secondary: "#65A30D",
      cap: "#142912",
      labelBg: "#FFFFFF",
      labelText: "#142912",
      brand: "LUXURIO",
      title: "SHAMPOO",
      subtitle: "HIDRATANTE · 1L",
      accent: "#65A30D"
    },
    purpose:
      "Shampoo hidratante profesional ideal para limpiar profundamente el cabello, eliminando impurezas y residuos acumulados mientras conserva la suavidad, manejabilidad y salud de la fibra.",
    benefits: [
      "Limpieza profunda efectiva que respeta la hidratación natural de la hebra.",
      "Elimina residuos e impurezas sin dejar sensación áspera o reseca.",
      "Deja el cabello suave, manejable y con apariencia visiblemente saludable.",
      "Versátil para preparación y rutina de mantenimiento post-alisado."
    ],
    idealHair: "Todo tipo de cabello, especialmente cabellos alisados o con tendencia a resequedad.",
    actives: [
      "Tensioactivos suaves de limpieza equilibrada",
      "Complejo hidratante acondicionador",
      "Agentes suavizantes de cutícula"
    ],
    steps: [
      "Humedecer abundantemente el cabello con agua tibia o fresca.",
      "Aplicar una porción adecuada en el cuero cabelludo y masajear con las yemas de los dedos.",
      "Deslizar la espuma suavemente hacia medios y puntas sin frotar agresivamente.",
      "Enjuagar con abundante agua y repetir si se busca mayor limpieza.",
      "Continuar con la Mascarilla Capilar Luxurio para potenciar la hidratación."
    ],
    stylistTips: [
      "Usa agua tibia o fría al enjuagar para conservar la cutícula cerrada y el brillo intacto.",
      "Excelente base para mantener los resultados de Keratina Luxy Gel por más tiempo."
    ]
  },
  {
    id: "mascarilla-luxurio",
    kind: "product",
    lineId: "luxurio",
    name: "Mascarilla Capilar Luxurio – 500 ml",
    size: "500 ml · Paso 3",
    subtitle: "Reconstrucción intensiva con efecto brillo espejo y activos orgánicos",
    image: "assets/fotos-png/mascarilla-luxurio.png",
    fallbackImage: "assets/products/mascarilla-luxurio.jpg",
    mockup: {
      type: "jar",
      primary: "#65A30D",
      secondary: "#EAB308",
      cap: "#142912",
      labelBg: "#142912",
      labelText: "#F2FBF5",
      brand: "LUXURIO",
      title: "MASCARILLA",
      subtitle: "BRILLO ESPEJO · 500ML",
      accent: "#EAB308"
    },
    purpose:
      "Mascarilla de reconstrucción intensiva que repara, hidrata profundamente y prolonga la duración del alisado en cada aplicación, reduciendo el frizz y aportando un deslumbrante efecto brillo espejo.",
    benefits: [
      "Hidratación profunda y reconstrucción intensiva de la fibra capilar.",
      "Efecto brillo espejo inmediato y suavidad sedosa.",
      "Prolonga notablemente la duración de cualquier alisado profesional.",
      "Controla el frizz y nutre desde el interior sin aportar pesadez."
    ],
    idealHair: "Cabellos alisados, secos, sensibilizados, con frizz o falta de brillo.",
    actives: [
      "Extracto de Linaza",
      "Elastina",
      "Aceite de Coco Orgánico",
      "Aceite de Oliva Orgánico",
      "Miel Orgánica",
      "Vitamina E y Extracto de Aloe Vera"
    ],
    steps: [
      "Después de lavar con Shampoo Hidratante Luxurio, retirar el exceso de agua con toalla.",
      "Aplicar la Mascarilla Luxurio de medios a puntas masajeando mecha por mecha.",
      "Peinar con peine de dientes anchos para una distribución homogénea.",
      "Dejar actuar de 10 a 15 minutos (puedes usar gorro térmico para intensificar la nutrición).",
      "Enjuagar completamente con agua fresca y finalizar con Termoprotector SOS."
    ],
    stylistTips: [
      "Aplícala 1 a 2 veces por semana en casa como ritual de mantenimiento post-keratina.",
      "En salón, es el Paso 3 perfecto para sellar la cutícula justo después del alisado."
    ]
  },
  {
    id: "termoprotector-sos",
    kind: "product",
    lineId: "luxurio",
    name: "Termoprotector SOS – 250 ml",
    size: "250 ml · Uso Diario",
    subtitle: "Escudo térmico diario contra secadores y planchas",
    image: "assets/fotos-png/termoprotector-sos.png",
    fallbackImage: "assets/products/termoprotector-sos.jpg",
    mockup: {
      type: "bottle",
      primary: "#EAB308",
      secondary: "#65A30D",
      cap: "#142912",
      labelBg: "#142912",
      labelText: "#FEFCE8",
      brand: "LUXURIO",
      title: "SOS THERMAL",
      subtitle: "PROTECTOR · 250ML",
      accent: "#EAB308"
    },
    purpose:
      "Protección térmica y cuidado diario diseñado para resguardar la fibra capilar del calor de secadores, planchas y tenazas, manteniendo el cabello suave, brillante y saludable sin apelmazar.",
    benefits: [
      "Crea una barrera protectora contra altas temperaturas de herramientas térmicas.",
      "Previene la deshidratación, puntas abiertas y pérdida prematura del alisado.",
      "Facilita el brushing y el deslizamiento de la plancha.",
      "Fórmula ligera de uso diario sin alcohol ni parabenos."
    ],
    idealHair: "Todo tipo de cabello expuesto al secador, plancha, sol o humedad ambiental.",
    actives: [
      "Polímeros termoprotectores de sellado inteligente",
      "Agentes acondicionadores antihumedad",
      "Fórmula sin alcohol y sin parabenos"
    ],
    steps: [
      "Con el cabello limpio y húmedo (o seco antes de retocar con plancha), agitar suavemente.",
      "Atomizar a unos 15–20 cm de distancia de medios a puntas.",
      "Peinar para distribuir el velo protector de manera uniforme en toda la melena.",
      "Proceder con el secador o la plancha profesional con total tranquilidad."
    ],
    stylistTips: [
      "Es un paso infaltable antes de cada secado en casa: protege la cutícula sellada por la keratina.",
      "También ayuda a controlar el frizz causado por la humedad ambiental."
    ]
  },

  // SECCIÓN 4 — LAXL PROFESIONAL (SIN FORMOL)
  {
    id: "keratina-sin-formol-laxl",
    kind: "product",
    lineId: "laxl-sin-formol",
    name: "Keratina Sin Formol LAXL – 1 Litro",
    size: "1 Litro",
    subtitle: "Alisado profesional con ácido glioxílico libre de formol",
    image: "assets/fotos-png/keratina-sin-formol-laxl.png",
    mockup: {
      type: "bottle",
      primary: "#0F172A",
      secondary: "#0284C7",
      cap: "#0284C7",
      labelBg: "#F8FAFC",
      labelText: "#0F172A",
      brand: "LAXL",
      title: "SIN FORMOL",
      subtitle: "ÁCIDO GLIOXÍLICO · 1L",
      accent: "#0284C7"
    },
    purpose:
      "Fórmula profesional libre de formol potenciada con ácido glioxílico como activo principal para alisar, disciplinar y aportar un brillo espejo duradero con máximo confort durante la aplicación.",
    benefits: [
      "100% libre de formol: aplicación cómoda sin vapores fuertes ni ardor.",
      "Alisado progresivo y disciplinado con movimiento natural.",
      "Aporta brillo intenso y suavidad desde la raíz hasta las puntas.",
      "Ideal para estilistas que priorizan salud ocupacional y fórmulas orgánicas."
    ],
    idealHair: "Todo tipo de cabello, especialmente clientas que prefieren tratamientos sin formol o con sensibilidad.",
    actives: [
      "Ácido Glioxílico de grado profesional",
      "Complejo de aminoácidos disciplinantes",
      "Agentes selladores de brillo"
    ],
    steps: [
      "Lavar el cabello con Shampoo Sin Sal LAXL para preparar la hebra.",
      "Secar en un 80% y dividir el cabello en cuatro cuadrantes.",
      "Aplicar Keratina Sin Formol LAXL mecha a mecha respetando 1 cm desde la raíz.",
      "Dejar actuar entre 40 y 60 minutos según la onda y grosor del cabello.",
      "Retirar el exceso si se requiere, secar al 100% y planchar en mechones finos.",
      "Finalizar con el Repolarizador Activador de Brillo LAXL."
    ],
    stylistTips: [
      "El ácido glioxílico se activa con el calor: asegura un planchado uniforme y controlado.",
      "Recomendable hacer prueba de color en cabellos teñidos oscuros para ajustar la temperatura."
    ]
  },
  {
    id: "shampoo-sin-sal-laxl",
    kind: "product",
    lineId: "laxl-sin-formol",
    name: "Shampoo Sin Sal LAXL – 1 Litro",
    size: "1 Litro",
    subtitle: "Enriquecido con aloe vera para uso pre y post alisado",
    image: "assets/fotos-png/shampoo-sin-sal-laxl.png",
    mockup: {
      type: "bottle",
      primary: "#0284C7",
      secondary: "#0F172A",
      cap: "#0F172A",
      labelBg: "#FFFFFF",
      labelText: "#0F172A",
      brand: "LAXL",
      title: "SHAMPOO",
      subtitle: "SIN SAL · ALOE VERA · 1L",
      accent: "#0284C7"
    },
    purpose:
      "Shampoo profesional sin sal enriquecido con aloe vera, formulado para limpiar con delicadeza antes y después de cualquier tratamiento de alisado sin barrer ni alterar sus resultados.",
    benefits: [
      "Libre de cloruro de sodio: prolonga la vida útil de keratinas, botox y cirugías capilares.",
      "Aloe vera calmante e hidratante para el cuero cabelludo y la fibra.",
      "Limpia con suavidad sin abrir bruscamente la cutícula sellada.",
      "Ideal tanto para mantenimiento diario en casa como para servicio en salón."
    ],
    idealHair: "Cabellos con alisado, keratina, botox, tintes o cueros cabelludos sensibles.",
    actives: [
      "Extracto de Aloe Vera",
      "Base limpiadora 0% sal",
      "Agentes humectantes suaves"
    ],
    steps: [
      "Aplicar sobre cabello bien mojado concentrando el masaje en el cuero cabelludo.",
      "Emulsionar suavemente y deslizar hacia los largos sin enredar.",
      "Enjuagar completamente con abundante agua tibia o fría.",
      "Repetir solo si es necesario y continuar con el Repolarizador LAXL."
    ],
    stylistTips: [
      "Indícale a cada clienta que el shampoo sin sal es la regla de oro para que su alisado dure meses."
    ]
  },
  {
    id: "repolarizador-laxl",
    kind: "product",
    lineId: "laxl-sin-formol",
    name: "Repolarizador Activador de Brillo LAXL – 500 ml",
    size: "500 ml",
    subtitle: "Tratamiento sin formol con pantenol, vitamina E, colágeno y seda",
    image: "assets/fotos-png/repolarizador-laxl.png",
    fallbackImage: "assets/products/repolarizador-laxl.jpg",
    mockup: {
      type: "jar",
      primary: "#0284C7",
      secondary: "#38BDF8",
      cap: "#0F172A",
      labelBg: "#FFFFFF",
      labelText: "#0F172A",
      brand: "LAXL",
      title: "REPOLARIZADOR",
      subtitle: "BRILLO SEDA · 500ML",
      accent: "#0284C7"
    },
    purpose:
      "Tratamiento capilar profesional sin formol diseñado para hidratar, nutrir y reconstruir intensivamente la fibra capilar, devolviendo suavidad, elasticidad y efecto brillo espejo a cabellos secos, opacos o sensibilizados.",
    benefits: [
      "Hidratación profunda y reconstrucción para cabellos maltratados u opacos.",
      "Activa un efecto brillo espejo inmediato y mejora la textura de la hebra.",
      "Fórmula libre de formol segura para uso frecuente en salón y en casa.",
      "Sella puntas y recupera la apariencia saludable tras procesos químicos o térmicos."
    ],
    idealHair: "Cabellos secos, opacos, sensibilizados, decolorados o con alisado que necesitan vitalidad.",
    actives: [
      "Pantenol (Pro-Vitamina B5)",
      "Vitamina E antioxidante",
      "Colágeno hidrolizado",
      "Extracto de Brillo de Seda"
    ],
    steps: [
      "Lavar con Shampoo Sin Sal LAXL y retirar el exceso de agua con una toalla.",
      "Aplicar el Repolarizador LAXL de medios a puntas cubriendo bien cada sección.",
      "Masajear suavemente para favorecer la absorción de colágeno y pantenol.",
      "Dejar actuar de 15 a 20 minutos (opcional: aplicar calor suave con gorro térmico).",
      "Enjuagar completamente con agua fresca y peinar como de costumbre."
    ],
    stylistTips: [
      "También puede utilizarse en rituales de repolarización en frío o con plancha ultrasónica infrarroja.",
      "Es el complemento estrella de los kits LAXL y Ecoplastia."
    ]
  },

  // SECCIÓN 5 — LAXL CRISTAL & BOTOX
  {
    id: "cristal-keratina-1l",
    kind: "product",
    lineId: "laxl-cristal-botox",
    name: "Cristal Keratina – 1 Litro",
    size: "1 Litro",
    subtitle: "Keratina profesional con efecto brillo espejo y sedosidad extrema",
    image: "assets/fotos-png/cristal-keratina.png",
    fallbackImage: "assets/products/cristal-keratina.jpg",
    mockup: {
      type: "bottle",
      primary: "#111827",
      secondary: "#DC2626",
      cap: "#DC2626",
      labelBg: "#111827",
      labelText: "#FFFFFF",
      brand: "LAXL",
      title: "CRISTAL",
      subtitle: "KERATINA BRILLO ESPEJO · 1L",
      accent: "#DC2626"
    },
    purpose:
      "Keratina de alto impacto creada para estilistas que buscan un alisado potente con acabado cristalino, efecto brillo espejo y una sedosidad extrema desde la primera aplicación.",
    benefits: [
      "Acabado brillo espejo de alto impacto visual.",
      "Sedosidad extrema y control superior del frizz incluso en cabellos rebeldes o afro.",
      "Alineación duradera de la fibra capilar con caída fluida.",
      "Excelente rendimiento profesional en presentación de 1 Litro."
    ],
    idealHair: "Cabellos gruesos, rebeldes, afro, con frizz marcado o sin brillo.",
    actives: [
      "Keratina hidrolizada concentrada",
      "Complejo de brillo cristalino sellador",
      "Emolientes de sedosidad extrema"
    ],
    steps: [
      "Lavar el cabello 2 veces para dejar la hebra completamente limpia de residuos.",
      "Secar al 80% y aplicar Cristal Keratina mecha por mecha respetando 1 cm de raíz.",
      "Dejar actuar de 40 a 50 minutos según la estructura del cabello.",
      "Secar al 100% con secador y cepillo manteniendo tensión uniforme.",
      "Planchar en mechas muy delgadas hasta percibir el sellado cristalino y brillante."
    ],
    stylistTips: [
      "Para el efecto cristalino máximo, pule cada mecha lentamente con plancha de placas de titanio.",
      "Combínala en kit con Shampoo Sin Sal y Repolarizador LAXL para un servicio integral."
    ]
  },
  {
    id: "botox-alisante-500",
    kind: "product",
    lineId: "laxl-cristal-botox",
    name: "Botox Alisante Capilar – 500 ml",
    size: "500 ml",
    subtitle: "Tratamiento con argán rejuvenecedor, restaurador y antifrizz",
    image: "assets/fotos-png/botox-alisante.png",
    fallbackImage: "assets/products/botox-alisante.jpg",
    mockup: {
      type: "jar",
      primary: "#111827",
      secondary: "#DC2626",
      cap: "#DC2626",
      labelBg: "#111827",
      labelText: "#FEF2F2",
      brand: "LAXL",
      title: "BOTOX",
      subtitle: "ALISANTE CON ARGÁN · 500ML",
      accent: "#EF4444"
    },
    purpose:
      "Tratamiento rejuvenecedor y restaurador enriquecido con aceite de argán para todo tipo de cabello. Rellena la fibra desgastada, reduce drásticamente el frizz y el volumen, y ofrece un efecto alisante de larga duración.",
    benefits: [
      "Rejuvenece y rellena la fibra capilar porosa o envejecida.",
      "Controla el volumen y elimina el frizz con efecto alisante prolongado.",
      "Devuelve peso saludable, suavidad y luminosidad sin acartonar.",
      "Apto para todo tipo de cabellos, incluidos los sensibilizados."
    ],
    idealHair: "Todo tipo de cabello con frizz, volumen descontrolado, porosidad o desgaste térmico.",
    actives: [
      "Aceite de Argán restaurador",
      "Complejo rejuvenecedor de masa capilar",
      "Agentes disciplinantes antifrizz"
    ],
    steps: [
      "Lavar el cabello y retirar el exceso de humedad con toalla.",
      "Aplicar Botox Alisante Capilar de forma uniforme respetando 1 cm de raíz.",
      "Dejar actuar entre 30 y 40 minutos para una restauración profunda.",
      "Retirar el exceso de producto si el cabello es fino, secar al 100% y planchar.",
      "Disfrutar de una melena rejuvenecida, suave y disciplinada."
    ],
    stylistTips: [
      "Excelente opción intermedia entre un alisado fuerte y una nutrición profunda: las clientas aman su tacto sedoso.",
      "Ideal como servicio de mantenimiento cada 2 meses entre alisados completos."
    ]
  },

  // SECCIÓN 6 — KERATINA DE ARGÁN
  {
    id: "keratina-argan-1l",
    kind: "product",
    lineId: "keratina-argan",
    name: "Keratina de Argán – 1 Litro",
    size: "1 Litro",
    subtitle: "Keratina orgánica con colágeno y efecto Brillo de Oro",
    image: "assets/fotos-png/keratina-argan.png",
    fallbackImage: "assets/products/keratina-argan.jpg",
    mockup: {
      type: "bottle",
      primary: "#111827",
      secondary: "#D97706",
      cap: "#D97706",
      labelBg: "#111827",
      labelText: "#FFFBEB",
      brand: "LR",
      title: "KERATINA ARGÁN",
      subtitle: "COLÁGENO · BRILLO DE ORO · 1L",
      accent: "#F59E0B"
    },
    purpose:
      "Keratina orgánica de lujo formulada con aceite de argán y colágeno hidrolizado. Alisa mientras nutre profundamente, dejando un acabado liso, suave, elástico y con un radiante efecto Brillo de Oro.",
    benefits: [
      "Efecto Brillo de Oro con luminosidad cálida y aspecto saludable.",
      "El colágeno aporta elasticidad y resistencia frente a la rotura.",
      "Nutrición intensa del aceite de argán que combate la sequedad.",
      "Acabado liso disciplinado y sedoso de larga duración."
    ],
    idealHair: "Cabellos secos, opacos, con frizz, ondulados o sensibilizados que buscan alisado con alta nutrición.",
    actives: [
      "Aceite de Argán nutritivo",
      "Colágeno hidrolizado",
      "Base de keratina orgánica alisante"
    ],
    steps: [
      "Lavar con Shampoo Anti-Residuos enriquecido con colágeno y argán.",
      "Secar el cabello al 80% y dividir en secciones ordenadas.",
      "Aplicar Keratina de Argán mecha a mecha evitando tocar el cuero cabelludo.",
      "Dejar actuar de 40 a 50 minutos para máxima absorción de nutrientes.",
      "Secar al 100% con brushing y sellar con plancha profesional en mechones finos."
    ],
    stylistTips: [
      "Perfecta para clientas cuyo cabello está reseco y temen perder suavidad al alisarse.",
      "Combínala con Elixir Magic en puntas al finalizar el sellado."
    ]
  },

  // SECCIÓN 7 — TRATAMIENTOS EXPRESS, AMPOLLAS Y SELLADORES
  {
    id: "elixir-magic",
    kind: "product",
    lineId: "tratamientos-express",
    name: "Elixir de Silicona y Aceite de Argán – 70 ml (Elixir Magic)",
    size: "70 ml",
    subtitle: "Modelante de puntas con aceite de seda y argán",
    image: "assets/fotos-png/elixir-magic.png",
    fallbackImage: "assets/products/elixir-magic.jpg",
    mockup: {
      type: "elixir",
      primary: "#EA580C",
      secondary: "#F59E0B",
      cap: "#111827",
      labelBg: "transparent",
      labelText: "#111827",
      brand: "ELIXIR",
      title: "MAGIC",
      subtitle: "SEDA & ARGÁN · 70ML",
      accent: "#EA580C"
    },
    purpose:
      "Sérum modelante y sellador de puntas formulado con aceite de seda y argán. Rico en vitaminas y ácidos grasos esenciales que reparan el daño superficial, reducen la sequedad, recuperan puntas abiertas y aportan brillo inmediato.",
    benefits: [
      "Sella y recupera visualmente puntas secas, abiertas o florecidas.",
      "Aporta brillo sedoso instantáneo sin engrasar ni apelmazar.",
      "Rico en vitaminas y ácidos grasos que suavizan y controlan el frizz.",
      "Toque final imprescindible después del brushing o la plancha."
    ],
    idealHair: "Todo tipo de cabello, especialmente puntas resecas, procesadas o con frizz.",
    actives: [
      "Aceite de Argán rico en ácidos grasos",
      "Aceite de Seda suavizante",
      "Siliconas livianas de sellado luminoso",
      "Complejo vitamínico antioxidante"
    ],
    steps: [
      "Colocar de 2 a 4 gotas en la palma de la mano según el largo y volumen del cabello.",
      "Frotar ambas palmas para templar y activar el sérum.",
      "Distribuir suavemente de medios a puntas sobre el cabello húmedo o seco.",
      "No enjuagar; peinar y disfrutar del brillo inmediato."
    ],
    stylistTips: [
      "Aplícalo siempre como toque final tras terminar cualquier alisado o cepillado en salón.",
      "Para cabello fino usa solo 1 o 2 gotas concentradas exclusivamente en las puntas."
    ]
  },
  {
    id: "ampolla-botox-cirugia",
    kind: "product",
    lineId: "tratamientos-express",
    name: "Ampolla de Botox Cirugía Capilar",
    size: "Dosis Concentrada Express",
    subtitle: "Reconstrucción intensiva antifrizz e hidratación profunda",
    image: "assets/fotos-png/ampolla-botox-cirugia.png",
    fallbackImage: "assets/products/ampolla-botox-cirugia.jpg",
    mockup: {
      type: "ampoule",
      primary: "#15803D",
      secondary: "#EA580C",
      cap: "#15803D",
      labelBg: "#FFF7ED",
      labelText: "#14532D",
      brand: "LR EXPRESS",
      title: "AMPOLLA BOTOX",
      subtitle: "CIRUGÍA CAPILAR",
      accent: "#EA580C"
    },
    purpose:
      "Shock concentrado de reconstrucción intensiva antifrizz e hidratación profunda diseñado para rescatar cabellos extremadamente maltratados, devolviendo fuerza a la fibra y reduciendo el aspecto quebradizo.",
    benefits: [
      "Rescate intensivo en pocos minutos para cabellos muy dañados o quebradizos.",
      "Hidratación profunda que restaura elasticidad y cuerpo.",
      "Fuerte acción antifrizz y sellado inmediato de la cutícula.",
      "Fortalece la hebra tras decoloraciones, tintes o exceso de calor."
    ],
    idealHair: "Cabellos extremadamente maltratados, quebradizos, porosos, decolorados o sobreprocesados.",
    actives: [
      "Concentrado reconstructor efecto Botox",
      "Activos de Cirugía Capilar hidratantes",
      "Complejo fortalecedor antifrizz"
    ],
    steps: [
      "Lavar el cabello con shampoo suave y retirar el exceso de agua con toalla.",
      "Aplicar el contenido de la ampolla (pura o emulsionada con unas gotas de agua tibia) de medios a puntas.",
      "Masajear suavemente cada mechón para activar el efecto térmico y la absorción.",
      "Dejar actuar entre 10 y 15 minutos con gorro térmico.",
      "Enjuagar con abundante agua fresca y finalizar con secado suave."
    ],
    stylistTips: [
      "Ofrécela como tratamiento express en lavacabezas para resultados visibles desde la primera cita.",
      "Ideal 7 días antes de un alisado si el cabello llega muy deshidratado."
    ]
  }
];

/* --------------------------------------------------------------------------
   3. TODOS LOS 20 KITS PROFESIONALES Y POSTCUIDADO (CERO PRECIOS)
   -------------------------------------------------------------------------- */
const KITS = [
  {
    id: "kit-ecoplastia-natacion",
    kind: "kit",
    number: 1,
    lineId: "ecoplastia-natural",
    categories: ["alisado-completo"],
    badge: "Alisado Completo · 3 Pasos",
    name: "Kit Completo Eco Plastia Natación",
    subtitle: "Sistema profesional de 1 Litro + Reparación Extrema",
    image: "assets/fotos-png/kit-ecoplastia-natacion.png",
    fallbackImage: "assets/products/kit-ecoplastia-natacion.jpg",
    mockup: {
      type: "kit3",
      colors: ["#0F172A", "#1D4ED8", "#C8A96A"],
      labels: ["01 SHAMPOO 1L", "02 ALISANTE 1L", "EXTREME 500ML"],
      accent: "#1D4ED8"
    },
    contents: [
      "1 Litro de Alisante 02 Ecoplastia Natural",
      "1 Litro de Shampoo 01 Antiresiduos",
      "500 ml de Extreme Repair LAXL"
    ],
    purpose:
      "Sistema integral de salón diseñado para lograr alisados de máxima resistencia y durabilidad, preparando la fibra en profundidad, alineándola con precisión y sellando con reconstrucción extrema.",
    benefits: [
      "Protocolo completo de 3 pasos listo para múltiples aplicaciones profesionales.",
      "Control total en cabellos naturales, afro y difíciles de disciplinar.",
      "Extreme Repair LAXL sella y nutre la fibra al finalizar para un brillo duradero."
    ],
    idealHair: "Cabellos naturales, gruesos, afro, resistentes o con frizz severo.",
    actives: [
      "Complejo alisante Ecoplastia Natural",
      "Limpiadores profundos de apertura cuticular",
      "Activos reparadores intensivos Extreme Repair LAXL"
    ],
    steps: [
      "Paso 1: Lavar 2 veces con Shampoo 01 Antiresiduos para preparar la cutícula.",
      "Paso 2: Secar al 80%, aplicar Alisante 02 respetando 1 cm de raíz, dejar actuar 45–60 min, secar al 100% y planchar.",
      "Paso 3: Aplicar Extreme Repair LAXL para sellar, nutrir y fijar el brillo final."
    ],
    stylistTips: [
      "Excelente opción de cabina para estilistas con alta demanda de alisados en cabellos resistentes."
    ]
  },
  {
    id: "kit-ecoplastia-300ml",
    kind: "kit",
    number: 2,
    lineId: "ecoplastia-natural",
    categories: ["alisado-completo"],
    badge: "Formato 300 ml · 3 Pasos",
    name: "Kit Eco Plástia Alisante 300 ml",
    subtitle: "Sistema práctico de 3 pasos para alisado natural",
    image: "assets/fotos-png/kit-ecoplastia-300ml.png",
    fallbackImage: "assets/products/kit-ecoplastia-300ml.jpg",
    mockup: {
      type: "kit3",
      colors: ["#F4F7FC", "#1D4ED8", "#C8A96A"],
      labels: ["SHAMPOO 01", "ECO 02 NAT", "NUTRITIVE"],
      accent: "#1D4ED8"
    },
    contents: [
      "300 ml de Shampoo 01 Pre-Tratamiento",
      "300 ml de Eco Plastia 02 Natural",
      "300 ml de Extreme Nutritive"
    ],
    purpose:
      "Presentación práctica de 300 ml con la misma potencia de la línea Ecoplastia Natural. Ideal para uso personal asesorado, viajes o pruebas profesionales de línea.",
    benefits: [
      "Ritual completo de 3 pasos en formato compacto y rendidor.",
      "Disciplina, alisa y nutre sin necesidad de formatos de litro.",
      "Incluye sellador Extreme Nutritive para un acabado suave y luminoso."
    ],
    idealHair: "Cabellos naturales, ondulados, gruesos o con frizz que buscan practicidad.",
    actives: [
      "Fórmula orgánica Ecoplastia Natural",
      "Agentes limpiadores preparadores",
      "Complejo nutritivo sellador"
    ],
    steps: [
      "Paso 1: Lavar con Shampoo 01 para remover residuos y abrir la fibra.",
      "Paso 2: Secar al 80%, aplicar Eco Plastia 02 Natural, dejar actuar 40–50 min, secar y planchar.",
      "Paso 3: Finalizar con Extreme Nutritive dejando actuar 10 minutos y enjuagar."
    ],
    stylistTips: [
      "Formato perfecto para demostrar la calidad de Ecoplastia antes de escalar a la versión de 1 Litro."
    ]
  },
  {
    id: "kit-postcuidado-ecoplastia",
    kind: "kit",
    number: 3,
    lineId: "ecoplastia-natural",
    categories: ["postcuidado"],
    badge: "Mantenimiento & Repolarización",
    name: "Kit de Postcuidado Ecoplastia",
    subtitle: "Limpieza controlada + repolarización nutritiva de salón",
    image: "assets/fotos-png/kit-postcuidado-ecoplastia.png",
    fallbackImage: "assets/products/kit-postcuidado-ecoplastia.jpg",
    mockup: {
      type: "kit2",
      colors: ["#1D4ED8", "#F4F7FC"],
      labels: ["CHAMPÚ 01 1L", "REPOLARIZACIÓN 500ML"],
      accent: "#1D4ED8"
    },
    contents: [
      "1 Litro de Champú 01 Antiresiduos",
      "500 ml de Mascarilla Repolarización LAXL"
    ],
    purpose:
      "Dúo diseñado para acompañar el ciclo de cuidado y revitalización de cabellos trabajados con Ecoplastia, combinando limpieza técnica y repolarización profunda.",
    benefits: [
      "Mantiene el cabello libre de acumulación de productos y residuos ambientales.",
      "La Mascarilla Repolarización LAXL devuelve hidratación, suavidad y brillo espejo.",
      "Ayuda a conservar la textura sedosa y disciplinada por más semanas."
    ],
    idealHair: "Cabellos naturales o alisados que requieren renovación de brillo y nutrición profunda.",
    actives: [
      "Agentes purificantes suaves",
      "Complejo repolarizador nutritivo LAXL",
      "Acondicionadores de brillo espejo"
    ],
    steps: [
      "Paso 1: Limpiar la hebra con el Champú 01 según frecuencia recomendada por el estilista.",
      "Paso 2: Aplicar la Mascarilla Repolarización LAXL de medios a puntas durante 15 minutos.",
      "Paso 3: Enjuagar con agua fresca y sellar con secado suave."
    ],
    stylistTips: [
      "Úsalo como sesión periódica de detox + repolarización cuando el cabello pierde luminosidad."
    ]
  },
  {
    id: "kit-eco-plastia-blond",
    kind: "kit",
    number: 4,
    lineId: "ecoplastia-blond",
    categories: ["alisado-completo", "rubios-matiz"],
    badge: "Alisado Completo · Rubios",
    name: "Kit de Eco Plastia Blond",
    subtitle: "Keratina orgánica con efecto matiz (1L + 1L + 500ml)",
    image: "assets/fotos-png/kit-eco-plastia-blond.png",
    fallbackImage: "assets/products/kit-eco-plastia-blond.jpg",
    mockup: {
      type: "kit3",
      colors: ["#0EA5E9", "#7C3AED", "#E0F2FE"],
      labels: ["SHAMPOO 01", "BLOND 02", "REPAIR MATIZ"],
      accent: "#7C3AED"
    },
    contents: [
      "1 Litro de Shampoo 01 Blond",
      "1 Litro de Eco Plastia 02 Blond",
      "500 ml de Extreme Repair LAXL (Máscara Matiz)"
    ],
    purpose:
      "Tratamiento alisante profesional integral especialmente formulado para cabellos rubios, teñidos y decolorados. Alisa con precisión mientras matiza, protege el color y reconstruye la fibra.",
    benefits: [
      "Sistema profesional completo para rubios: prepara, alisa con efecto matiz y repara.",
      "Ayuda a neutralizar reflejos amarillos manteniendo el tono impecable.",
      "Brillo, suavidad y acabado liso sin sacrificar la integridad del cabello decolorado."
    ],
    idealHair: "Cabellos rubios, decolorados, con mechas, balayage o teñidos.",
    actives: [
      "Alisante orgánico Ecoplastia Blond",
      "Pigmentos violeta/azul matizadores",
      "Complejo reconstructor Extreme Repair LAXL"
    ],
    steps: [
      "Paso 1: Lavar con Shampoo 01 Blond para limpiar y preparar el tono.",
      "Paso 2: Secar al 80%, aplicar Eco Plastia 02 Blond vigilando el matiz, secar al 100% y planchar a 180°C–200°C.",
      "Paso 3: Sellar con Extreme Repair LAXL durante 10–15 minutos y enjuagar."
    ],
    stylistTips: [
      "El favorito de los salones especializados en rubios porque evita el clásico amarillamiento por plancha."
    ]
  },
  {
    id: "kit-eco-plastia-blond-300ml",
    kind: "kit",
    number: 5,
    lineId: "ecoplastia-blond",
    categories: ["alisado-completo", "rubios-matiz"],
    badge: "Formato 300 ml · Efecto Matiz",
    name: "Kit Eco Plastia Blond 300 ml",
    subtitle: "Keratina orgánica efecto matiz en 3 pasos de 300 ml",
    image: "assets/fotos-png/kit-eco-plastia-blond-300ml.png",
    fallbackImage: "assets/products/kit-eco-plastia-blond-300ml.jpg",
    mockup: {
      type: "kit3",
      colors: ["#0EA5E9", "#7C3AED", "#F3F4FF"],
      labels: ["SHAMPOO 300", "BLOND 300", "MATIZ 300"],
      accent: "#0EA5E9"
    },
    contents: [
      "300 ml de Shampoo 01 Limpieza Profunda",
      "300 ml de Eco Plastia Blond 02 Alisante Orgánico",
      "300 ml de Extreme Repair Mask Matiz"
    ],
    purpose:
      "Todo el poder matizador y alisante de Eco Plastia Blond en una presentación compacta de 3 pasos de 300 ml, perfecta para mantener un tono uniforme, liso y brillante.",
    benefits: [
      "Tres pasos perfectamente calibrados para cabellos rubios y teñidos.",
      "Efecto matiz que preserva tonos fríos y luminosos.",
      "Práctico para aplicaciones puntuales o asesorías personalizadas."
    ],
    idealHair: "Cabellos rubios, platinados, teñidos y decolorados.",
    actives: [
      "Activos orgánicos alisantes suaves",
      "Pigmento equilibrante anti-amarillo",
      "Agentes reparadores Extreme Repair"
    ],
    steps: [
      "Paso 1: Lavar suavemente con Shampoo 01 y retirar humedad al 80%.",
      "Paso 2: Aplicar Eco Plastia Blond 02 mecha a mecha, dejar actuar 30–40 min, secar y planchar a temperatura moderada.",
      "Paso 3: Aplicar Extreme Repair Mask durante 10 minutos para hidratar y sellar."
    ],
    stylistTips: [
      "Controla visualmente el tiempo de exposición en rubios nivel 9 o 10 para lograr el matiz exacto."
    ]
  },
  {
    id: "kit-postcuidado-matiz-blond",
    kind: "kit",
    number: 6,
    lineId: "ecoplastia-blond",
    categories: ["postcuidado", "rubios-matiz"],
    badge: "Postcuidado Rubios & Matiz",
    name: "Kit Postcuidado Matiz – Eco Plastia Blond",
    subtitle: "Mantenimiento profesional para conservar tu rubio liso y brillante",
    image: "assets/fotos-png/kit-postcuidado-matiz-blond.png",
    fallbackImage: "assets/products/kit-postcuidado-matiz-blond.jpg",
    mockup: {
      type: "kit2",
      colors: ["#7C3AED", "#0EA5E9"],
      labels: ["SHAMPOO MATIZ", "REPAIR BLONDE"],
      accent: "#7C3AED"
    },
    contents: [
      "1 Litro de Shampoo Matiz Blond (con extracto de Açaí & Mirtilo)",
      "500 ml de Extreme Repair Blonde (Máscara Matizadora LAXL)"
    ],
    purpose:
      "Kit de mantenimiento esencial para cabellos rubios, teñidos y decolorados después del alisado. Mantiene el cabello limpio, nutrido, suave y con un tono frío radiante lavado tras lavado.",
    benefits: [
      "Prolonga el efecto liso y evita la oxidación del tono rubio.",
      "Extracto de Açaí y Mirtilo con alto poder antioxidante y matizador.",
      "Nutre y suaviza fibras sensibilizadas por la decoloración."
    ],
    idealHair: "Cabellos rubios, con mechas, balayage o platinados con alisado previo.",
    actives: [
      "Extracto de Açaí y Mirtilo",
      "Pigmentos matizadores profesionales",
      "Complejo acondicionador Extreme Repair Blonde"
    ],
    steps: [
      "Paso 1: Lavar con Shampoo Matiz Blond dejando actuar de 2 a 3 minutos antes de enjuagar.",
      "Paso 2: Aplicar Extreme Repair Blonde de medios a puntas, dejar actuar 5 a 10 minutos según matiz deseado.",
      "Paso 3: Enjuagar con agua fresca y proteger antes de secar."
    ],
    stylistTips: [
      "Alterna con un shampoo hidratante si el rubio es muy poroso para mantener un matiz siempre equilibrado."
    ]
  },
  {
    id: "kit-luxurio-profesional",
    kind: "kit",
    number: 7,
    lineId: "luxurio",
    categories: ["alisado-completo"],
    badge: "Kit Estrella · 5 Productos",
    name: "Kit Luxurio Profesional",
    subtitle: "Alisado en gel, reconstrucción, termoprotección y sellado en un solo kit",
    image: "assets/fotos-png/kit-luxurio-profesional.png",
    fallbackImage: "assets/products/kit-luxurio-profesional.jpg",
    mockup: {
      type: "kit4",
      colors: ["#10B981", "#65A30D", "#142912", "#EAB308"],
      labels: ["LUXEL 1L", "LUXIGEL 1L", "MASK 500", "SOS + ELIXIR"],
      accent: "#65A30D"
    },
    contents: [
      "1 Litro de Champú Luxel (Hidratante Paso 1)",
      "1 Litro de Queratina Luxigel (Alisante en Gel Paso 2)",
      "500 ml de Mascarilla Luxurio (Reconstrucción Paso 3)",
      "250 ml de Protector Térmico SOS",
      "70 ml de Elixir Magic (Seda y Argán)"
    ],
    purpose:
      "Todo lo que un profesional necesita para ofrecer un ritual de 5 pasos de alisado en gel, reconstrucción botánica, protección térmica y sellado de puntas con brillo espejo.",
    benefits: [
      "Sistema 360° de 5 productos perfectamente sinérgicos.",
      "Textura en gel de rápida absorción y distribución impecable.",
      "Incluye protección diaria (SOS) y toque final de seda (Elixir Magic)."
    ],
    idealHair: "Todo tipo de cabello que busca alisado lujoso, nutrición orgánica y acabado de salón.",
    actives: [
      "Matriz alisante Luxy Gel",
      "Linaza, Elastina, Coco, Oliva, Miel Orgánica, Vitamina E y Aloe Vera",
      "Polímeros termoprotectores SOS + Aceite de Argán y Seda"
    ],
    steps: [
      "Paso 1: Limpiar con Champú Luxel y secar al 80%.",
      "Paso 2: Aplicar Queratina Luxigel mecha por mecha, dejar actuar 40–50 min, secar y planchar.",
      "Paso 3: Reconstruir y sellar brillo con Mascarilla Luxurio (10–15 min) y enjuagar.",
      "Paso 4: Rociar Protector Térmico SOS antes de secar o moldear.",
      "Paso 5: Finalizar con 2–3 gotas de Elixir Magic en puntas."
    ],
    stylistTips: [
      "Es el kit más completo para ofrecer una experiencia VIP de principio a fin sin necesitar productos externos."
    ]
  },
  {
    id: "kit-pos-cuidado-luxurio",
    kind: "kit",
    number: 8,
    lineId: "luxurio",
    categories: ["postcuidado"],
    badge: "Mantenimiento Post-Alisado",
    name: "Kit Pos Cuidado Luxurio",
    subtitle: "Conserva tu alisado impecable, hidratado y con brillo espejo",
    image: "assets/fotos-png/kit-pos-cuidado-luxurio.png",
    fallbackImage: "assets/products/kit-pos-cuidado-luxurio.jpg",
    mockup: {
      type: "kit2",
      colors: ["#10B981", "#65A30D"],
      labels: ["SHAMPOO 1L", "MASCARILLA 500"],
      accent: "#65A30D"
    },
    contents: [
      "1 Litro de Shampoo Hidratante Luxurio",
      "500 ml de Mascarilla Hidratante Luxurio"
    ],
    purpose:
      "Desarrollado específicamente para el cuidado posterior de cualquier tratamiento de alisado profesional, ayudando a mantener el cabello hidratado, suave, sin frizz y brillante por mucho más tiempo.",
    benefits: [
      "Prolonga la duración y disciplina de tu alisado.",
      "Limpieza hidratante que evita la resequedad del día a día.",
      "Mascarilla rica en aceites orgánicos y vitamina E con efecto brillo espejo."
    ],
    idealHair: "Cabellos con alisado, keratina, botox o deshidratados que buscan mantenimiento de lujo.",
    actives: [
      "Linaza, Elastina y Aloe Vera",
      "Aceite de Coco y Oliva Orgánicos",
      "Miel Orgánica y Vitamina E"
    ],
    steps: [
      "Paso 1: Lavar suavemente con Shampoo Hidratante Luxurio masajeando el cuero cabelludo.",
      "Paso 2: Retirar exceso de agua y aplicar la Mascarilla Hidratante Luxurio de medios a puntas.",
      "Paso 3: Dejar actuar de 10 a 15 minutos y enjuagar con agua fresca."
    ],
    stylistTips: [
      "Recomendación número uno para casa después de cualquier alisado profesional."
    ]
  },
  {
    id: "kit-keratina-organica-laxl",
    kind: "kit",
    number: 9,
    lineId: "laxl-sin-formol",
    categories: ["alisado-completo"],
    badge: "0% Formol · Sistema Completo",
    name: "Kit de Keratina Orgánica LAXL",
    subtitle: "Alisado profesional sin formol con ácido glioxílico (1L + 1L + 500ml)",
    image: "assets/fotos-png/kit-keratina-organica-laxl.png",
    mockup: {
      type: "kit3",
      colors: ["#0284C7", "#0F172A", "#F8FAFC"],
      labels: ["SHAMPOO 1L", "KERATINA 1L", "REPOLARIZADOR"],
      accent: "#0284C7"
    },
    contents: [
      "1 Litro de Keratina Sin Formol LAXL (Ácido Glioxílico)",
      "1 Litro de Shampoo Sin Sal LAXL (con Aloe Vera)",
      "500 ml de Repolarizador Activador de Brillo LAXL"
    ],
    purpose:
      "Sistema integral libre de formol para lograr cabellos lisos, disciplinados y extraordinariamente brillantes, combinando limpieza sin sal, alineación con ácido glioxílico y repolarización con seda.",
    benefits: [
      "Cero formol: confort absoluto en el salón sin olores ni vapores agresivos.",
      "Alisa y nutre de forma simultánea preservando la salud de la fibra.",
      "Incluye Repolarizador con pantenol, vitamina E y colágeno."
    ],
    idealHair: "Todo tipo de cabello, especialmente clientas que exigen alisados libres de formol.",
    actives: [
      "Ácido Glioxílico",
      "Aloe Vera",
      "Pantenol, Vitamina E, Colágeno y Extracto de Brillo de Seda"
    ],
    steps: [
      "Paso 1: Lavar con Shampoo Sin Sal LAXL y secar al 80%.",
      "Paso 2: Aplicar Keratina Sin Formol LAXL mecha a mecha, dejar actuar 40–60 min, secar y planchar.",
      "Paso 3: Aplicar Repolarizador LAXL de medios a puntas durante 15 minutos y enjuagar."
    ],
    stylistTips: [
      "Ideal para fidelizar clientas que buscan resultados de salón con fórmulas modernas y amigables."
    ]
  },
  {
    id: "kit-sin-formol-medio-litro",
    kind: "kit",
    number: 10,
    lineId: "laxl-sin-formol",
    categories: ["alisado-completo"],
    badge: "Medio Litro · Retiro Mismo Día",
    name: "Keratina Sin Formol 3 Pasos de Medio Litro",
    subtitle: "Aroma a vainilla y retiro el mismo día (500 ml c/u)",
    image: "assets/fotos-png/kit-sin-formol-medio-litro.png",
    mockup: {
      type: "kit3",
      colors: ["#0284C7", "#1E293B", "#E0F2FE"],
      labels: ["SHAMPOO 500", "KERATINA 500", "REPOLAR 500"],
      accent: "#0284C7"
    },
    contents: [
      "500 ml de Shampoo Sin Sal",
      "500 ml de Keratina Sin Formol (aroma a vainilla)",
      "500 ml de Repolarizador Activador de Brillo"
    ],
    purpose:
      "Sistema completo de 3 pasos en práctico formato de medio litro con agradable aroma a vainilla y tecnología de retiro el mismo día, para resultados lisos e inmediatos sin esperas.",
    benefits: [
      "Retiro el mismo día: la clienta sale del salón con el resultado real y lavado.",
      "Delicioso aroma a vainilla, 100% libre de formol.",
      "Tamaño versátil de 500 ml por envase con excelente rendimiento."
    ],
    idealHair: "Cabellos naturales, ondulados, con frizz o sensibilizados que buscan comodidad inmediata.",
    actives: [
      "Ácido Glioxílico suave",
      "Esencia aromática de vainilla",
      "Activos hidratantes y selladores de brillo"
    ],
    steps: [
      "Paso 1: Lavar con Shampoo 500 ml y retirar humedad al 80%.",
      "Paso 2: Aplicar Keratina Sin Formol aroma vainilla, dejar actuar 45 min, secar y sellar con plancha.",
      "Paso 3: Dejar enfriar el cabello, enjuagar el mismo día y sellar con el Repolarizador de 500 ml."
    ],
    stylistTips: [
      "Perfecto para clientas que no desean esperar 3 días sin lavarse el cabello."
    ]
  },
  {
    id: "kit-pos-keratina-laxl",
    kind: "kit",
    number: 11,
    lineId: "laxl-sin-formol",
    categories: ["postcuidado"],
    badge: "Cuidado Pos Keratina",
    name: "Kit de Cuidado Pos Keratina LAXL",
    subtitle: "Limpieza sin sal + repolarización activadora de brillo",
    image: "assets/fotos-png/kit-pos-keratina-laxl.png",
    mockup: {
      type: "kit2",
      colors: ["#0284C7", "#F8FAFC"],
      labels: ["SIN SAL 1L", "REPOLARIZADOR 500ML"],
      accent: "#0284C7"
    },
    contents: [
      "1 Litro de Shampoo Sin Sal LAXL (con Aloe Vera)",
      "500 ml de Repolarizador Activador de Brillo LAXL"
    ],
    purpose:
      "Rutina esencial de mantenimiento en casa después de cualquier keratina o alisado. Protege el sellado cuticular, hidrata con aloe vera y activa un brillo espejo continuo.",
    benefits: [
      "Sin sal y sin formol: máximo respeto por el tratamiento alisante.",
      "Combate resequedad, opacidad y frizz semanalmente.",
      "Envases generosos de larga duración para el cuidado en casa."
    ],
    idealHair: "Todo cabello con keratina, botox, cirugía capilar o sensibilización por calor.",
    actives: [
      "Aloe Vera calmante",
      "Pantenol y Vitamina E",
      "Colágeno y Extracto de Brillo de Seda"
    ],
    steps: [
      "Paso 1: Lavar con Shampoo Sin Sal LAXL masajeando suavemente la raíz.",
      "Paso 2: Aplicar Repolarizador LAXL de medios a puntas durante 10–15 minutos.",
      "Paso 3: Enjuagar con agua fría para maximizar el reflejo de luz."
    ],
    stylistTips: [
      "Entrégalo como kit de seguimiento a cada clienta al finalizar su alisado LAXL."
    ]
  },
  {
    id: "kit-divas-princess-gel",
    kind: "kit",
    number: 12,
    lineId: "divina-princess",
    categories: ["especial-ninas", "alisado-completo"],
    badge: "Especial Niñas · 4 Productos",
    name: "Alisante en Gel para Niñas Divas Princess",
    subtitle: "Fórmula suave en gel con extracto de semilla de uva y protección SOS",
    image: "assets/fotos-png/kit-divas-princess-gel.png",
    fallbackImage: "assets/products/kit-divas-princess-gel.jpg",
    mockup: {
      type: "kit4",
      colors: ["#F472B6", "#DB2777", "#E11D48", "#FACC15"],
      labels: ["LUXELIXIR 500", "DIVINA 500", "MY LOVE 500", "SOS 250"],
      accent: "#DB2777"
    },
    contents: [
      "500 ml de Shampoo Luxelixir Paso 1",
      "500 ml de Alisante en Gel Divina Princess Paso 2",
      "500 ml de My Love Hidratación Perfecta Paso 3",
      "250 ml de Protector Térmico SOS"
    ],
    purpose:
      "Kit completo en gel especialmente diseñado para el cabello delicado de las niñas. Con extracto antioxidante de semilla de uva, ayuda a controlar el volumen, eliminar el frizz y facilitar el peinado diario sin agredir la hebra infantil.",
    benefits: [
      "Fórmula suave, sutil y en gel pensada específicamente para cabello infantil.",
      "Extracto de semilla de uva antioxidante que nutre y protege.",
      "Incluye hidratación My Love y Protector Térmico SOS para cuidado total."
    ],
    idealHair: "Cabello infantil con frizz, difícil de desenredar, esponjado o rebelde.",
    actives: [
      "Extracto de Semilla de Uva antioxidante",
      "Base disciplinante suave en gel",
      "Complejo hidratante My Love + Termoprotector SOS"
    ],
    steps: [
      "Paso 1: Lavar delicadamente con Shampoo Luxelixir 500 ml y retirar humedad al 80%.",
      "Paso 2: Aplicar Divina Princess en gel manteniendo distancia prudente de raíz, dejar actuar 30 min, secar y sellar a temperatura suave.",
      "Paso 3: Nutrir y suavizar con My Love Paso 3 durante 10 minutos y enjuagar.",
      "Paso 4: Proteger siempre con Protector Térmico SOS antes de secar."
    ],
    stylistTips: [
      "Trabaja siempre con temperatura moderada y secciones limpias para cuidar la delicadeza del cabello infantil."
    ]
  },
  {
    id: "kit-cuidado-especial-ninas",
    kind: "kit",
    number: 13,
    lineId: "divina-princess",
    categories: ["especial-ninas", "postcuidado"],
    badge: "Mantenimiento Infantil",
    name: "Kit de Cuidado Especial para Niñas",
    subtitle: "Limpieza delicada + hidratación perfecta para peinados sin tirones",
    image: "assets/fotos-png/kit-cuidado-especial-ninas.png",
    fallbackImage: "assets/products/kit-cuidado-especial-ninas.jpg",
    mockup: {
      type: "kit2",
      colors: ["#F472B6", "#DB2777"],
      labels: ["SHAMPOO P1 500", "MY LOVE P3 500"],
      accent: "#DB2777"
    },
    contents: [
      "500 ml de Shampoo Paso 1 (Fórmula suave infantil)",
      "500 ml de My Love Hidratación Perfecta Paso 3"
    ],
    purpose:
      "Dúo de cuidado y mantenimiento diario diseñado para la hebra infantil. Limpia con suavidad, hidrata profundamente, controla el frizz y hace que desenredar el cabello sea un momento agradable.",
    benefits: [
      "Desenredo ultra suave sin tirones ni quiebre.",
      "Mantiene el cabello brillante, perfumado y disciplinado.",
      "Ideal para prolongar el tratamiento Divina Princess o para rutina semanal."
    ],
    idealHair: "Cabello de niñas con tendencia a enredos, frizz o resequedad.",
    actives: [
      "Extracto de Semilla de Uva antioxidante",
      "Emolientes suaves de fácil desenredo",
      "Complejo Hidratación Perfecta My Love"
    ],
    steps: [
      "Paso 1: Lavar suavemente con Shampoo Paso 1 y enjuagar bien.",
      "Paso 2: Aplicar My Love Hidratación Perfecta Paso 3 de medios a puntas, desenredar suavemente con los dedos o peine ancho.",
      "Paso 3: Dejar actuar 5 a 10 minutos y enjuagar con agua tibia."
    ],
    stylistTips: [
      "Peinar con My Love aplicado durante el baño reduce casi por completo la rotura en cabellos largos infantiles."
    ]
  },
  {
    id: "kit-promocional-cristal",
    kind: "kit",
    number: 14,
    lineId: "laxl-cristal-botox",
    categories: ["alisado-completo"],
    badge: "Brillo Espejo · 3 Pasos",
    name: "Kit Promocional Keratina Cristal",
    subtitle: "Keratina Cristal 1L + Champú Sin Sal 1L + Repolarizador LAXL",
    image: "assets/fotos-png/kit-promocional-cristal.png",
    fallbackImage: "assets/products/kit-promocional-cristal.jpg",
    mockup: {
      type: "kit3",
      colors: ["#DC2626", "#111827", "#F8FAFC"],
      labels: ["CRISTAL 1L", "SIN SAL 1L", "REPOLARIZADOR"],
      accent: "#DC2626"
    },
    contents: [
      "1 Litro de Keratina Cristal",
      "1 Litro de Champú Sin Sal LAXL",
      "1 Repolarizador Activador de Brillo LAXL (500 ml)"
    ],
    purpose:
      "Combinación profesional de alto impacto que une el poder alisante y brillo espejo de Keratina Cristal con el cuidado sin sal y la nutrición intensiva del Repolarizador LAXL.",
    benefits: [
      "Alisado potente con efecto espejo y tacto sedoso extremo.",
      "Incluye el mantenimiento clave (sin sal + repolarizador) para prolongar resultados.",
      "Versátil para servicios completos en salón."
    ],
    idealHair: "Cabellos rebeldes, con frizz, gruesos o apagados que desean brillo cristalino.",
    actives: [
      "Keratina Cristal concentrada",
      "Aloe Vera sin sal",
      "Pantenol, Vitamina E, Colágeno y Brillo de Seda"
    ],
    steps: [
      "Paso 1: Limpiar la fibra y retirar humedad al 80%.",
      "Paso 2: Aplicar Keratina Cristal, dejar actuar 40–50 min, secar al 100% y planchar en mechas finas.",
      "Paso 3: Mantener y sellar la luminosidad con Champú Sin Sal y Repolarizador LAXL."
    ],
    stylistTips: [
      "Excelente paquete para ofrecer servicio de alisado + rutina de sellado profesional."
    ]
  },
  {
    id: "kit-cristal-shampoo",
    kind: "kit",
    number: 15,
    lineId: "laxl-cristal-botox",
    categories: ["alisado-completo"],
    badge: "Alisado Intenso · Cabello Afro",
    name: "Kit de Keratina Cristal 1 Litro + Shampoo",
    subtitle: "Alisado intenso para cabello afro con brillo espejo",
    image: "assets/fotos-png/kit-cristal-shampoo.png",
    fallbackImage: "assets/products/kit-cristal-shampoo.jpg",
    mockup: {
      type: "kit2",
      colors: ["#111827", "#DC2626"],
      labels: ["SHAMPOO 1L", "CRISTAL 1L"],
      accent: "#DC2626"
    },
    contents: [
      "1 Litro de Keratina Cristal",
      "1 Litro de Shampoo Preparador / Limpieza"
    ],
    purpose:
      "Dúo directo y contundente enfocado en lograr un alisado intenso en cabellos afro, gruesos y resistentes, dejando una superficie pulida con extraordinario brillo espejo.",
    benefits: [
      "Máximo poder disciplinante para ondas cerradas y textura afro.",
      "Brillo espejo y suavidad sedosa desde la primera sesión.",
      "Formato de litro en ambos productos para máximo rendimiento."
    ],
    idealHair: "Cabellos afro, muy rizados, gruesos y de alta resistencia.",
    actives: [
      "Complejo Keratina Cristal de alta disciplina",
      "Base limpiadora preparadora",
      "Agentes de brillo espejo"
    ],
    steps: [
      "Paso 1: Lavar 2 a 3 veces con el Shampoo para abrir la cutícula y dejar la hebra libre de aceites.",
      "Paso 2: Secar al 80%, aplicar Keratina Cristal respetando 1 cm de raíz y dejar actuar 50 minutos.",
      "Paso 3: Secar con tensión firme y planchar mechones muy finos hasta sellar completamente."
    ],
    stylistTips: [
      "En texturas afro, divide en mechones traslúcidos al planchar para obtener un liso uniforme de raíz a puntas."
    ]
  },
  {
    id: "kit-keratina-argan",
    kind: "kit",
    number: 16,
    lineId: "keratina-argan",
    categories: ["alisado-completo"],
    badge: "Oro Líquido & Colágeno",
    name: "Kit Keratina de Argán",
    subtitle: "Limpieza con colágeno y argán + Keratina Hidrolizada Brillo de Oro",
    image: "assets/fotos-png/kit-keratina-argan.png",
    fallbackImage: "assets/products/kit-keratina-argan.jpg",
    mockup: {
      type: "kit2",
      colors: ["#111827", "#D97706"],
      labels: ["KERA FRUIT 1L", "ARGÁN 1L"],
      accent: "#D97706"
    },
    contents: [
      "1 Litro de Shampoo Anti-Residuos Kera Fruit (con colágeno y argán)",
      "1 Litro de Keratina Hidrolizada de Argán"
    ],
    purpose:
      "Dúo de alisado orgánico y nutrición dorada que prepara la cutícula con colágeno y argán para luego sellar la fibra con Keratina Hidrolizada de Argán, logrando un acabado liso, elástico y luminoso.",
    benefits: [
      "Prepara el cabello sin resecar gracias al colágeno y argán desde el lavado.",
      "Efecto Brillo de Oro que reaviva melenas opacas o maltratadas.",
      "Aporta elasticidad, suavidad y control de frizz duradero."
    ],
    idealHair: "Cabellos secos, opacos, ondulados, tratados o con frizz que requieren nutrición extra.",
    actives: [
      "Aceite de Argán puro",
      "Colágeno hidrolizado",
      "Keratina hidrolizada orgánica"
    ],
    steps: [
      "Paso 1: Lavar 2 veces con Shampoo Anti-Residuos Kera Fruit con colágeno y argán.",
      "Paso 2: Secar al 80%, aplicar Keratina Hidrolizada de Argán respetando 1 cm de raíz.",
      "Paso 3: Dejar actuar 40–50 min, secar al 100% y planchar en mechas finas."
    ],
    stylistTips: [
      "Ideal para clientas que buscan alisar sin perder cuerpo ni vitalidad en las puntas."
    ]
  },
  {
    id: "kit-cera-fria-marroqui",
    kind: "kit",
    number: 17,
    lineId: "brasilena-especializada",
    subThemeKey: "marroqui",
    categories: ["linea-brasilena", "alisado-completo"],
    badge: "Línea Brasileña · Alto Poder",
    name: "Kit de Cera Fría Marroquí",
    subtitle: "Alisado efectivo para cabellos afro, rizados, gruesos y procesados",
    image: "assets/fotos-png/kit-cera-fria-marroqui.png",
    fallbackImage: "assets/products/kit-cera-fria-marroqui.jpg",
    mockup: {
      type: "kit2",
      colors: ["#9333EA", "#181826"],
      labels: ["CERA FRÍA 1L", "PRE-TRAT 1L"],
      accent: "#9333EA"
    },
    contents: [
      "1 Litro de Cera Fría Marroquí Para Seu Cabelo",
      "1 Litro de Shampoo Pre-Tratamiento Para Seu Cabelo"
    ],
    purpose:
      "Tratamiento brasileño de alto impacto diseñado para trabajar distintos tipos de cabello —especialmente afro, rizados, gruesos, rebeldes y procesados— aportando disciplina, brillo y control superior.",
    benefits: [
      "Alisado efectivo en fibras rebeldes, gruesas, rizadas y afro.",
      "Controla drásticamente el volumen y el frizz con acabado sedoso.",
      "Apto también para cabellos previamente procesados con diagnóstico correcto."
    ],
    idealHair: "Cabellos afro, rizados, gruesos, rebeldes y procesados.",
    actives: [
      "Complejo brasileño Cera Fría Marroquí",
      "Aceites emolientes nutritivos",
      "Activos selladores de cutícula"
    ],
    steps: [
      "Paso 1: Lavar 2 veces con el Shampoo Pre-Tratamiento Para Seu Cabelo.",
      "Paso 2: Secar al 80% y aplicar Cera Fría Marroquí respetando 1 cm desde la raíz.",
      "Paso 3: Dejar actuar 40 minutos, secar al 100% con cepillo y sellar con plancha en mechas finas."
    ],
    stylistTips: [
      "Uno de los favoritos en salón para domar ondas muy cerradas dejando brillo intenso."
    ]
  },
  {
    id: "kit-celulas-madres",
    kind: "kit",
    number: 18,
    lineId: "brasilena-especializada",
    subThemeKey: "celulas",
    categories: ["linea-brasilena", "alisado-completo"],
    badge: "Línea Brasileña · Revitalización",
    name: "Kit Células Madres",
    subtitle: "Revitalización, hidratación y rejuvenecimiento capilar (1L + 1L)",
    image: "assets/fotos-png/kit-celulas-madres.png",
    fallbackImage: "assets/products/kit-celulas-madres.jpg",
    mockup: {
      type: "kit2",
      colors: ["#65A30D", "#181826"],
      labels: ["CÉLULAS 1L", "PRE-TRAT 1L"],
      accent: "#65A30D"
    },
    contents: [
      "1 Litro de Tratamiento Células Madres Para Seu Cabelo",
      "1 Litro de Shampoo Pre-Tratamiento Para Seu Cabelo"
    ],
    purpose:
      "Tratamiento profesional de revitalización y cuidado capilar que mejora visiblemente la apariencia de la fibra, cierra escamas abiertas y aporta hidratación, suavidad y manejabilidad superiores.",
    benefits: [
      "Revitaliza cabellos fatigados devolviendo una cutícula sana y cerrada.",
      "Hidratación profunda, soltura y manejabilidad inmediata.",
      "Reduce el frizz y deja el cabello visiblemente más joven y luminoso."
    ],
    idealHair: "Cabellos sensibilizados, opacos, con cutícula abierta, frizz o falta de vitalidad.",
    actives: [
      "Complejo revitalizador de Células Madres capilares",
      "Agentes selladores de escamas cuticulares",
      "Emolientes hidratantes de alto rendimiento"
    ],
    steps: [
      "Paso 1: Preparar lavando con el Shampoo Pre-Tratamiento de 1 Litro.",
      "Paso 2: Secar al 80% y aplicar Células Madres distribuyendo uniformemente con peine fino.",
      "Paso 3: Dejar actuar 35–45 minutos, secar y sellar con plancha profesional."
    ],
    stylistTips: [
      "Excelente para clientas que desean disciplinar su cabello mientras recuperan una cutícula sana."
    ]
  },
  {
    id: "kit-keratina-chocolate",
    kind: "kit",
    number: 19,
    lineId: "brasilena-especializada",
    subThemeKey: "chocolate",
    categories: ["linea-brasilena", "alisado-completo"],
    badge: "Línea Brasileña · Nutrición Cacao",
    name: "Kit Keratina de Chocolate",
    subtitle: "Alisado nutritivo y suavidad aterciopelada (1L + 1L)",
    image: "assets/fotos-png/kit-keratina-chocolate.png",
    fallbackImage: "assets/products/kit-keratina-chocolate.jpg",
    mockup: {
      type: "kit2",
      colors: ["#78350F", "#181826"],
      labels: ["CHOCOLATE 1L", "PRE-TRAT 1L"],
      accent: "#D97706"
    },
    contents: [
      "1 Litro de Keratina de Chocolate Para Seu Cabelo",
      "1 Litro de Shampoo Pre-Tratamiento Para Seu Cabelo"
    ],
    purpose:
      "Tratamiento brasileño enriquecido con extractos de cacao y keratina que alisa progresivamente mientras envuelve la fibra en nutrición intensa, suavidad aterciopelada y brillo profundo.",
    benefits: [
      "Alisado progresivo con alto aporte nutritivo ideal para cabellos resecos.",
      "Aporta suavidad extrema, cuerpo y brillo intenso en tonos oscuros y castaños.",
      "Experiencia aromática agradable durante la aplicación en salón."
    ],
    idealHair: "Cabellos secos, esponjados, castaños, oscuros, ondulados o rebeldes.",
    actives: [
      "Extracto nutritivo de Cacao / Chocolate",
      "Keratina hidrolizada alisante",
      "Lípidos suavizantes antifrizz"
    ],
    steps: [
      "Paso 1: Lavar 2 veces con el Shampoo Pre-Tratamiento para abrir la cutícula.",
      "Paso 2: Retirar humedad al 80% y aplicar Keratina de Chocolate respetando 1 cm de raíz.",
      "Paso 3: Dejar actuar 40 minutos, realizar brushing completo y sellar con plancha profesional."
    ],
    stylistTips: [
      "Realza de forma espectacular el brillo espejo en cabellos castaños y negros."
    ]
  },
  {
    id: "kit-cirugia-plastica",
    kind: "kit",
    number: 20,
    lineId: "brasilena-especializada",
    subThemeKey: "cirugia",
    categories: ["linea-brasilena", "alisado-completo"],
    badge: "Línea Brasileña · Reestructuración",
    name: "Kit de Cirugía Plástica Capilar",
    subtitle: "Hidratación profunda, reestructuración y control progresivo de frizz",
    image: "assets/fotos-png/kit-cirugia-plastica.png",
    fallbackImage: "assets/products/kit-cirugia-plastica.jpg",
    mockup: {
      type: "kit2",
      colors: ["#C026D3", "#181826"],
      labels: ["CIRUGÍA 1L", "PRE-TRAT 1L"],
      accent: "#C026D3"
    },
    contents: [
      "1 Litro de Cirugía Plástica Capilar Para Seu Cabelo",
      "1 Litro de Shampoo Pre-Tratamiento Para Seu Cabelo"
    ],
    purpose:
      "Tratamiento estético de hidratación profunda y reestructuración capilar que ayuda a alisar progresivamente el cabello, reducir el volumen excesivo y controlar el frizz rebelde con un brillo radiante.",
    benefits: [
      "Reestructura y suaviza la fibra capilar desde la primera sesión.",
      "Alisado progresivo con notable reducción de volumen y control de frizz.",
      "Hidratación profunda para cabellos secos, esponjados o maltratados."
    ],
    idealHair: "Cabellos con frizz, volumen descontrolado, secos, porosos o procesados.",
    actives: [
      "Complejo reestructurante de Cirugía Plástica Capilar",
      "Agentes de hidratación profunda",
      "Selladores térmicos antifrizz"
    ],
    steps: [
      "Paso 1: Lavar con el Shampoo Pre-Tratamiento Para Seu Cabelo y secar al 80%.",
      "Paso 2: Aplicar Cirugía Plástica Capilar mecha a mecha evitando tocar el cuero cabelludo.",
      "Paso 3: Dejar actuar 35–45 minutos, secar totalmente y cauterizar con plancha en mechones finos."
    ],
    stylistTips: [
      "Perfecta para clientas que buscan suavizar ondas, bajar volumen y recuperar hidratación de alto impacto."
    ]
  }
];

/* --------------------------------------------------------------------------
   4. FILTROS DE LA SECCIÓN EXCLUSIVA DE KITS
   -------------------------------------------------------------------------- */
const KIT_FILTERS = [
  { id: "todos", label: "Todos", lineId: null },
  { id: "alisado-completo", label: "Alisado Completo", lineId: "ecoplastia-natural" },
  { id: "postcuidado", label: "Postcuidado", lineId: "luxurio" },
  { id: "rubios-matiz", label: "Rubios/Matiz", lineId: "ecoplastia-blond" },
  { id: "especial-ninas", label: "Especial Niñas", lineId: "divina-princess" },
  { id: "linea-brasilena", label: "Línea Brasileña", lineId: "brasilena-especializada" }
];

/* --------------------------------------------------------------------------
   5. RUTINAS DE SALÓN (4 TARJETAS EDUCATIVAS EN MODAL)
   -------------------------------------------------------------------------- */
const SALON_GUIDES = [
  {
    id: "prolongar-alisado",
    lineId: "luxurio",
    tag: "Postcuidado",
    readTime: "3 min",
    title: "Cómo prolongar tu alisado por meses",
    excerpt:
      "Los 4 hábitos de salón que mantienen la cutícula sellada, disciplinada y con brillo espejo lavado tras lavado.",
    sections: [
      {
        heading: "1. Cambia a Shampoo Sin Sal e Hidratante",
        text: "Los sulfatos fuertes y la sal abren la cutícula y arrastran el sellado del tratamiento en pocos lavados. Usa líneas específicas como Shampoo Hidratante Luxurio o Shampoo Sin Sal LAXL."
      },
      {
        heading: "2. Seca siempre con aire tibio hacia abajo",
        text: "Muchos alisados son termoactivos: dirigir el aire del secador desde la raíz hacia las puntas reactiva el sellado cuticular y mantiene la caída lisa sin necesidad de planchar a diario."
      },
      {
        heading: "3. Nutrición y repolarización semanal",
        text: "Aplica Mascarilla Capilar Luxurio o Repolarizador LAXL una vez por semana para reponer lípidos, mantener el brillo espejo y bloquear la humedad ambiental."
      },
      {
        heading: "4. Escudo térmico obligatorio",
        text: "Antes de usar secador o plancha, rocía Termoprotector SOS y sella las puntas con 2 gotas de Elixir Magic."
      }
    ],
    recommendedLineId: "luxurio"
  },
  {
    id: "cuidado-rubios-alisado",
    lineId: "ecoplastia-blond",
    tag: "Especial Rubios",
    readTime: "3 min",
    title: "Cuidado de cabellos rubios después del alisado",
    excerpt:
      "Por qué los rubios requieren pigmento matizador, control estricto de temperatura y reparación lipídica especializada.",
    sections: [
      {
        heading: "Usa siempre fórmulas con efecto matiz",
        text: "El calor de la plancha puede oxidar el pigmento de los cabellos decolorados y revelar reflejos amarillos. Eco Plastia Blond incorpora efecto matiz para proteger el tono frío durante el proceso."
      },
      {
        heading: "Control estricto de temperatura",
        text: "En cabellos con mechas o balayage trabaja entre 180°C y 200°C como máximo, con pasadas ágiles y mechas limpias para no sensibilizar la fibra."
      },
      {
        heading: "Mantenimiento con Açaí y Mirtilo",
        text: "En casa, alterna el lavado con el Kit Postcuidado Matiz Eco Plastia Blond (Shampoo Matiz + Extreme Repair Blonde) para mantener el rubio luminoso, sedoso y libre de tonos cálidos."
      }
    ],
    recommendedLineId: "ecoplastia-blond"
  },
  {
    id: "por-que-shampoo-sin-sal",
    lineId: "laxl-sin-formol",
    tag: "Ciencia Capilar",
    readTime: "2 min",
    title: "Por qué usar shampoo sin sal es fundamental",
    excerpt:
      "Descubre cómo el cloruro de sodio afecta la cutícula sellada y cómo un limpiador suave multiplica la duración de tu keratina.",
    sections: [
      {
        heading: "La sal reseca y levanta la cutícula",
        text: "El cloruro de sodio se utiliza en shampoos convencionales como espesante, pero en cabellos alisados o teñidos tiende a deshidratar la hebra y acelerar la pérdida del tratamiento."
      },
      {
        heading: "Limpieza inteligente con Aloe Vera",
        text: "Un shampoo profesional sin sal como LAXL limpia el cuero cabelludo eficazmente mientras respeta el manto lipídico y mantiene las escamas cuticulares cerradas y reflectantes."
      },
      {
        heading: "Resultado visible lavado tras lavado",
        text: "Menos frizz, puntas más suaves, color más duradero y un alisado que conserva su caída natural durante mucho más tiempo."
      }
    ],
    recommendedLineId: "laxl-sin-formol"
  },
  {
    id: "cuando-usar-ampolla-repolarizador",
    lineId: "tratamientos-express",
    tag: "Rescate Express",
    readTime: "3 min",
    title: "Cuándo usar ampolla de botox o repolarizador",
    excerpt:
      "Aprende a distinguir cuándo tu cabello necesita un shock express en ampolla y cuándo requiere repolarización con seda y colágeno.",
    sections: [
      {
        heading: "Ampolla de Botox Cirugía Capilar (Rescate de Emergencia)",
        text: "Úsala cuando el cabello esté quebradizo, elástico, extremadamente maltratado por decoloraciones o necesite recuperar fuerza y antifrizz en 10–15 minutos. También es ideal una semana antes de un alisado."
      },
      {
        heading: "Repolarizador Activador de Brillo LAXL (Nutrición y Brillo Continuo)",
        text: "Elígelo como ritual semanal o quincenal para cabellos opacos, secos o con alisado previo. Su mezcla sin formol de pantenol, vitamina E, colágeno y seda reactiva el efecto brillo espejo."
      },
      {
        heading: "El toque final: sellado de puntas",
        text: "Tras cualquiera de los dos rituales, aplica 2 gotas de Elixir Magic (seda y argán) de medios a puntas para retener la hidratación y bloquear la humedad ambiental."
      }
    ],
    recommendedLineId: "tratamientos-express"
  }
];
