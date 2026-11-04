import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  CalendarDays,
  Code2,
  Globe,
  MapPin,
  PawPrint,
  Presentation,
  Stethoscope,
  Users,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Enlaces / formularios                                              */
/* ------------------------------------------------------------------ */

/**
 * Inscripciones al equipo. Con `false` se ocultan todos los botones al
 * formulario y la sección «Sumate» muestra «Inscripciones cerradas».
 * Para reabrir la convocatoria, cambiar a `true`.
 */
export const INSCRIPCIONES_ABIERTAS = false;

/** Formulario de inscripción de voluntariado (Google Forms). */
export const JOIN_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSe0aZD4092QcUHujSw2XPkT1Sy27U6y6pCB6hen6wDEKovsuA/viewform";

/**
 * URL de la encuesta ciudadana «Encuesta Lago del Fuerte» (Google Forms).
 * Si la constante queda vacía, la UI muestra el estado "Disponible próximamente".
 */
export const SURVEY_FORM_URL = "https://forms.gle/imn3zQLfpUr4Evr59";

/** Email oficial de contacto. Vacío = no se muestra. */
export const CONTACT_EMAIL = "";

/* ------------------------------------------------------------------ */
/*  Identidad del sitio                                                */
/* ------------------------------------------------------------------ */

export const SITE_NAME = "Alimentar y Alterar";
export const SITE_TAGLINE =
  "«Estar presentes sin interferir: el arte de convivir»";

export const SITE_METADATA = {
  title: "Alimentar y Alterar — Proyecto de Extensión FCV · UNICEN",
  description:
    "Proyecto de extensión e intervención sanitaria de la Facultad de Ciencias Veterinarias (UNICEN, Tandil) en el Dique del Fuerte: concientización sobre el impacto de la alimentación antrópica en carpinchos y aves acuáticas.",
  keywords: [
    "Alimentar y Alterar",
    "Proyecto de extensión",
    "FCV UNICEN",
    "Facultad de Ciencias Veterinarias",
    "Lago del Fuerte",
    "Dique del Fuerte",
    "Tandil",
    "carpinchos",
    "fauna urbana",
    "aves acuáticas",
    "alimentación antrópica",
    "salud pública",
    "zoonosis",
    "extensión universitaria",
  ],
  ogImage: {
    src: "/images/hero-capybara.jpg",
    alt: "Carpincho en la costa del Lago del Fuerte de Tandil, con las sierras de fondo",
    width: 1344,
    height: 768,
  },
};

/* ------------------------------------------------------------------ */
/*  Navegación                                                         */
/* ------------------------------------------------------------------ */

export type NavLink = { label: string; href: string };

export const NAV_LINKS: NavLink[] = [
  { label: "El proyecto", href: "#proyecto" },
  { label: "Especies", href: "#especies" },
  { label: "Red UNICEN", href: "#red-unicen" },
  { label: "El stand", href: "#stand" },
  { label: "Jornadas", href: "#jornadas" },
  { label: "Equipo", href: "#equipo" },
  { label: "Sumate", href: "#participa" },
];

export const NAV_CTA = { label: "Inscribirme", href: JOIN_FORM_URL };

/* ------------------------------------------------------------------ */
/*  Hero                                                               */
/* ------------------------------------------------------------------ */

export const HERO = {
  badge: "Proyecto de Extensión · FCV – UNICEN",
  title: "Alimentar y Alterar",
  tagline: SITE_TAGLINE,
  description:
    "Intervención en el Dique del Fuerte con un stand itinerante para concientizar sobre el impacto de la alimentación antrópica en carpinchos y aves. Con juegos, tecnología, encuestas y material visual, buscamos transformar la relación entre los visitantes y la fauna local.",
  primaryCta: {
    label: "Quiero sumarme al equipo",
    href: JOIN_FORM_URL,
  },
  surveyCta: {
    label: "Responder la encuesta",
    href: SURVEY_FORM_URL,
  },
  secondaryCta: {
    label: "Conocer el proyecto",
    href: "#proyecto",
  },
  image: {
    src: "/images/hero-capybara.jpg",
    alt: "Carpincho en la costa del Lago del Fuerte de Tandil, con las sierras de fondo",
  },
  floatingCard: {
    title: "Fauna del Lago del Fuerte",
    subtitle: "Carpinchos · aves acuáticas · gansos",
  },
};

/* ------------------------------------------------------------------ */
/*  Franja de datos destacados                                         */
/* ------------------------------------------------------------------ */

export type StatItem = {
  icon: LucideIcon;
  value: string;
  label: string;
};

