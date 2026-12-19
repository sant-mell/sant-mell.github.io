/* ----------------------------------------------------------------------------
 * Site content in all four languages Santiago speaks. English is the default.
 * Only human-readable prose lives here; icons, URLs, dates, numbers, tech-stack
 * chips, and proper nouns stay in the page as language-neutral data.
 * ------------------------------------------------------------------------- */

export type Locale = "en" | "es" | "pt" | "nl";

export const LOCALES: { code: Locale; label: string; name: string }[] = [
  { code: "en", label: "EN", name: "English" },
  { code: "es", label: "ES", name: "Español" },
  { code: "pt", label: "PT", name: "Português" },
  { code: "nl", label: "NL", name: "Nederlands" },
];

interface SectionCopy {
  eyebrow: string;
  title: string;
  intro?: string;
}

export interface Dict {
  hero: {
    prefix: string;
    roles: string[];
    /** Work-authorisation chips shown on the hero card. */
    workRights: string[];
    cv: string;
    cardRole: string;
  };
  ui: {
    viewOnGithub: string;
    viewOnLinkedin: string;
    playInBrowser: string;
    visitSite: string;
    viewReport: string;
    pixelpalsSite: string;
    contactEmail: string;
    contactWhatsapp: string;
    contactCall: string;
    benchSequential: string;
    benchParallel: string;
    benchFaster: string;
    viewCredential: string;
    soundOn: string;
    soundOff: string;
  };
  statLabels: Record<string, string>;
  sections: {
    projects: SectionCopy;
    skills: SectionCopy;
    github: SectionCopy;
    experience: SectionCopy;
    academics: SectionCopy;
    certifications: SectionCopy;
    whereFrom: SectionCopy;
  };
  leadershipTitle: string;
  courseworkTitle: string;
  globeCaption: string;
  footer: { location: string; citizenship: string; builtWith: string };
  projectDescriptions: string[];
  experiences: { role: string; detail: string; periodNote?: string; tags?: string[] }[];
  certNames: string[];
  metrics: { label: string; detail: string }[];
  skillTitles: string[];
  coursework: string[];
  leadership: { pre: string; post: string }[];
  whereFrom: { title: string; body: string }[];
  languageBadges: string[];
}

