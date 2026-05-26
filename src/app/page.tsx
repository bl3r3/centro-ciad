import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
} from "lucide-react";

const siteUrl = "https://centrociad.com";
const siteDescription =
  "Centro educativo en Nueva Casarapa con programas de inglés, club de tareas, arte y tecnología para aprender creando.";

export const metadata: Metadata = {
  title: "Inglés, apoyo escolar, arte y tecnología en Nueva Casarapa",
  description: siteDescription,
  keywords: [
    "CIAD",
    "centro educativo",
    "inglés",
    "club de tareas",
    "clases de arte",
    "tecnología para niños",
    "Nueva Casarapa",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "CIAD | Aprende creando",
    description: siteDescription,
    url: "/",
    siteName: "CIAD",
    locale: "es_VE",
    type: "website",
    images: [
      {
        url: "/logo.png",
        width: 500,
        height: 500,
        alt: "CIAD - Aprende creando",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "CIAD | Aprende creando",
    description: siteDescription,
    images: ["/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const programCards = [
  {
    tag: "IDIOMAS",
    title: "Inglés para niños y adultos",
    copy: "Programa de inglés para desarrollar comprensión, vocabulario y comunicación natural desde cero.",
    color: "bg-brand-pink",
    image:
      "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&w=900&q=80",
    href: "#contacto",
  },
  {
    tag: "REFUERZO",
    title: "Club de Tareas",
    copy: "Acompañamiento para reforzar contenidos escolares, organizar hábitos de estudio y resolver dudas.",
    color: "bg-brand-purple",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=80",
    href: "#contacto",
  },
  {
    tag: "CREATIVO",
    title: "Club de Arte",
    copy: "Espacio creativo para explorar dibujo, color, composición y expresión artística con actividades guiadas.",
    color: "bg-brand-yellow",
    image:
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=900&q=80",
    href: "#contacto",
  },
  {
    tag: "TECNOLOGÍA",
    title: "Frontend con React",
    copy: "Interfaces, componentes, formularios y proyectos visuales con JavaScript y React.",
    color: "bg-brand-mint",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80",
    href: "/login",
  },
  {
    tag: "LÓGICA",
    title: "Backend con JavaScript",
    copy: "APIs, validaciones, permisos, datos y lógica de servidor con ejercicios prácticos.",
    color: "bg-brand-blue",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80",
    href: "/login",
  },
  {
    tag: "PROYECTO",
    title: "Full Stack",
    copy: "Frontend, backend, Python, base de datos y proyecto integrador de punta a punta.",
    color: "bg-brand-purple",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80",
    href: "/login",
  },
  {
    tag: "CREATIVO",
    title: "Retos con código",
    copy: "Actividades cortas con tests automáticos para practicar más y memorizar menos.",
    color: "bg-brand-yellow",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=80",
  },
  {
    tag: "APOYO",
    title: "Guías para clases",
    copy: "Material imprimible para que el profesor sepa qué trabajar en cada encuentro.",
    color: "bg-brand-pink",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=80",
  },
  {
    tag: "GRUPOS",
    title: "Seguimiento docente",
    copy: "Grupos de estudiantes, programas asignados y progreso por actividades completadas.",
    color: "bg-brand-mint",
    image:
      "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=900&q=80",
  },
];

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["EducationalOrganization", "LocalBusiness"],
    name: "CIAD",
    url: siteUrl,
    logo: `${siteUrl}/logo.png`,
    description: siteDescription,
    email: "centrociad2024@gmail.com",
    telephone: "+584121891376",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Centro comercial San Nicolás de Baris, local 07 nivel 1, Urbanización Nueva Casarapa",
      addressCountry: "VE",
    },
    sameAs: ["https://www.instagram.com/centrociad/"],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+584121891376",
      contactType: "customer service",
      availableLanguage: ["Spanish"],
    },
  };

  return (
    <main className="ciad-mesh min-h-screen text-slate-800">
      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        type="application/ld+json"
      />
      <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/75 px-6 py-4 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6">
          <Link className="flex items-center gap-3" href="/">
            <Image src="/logo.png" alt="CIAD" width={64} height={64} />
            <span className="text-2xl font-bold tracking-tight text-slate-900">
              CIAD
            </span>
          </Link>
          <nav className="hidden items-center gap-9 text-base font-semibold text-slate-600 md:flex">
            <a className="hover:text-brand-purple" href="#inicio">
              Inicio
            </a>
            <a className="hover:text-brand-purple" href="#nosotros">
              Nosotros
            </a>
            <a className="hover:text-brand-purple" href="#programas">
              Programas
            </a>
            <a className="hover:text-brand-purple" href="#contacto">
              Contacto
            </a>
          </nav>
          <Link
            className="rounded-full bg-brand-purple px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-purple-200 hover:bg-brand-blue"
            href="/login"
          >
            Login
          </Link>
        </div>
      </header>

      <section
        className="relative mx-auto max-w-7xl px-6 py-16 md:py-28"
        id="inicio"
      >
        <div className="absolute right-10 top-10 -z-10 h-64 w-64 rounded-full bg-brand-mint/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 -z-10 h-64 w-64 rounded-full bg-brand-pink/10 blur-3xl" />
        <div className="flex flex-col items-center gap-12 md:flex-row">
          <div className="flex flex-1 flex-col gap-8">
            <div className="flex flex-col gap-5">
              <div className="flex items-center gap-2">
                <span className="h-1 w-12 rounded-full bg-brand-pink" />
                <span className="text-sm font-bold uppercase tracking-wider text-brand-pink">
                  Formando pequeños genios
                </span>
              </div>
              <h1 className="max-w-2xl text-5xl font-bold leading-[1.08] tracking-tight text-slate-950 md:text-7xl">
                Juega. Aprende.{" "}
                <span className="text-brand-purple">Crece.</span>
              </h1>
              <p className="max-w-xl text-xl leading-relaxed text-slate-600">
                Un mundo vibrante de descubrimiento donde el potencial de cada
                niño y adolescente se celebra con aprendizaje práctico, lúdico y
                colaborativo.
              </p>
            </div>
            <div className="flex flex-wrap gap-5">
              <Link
                className="flex h-14 min-w-44 items-center justify-center rounded-full bg-brand-mint px-8 text-lg font-bold text-white shadow-xl shadow-emerald-100 transition hover:scale-105"
                href="/login"
              >
                Empezar
              </Link>
              <a
                className="flex h-14 min-w-44 items-center justify-center rounded-full border-2 border-slate-200 bg-white px-8 text-lg font-bold text-slate-700 transition hover:border-brand-purple hover:text-brand-purple"
                href="#programas"
              >
                Ver programas
              </a>
            </div>
          </div>

          <div className="w-full flex-1">
            <div className="relative">
              <div className="absolute -right-6 -top-6 h-24 w-24 animate-pulse rounded-full bg-brand-yellow/25" />
              <div className="absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-brand-purple/10" />
              <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border-8 border-white bg-slate-100 shadow-2xl">
                <Image
                  alt="Niños aprendiendo tecnología en clase"
                  className="h-full w-full object-cover"
                  fill
                  priority
                  src="https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=1200&q=80"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-brand-mint/30 via-transparent to-brand-purple/25" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white/60 px-6 py-24" id="nosotros">
        <div className="mx-auto flex max-w-7xl flex-col-reverse items-center gap-16 md:flex-row">
          <div className="relative flex-1">
            <div className="absolute -bottom-6 -right-6 h-full w-full rounded-[2rem] border-4 border-brand-mint" />
            <div className="relative aspect-square overflow-hidden rounded-[2rem] bg-brand-purple shadow-2xl">
              <Image
                alt="Docente acompañando estudiantes"
                className="h-full w-full object-cover"
                fill
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1100&q=80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-purple/65 via-transparent to-transparent" />
              <div className="absolute bottom-8 left-8 right-8 rounded-2xl bg-white/15 p-5 text-white backdrop-blur">
                <p className="text-lg font-bold">
                  Aprender creando, con alegría y confianza.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-1 flex-col gap-6">
            <div className="flex items-center gap-2">
              <span className="h-1 w-12 rounded-full bg-brand-purple" />
              <span className="text-sm font-bold uppercase tracking-wider text-brand-purple">
                Quiénes somos
              </span>
            </div>
            <h2 className="text-4xl font-bold leading-tight text-slate-950">
              Nuestra misión es potenciar el talento de cada estudiante
            </h2>
            <p className="text-lg leading-relaxed text-slate-600">
              En CIAD creemos que cada estudiante es un universo de
              posibilidades. Creamos experiencias donde la curiosidad se
              transforma en habilidades digitales, pensamiento lógico y
              proyectos reales.
            </p>
            <p className="text-lg leading-relaxed text-slate-600">
              Buscamos desarrollar confianza, creatividad y autonomía con
              metodologías modernas, retos prácticos y acompañamiento cercano.
            </p>
            <div className="mt-4 grid gap-5 sm:grid-cols-2">
              {[
                ["Atención personalizada", "text-brand-mint"],
                ["Enfoque lúdico", "text-brand-yellow"],
                ["Ambiente seguro", "text-brand-pink"],
                ["Valores sólidos", "text-brand-purple"],
              ].map(([label, color]) => (
                <div className="flex items-center gap-3" key={label}>
                  <CheckCircle2 className={color} size={22} />
                  <span className="font-bold text-slate-800">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24" id="programas">
        <div className="flex flex-col gap-14">
          <div className="flex flex-col justify-between gap-6 text-center md:flex-row md:items-end md:text-left">
            <div className="flex flex-col gap-3">
              <h2 className="text-4xl font-bold text-slate-950">
                Programas Educativos
              </h2>
              <p className="text-xl text-slate-600">
                Fomentando el desarrollo integral a través de rutas
                especializadas y prácticas.
              </p>
            </div>
            <Link
              className="flex items-center justify-center gap-2 text-lg font-bold text-brand-mint transition-all hover:gap-4 hover:text-brand-purple"
              href="/login"
            >
              Entrar a la plataforma <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
            {programCards.map((program) => (
              <article
                className="group flex flex-col overflow-hidden rounded-[1.5rem] border border-slate-100 bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
                key={program.title}
              >
                <div className="relative h-56 overflow-hidden bg-slate-100">
                  <div
                    className={`absolute left-4 top-4 z-10 rounded-full ${program.color} px-3 py-1 text-xs font-bold uppercase text-white shadow-lg`}
                  >
                    {program.tag}
                  </div>
                  <Image
                    alt={program.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    fill
                    src={program.image}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 to-transparent" />
                </div>
                <div className="flex flex-col gap-4 p-8">
                  <h3 className="text-2xl font-bold text-slate-950">
                    {program.title}
                  </h3>
                  <p className="min-h-20 text-base leading-relaxed text-slate-600">
                    {program.copy}
                  </p>
                  <Link
                    className="flex items-center gap-1 text-base font-bold text-brand-purple"
                    href={program.href ?? "/login"}
                  >
                    Explorar <ArrowRight size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-24" id="contacto">
        <div className="absolute inset-0 -z-10 bg-brand-purple opacity-[0.03]" />
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid overflow-hidden rounded-[2rem] border border-slate-100 bg-white shadow-2xl lg:grid-cols-2">
            <div className="flex flex-col justify-center gap-10 p-10 md:p-12">
              <div className="flex flex-col gap-4">
                <h2 className="text-4xl font-bold text-slate-950">
                  Ponte en contacto
                </h2>
                <p className="text-lg text-slate-600">
                  ¿Tienes preguntas sobre nuestros programas? Estamos listos
                  para atenderte por nuestros canales directos.
                </p>
              </div>
              <div className="flex flex-col gap-5">
                <div className="flex items-center gap-5 rounded-2xl border border-slate-100 bg-slate-50 p-6">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-purple/10 text-brand-purple">
                    <Mail size={22} />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-brand-purple">
                      Correo electrónico
                    </p>
                    <a className="text-lg font-bold text-slate-900 hover:text-brand-purple" href="mailto:centrociad2024@gmail.com">
                      centrociad2024@gmail.com
                    </a>
                  </div>
                </div>
                <a
                  className="flex h-14 items-center justify-center gap-3 rounded-full bg-brand-mint text-lg font-bold text-white shadow-xl shadow-emerald-100 transition hover:scale-[1.02]"
                  href="https://wa.me/584121891376"
                  rel="noreferrer"
                  target="_blank"
                >
                  <MessageCircle size={22} />
                  Contactar por WhatsApp
                </a>
              </div>
            </div>

            <div className="relative min-h-[440px] bg-slate-100">
              <div
                className="absolute inset-0 opacity-60"
                style={{
                  backgroundImage:
                    "linear-gradient(30deg, #fff 12%, transparent 12.5%, transparent 87%, #fff 87.5%, #fff), linear-gradient(150deg, #fff 12%, transparent 12.5%, transparent 87%, #fff 87.5%, #fff)",
                  backgroundSize: "52px 52px",
                }}
              />
              <div className="relative mx-auto mt-24 max-w-sm rounded-[1.5rem] bg-white p-8 shadow-2xl">
                <h3 className="text-2xl font-bold text-slate-950">
                  Nuestro Centro
                </h3>
                <div className="mt-8 flex flex-col gap-6">
                  <div className="flex gap-4">
                    <MapPin className="text-brand-mint" size={24} />
                    <div>
                      <p className="font-bold text-slate-900">Visítanos</p>
                      <p className="mt-1 text-sm leading-6 text-slate-500">
                        Centro comercial San Nicolás de Baris, local 07 nivel 1, Urbanización Nueva Casarapa
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <InstagramMark />
                    <div>
                      <p className="font-bold text-slate-900">Síguenos</p>
                      <a className="text-slate-500 hover:text-brand-pink" href="https://www.instagram.com/centrociad/" rel="noreferrer" target="_blank">
                        @centrociad
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-100 bg-white px-6 py-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <Link className="flex items-center gap-3" href="/">
            <Image src="/logo.png" alt="CIAD" width={64} height={64} />
            <span className="font-bold text-slate-950">CIAD</span>
          </Link>
          <nav className="flex gap-6 text-sm font-semibold text-slate-500">
            <a href="#inicio">Inicio</a>
            <a href="#nosotros">Nosotros</a>
            <a href="#programas">Programas</a>
            <a href="#contacto">Contacto</a>
          </nav>
          <p className="text-sm text-slate-500">
            © 2026 CIAD. Aprende creando.
          </p>
        </div>
      </footer>
    </main>
  );
}

function InstagramMark() {
  return (
    <svg aria-hidden="true" className="shrink-0 text-brand-pink" fill="none" height="24" viewBox="0 0 24 24" width="24">
      <rect height="18" rx="5" stroke="currentColor" strokeWidth="2.4" width="18" x="3" y="3" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2.4" />
      <circle cx="17.2" cy="6.8" fill="currentColor" r="1.2" />
    </svg>
  );
}