export const HIGHLIGHTS: StatItem[] = [
  { icon: MapPin, value: "Lago del Fuerte", label: "Tandil, Buenos Aires" },
  { icon: CalendarDays, value: "Sept – Dic 2026", label: "Período de relevamiento" },
  { icon: Presentation, value: "4 jornadas", label: "presenciales en puntos estratégicos" },
  { icon: PawPrint, value: "3 especies", label: "objetivo de la intervención" },
];

/* ------------------------------------------------------------------ */
/*  Sección: El proyecto                                               */
/* ------------------------------------------------------------------ */

export const ABOUT = {
  id: "proyecto",
  eyebrow: "El proyecto",
  title: "¿De qué se trata?",
  paragraphs: [
    "El Lago del Fuerte es un embalse urbano clave de la ciudad de Tandil que funciona como espacio recreativo masivo para residentes y turistas, actuando simultáneamente como refugio de fauna. La convivencia entre visitantes y animales genera una interfaz urbano-silvestre con importantes implicancias ecológicas, etológicas y de salud pública.",
    "El relevamiento directo demuestra que la entrega indiscriminada de alimentos procesados es el detonante primario de un ciclo de afecciones nutricionales, alteración conductual y riesgos zoonóticos. Para abordar esta problemática desde el respeto y la coexistencia, la UNICEN propone una intervención directa en territorio, basada en un stand itinerante, dinámicas lúdicas, herramientas tecnológicas y evaluación de impacto educativo directo sobre la población.",
  ],
  factsTitle: "Ficha del proyecto",
  facts: [
    {
      label: "Unidad Académica Responsable",
      value: "Facultad de Ciencias Veterinarias (FCV) – UNICEN",
    },
    {
      label: "Eje Temático / Cátedra Sostén",
      value: "Nutrición y Ecología Animal (FCV)",
    },
    {
      label: "Cátedras Integradas de Apoyo",
      value: "Microbiología y Virología (FCV)",
    },
    {
      label: "Autora e Impulsora Principal",
      value: "Micaela Noemí Guzman",
    },
    {
      label: "Equipo Estudiantil Ejecutor",
      value: "Abril Petz y Agustina Lucía Pereyra",
    },
    {
      label: "Docentes Tutores",
      value: "Guillermo Milano, María Laura Doumecq y María Silvia Alzuagaray",
    },
    {
      label: "Desarrollo e Infraestructura Web",
      value: "Santiago Santillan y Eliana Melina Choque — Ciencias Exactas (FCEx)",
    },
    {
      label: "Lugar de Relevamiento",
      value: "Dique / Lago del Fuerte, Tandil, Buenos Aires",
    },
    {
      label: "Fecha de Relevamiento",
      value: "Septiembre – Diciembre 2026",
    },
  ],
};

/* ------------------------------------------------------------------ */
/*  Sección: Especies                                                  */
/* ------------------------------------------------------------------ */

export type SpeciesItem = {
  name: string;
  scientificName: string;
  description: string;
  image: string;
  alt: string;
};

export const SPECIES = {
  id: "especies",
  eyebrow: "Fauna del lago",
  title: "Especies objetivo de la intervención",
  items: [
    {
      name: "Carpinchos",
      scientificName: "Hydrochoerus hydrochaeris",
      description:
        "Herbívoros mamíferos semi-acuáticos y fermentadores cecales.",
      image: "/images/especie-carpincho.jpg",
      alt: "Carpincho (Hydrochoerus hydrochaeris) en el agua entre juncos del Lago del Fuerte",
    },
    {
      name: "Aves acuáticas nativas",
      scientificName: "Anas flavirostris · Anas georgica · Dendrocygna viduata",
      description:
        "Patos silvestres, gallaretas y macás que habitan las orillas del lago.",
      image: "/images/especie-aves.jpg",
      alt: "Patos silvestres nativos nadando en el Lago del Fuerte",
    },
    {
      name: "Gansos domésticos / asilvestrados",
      scientificName: "Anser anser",
      description:
        "Población introducida de alto contacto e interacción alimentaria directa con el público.",
      image: "/images/especie-ganso.jpg",
      alt: "Ganso doméstico asilvestrado en la costa del Lago del Fuerte",
    },
  ] satisfies SpeciesItem[],
};

/* ------------------------------------------------------------------ */
/*  Sección: Red UNICEN (facultades)                                   */
/* ------------------------------------------------------------------ */

export type FacultyItem = {
  icon: LucideIcon;
  name: string;
  contribution: string;
};