export const translations: Record<Locale, Dict> = {
  en: {
    hero: {
      prefix: "Santiago is a",
      roles: [
        "CS Student",
        "Full-stack developer",
        "Co-founder of R.E.X.",
        "Intern @ PMI",
        "Vice President of SATI",
        "Polyglot",
      ],
      workRights: ["Work rights: EU, MX, BR & MERCOSUR"],
      cv: "Download CV (PDF)",
      cardRole: "IT Consumer Intern @ PMI | CS @ Tec de Monterrey | Co-founder of R.E.X. (Ideathón Teletón 2026 winner), in validation",
    },
    ui: {
      viewOnGithub: "View on GitHub",
      viewOnLinkedin: "View on LinkedIn",
      playInBrowser: "Play in browser",
      visitSite: "Visit site",
      viewReport: "View report",
      pixelpalsSite: "PixelPals site",
      contactEmail: "Email",
      contactWhatsapp: "WhatsApp",
      contactCall: "Call",
      benchSequential: "Sequential",
      benchParallel: "Parallel",
      benchFaster: "faster",
      viewCredential: "View credential",
      soundOn: "Turn sound off",
      soundOff: "Turn sound on",
    },
    statLabels: {
      endpoints: "REST endpoints",
      schemaLoc: "schema LOC",
      procedures: "stored procedures",
      frameworks: "frameworks",
      levels: "themed levels",
      servicePages: "service pages",
      clientSite: "client site",
      buildTime: "to build",
      winner: "Winner",
      ideathonOverall: "overall",
      teamsCompeted: "teams competed",
      daysToBuild: "days to build",
      languages: "languages",
      optionsCompared: "options compared",
      splitStrategies: "split strategies",
      videosReviewed: "videos reviewed",
    },
    sections: {
      projects: {
        eyebrow: "Projects",
        title: "A few things I've built",
        intro:
          "IoT firmware on ESP32, full-stack web apps, browser games, and parallel processing in Python, and financial data modeling in Power BI.",
      },
      skills: {
        eyebrow: "Skills",
        title: "Technical toolkit",
        intro:
          "The languages, systems, and tools I work with.",
      },
      github: {
        eyebrow: "On GitHub",
        title: "What I've been building",
        intro: "My public commit history. Hover the link to preview the profile.",
      },
      experience: {
        eyebrow: "Experience",
        title: "Where I've worked",
        intro:
          "An IT internship at Philip Morris México, teaching English in the Netherlands, Python in a Mexican middle school, and mentoring first-year students at Tec.",
      },
      academics: { eyebrow: "Academics", title: "How I'm doing at Tec" },
      certifications: {
        eyebrow: "Certifications",
        title: "Certifications & awards",
      },
      whereFrom: {
        eyebrow: "Where I'm from",
        title: "Three countries, four languages",
        intro:
          "I grew up in a Brazilian-Portuguese household, did the IB Diploma in the Netherlands, and now study Computer Science in Mexico City. I hold Mexican, Brazilian, and Portuguese (EU) citizenship, so I can work across the EU, Mexico, and Brazil without sponsorship.",
      },
    },
    leadershipTitle: "Leadership & Community",
    courseworkTitle: "Relevant Coursework",
    globeCaption: "São Paulo · Rotterdam · Mexico City",
    footer: {
      location:
        "Greater Mexico City",
      citizenship:
        "Mexican, Brazilian, and Portuguese (EU) citizen · I can work across the EU, EEA, and Switzerland with no sponsorship, and in Mexico and Brazil as a national, with MERCOSUR residence rights across South America",
      builtWith: "Built with Next.js 16, React 19 and Tailwind CSS 4.",
    },
    projectDescriptions: [
      "A full IoT prototype with occupancy detection, automated barrier control, and cloud telemetry. Embedded firmware on ESP32 talking to cloud services over MQTT.",
      "A freelance website I designed and shipped for DT Construct ICS, a Mexican construction company. Hand-coded in vanilla HTML, CSS, and JavaScript: a six-page services catalog (retail, industrial, infrastructure, special installations, and maintenance), interactive Leaflet maps, and a project gallery of the company's completed work. Live on a custom domain.",
      "A hackathon prototype that routes Mexican water trucks to the most water-stressed areas. Combines satellite climate data with a weighted, safety-aware variation of Dijkstra's algorithm.",
      "A semester-long team project for TC2005B: a roguelike deckbuilder built from scratch, engine included (no framework). An HTML5 Canvas client over an Express REST API of 28 endpoints, backed by a 745-line MySQL schema: 12 tables, 20 stored procedures, 13 analytics views (leaderboards, enemy and difficulty win rates, card popularity), and 7 triggers that keep player stats and run history in sync. Mid-duel state is checkpointed as JSON so a run resumes exactly where it left off, with cascade deletes and 35 indexes.",
      "A browser Breakout built from scratch on a custom HTML5 Canvas engine (no framework): an OOP hierarchy of Ball, Paddle, and Brick over a shared GameObject base and a small Vector library, driven by a delta-time loop for frame-rate-independent physics. The twist: tilting the paddle 30 degrees rotates it through the canvas transform and redirects the ball's bounce vector to aim into corners. Three themed levels (disco, hip hop, rock), each with its own sprites and music.",
      "A hand-built DFA lexer (explicit transition table, no regex) extended into a parallel syntax highlighter, benchmarked at about 6x speedup over a sequential baseline: 60 Python files, 8 MB, on 16 cores.",
      "This site. React 19, Tailwind 4, and a static export build, with a glassy dark UI over an animated WebGL shader background, an interactive three.js globe, and live link previews.",
      "In progress: working through the react-admin tutorial with Material UI, TypeScript, and a JSONPlaceholder-backed data provider, plus a custom auth provider. Practice ahead of a TC2007B course project for a government partner still to be confirmed, likely Mexico's Secretaria de Economia or Secretaria de Salud.",
      "A gamified routine buddy for children with cognitive disabilities and their caregivers, built by a five-person team in two days at the Ideathon Teletón 2026 in Mexico City, where it won overall. It's now being reviewed by experts, with support from the Wadhwani Foundation, to turn it into a real product. I built the working prototype.",
      "In progress: a Power BI project on where 200,000 MXN of savings should go. A Python build script holds every sourced figure (dated rate observations, Banxico's rate decisions, 2026 ISR and UMA parameters) and generates the CSVs and Excel workbook behind the semantic model. The rate history is cross-checked against 402 videos of the Germán Mi Amigo Dinero channel from 2023 to 2026: as Banxico cut from 11.25% to 6.50%, SOFIPOs kept 15% headline rates only by shrinking the capped balance to about 10,000 to 25,000 MXN and adding conditions. It compares 14 options across banks, SOFIPOs, fintechs, CETES, and the S&P 500 through GBM, net of ISR withholding and within IPAB and Prosofipo protection limits. At 200,000 MXN for a year, a split that fills capped promotional tiers first nets about 12.4%, against 6.3% to 8.7% for any single product. The report pages are still being built.",
      "A voice AI apprentice built for Hack-Nation x ElevenLabs, the 7th Global AI Hackathon (Challenge 01: The AI Apprentice). It watches an expert work on a shared screen, asks why at natural pauses through an ElevenLabs voice interviewer, and turns the answers into a clickable Work Map: each step keeps a redacted screen frame, the decision, the expert's reasoning, and its guardrails. An ElevenLabs tutor then coaches a new hire on a case the expert never showed, in a sandbox ERP where a wrong decision is stopped before it is saved. React and Vite front end, Python FastAPI back end with frame analysis, redaction, and guardrail checks.",
      "A growth-tracking platform for children in day-care centers, built with a team for the TC2007B course. It is a non-governmental academic preview that imitates an ISSSTE-style interface, with fictitious data only. Because it handles children's identities and health data, security drove the design. Names, CURP and guardian contacts are encrypted field by field with AES-256-GCM, and CURP lookups use an HMAC-SHA256 blind index so the plaintext is never compared. Staff passwords are hashed with Argon2, logins are rate-limited, and accounts lock after 5 failed attempts. Sessions are 15-minute JWTs in HttpOnly, Secure, SameSite=Strict cookies, and the role and account status are re-read from the database on every request, so revoking a user takes effect immediately. Access control is enforced on the server with role checks plus per-row scope filters (region, state, day-care center) against IDOR, every SQL query is parameterized, and the whole stack runs over HTTPS. Growth status is computed with the WHO and CDC LMS method. It has not been audited, and it still lacks MFA and an audit log.",
      "An entry for the GAR-LCIA Hackathon on international arbitration, in progress in a private repository. Before accepting a case, an arbitrator must disclose any tie that could raise doubts about their independence, including ties to companies anywhere in a party's corporate group, across countries. The tool checks the arbitrator's own client list against the case and against each party's global group of companies from GLEIF, the public register of legal entities: for Shell plc that is 152 companies, 39 of which a search for \"shell\" would miss. Security drives the design, because a client list is confidential. It runs only on the arbitrator's own machine, on the Python standard library with no database, and the client list never leaves it. Only party names go to GLEIF, mixed with decoy names so a lookup does not reveal which company is being checked, and an on-screen meter lists everything that left the machine. The local server answers only its own page, checking Host and Origin headers against DNS rebinding and cross-site requests, and every outside name is rendered as text, never as HTML. Each step goes into a SHA-256 hash chain that exposes any later edit and can be verified offline. AI only proposes: each suggestion must quote its source and wait for a tick, which is also the defence against prompt injection, and the statement comes from fixed templates, with a plain-code check that flags fees or other case names before they leak. It has not been audited, and the record is not anchored to an outside timestamp.",
    ],
    experiences: [
      {
        role: "IT Consumer Intern",
        periodNote: "expected",
        detail:
          "Hybrid internship through Pro Meritum, Central de Talento Universitario (Fundación Pro Universitaria A.C.), supporting IT for consumer-facing digital platforms and services. 30 hours a week alongside full-time studies.",
        tags: ["Enterprise IT", "Digital Platforms", "Consumer Technology"],
      },
      {
        role: "English Language Teacher",
        detail:
          "Immersive, play-based English instruction for 165 children (ages 4 to 12) in a multicultural summer-camp setting, using English, Spanish, and Portuguese to support classroom management and cross-cultural understanding.",
      },
      {
        role: "Python Instructor",
        detail:
          "Designed and taught a Python curriculum for middle-school students: variables, loops, conditionals, functions, and problem solving with Replit and Turtle, plus assessments and feedback.",
      },
      {
        role: "Volunteer & Peer Mentor",
        detail:
          "Graduate of the Peer Mentorship Program. Guided new students through their first year, academically and socially.",
      },
      {
        role: "Media Logistics Assistant",
        detail:
          "Optimized last-mile print distribution routes for NRC, De Telegraaf, AD, and others under strict daily time constraints.",
      },
    ],
    certNames: [
      "Participant, Ignite Bootcamp: Idea to Plan (Mexico)",
      "Participant, Hack-Nation 7th Global AI Hackathon",
      "Overall Winner, Ideathon Teletón 2026",
      "Networking Academy Learn-A-Thon 2025",
      "Universitas 21 Global Citizenship",
      "IB Diploma, 33/45",
      "Excellence in English Award",
    ],
    metrics: [
      { label: "University GPA", detail: "out of 100, Tec de Monterrey" },
      { label: "IB Diploma", detail: "Excellence in English" },
      { label: "Expected Graduation", detail: "May 2028, B.S. Computer Science (ITC). Degree conferral Jun/Jul 2028." },
      { label: "Languages", detail: "two native, English C1, Dutch A1" },
    ],
    skillTitles: ["Languages", "Systems & Networking", "Tools & Web"],
    coursework: [
      "Data Structures",
      "OOP (C++)",
      "Device Interconnection (IoT)",
      "Embedded Systems & IoT",
      "Databases",
      "Software Engineering",
      "Web Development",
      "Advanced AI for Data Science",
      "Data Analytics & AI Tools",
      "Computational Thinking",
      "Differential Equations",
    ],
    leadership: [
      { pre: "Vice President, ", post: ", the Computer Science student society (Campus Santa Fe) · 5th semester. Bringing in sponsors, organising a hackathon, building the student community, and running company visits so new students can see where the degree leads." },
      { pre: "Former Vice President, ", post: " (Campus Santa Fe) · 4th semester" },
      { pre: "", post: " (CSF)" },
      { pre: "", post: " Chapter member (CSF)" },
      { pre: "", post: ", Tec de Monterrey · since 2nd semester" },
      { pre: "Head of Charity, ", post: " (Buy a Tulip, Help a Girl · Red Cross relief)" },
    ],
    whereFrom: [
      {
        title: "Brazilian Roots",
        body: "Native Portuguese and Spanish speaker, raised in a Brazilian-Portuguese household.",
      },
      {
        title: "IB Diploma, Netherlands",
        body: "Completed the International Baccalaureate (33/45) at Rotterdam International Secondary School with an Excellence in English award.",
      },
      {
        title: "CS, Mexico City",
        body: "Studying Computer Science and Technology at Tec de Monterrey, Campus Santa Fe, in the Santa Fe district of Mexico City.",
      },
    ],
    languageBadges: [
      "Portuguese, Native",
      "Spanish, Native",
      "English, C1",
      "Dutch, A1",
    ],
  },

  es: {
    hero: {
      prefix: "Santiago es un",
      roles: [
        "Estudiante de ITC",
        "Desarrollador full-stack",
        "Cofundador de R.E.X.",
        "Practicante @ PMI",
        "Vicepresidente de SATI",
        "Políglota",
      ],
      workRights: ["Permiso laboral: UE, MX, BR y MERCOSUR"],
      cv: "Descargar CV (PDF)",
      cardRole: "Practicante de IT Consumer @ PMI | CS @ Tec de Monterrey | Cofundador de R.E.X. (ganador del Ideathón Teletón 2026), en validación",
    },
    ui: {
      viewOnGithub: "Ver en GitHub",
      viewOnLinkedin: "Ver en LinkedIn",
      playInBrowser: "Jugar en el navegador",
      visitSite: "Ver sitio",
      viewReport: "Ver reporte",
      pixelpalsSite: "Sitio de PixelPals",
      contactEmail: "Correo",
      contactWhatsapp: "WhatsApp",
      contactCall: "Llamar",
      benchSequential: "Secuencial",
      benchParallel: "Paralelo",
      benchFaster: "más rápido",
      viewCredential: "Ver credencial",
      soundOn: "Apagar el sonido",
      soundOff: "Encender el sonido",
    },
    statLabels: {
      endpoints: "endpoints REST",
      schemaLoc: "líneas de esquema",
      procedures: "procedimientos",
      frameworks: "frameworks",
      levels: "niveles temáticos",
      servicePages: "páginas de servicios",
      clientSite: "sitio del cliente",
      buildTime: "de desarrollo",
      winner: "Ganador",
      ideathonOverall: "general",
      teamsCompeted: "equipos participantes",
      daysToBuild: "días de desarrollo",
      languages: "idiomas",
      optionsCompared: "opciones comparadas",
      splitStrategies: "estrategias de reparto",
      videosReviewed: "videos revisados",
    },
    sections: {
      projects: {
        eyebrow: "Proyectos",
        title: "Algunas cosas que he construido",
        intro:
          "Firmware IoT en ESP32, aplicaciones web full-stack, juegos en el navegador, cómputo paralelo en Python y modelado de datos financieros en Power BI.",
      },
      skills: {
        eyebrow: "Habilidades",
        title: "Kit técnico",
        intro:
          "Los lenguajes, sistemas y herramientas con los que trabajo.",
      },
      github: {
        eyebrow: "En GitHub",
        title: "Lo que he estado construyendo",
        intro:
          "Mi historial público de commits. Pasa el cursor por el enlace para previsualizar el perfil.",
      },
      experience: {
        eyebrow: "Experiencia",
        title: "Dónde he trabajado",
        intro:
          "Prácticas de TI en Philip Morris México, clases de inglés en los Países Bajos, Python en una telesecundaria mexicana y mentoría a estudiantes de primer año en el Tec.",
      },
      academics: { eyebrow: "Académico", title: "Cómo me va en el Tec" },
      certifications: {
        eyebrow: "Certificaciones",
        title: "Certificaciones y premios",
      },
      whereFrom: {
        eyebrow: "De dónde vengo",
        title: "Tres países, cuatro idiomas",
        intro:
          "Crecí en un hogar brasileño y portugués, hice el Diploma del IB en los Países Bajos y ahora estudio Ingeniería en Tecnologías Computacionales en la Ciudad de México. Tengo nacionalidad mexicana, brasileña y portuguesa (UE), así que puedo trabajar en la UE, México y Brasil sin patrocinio.",
      },
    },
    leadershipTitle: "Liderazgo y comunidad",
    courseworkTitle: "Cursos relevantes",
    globeCaption: "São Paulo · Róterdam · Ciudad de México",
    footer: {
      location:
        "Zona Metropolitana de la Ciudad de México",
      citizenship:
        "Ciudadano mexicano, brasileño y portugués (UE) · puedo trabajar en la UE, el EEE y Suiza sin patrocinio, y en México y Brasil como nacional, con derecho de residencia MERCOSUR en Sudamérica",
      builtWith: "Hecho con Next.js 16, React 19 y Tailwind CSS 4.",
    },
    projectDescriptions: [
      "Un prototipo IoT completo con detección de ocupación, control automático de barrera y telemetría en la nube. Firmware embebido en ESP32 que habla con servicios en la nube por MQTT.",
      "Un sitio web freelance que diseñé y entregué para DT Construct ICS, una empresa mexicana de construcción. Programado a mano en HTML, CSS y JavaScript: un catálogo de servicios de seis páginas (retail, industrial, infraestructura, instalaciones especiales y mantenimiento), mapas interactivos con Leaflet y una galería con las obras terminadas de la empresa. En línea con dominio propio.",
      "Un prototipo de hackathon que enruta camiones de agua mexicanos hacia las zonas con mayor estrés hídrico. Combina datos climáticos satelitales con una variación ponderada y consciente de la seguridad del algoritmo de Dijkstra.",
      "Un proyecto de equipo de un semestre para TC2005B: un deckbuilder roguelike hecho desde cero, motor incluido (sin framework). Un cliente en HTML5 Canvas sobre una API REST en Express de 28 endpoints, respaldada por un esquema MySQL de 745 líneas: 12 tablas, 20 procedimientos almacenados, 13 vistas analíticas (tablas de líderes, tasas de victoria por enemigo y dificultad, popularidad de cartas) y 7 triggers que mantienen sincronizadas las estadísticas del jugador y el historial de partidas. El estado a mitad de duelo se guarda como JSON para reanudar la partida justo donde quedó, con borrados en cascada y 35 índices.",
      "Un Breakout en el navegador hecho desde cero sobre un motor HTML5 Canvas propio (sin framework): una jerarquía POO de Ball, Paddle y Brick sobre una base GameObject común y una pequeña librería Vector, movida por un bucle con delta-time para una física independiente de los FPS. El giro: inclinar la paleta 30 grados la rota con la transformación del canvas y redirige el vector de rebote de la bola hacia las esquinas. Tres niveles temáticos (disco, hip hop, rock), cada uno con sus propios sprites y música.",
      "Un lexer DFA hecho a mano (tabla de transiciones explícita, sin regex) extendido a un resaltador de sintaxis paralelo, con un speedup medido de unas 6x frente a una versión secuencial: 60 archivos de Python, 8 MB, en 16 núcleos.",
      "Este sitio. React 19, Tailwind 4 y una compilación de exportación estática, con una interfaz oscura tipo cristal sobre un fondo shader WebGL animado, un globo interactivo en three.js y vistas previas de enlaces en vivo.",
      "En progreso: recorriendo el tutorial de react-admin con Material UI, TypeScript y un data provider sobre JSONPlaceholder, más un auth provider propio. Práctica previa a un proyecto de la materia TC2007B para un socio formador gubernamental aún por confirmar, probablemente la Secretaría de Economía o la Secretaría de Salud.",
      "Un compañero de rutinas gamificado para niñas y niños con discapacidad cognitiva y sus cuidadores, hecho por un equipo de cinco personas en dos días en el Ideathon Teletón 2026 en la Ciudad de México, donde ganó el primer lugar general. Hoy lo están revisando expertos, con apoyo de la Wadhwani Foundation, para convertirlo en un producto real. Construí el prototipo funcional.",
      "En progreso: un proyecto de Power BI sobre dónde conviene poner 200,000 MXN de ahorro. Un script de Python concentra cada dato con su fuente (observaciones de tasas fechadas, las decisiones de Banxico y los parámetros de ISR y UMA 2026) y genera los CSV y el libro de Excel detrás del modelo semántico. El historial de tasas está contrastado con 402 videos del canal Germán Mi Amigo Dinero de 2023 a 2026: mientras Banxico bajaba la tasa de 11.25% a 6.50%, las SOFIPOs mantuvieron tasas anunciadas de 15% solo reduciendo el saldo con tope a unos 10,000 a 25,000 MXN y agregando condiciones. Compara 14 opciones entre bancos, SOFIPOs, fintechs, CETES y el S&P 500 vía GBM, netas de la retención de ISR y dentro de los límites de protección del IPAB y Prosofipo. Con 200,000 MXN a un año, repartir el dinero llenando primero los tramos promocionales con tope rinde cerca de 12.4% neto, contra 6.3% a 8.7% de cualquier producto por sí solo. Las páginas del reporte siguen en construcción.",
      "Un aprendiz de IA por voz creado para Hack-Nation x ElevenLabs, el 7.º Global AI Hackathon (Challenge 01: The AI Apprentice). Observa a un experto trabajar en pantalla compartida, pregunta el porqué en pausas naturales con un entrevistador de voz de ElevenLabs y convierte las respuestas en un Work Map interactivo: cada paso conserva un fotograma de pantalla censurado, la decisión, el razonamiento del experto y sus salvaguardas. Después un tutor de ElevenLabs guía a una persona nueva en un caso que el experto nunca mostró, dentro de un ERP de práctica donde una decisión equivocada se detiene antes de guardarse. Front end en React y Vite, back end en Python con FastAPI para análisis de fotogramas, censura y verificación de salvaguardas.",
      "Una plataforma de seguimiento del crecimiento de niñas y niños en estancias infantiles, hecha en equipo para el curso TC2007B. Es una vista previa académica no gubernamental que imita una interfaz estilo ISSSTE, con datos exclusivamente ficticios. Como maneja identidades y datos de salud de menores, la seguridad guió el diseño. Nombres, CURP y contactos de tutores se cifran campo por campo con AES-256-GCM, y las búsquedas por CURP usan un índice ciego HMAC-SHA256 para no comparar nunca el texto plano. Las contraseñas del personal se guardan con Argon2, el inicio de sesión tiene límite de intentos y las cuentas se bloquean tras 5 fallos. Las sesiones son JWT de 15 minutos en cookies HttpOnly, Secure y SameSite=Strict, y el rol y el estado de la cuenta se leen de la base de datos en cada petición, así que dar de baja a un usuario surte efecto de inmediato. El control de acceso se aplica en el servidor con roles y filtros de alcance por fila (región, estado, estancia) contra IDOR, toda consulta SQL es parametrizada y todo corre sobre HTTPS. El estado de crecimiento se calcula con el método LMS de la OMS y el CDC. No ha sido auditado y aún le faltan MFA y una bitácora de auditoría.",
      "Un proyecto para el GAR-LCIA Hackathon sobre arbitraje internacional, en desarrollo en un repositorio privado. Antes de aceptar un caso, un árbitro debe revelar cualquier vínculo que pueda generar dudas sobre su independencia, incluidos los vínculos con empresas de cualquier parte del grupo corporativo de una parte, en distintos países. La herramienta compara la lista de clientes del propio árbitro con el caso y con el grupo global de empresas de cada parte según GLEIF, el registro público de entidades legales: para Shell plc son 152 empresas, y una búsqueda por \"shell\" pasaría por alto 39. La seguridad guía el diseño, porque una lista de clientes es confidencial. Corre solo en la computadora del árbitro, con la biblioteca estándar de Python y sin base de datos, y la lista de clientes nunca sale de ella. A GLEIF solo van los nombres de las partes, mezclados con nombres señuelo para que una consulta no revele qué empresa se está revisando, y un indicador en pantalla muestra todo lo que salió del equipo. El servidor local solo responde a su propia página, revisa los encabezados Host y Origin contra DNS rebinding y peticiones entre sitios, y todo nombre externo se muestra como texto, nunca como HTML. Cada paso se registra en una cadena de hashes SHA-256 que delata cualquier edición posterior y se puede verificar sin conexión. La IA solo propone: cada sugerencia debe citar su fuente y esperar una confirmación, que también es la defensa contra la inyección de prompts, y la declaración sale de plantillas fijas, con una revisión en código que marca honorarios u otros nombres de casos antes de que se filtren. No ha sido auditado, y el registro no está anclado a un sello de tiempo externo.",
    ],
    experiences: [
      {
        role: "Practicante de TI (IT Consumer)",
        periodNote: "previsto",
        detail:
          "Prácticas híbridas a través de Pro Meritum, Central de Talento Universitario (Fundación Pro Universitaria A.C.), apoyando a TI en plataformas y servicios digitales orientados al consumidor. 30 horas a la semana junto con mis estudios de tiempo completo.",
        tags: ["TI empresarial", "Plataformas digitales", "Tecnología de consumo"],
      },
      {
        role: "Profesor de inglés",
        detail:
          "Enseñanza de inglés inmersiva y basada en el juego para 165 niños (de 4 a 12 años) en un campamento de verano multicultural, usando inglés, español y portugués para apoyar la gestión del aula y el entendimiento intercultural.",
      },
      {
        role: "Instructor de Python",
        detail:
          "Diseñé e impartí un currículo de Python para estudiantes de secundaria: variables, bucles, condicionales, funciones y resolución de problemas con Replit y Turtle, además de evaluaciones y retroalimentación.",
      },
      {
        role: "Voluntario y mentor par",
        detail:
          "Egresado del Programa de Mentoría entre Pares. Acompañé a nuevos estudiantes en su primer año, en lo académico y en lo social.",
      },
      {
        role: "Asistente de logística de medios",
        detail:
          "Optimicé rutas de distribución de prensa de última milla para NRC, De Telegraaf, AD y otros, bajo estrictas restricciones de tiempo diarias.",
      },
    ],
    certNames: [
      "Participante, Ignite Bootcamp: Idea to Plan (México)",
      "Participante, Hack-Nation 7th Global AI Hackathon",
      "Primer lugar general, Ideathon Teletón 2026",
      "Networking Academy Learn-A-Thon 2025",
      "Universitas 21 Global Citizenship",
      "Diploma del IB, 33/45",
      "Excellence in English Award",
    ],
    metrics: [
      { label: "Promedio universitario", detail: "sobre 100, Tec de Monterrey" },
      { label: "Diploma del IB", detail: "Excelencia en Inglés" },
      {
        label: "Graduación prevista",
        detail: "Mayo de 2028, Lic. en Tecnologías Computacionales (ITC). Titulación jun/jul 2028.",
      },
      { label: "Idiomas", detail: "dos nativos, inglés C1, neerlandés A1" },
    ],
    skillTitles: ["Lenguajes", "Sistemas y redes", "Herramientas y web"],
    coursework: [
      "Estructuras de datos",
      "POO (C++)",
      "Interconexión de dispositivos (IoT)",
      "Sistemas embebidos e IoT",
      "Bases de datos",
      "Ingeniería de software",
      "Desarrollo web",
      "IA avanzada para ciencia de datos",
      "Analítica de datos y herramientas de IA",
      "Pensamiento computacional",
      "Ecuaciones diferenciales",
    ],
    leadership: [
      { pre: "Vicepresidente, ", post: ", la sociedad de alumnos de ITC (Campus Santa Fe) · 5º semestre. Consiguiendo patrocinadores, organizando un hackathon, construyendo comunidad estudiantil y coordinando visitas a empresas para que los estudiantes de nuevo ingreso conozcan a dónde lleva la carrera." },
      { pre: "Exvicepresidente, ", post: " (Campus Santa Fe) · 4º semestre" },
      { pre: "", post: " (CSF)" },
      { pre: "", post: " Miembro del capítulo (CSF)" },
      { pre: "", post: ", Tec de Monterrey · desde el 2º semestre" },
      { pre: "Responsable de beneficencia, ", post: " (Buy a Tulip, Help a Girl · apoyo a la Cruz Roja)" },
    ],
    whereFrom: [
      {
        title: "Raíces brasileñas",
        body: "Hablante nativo de portugués y español, criado en un hogar brasileño y portugués.",
      },
      {
        title: "Diploma del IB, Países Bajos",
        body: "Completé el Bachillerato Internacional (33/45) en la Rotterdam International Secondary School con un premio a la Excelencia en Inglés.",
      },
      {
        title: "CC, Ciudad de México",
        body: "Estudio Ingeniería en Tecnologías Computacionales en el Tec de Monterrey, Campus Santa Fe, en la zona de Santa Fe de la Ciudad de México.",
      },
    ],
    languageBadges: [
      "Portugués, nativo",
      "Español, nativo",
      "Inglés, C1",
      "Neerlandés, A1",
    ],
  },

  pt: {
    hero: {
      prefix: "Santiago é um",
      roles: [
        "Estudante de ITC",
        "Desenvolvedor full-stack",
        "Cofundador do R.E.X.",
        "Estagiário @ PMI",
        "Vice-presidente da SATI",
        "Poliglota",
      ],
      workRights: ["Direito de trabalho: UE, MX, BR, MERCOSUL"],
      cv: "Baixar CV (PDF)",
      cardRole: "Estagiário de IT Consumer @ PMI | CS @ Tec de Monterrey | Cofundador do R.E.X. (vencedor do Ideathón Teletón 2026), em validação",
    },
    ui: {
      viewOnGithub: "Ver no GitHub",
      viewOnLinkedin: "Ver no LinkedIn",
      playInBrowser: "Jogar no navegador",
      visitSite: "Ver site",
      viewReport: "Ver relatório",
      pixelpalsSite: "Site da PixelPals",
      contactEmail: "E-mail",
      contactWhatsapp: "WhatsApp",
      contactCall: "Ligar",
      benchSequential: "Sequencial",
      benchParallel: "Paralelo",
      benchFaster: "mais rápido",
      viewCredential: "Ver credencial",
      soundOn: "Desligar o som",
      soundOff: "Ligar o som",
    },
    statLabels: {
      endpoints: "endpoints REST",
      schemaLoc: "linhas de schema",
      procedures: "procedimentos",
      frameworks: "frameworks",
      levels: "níveis temáticos",
      servicePages: "páginas de serviços",
      clientSite: "site do cliente",
      buildTime: "de construção",
      winner: "Vencedor",
      ideathonOverall: "geral",
      teamsCompeted: "equipes participantes",
      daysToBuild: "dias de construção",
      languages: "idiomas",
      optionsCompared: "opções comparadas",
      splitStrategies: "estratégias de divisão",
      videosReviewed: "vídeos analisados",
    },
    sections: {
      projects: {
        eyebrow: "Projetos",
        title: "Algumas coisas que construí",
        intro:
          "Firmware IoT no ESP32, aplicações web full-stack, jogos no navegador, computação paralela em Python e modelagem de dados financeiros em Power BI.",
      },
      skills: {
        eyebrow: "Habilidades",
        title: "Kit técnico",
        intro:
          "As linguagens, os sistemas e as ferramentas com que trabalho.",
      },
      github: {
        eyebrow: "No GitHub",
        title: "O que tenho construído",
        intro:
          "Meu histórico público de commits. Passe o cursor sobre o link para pré-visualizar o perfil.",
      },
      experience: {
        eyebrow: "Experiência",
        title: "Onde trabalhei",
        intro:
          "Estágio de TI na Philip Morris México, aulas de inglês nos Países Baixos, Python no ensino fundamental no México e mentoria a estudantes de primeiro ano no Tec.",
      },
      academics: { eyebrow: "Acadêmico", title: "Como vou no Tec" },
      certifications: {
        eyebrow: "Certificações",
        title: "Certificações e prêmios",
      },
      whereFrom: {
        eyebrow: "De onde venho",
        title: "Três países, quatro idiomas",
        intro:
          "Cresci em uma casa brasileira e portuguesa, fiz o Diploma do IB nos Países Baixos e agora estudo Ciência da Computação na Cidade do México. Tenho nacionalidade mexicana, brasileira e portuguesa (UE), então posso trabalhar na UE, no México e no Brasil sem patrocínio.",
      },
    },
    leadershipTitle: "Liderança e comunidade",
    courseworkTitle: "Disciplinas relevantes",
    globeCaption: "São Paulo · Roterdã · Cidade do México",
    footer: {
      location:
        "Grande Cidade do México",
      citizenship:
        "Cidadão mexicano, brasileiro e português (UE) · posso trabalhar na UE, no EEE e na Suíça sem patrocínio, e no México e no Brasil como nacional, com direito de residência MERCOSUL na América do Sul",
      builtWith: "Feito com Next.js 16, React 19 e Tailwind CSS 4.",
    },
    projectDescriptions: [
      "Um protótipo IoT completo com detecção de ocupação, controle automático de cancela e telemetria na nuvem. Firmware embarcado no ESP32 conversando com serviços de nuvem por MQTT.",
      "Um site freelance que desenhei e entreguei para a DT Construct ICS, uma empresa mexicana de construção. Programado à mão em HTML, CSS e JavaScript: um catálogo de serviços de seis páginas (varejo, industrial, infraestrutura, instalações especiais e manutenção), mapas interativos com Leaflet e uma galeria com as obras concluídas da empresa. No ar com domínio próprio.",
      "Um protótipo de hackathon que roteia caminhões-pipa mexicanos para as áreas com maior estresse hídrico. Combina dados climáticos de satélite com uma variação ponderada e atenta à segurança do algoritmo de Dijkstra.",
      "Um projeto de equipe de um semestre para a matéria TC2005B: um deckbuilder roguelike feito do zero, motor incluído (sem framework). Um cliente em HTML5 Canvas sobre uma API REST em Express de 28 endpoints, apoiada por um esquema MySQL de 745 linhas: 12 tabelas, 20 procedimentos armazenados, 13 views analíticas (rankings, taxas de vitória por inimigo e dificuldade, popularidade de cartas) e 7 triggers que mantêm sincronizadas as estatísticas do jogador e o histórico de partidas. O estado no meio do duelo é salvo como JSON para retomar a partida exatamente de onde parou, com deleções em cascata e 35 índices.",
      "Um Breakout no navegador feito do zero sobre um motor HTML5 Canvas próprio (sem framework): uma hierarquia POO de Ball, Paddle e Brick sobre uma base GameObject comum e uma pequena biblioteca Vector, movida por um loop com delta-time para uma física independente dos FPS. O diferencial: inclinar a raquete 30 graus a rotaciona pela transformação do canvas e redireciona o vetor de rebote da bola para os cantos. Três níveis temáticos (disco, hip hop, rock), cada um com seus próprios sprites e música.",
      "Um lexer DFA feito à mão (tabela de transições explícita, sem regex) estendido para um realçador de sintaxe paralelo, com speedup medido de cerca de 6x sobre uma versão sequencial: 60 arquivos de Python, 8 MB, em 16 núcleos.",
      "Este site. React 19, Tailwind 4 e um build de exportação estática, com uma interface escura estilo vidro sobre um fundo shader WebGL animado, um globo interativo em three.js e pré-visualizações de links ao vivo.",
      "Em andamento: seguindo o tutorial do react-admin com Material UI, TypeScript e um data provider sobre o JSONPlaceholder, além de um auth provider próprio. Prática antes de um projeto da disciplina TC2007B para um parceiro governamental ainda não confirmado, provavelmente a Secretaría de Economía ou a Secretaría de Salud (México).",
      "Um companheiro de rotinas gamificado para crianças com deficiência cognitiva e seus cuidadores, feito por uma equipe de cinco pessoas em dois dias no Ideathon Teletón 2026, na Cidade do México, onde ficou em primeiro lugar geral. Agora está sendo revisado por especialistas, com apoio da Wadhwani Foundation, para virar um produto real. Construí o protótipo funcional.",
      "Em andamento: um projeto de Power BI sobre onde colocar 200.000 MXN de poupança. Um script em Python reúne cada número com sua fonte (observações de taxas datadas, as decisões do Banxico e os parâmetros de ISR e UMA de 2026) e gera os CSVs e a planilha de Excel por trás do modelo semântico. O histórico de taxas é conferido com 402 vídeos do canal Germán Mi Amigo Dinero de 2023 a 2026: enquanto o Banxico cortava a taxa de 11,25% para 6,50%, as SOFIPOs mantiveram taxas anunciadas de 15% só reduzindo o saldo com teto para cerca de 10.000 a 25.000 MXN e adicionando condições. Compara 14 opções entre bancos, SOFIPOs, fintechs, CETES e o S&P 500 via GBM, líquidas da retenção de ISR e dentro dos limites de proteção do IPAB e do Prosofipo. Com 200.000 MXN por um ano, dividir o dinheiro preenchendo primeiro as faixas promocionais com teto rende cerca de 12,4% líquido, contra 6,3% a 8,7% de qualquer produto sozinho. As páginas do relatório ainda estão em construção.",
      "Um aprendiz de IA por voz criado para o Hack-Nation x ElevenLabs, o 7º Global AI Hackathon (Challenge 01: The AI Apprentice). Ele observa um especialista trabalhar em tela compartilhada, pergunta o porquê em pausas naturais com um entrevistador de voz da ElevenLabs e transforma as respostas em um Work Map clicável: cada etapa guarda um quadro de tela com dados ocultados, a decisão, o raciocínio do especialista e suas salvaguardas. Depois, um tutor da ElevenLabs orienta um novo colaborador em um caso que o especialista nunca mostrou, em um ERP de treino onde uma decisão errada é barrada antes de ser salva. Front end em React e Vite, back end em Python com FastAPI para análise de quadros, ocultação de dados e verificação de salvaguardas.",
      "Uma plataforma de acompanhamento do crescimento de crianças em creches, feita em equipe para a disciplina TC2007B. É uma prévia acadêmica não governamental que imita uma interface no estilo do ISSSTE, apenas com dados fictícios. Como lida com identidades e dados de saúde de menores, a segurança guiou o projeto. Nomes, CURP e contatos dos responsáveis são criptografados campo a campo com AES-256-GCM, e as buscas por CURP usam um índice cego HMAC-SHA256 para nunca comparar o texto original. As senhas da equipe são guardadas com Argon2, o login tem limite de tentativas e as contas são bloqueadas após 5 falhas. As sessões são JWTs de 15 minutos em cookies HttpOnly, Secure e SameSite=Strict, e o papel e o status da conta são lidos do banco a cada requisição, então desativar um usuário vale na hora. O controle de acesso é aplicado no servidor com papéis e filtros de escopo por linha (região, estado, creche) contra IDOR, toda consulta SQL é parametrizada e tudo roda sobre HTTPS. O estado de crescimento é calculado com o método LMS da OMS e do CDC. Não foi auditado e ainda faltam MFA e um log de auditoria.",
      "Um projeto para o GAR-LCIA Hackathon sobre arbitragem internacional, em andamento em um repositório privado. Antes de aceitar um caso, um árbitro deve revelar qualquer vínculo que possa gerar dúvidas sobre sua independência, inclusive vínculos com empresas de qualquer parte do grupo corporativo de uma parte, em diferentes países. A ferramenta compara a lista de clientes do próprio árbitro com o caso e com o grupo global de empresas de cada parte segundo o GLEIF, o registro público de entidades legais: para a Shell plc são 152 empresas, e uma busca por \"shell\" deixaria passar 39. A segurança guia o projeto, porque uma lista de clientes é confidencial. Ele roda só no computador do árbitro, com a biblioteca padrão do Python e sem banco de dados, e a lista de clientes nunca sai dele. Ao GLEIF vão apenas os nomes das partes, misturados com nomes falsos para que uma consulta não revele qual empresa está sendo verificada, e um indicador na tela mostra tudo o que saiu da máquina. O servidor local só responde à sua própria página, confere os cabeçalhos Host e Origin contra DNS rebinding e requisições entre sites, e todo nome externo é exibido como texto, nunca como HTML. Cada passo entra em uma cadeia de hashes SHA-256 que denuncia qualquer edição posterior e pode ser verificada offline. A IA só propõe: cada sugestão precisa citar a fonte e esperar uma confirmação, que também é a defesa contra injeção de prompt, e a declaração sai de modelos fixos, com uma checagem em código que marca honorários ou nomes de outros casos antes que vazem. Não foi auditado, e o registro não está ancorado a um carimbo de tempo externo.",
    ],
    experiences: [
      {
        role: "Estagiário de TI (IT Consumer)",
        periodNote: "previsto",
        detail:
          "Estágio híbrido pelo Pro Meritum, Central de Talento Universitario (Fundación Pro Universitaria A.C.), apoiando a TI em plataformas e serviços digitais voltados ao consumidor. 30 horas por semana junto com a graduação em tempo integral.",
        tags: ["TI corporativa", "Plataformas digitais", "Tecnologia de consumo"],
      },
      {
        role: "Professor de inglês",
        detail:
          "Ensino de inglês imersivo e baseado em brincadeiras para 165 crianças (de 4 a 12 anos) em um acampamento de verão multicultural, usando inglês, espanhol e português para apoiar a gestão da turma e o entendimento intercultural.",
      },
      {
        role: "Instrutor de Python",
        detail:
          "Projetei e lecionei um currículo de Python para alunos do ensino fundamental: variáveis, laços, condicionais, funções e resolução de problemas com Replit e Turtle, além de avaliações e feedback.",
      },
      {
        role: "Voluntário e mentor par",
        detail:
          "Formado pelo Programa de Mentoria entre Pares. Acompanhei novos estudantes no primeiro ano, no acadêmico e no social.",
      },
      {
        role: "Assistente de logística de mídia",
        detail:
          "Otimizei rotas de distribuição de jornais de última milha para NRC, De Telegraaf, AD e outros, sob rígidas restrições diárias de tempo.",
      },
    ],
    certNames: [
      "Participante, Ignite Bootcamp: Idea to Plan (México)",
      "Participante, Hack-Nation 7th Global AI Hackathon",
      "Vencedor geral, Ideathon Teletón 2026",
      "Networking Academy Learn-A-Thon 2025",
      "Universitas 21 Global Citizenship",
      "Diploma do IB, 33/45",
      "Excellence in English Award",
    ],
    metrics: [
      { label: "Média universitária", detail: "de 100, Tec de Monterrey" },
      { label: "Diploma do IB", detail: "Excelência em Inglês" },
      {
        label: "Formatura prevista",
        detail: "Maio de 2028, Bacharelado em Ciência da Computação (ITC). Colação de grau jun/jul 2028.",
      },
      { label: "Idiomas", detail: "dois nativos, inglês C1, neerlandês A1" },
    ],
    skillTitles: ["Linguagens", "Sistemas e redes", "Ferramentas e web"],
    coursework: [
      "Estruturas de dados",
      "POO (C++)",
      "Interconexão de dispositivos (IoT)",
      "Sistemas embarcados e IoT",
      "Bancos de dados",
      "Engenharia de software",
      "Desenvolvimento web",
      "IA avançada para ciência de dados",
      "Análise de dados e ferramentas de IA",
      "Pensamento computacional",
      "Equações diferenciais",
    ],
    leadership: [
      { pre: "Vice-presidente, ", post: ", a sociedade de alunos de ITC (Campus Santa Fe) · 5º semestre. Conseguindo patrocinadores, organizando um hackathon, construindo comunidade estudantil e coordenando visitas a empresas para que os calouros conheçam aonde o curso leva." },
      { pre: "Ex-vice-presidente, ", post: " (Campus Santa Fe) · 4º semestre" },
      { pre: "", post: " (CSF)" },
      { pre: "", post: " Membro do capítulo (CSF)" },
      { pre: "", post: ", Tec de Monterrey · desde o 2º semestre" },
      { pre: "Responsável por caridade, ", post: " (Buy a Tulip, Help a Girl · apoio à Cruz Vermelha)" },
    ],
    whereFrom: [
      {
        title: "Raízes brasileiras",
        body: "Falante nativo de português e espanhol, criado em uma casa brasileira e portuguesa.",
      },
      {
        title: "Diploma do IB, Países Baixos",
        body: "Concluí o Bacharelado Internacional (33/45) na Rotterdam International Secondary School com um prêmio de Excelência em Inglês.",
      },
      {
        title: "CC, Cidade do México",
        body: "Estudo Ciência e Tecnologia da Computação no Tec de Monterrey, Campus Santa Fe, no distrito de Santa Fe da Cidade do México.",
      },
    ],
    languageBadges: [
      "Português, nativo",
      "Espanhol, nativo",
      "Inglês, C1",
      "Neerlandês, A1",
    ],
  },

  nl: {
    hero: {
      prefix: "Santiago is een",
      roles: [
        "Informaticastudent",
        "Full-stack developer",
        "Medeoprichter van R.E.X.",
        "Stagiair @ PMI",
        "Vicevoorzitter van SATI",
        "Polyglot",
      ],
      workRights: ["Werkrecht: EU, MX, BR en MERCOSUR"],
      cv: "CV downloaden (PDF)",
      cardRole: "IT Consumer-stagiair @ PMI | CS @ Tec de Monterrey | Medeoprichter van R.E.X. (winnaar Ideathón Teletón 2026), in validatie",
    },
    ui: {
      viewOnGithub: "Bekijk op GitHub",
      viewOnLinkedin: "Bekijk op LinkedIn",
      playInBrowser: "Speel in browser",
      visitSite: "Bekijk site",
      viewReport: "Bekijk rapport",
      pixelpalsSite: "PixelPals-site",
      contactEmail: "E-mail",
      contactWhatsapp: "WhatsApp",
      contactCall: "Bellen",
      benchSequential: "Sequentieel",
      benchParallel: "Parallel",
      benchFaster: "sneller",
      viewCredential: "Bekijk credential",
      soundOn: "Geluid uit",
      soundOff: "Geluid aan",
    },
    statLabels: {
      endpoints: "REST-endpoints",
      schemaLoc: "schema-regels",
      procedures: "stored procedures",
      frameworks: "frameworks",
      levels: "thematische levels",
      servicePages: "servicepagina's",
      clientSite: "clientsite",
      buildTime: "bouwtijd",
      winner: "Winnaar",
      ideathonOverall: "algemeen",
      teamsCompeted: "deelnemende teams",
      daysToBuild: "dagen bouwtijd",
      languages: "talen",
      optionsCompared: "opties vergeleken",
      splitStrategies: "verdeelstrategieën",
      videosReviewed: "video's bekeken",
    },
    sections: {
      projects: {
        eyebrow: "Projecten",
        title: "Een paar dingen die ik heb gebouwd",
        intro:
          "IoT-firmware op de ESP32, full-stack webapps, browsergames, parallelle verwerking in Python en financiële datamodellering in Power BI.",
      },
      skills: {
        eyebrow: "Vaardigheden",
        title: "Technische toolkit",
        intro:
          "De talen, systemen en tools waarmee ik werk.",
      },
      github: {
        eyebrow: "Op GitHub",
        title: "Wat ik heb gebouwd",
        intro:
          "Mijn publieke commit-geschiedenis. Beweeg over de link voor een voorbeeld van het profiel.",
      },
      experience: {
        eyebrow: "Ervaring",
        title: "Waar ik heb gewerkt",
        intro:
          "IT-stage bij Philip Morris México, Engelse les in Nederland, Python op een Mexicaanse middelbare school en begeleiding van eerstejaars studenten aan Tec.",
      },
      academics: { eyebrow: "Studie", title: "Hoe het gaat aan Tec" },
      certifications: {
        eyebrow: "Certificeringen",
        title: "Certificeringen en prijzen",
      },
      whereFrom: {
        eyebrow: "Waar ik vandaan kom",
        title: "Drie landen, vier talen",
        intro:
          "Ik groeide op in een Braziliaans-Portugees gezin, behaalde het IB-diploma in Nederland en studeer nu informatica in Mexico-Stad. Ik heb de Mexicaanse, Braziliaanse en Portugese (EU) nationaliteit, dus ik kan zonder sponsoring in de EU, Mexico en Brazilië werken.",
      },
    },
    leadershipTitle: "Leiderschap en gemeenschap",
    courseworkTitle: "Relevante vakken",
    globeCaption: "São Paulo · Rotterdam · Mexico-Stad",
    footer: {
      location:
        "Grootstedelijk Mexico-Stad",
      citizenship:
        "Mexicaans, Braziliaans en Portugees (EU) staatsburger · ik kan zonder sponsoring werken in de EU, de EER en Zwitserland, en in Mexico en Brazilië als staatsburger, met MERCOSUR-verblijfsrecht in Zuid-Amerika",
      builtWith: "Gemaakt met Next.js 16, React 19 en Tailwind CSS 4.",
    },
    projectDescriptions: [
      "Een volledig IoT-prototype met bezettingsdetectie, automatische slagboombesturing en cloudtelemetrie. Embedded firmware op de ESP32 die via MQTT met clouddiensten communiceert.",
      "Een freelance website die ik ontwierp en opleverde voor DT Construct ICS, een Mexicaans bouwbedrijf. Met de hand gecodeerd in HTML, CSS en JavaScript: een servicecatalogus van zes pagina's (retail, industrieel, infrastructuur, speciale installaties en onderhoud), interactieve Leaflet-kaarten en een projectgalerij met het opgeleverde werk van het bedrijf. Live op een eigen domein.",
      "Een hackathon-prototype dat Mexicaanse watertrucks naar de gebieden met de grootste waterschaarste stuurt. Combineert satellietklimaatdata met een gewogen, veiligheidsbewuste variant van Dijkstra's algoritme.",
      "Een teamproject van een semester voor het vak TC2005B: een roguelike deckbuilder volledig zelf gebouwd, engine inbegrepen (geen framework). Een HTML5 Canvas-client op een Express REST-API van 28 endpoints, met een MySQL-schema van 745 regels: 12 tabellen, 20 stored procedures, 13 analytische views (ranglijsten, winstpercentages per vijand en moeilijkheidsgraad, kaartpopulariteit) en 7 triggers die spelerstatistieken en speelgeschiedenis synchroon houden. De staat midden in een duel wordt als JSON opgeslagen zodat een run precies hervat waar hij stopte, met cascade-deletes en 35 indexen.",
      "Een browser-Breakout volledig zelf gebouwd op een eigen HTML5 Canvas-engine (geen framework): een OOP-hiërarchie van Ball, Paddle en Brick op een gedeelde GameObject-basis en een kleine Vector-library, aangedreven door een delta-time loop voor framerate-onafhankelijke fysica. De twist: de paddle 30 graden kantelen draait hem via de canvas-transform en stuurt de stuitervector van de bal naar de hoeken. Drie thematische levels (disco, hiphop, rock), elk met eigen sprites en muziek.",
      "Een handgebouwde DFA-lexer (expliciete overgangstabel, geen regex) uitgebreid tot een parallelle syntax-highlighter, gemeten op ongeveer 6x sneller dan een sequentiële basis: 60 Python-bestanden, 8 MB, op 16 cores.",
      "Deze site. React 19, Tailwind 4 en een statische export-build, met een glasachtige donkere UI over een geanimeerde WebGL-shaderachtergrond, een interactieve three.js-globe en live linkvoorbeelden.",
      "In uitvoering: de react-admin tutorial doorlopen met Material UI, TypeScript en een data provider op basis van JSONPlaceholder, plus een eigen auth provider. Oefening voor een TC2007B-vakproject voor een overheidspartner die nog niet vaststaat, waarschijnlijk de Mexicaanse Secretaría de Economía of Secretaría de Salud.",
      "Een gamified routinemaatje voor kinderen met een cognitieve beperking en hun verzorgers, gebouwd door een team van vijf in twee dagen tijdens de Ideathon Teletón 2026 in Mexico-Stad, waar het de hoofdprijs won. Het wordt nu door experts beoordeeld, met steun van de Wadhwani Foundation, om er een echt product van te maken. Ik bouwde het werkende prototype.",
      "In uitvoering: een Power BI-project over waar 200.000 MXN spaargeld het best naartoe kan. Een Python-buildscript bevat elk cijfer met bron (gedateerde renteobservaties, de rentebesluiten van Banxico en de ISR- en UMA-parameters voor 2026) en genereert de CSV's en het Excel-werkboek achter het semantische model. De rentehistorie is gecontroleerd aan de hand van 402 video's van het kanaal Germán Mi Amigo Dinero uit 2023 tot 2026: terwijl Banxico de rente verlaagde van 11,25% naar 6,50%, hielden SOFIPO's hun geadverteerde rente van 15% alleen vast door het gemaximeerde saldo te verkleinen tot zo'n 10.000 à 25.000 MXN en voorwaarden toe te voegen. Het vergelijkt 14 opties bij banken, SOFIPO's, fintechs, CETES en de S&P 500 via GBM, na ISR-inhouding en binnen de beschermingslimieten van IPAB en Prosofipo. Met 200.000 MXN voor een jaar levert een verdeling die eerst de gemaximeerde promotietarieven vult zo'n 12,4% netto op, tegenover 6,3% tot 8,7% voor elk los product. De rapportpagina's worden nog gebouwd.",
      "Een spraak-AI-leerling gebouwd voor Hack-Nation x ElevenLabs, de 7e Global AI Hackathon (Challenge 01: The AI Apprentice). Hij kijkt mee terwijl een expert werkt op een gedeeld scherm, vraagt op natuurlijke pauzes naar het waarom via een ElevenLabs-spraakinterviewer en maakt van de antwoorden een klikbare Work Map: elke stap bewaart een geredigeerd schermbeeld, de beslissing, de redenering van de expert en de vangrails. Daarna begeleidt een ElevenLabs-tutor een nieuwe medewerker bij een casus die de expert nooit liet zien, in een oefen-ERP waar een foute beslissing wordt tegengehouden voordat hij wordt opgeslagen. React- en Vite-front end, Python-back end met FastAPI voor beeldanalyse, redactie en controle van vangrails.",
      "Een platform om de groei van kinderen in kinderdagverblijven te volgen, met een team gebouwd voor het vak TC2007B. Het is een niet-gouvernementele academische preview die een interface in ISSSTE-stijl nabootst, uitsluitend met fictieve gegevens. Omdat het identiteiten en gezondheidsgegevens van minderjarigen verwerkt, stond beveiliging centraal in het ontwerp. Namen, CURP en contactgegevens van voogden worden per veld versleuteld met AES-256-GCM, en zoekopdrachten op CURP gebruiken een HMAC-SHA256 blind index, zodat de platte tekst nooit wordt vergeleken. Wachtwoorden van medewerkers worden gehasht met Argon2, inloggen is beperkt in aantal pogingen en accounts worden na 5 mislukte pogingen geblokkeerd. Sessies zijn JWT's van 15 minuten in HttpOnly-, Secure- en SameSite=Strict-cookies, en rol en accountstatus worden bij elk verzoek opnieuw uit de database gelezen, waardoor het intrekken van een gebruiker direct werkt. Toegangscontrole gebeurt op de server met rollen en scopefilters per rij (regio, staat, kinderdagverblijf) tegen IDOR, elke SQL-query is geparametriseerd en alles draait over HTTPS. De groeistatus wordt berekend met de LMS-methode van de WHO en het CDC. Het is niet geaudit en mist nog MFA en een auditlog.",
      "Een inzending voor de GAR-LCIA Hackathon over internationale arbitrage, in ontwikkeling in een privérepository. Voordat een arbiter een zaak aanneemt, moet hij elke band melden die twijfel kan wekken over zijn onafhankelijkheid, ook banden met bedrijven ergens in het concern van een partij, in verschillende landen. De tool vergelijkt de eigen klantenlijst van de arbiter met de zaak en met het wereldwijde concern van elke partij volgens GLEIF, het openbare register van rechtspersonen: voor Shell plc zijn dat 152 bedrijven, waarvan een zoekopdracht op \"shell\" er 39 zou missen. Beveiliging bepaalt het ontwerp, omdat een klantenlijst vertrouwelijk is. Het draait alleen op de eigen computer van de arbiter, op de standaardbibliotheek van Python zonder database, en de klantenlijst verlaat die nooit. Naar GLEIF gaan alleen de namen van partijen, gemengd met lokaasnamen zodat een zoekopdracht niet verraadt welk bedrijf wordt gecontroleerd, en een meter op het scherm toont alles wat de computer heeft verlaten. De lokale server antwoordt alleen aan zijn eigen pagina, controleert de Host- en Origin-headers tegen DNS rebinding en cross-site verzoeken, en elke externe naam wordt als tekst getoond, nooit als HTML. Elke stap komt in een SHA-256-hashketen die elke latere wijziging zichtbaar maakt en offline te controleren is. AI doet alleen voorstellen: elke suggestie moet haar bron citeren en op een vinkje wachten, wat ook de verdediging tegen prompt injection is, en de verklaring komt uit vaste sjablonen, met een controle in code die honoraria of namen van andere zaken markeert voordat ze uitlekken. Het is niet geaudit en het register is niet verankerd aan een externe tijdstempel.",
    ],
    experiences: [
      {
        role: "IT-stagiair (IT Consumer)",
        periodNote: "verwacht",
        detail:
          "Hybride stage via Pro Meritum, Central de Talento Universitario (Fundación Pro Universitaria A.C.), ter ondersteuning van IT voor digitale platforms en diensten voor consumenten. 30 uur per week naast mijn voltijdstudie.",
        tags: ["Enterprise IT", "Digitale platforms", "Consumententechnologie"],
      },
      {
        role: "Docent Engels",
        detail:
          "Meeslepend, spelgebaseerd Engels onderwijs voor 165 kinderen (4 tot 12 jaar) in een multiculturele zomerkampsetting, met Engels, Spaans en Portugees ter ondersteuning van klassenmanagement en intercultureel begrip.",
      },
      {
        role: "Python-instructeur",
        detail:
          "Een Python-curriculum ontworpen en gegeven voor middelbare scholieren: variabelen, loops, condities, functies en probleemoplossing met Replit en Turtle, plus toetsing en feedback.",
      },
      {
        role: "Vrijwilliger en peer-mentor",
        detail:
          "Afgestudeerd aan het Peer Mentorship-programma. Begeleidde nieuwe studenten door hun eerste jaar, zowel academisch als sociaal.",
      },
      {
        role: "Assistent media-logistiek",
        detail:
          "Optimaliseerde last-mile bezorgroutes voor NRC, De Telegraaf, AD en anderen onder strikte dagelijkse tijdsdruk.",
      },
    ],
    certNames: [
      "Deelnemer, Ignite Bootcamp: Idea to Plan (Mexico)",
      "Deelnemer, Hack-Nation 7th Global AI Hackathon",
      "Hoofdprijs, Ideathon Teletón 2026",
      "Networking Academy Learn-A-Thon 2025",
      "Universitas 21 Global Citizenship",
      "IB-diploma, 33/45",
      "Excellence in English Award",
    ],
    metrics: [
      { label: "Universitair GPA", detail: "van de 100, Tec de Monterrey" },
      { label: "IB-diploma", detail: "Excellence in English" },
      {
        label: "Verwachte afstuderen",
        detail: "Mei 2028, Bachelor Informatica (ITC). Diploma-uitreiking jun/jul 2028.",
      },
      { label: "Talen", detail: "twee moedertalen, Engels C1, Nederlands A1" },
    ],
    skillTitles: ["Programmeertalen", "Systemen en netwerken", "Tools en web"],
    coursework: [
      "Datastructuren",
      "OOP (C++)",
      "Apparaatinterconnectie (IoT)",
      "Embedded systems en IoT",
      "Databases",
      "Software engineering",
      "Webontwikkeling",
      "Geavanceerde AI voor data science",
      "Data-analyse en AI-tools",
      "Computational thinking",
      "Differentiaalvergelijkingen",
    ],
    leadership: [
      { pre: "Vicevoorzitter, ", post: ", de ITC-studentenvereniging (Campus Santa Fe) · 5e semester. Sponsors werven, een hackathon organiseren, de studentengemeenschap opbouwen en bedrijfsbezoeken regelen zodat eerstejaars zien waar de opleiding toe leidt." },
      { pre: "Voormalig vicevoorzitter, ", post: " (Campus Santa Fe) · 4e semester" },
      { pre: "", post: " (CSF)" },
      { pre: "", post: " Afdelingslid (CSF)" },
      { pre: "", post: ", Tec de Monterrey · sinds het 2e semester" },
      { pre: "Hoofd liefdadigheid, ", post: " (Buy a Tulip, Help a Girl · steun aan het Rode Kruis)" },
    ],
    whereFrom: [
      {
        title: "Braziliaanse wortels",
        body: "Portugees en Spaans als moedertaal, opgegroeid in een Braziliaans-Portugees gezin.",
      },
      {
        title: "IB-diploma, Nederland",
        body: "Behaalde het International Baccalaureate (33/45) aan de Rotterdam International Secondary School met een Excellence in English-prijs.",
      },
      {
        title: "Informatica, Mexico-Stad",
        body: "Studeer Computer Science and Technology aan Tec de Monterrey, Campus Santa Fe, in de wijk Santa Fe van Mexico-Stad.",
      },
    ],
    languageBadges: [
      "Portugees, moedertaal",
      "Spaans, moedertaal",
      "Engels, C1",
      "Nederlands, A1",
    ],
  },
};