export const FACULTIES = {
  id: "red-unicen",
  eyebrow: "Red UNICEN",
  title: "Articulación interdisciplinaria (Red UNICEN)",
  intro:
    "Cuatro facultades de la UNICEN articulan sus saberes para potenciar el alcance técnico y social de la intervención.",
  items: [
    {
      icon: Stethoscope,
      name: "Ciencias Veterinarias (FCV)",
      contribution:
        "Diagnóstico biológico, nutricional, etológico y de bioseguridad/zoonosis.",
    },
    {
      icon: Users,
      name: "Ciencias Humanas (FCH)",
      contribution:
        "Abordaje comunitario, dinamización del espacio público y evaluación de impacto socioambiental. Preparación de juegos didácticos para los niños y charlas a los adultos (recursos pedagógicos y expresivos).",
    },
    {
      icon: Code2,
      name: "Ciencias Exactas (FCEx)",
      contribution:
        "Desarrollo web informativo y arquitectura digital mediante códigos QR dinámicos para encuestas accesibles.",
    },
    {
      icon: BarChart3,
      name: "Ciencias Económicas (FCE)",
      contribution:
        "Procesamiento estadístico de datos muestrales (impacto pedagógico de las encuestas) y estrategia de marketing/comunicación institucional para convocar colegios mediante flyers.",
    },
  ] satisfies FacultyItem[],
};

/* ------------------------------------------------------------------ */
/*  Sección: Propuesta de acción (el stand)                            */
/* ------------------------------------------------------------------ */

export type PlanStep = { title: string; description: string };
export type PlanCard = { icon: LucideIcon; title: string; description: string };

export const ACTION_PLAN = {
  id: "stand",
  eyebrow: "El stand",
  title: "Propuesta de acción",
  intro:
    "El proyecto se ejecutará a lo largo de cuatro (4) jornadas presenciales en puntos estratégicos del Lago del Fuerte.",
  standBlock: {
    letter: "A",
    title: "Stand de concientización itinerante",
    steps: [
      {
        title: "Espacio didáctico infantil «Aprender Jugando»",
        description:
          "Dinámicas de clasificación de dieta natural vs. antrópica y acreditación de «Cuidadores de la Fauna».",
      },
      {
        title: "Atención a adultos y divulgación",
        description:
          "Paneles informativos y asesoramiento técnico veterinario.",
      },
      {
        title: "Convocatoria a escuelas",
        description:
          "Estrategia de comunicación de la Facultad de Económicas mediante la elaboración y difusión de flyers institucionales para atraer delegaciones escolares invitadas.",
      },
    ] satisfies PlanStep[],
  },
  dataBlock: {
    letter: "B",
    title: "Procesamiento de datos y difusión web",
    items: [
      {
        icon: BarChart3,
        title: "Tratamiento de datos (Económicas)",
        description:
          "Tabulación, análisis estadístico y elaboración de un informe cuantitativo de impacto social.",
      },
      {
        icon: Globe,
        title: "Plataforma digital (Exactas)",
        description:
          "Este sitio: publicación de infografías, material educativo digital, resultados de las encuestas y memoria del proyecto.",
      },
    ] satisfies PlanCard[],
  },
};

/* ------------------------------------------------------------------ */
/*  Sección: Jornadas (primera jornada + próximas fechas)              */
/* ------------------------------------------------------------------ */

export type Photo = { src: string; alt: string };

export const JORNADAS = {
  id: "jornadas",
  eyebrow: "Jornadas en el lago",
  title: "Así fue nuestra primera jornada",
  paragraphs: [
    "En el marco del proyecto realizamos la primera jornada en el Lago del Fuerte. Instalamos el stand, estrenamos los primeros juegos y charlamos con las familias sobre por qué no hay que alimentar a la fauna del lago.",
    "Además entregamos los primeros diplomas de «Cuidadores de la Fauna» a chicos y chicas que se comprometieron a promover una convivencia responsable entre los vecinos de Tandil y los animales del lago.",
  ],
  photos: [
    { src: "/images/jornada/diplomas.jpg", alt: "Dos chicos muestran sus diplomas de Cuidadores de la Fauna frente al stand" },
    { src: "/images/jornada/stand.jpg", alt: "El stand del proyecto armado en el parque del Lago del Fuerte" },
    { src: "/images/jornada/telescopio.jpg", alt: "Un chico observa aves del lago con un telescopio" },
    { src: "/images/jornada/rompecabezas.jpg", alt: "Chicos arman un rompecabezas de la fauna sobre el pasto" },
    { src: "/images/jornada/huellas.jpg", alt: "Juego de huellas de animales sobre una lona en el pasto" },
    { src: "/images/jornada/juego-dieta.jpg", alt: "Chicos juegan a clasificar alimentos en la mesa del stand" },
    { src: "/images/jornada/clasificacion.jpg", alt: "Un chico clasifica tarjetas en cajas de colores" },
    { src: "/images/jornada/supercomadreja.jpg", alt: "Afiche «¡Supercomadreja! Sus superpoderes» colgado en el stand" },
    { src: "/images/jornada/carteles.jpg", alt: "Cartel hecho a mano: «Los carpinchos son de la fauna, no son mascotas»" },
  ] satisfies Photo[],
  next: {
    title: "¡Vení a jugar y aprender en familia!",
    description:
      "Te esperamos en el stand de Alimentar y Alterar, en el Lago del Fuerte (Av. Alvear y Dr. Saavedra Lamas), cerca del área protegida.",
    time: "15 a 18 h",
    dates: ["Domingo 8 de noviembre", "Domingo 22 de noviembre", "Domingo 6 de diciembre"],
    flyer: {
      src: "/images/flyer-jornadas.jpg",
      alt: "Flyer: Vení a jugar y aprender en familia. Próximas fechas 8 y 22 de noviembre y 6 de diciembre, de 15 a 18 h, en el Lago del Fuerte.",
      width: 899,
      height: 1599,
    },
  },
};

/* ------------------------------------------------------------------ */
/*  Sección: Equipo (álbum por facultad)                               */
/* ------------------------------------------------------------------ */

export type TeamGroup = Photo & { name: string };

export const EQUIPO = {
  id: "equipo",
  eyebrow: "Equipo",
  title: "Quienes hacemos Alimentar y Alterar",
  intro:
    "Estudiantes de cuatro facultades de la UNICEN que estuvieron en la primera jornada.",
  group: { src: "/images/equipo/todos.jpg", alt: "Foto grupal de todo el equipo frente al stand en el Lago del Fuerte" },
  groups: [
    { name: "Gestión del proyecto", src: "/images/equipo/gestion.jpg", alt: "El equipo de gestión del proyecto junto al stand" },
    { name: "Ciencias Veterinarias", src: "/images/equipo/veterinaria.jpg", alt: "Estudiantes de Veterinaria en el parque del lago" },
    { name: "Ciencias Humanas", src: "/images/equipo/humanas.jpg", alt: "Estudiantes de Humanas en el parque del lago" },
    { name: "Ciencias Económicas", src: "/images/equipo/economicas.jpg", alt: "Estudiantes de Económicas en el parque del lago" },
    { name: "Ciencias Exactas", src: "/images/equipo/exactas.jpg", alt: "Estudiantes de Exactas en el parque del lago" },
  ] satisfies TeamGroup[],
};

/* ------------------------------------------------------------------ */
/*  Sección: Participá (sumate al equipo)                              */
/* ------------------------------------------------------------------ */

export type JoinChip = { label: string; icon: LucideIcon };

export const JOIN = {
  id: "participa",
  eyebrow: "Sumate",
  title: "¡Estamos buscando estudiantes para sumar al equipo!",
  description:
    "Convocamos estudiantes de las cuatro facultades de la UNICEN. Completá el formulario de inscripción y súmate al equipo ejecutor del proyecto.",
  chips: [
    { label: "Veterinaria", icon: PawPrint },
    { label: "Humanas", icon: Users },
    { label: "Económicas", icon: BarChart3 },
    { label: "Exactas", icon: Code2 },
  ] satisfies JoinChip[],
  ctaLabel: "Completar formulario de inscripción",
  /** Textos que se muestran cuando INSCRIPCIONES_ABIERTAS es false. */
  closed: {
    title: "La convocatoria de este año ya cerró",
    description:
      "¡Gracias a todos los estudiantes que se inscribieron! Pronto vamos a anunciar la próxima convocatoria.",
    badge: "Inscripciones cerradas",
  },
  survey: {
    title: "Encuesta ciudadana",
    description:
      "Contanos cómo te relacionás con la fauna del Lago del Fuerte. Son unas pocas preguntas y nos ayudan a medir el impacto del proyecto.",
    /** Texto mientras SURVEY_FORM_URL esté vacía. */
    upcomingDescription:
      "Próximamente vas a poder participar de la encuesta sobre convivencia con la fauna del lago.",
    ctaLabel: "Participar de la encuesta",
    disabledLabel: "Disponible próximamente",
  },
};

/* ------------------------------------------------------------------ */
/*  Footer                                                             */
/* ------------------------------------------------------------------ */

export const FOOTER = {
  name: SITE_NAME,
  tagline: SITE_TAGLINE,
  institution:
    "Facultad de Ciencias Veterinarias — UNICEN",
  linksTitle: "Secciones",
  credits:
    "Proyecto de Extensión FCV – UNICEN · Sitio desarrollado por Ciencias Exactas (FCEx) · Prototype 2026",
};
