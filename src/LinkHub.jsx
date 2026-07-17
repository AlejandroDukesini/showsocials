/**
 * LinkHub — Linktree premium + portafolio interactivo
 * ---------------------------------------------------
 * Instalación:
 *   npm i framer-motion lucide-react
**/

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useMotionTemplate,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { ArrowUpRight, MapPin, Mail, Sparkles } from "lucide-react";

/* ═══════════════════════════════════════════════════════════════════
   CONFIGURACIÓN — edita solo esto
   ═══════════════════════════════════════════════════════════════════ */

const PROFILE = {
  name: "Alejandro Duque (COLDEX)",
  roles: ["Fullstack Developer", "Desarrollador de progamas", "Constructor de Marcas"],
  bio: "Convierto ideas en interfaces que la gente recuerda. Rápidas, accesibles y con carácter.",
  location: "Armenia, Colombia",
  email: "alejandrinoduke@gmail.com",
  avatar: "/alejandro.jpeg",
  available: true, 
};


const SOCIALS = [
  {
    id: "instagram",
    label: "Instagram",
    handle: "@coldex.co",
    href: "https://instagram.com/coldex.co",
    icon: InstagramIcon,
    glow: "from-[#f9ce34] via-[#ee2a7b] to-[#6228d7]", // gradiente icónico
    ring: "group-hover:border-[#ee2a7b]/60",
    shadow: "group-hover:shadow-[0_0_45px_-8px_rgba(238,42,123,0.65)]",
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    handle: "Hablemos ahora",
    href: "https://wa.me/573017189434?text=Hola%20Alejandro,%20vengo%20de%20tu%20portafolio.",
    icon: WhatsAppIcon,
    glow: "from-[#25D366] via-[#5affa0] to-[#128C7E]",
    ring: "group-hover:border-[#25D366]/60",
    shadow: "group-hover:shadow-[0_0_45px_-8px_rgba(37,211,102,0.65)]",
    pulse: true,
  },
];

const PROJECTS = [
  {
    category: "Landing Page",
    title: "AXIS",
    description:
      "AXIS consecionario vehícular, aumente sus vistas un 55 % en todas sus redes sociales.",
    stack: ["React", "Vite", "Tailwind", "JS"],
    href: "https://axis2d.netlify.app/",
    cover: "/axis.png",
    accent: "from-fuchsia-500 to-violet-600",
  },
  {
    category: "IA",
    title: "SNAKE-X",
    description:
      "Por medio de Machine Learning creé un programa web que entrena una IA para jugar Snake. Desplegar en Github",
    stack: ["React", "Python", "JS"],
    href: "https://ia-snake.netlify.app/",
    cover: "/snake.png",
    accent: "from-cyan-400 to-blue-600",
  },
  {
    category: "E-commerce",
    title: "Casa Renault",
    description:
      "E-commerce + dashboard, acceso a productos de repuestos de carros a nivel nacional.",
    stack: ["Tailwind", "React", "Python"],
    href: "https://casa-renault.netlify.app/",
    cover: "/casa-renault.png",
    accent: "from-amber-400 to-rose-500",
  },
  {
    category: "App Web",
    title: "Restaurant",
    description:
      "Aplicación web para un restaurante para hacer reservar, pedidos por mesa y demás en una simplificación del 75 %.",
    stack: ["JS", "HTML", "Kotlin", "React"],
    href: "https://rest-aurantapp.netlify.app/",
    cover: "/restaurant.png",
    accent: "from-emerald-400 to-teal-600",
  },
  {
    category: "E-Commerce",
    title: "Ludoteca Valinor",
    description:
      "Sistema de comercio electrónico para el intercambio de cartas de TCG, Pokemón y otros en Cartago. Hecho con José Oquendo",
    stack: ["JS", "React", "SQL", "Java"],
    href: "https://ludovalinor.netlify.app/",
    cover: "/valinor.png",
    accent: "from-emerald-400 to-teal-600",
  },
  {
    category: "SaaS",
    title: "Personal Task Gestor",
    description:
      "Sistema de gestión de tareas en LocalStorage, aumentando tu eficiencia en un 100 %.",
    stack: ["JS", "React", "Python"],
    href: "https://task-gestor.netlify.app/",
    cover: "/task-gestor.png",
    accent: "from-emerald-400 to-teal-600",
  },
];

/* ═══════════════════════════════════════════════════════════════════
   Iconos de marca (SVG inline: lucide no incluye logos de terceros)
   ═══════════════════════════════════════════════════════════════════ */

function InstagramIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23a3.7 3.7 0 0 1-.9 1.38c-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16Zm0 5.18a4.66 4.66 0 1 0 0 9.32 4.66 4.66 0 0 0 0-9.32Zm0 7.69a3.03 3.03 0 1 1 0-6.06 3.03 3.03 0 0 1 0 6.06Zm5.94-7.87a1.09 1.09 0 1 1-2.18 0 1.09 1.09 0 0 1 2.18 0Z" />
    </svg>
  );
}

function WhatsAppIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.65-2.05-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.01-1.04 2.47s1.06 2.86 1.21 3.06c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.23 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35ZM12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.87 9.87 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2Zm5.8 15.71a8.2 8.2 0 0 1-5.8 2.4h-.01a8.22 8.22 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38 8.24 8.24 0 0 1 14.06-5.82 8.18 8.18 0 0 1 2.42 5.83c0 2.19-.86 4.25-2.43 5.83Z" />
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   Piezas visuales
   ═══════════════════════════════════════════════════════════════════ */

/** Orbes de gradiente que respiran y derivan por el fondo. */
function BackgroundOrbs() {
  const reduce = useReducedMotion();

  const orbs = [
    { className: "left-[-10%] top-[-10%] h-[42rem] w-[42rem] bg-violet-600/30", dur: 18, delta: [0, 60, -30, 0] },
    { className: "right-[-15%] top-[20%] h-[38rem] w-[38rem] bg-fuchsia-500/25", dur: 22, delta: [0, -50, 40, 0] },
    { className: "bottom-[-15%] left-[15%] h-[40rem] w-[40rem] bg-sky-500/25", dur: 26, delta: [0, 45, -55, 0] },
  ];

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
      {orbs.map((orb, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full blur-[120px] ${orb.className}`}
          animate={
            reduce
              ? undefined
              : { x: orb.delta, y: [...orb.delta].reverse(), scale: [1, 1.15, 0.95, 1] }
          }
          transition={{ duration: orb.dur, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
      {/* Grano sutil + viñeta: le quita el look "plástico" a los degradados */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,#05010f_100%)]" />
    </div>
  );
}

/** Escribe y borra los roles de PROFILE.roles en bucle. */
function TypingRole({ roles }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduce) return; // respeta "prefers-reduced-motion": muestra el rol fijo
    const current = roles[index % roles.length];
    const done = !deleting && text === current;
    const empty = deleting && text === "";

    const timeout = setTimeout(
      () => {
        if (done) return setDeleting(true);
        if (empty) {
          setDeleting(false);
          return setIndex((i) => i + 1);
        }
        setText((t) => (deleting ? current.slice(0, t.length - 1) : current.slice(0, t.length + 1)));
      },
      done ? 1800 : empty ? 400 : deleting ? 35 : 70,
    );

    return () => clearTimeout(timeout);
  }, [text, deleting, index, roles, reduce]);

  return (
    <p className="flex h-8 items-center justify-center text-lg font-semibold sm:text-xl">
      <span className="bg-gradient-to-r from-cyan-300 via-fuchsia-300 to-violet-300 bg-clip-text text-transparent">
        {reduce ? roles[0] : text}
      </span>
      {!reduce && (
        <motion.span
          className="ml-0.5 inline-block h-5 w-[2px] rounded-full bg-fuchsia-300"
          animate={{ opacity: [1, 1, 0, 0] }}
          transition={{ duration: 1, repeat: Infinity, times: [0, 0.5, 0.5, 1] }}
        />
      )}
    </p>
  );
}

/** Avatar con anillo cónico en rotación infinita. */
function Avatar() {
  const reduce = useReducedMotion();

  return (
    <div className="relative h-32 w-32 sm:h-36 sm:w-36">
      <motion.div
        className="absolute -inset-[3px] rounded-full opacity-90 blur-[2px]"
        style={{
          background:
            "conic-gradient(from 0deg, #22d3ee, #a855f7, #ec4899, #f59e0b, #22d3ee)",
        }}
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
      />
      <div className="absolute inset-0 overflow-hidden rounded-full border-2 border-[#05010f] bg-[#05010f]">
        <img
          src={PROFILE.avatar}
          alt={PROFILE.name}
          className="h-full w-full object-cover"
          loading="eager"
        />
      </div>
    </div>
  );
}

/** Botón de red social: brillo de marca, halo y (opcional) pulso. */
function SocialButton({ social, index }) {
  const Icon = social.icon;

  return (
    <motion.a
      href={social.href}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 + index * 0.08, type: "spring", stiffness: 260, damping: 22 }}
      whileHover={{ scale: 1.03, y: -4 }}
      whileTap={{ scale: 0.97 }}
      className={`group relative flex flex-1 items-center gap-3 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-md transition-all duration-300 ${social.ring} ${social.shadow}`}
    >
      {/* Lavado de gradiente de marca que aparece en hover */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${social.glow} opacity-0 transition-opacity duration-300 group-hover:opacity-[0.14]`}
      />
      {/* Destello diagonal que barre la superficie */}
      <div className="absolute inset-0 translate-x-[-120%] bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-[120%]" />

      <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-black/40">
        {social.pulse && (
          <span className="absolute inset-0 animate-ping rounded-xl bg-[#25D366]/30 [animation-duration:2.4s]" />
        )}
        <Icon className="relative h-5 w-5 text-white transition-transform duration-300 group-hover:scale-110" />
      </div>

      <div className="relative min-w-0 text-left">
        <p className="truncate text-sm font-semibold text-white">{social.label}</p>
        <p className="truncate text-xs text-white/50">{social.handle}</p>
      </div>

      <ArrowUpRight className="relative ml-auto h-4 w-4 shrink-0 text-white/30 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
    </motion.a>
  );
}

/** Tarjeta de proyecto: tilt 3D + spotlight que sigue al cursor. */
function ProjectCard({ project, index }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();

  // Posición cruda del cursor dentro de la tarjeta (para el spotlight)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Inclinación amortiguada: el spring es lo que hace que se sienta "caro"
  const rotateX = useSpring(0, { stiffness: 150, damping: 18 });
  const rotateY = useSpring(0, { stiffness: 150, damping: 18 });

  const spotlight = useMotionTemplate`radial-gradient(340px circle at ${mouseX}px ${mouseY}px, rgba(255,255,255,0.10), transparent 65%)`;

  function handleMove(e) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouseX.set(x);
    mouseY.set(y);
    if (reduce) return;
    rotateY.set(((x - rect.width / 2) / rect.width) * 10);
    rotateX.set((-(y - rect.height / 2) / rect.height) * 10);
  }

  function handleLeave() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <motion.article
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: index * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      whileHover={{ scale: 1.02, y: -6 }}
      className="group relative rounded-3xl"
    >
      {/* Halo de gradiente que se revela detrás de la tarjeta */}
      <div
        className={`absolute -inset-px rounded-3xl bg-gradient-to-br ${project.accent} opacity-0 blur-lg transition-opacity duration-500 group-hover:opacity-60`}
      />

      <div className="relative h-full overflow-hidden rounded-3xl border border-white/10 bg-black/40 backdrop-blur-xl transition-colors duration-300 group-hover:border-white/25">
        {/* Spotlight siguiendo el cursor */}
        <motion.div
          className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: spotlight }}
        />

        {/* Portada */}
        <div className="relative h-44 overflow-hidden">
          <img
            src={project.cover}
            alt={project.title}
            loading="lazy"
            className="h-full w-full object-cover opacity-70 saturate-[0.85] transition-all duration-700 group-hover:scale-110 group-hover:opacity-100 group-hover:saturate-100"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#05010f] via-[#05010f]/40 to-transparent" />

          <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/50 px-3 py-1 text-[11px] font-semibold tracking-wide text-white backdrop-blur-md">
            {project.category}
          </span>
        </div>

        {/* Contenido */}
        <div className="relative z-20 -mt-6 space-y-4 p-6">
          <h3 className="text-xl font-bold text-white">{project.title}</h3>
          <p className="text-sm leading-relaxed text-white/60">{project.description}</p>

          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-white/70 transition-colors duration-300 group-hover:border-white/20 group-hover:text-white/90"
              >
                {tech}
              </span>
            ))}
          </div>

          <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition-all duration-300 hover:border-white/30 hover:bg-white/10"
          >
            Ver en vivo
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </motion.article>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   Componente principal
   ═══════════════════════════════════════════════════════════════════ */

export default function LinkHub() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#05010f] text-white antialiased selection:bg-fuchsia-500/30">
      <BackgroundOrbs />

      <div className="relative mx-auto max-w-3xl px-5 py-16 sm:px-6 sm:py-24">
        {/* ── Header / Perfil ─────────────────────────────────────── */}
        <motion.header
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center text-center"
        >
          <Avatar />

          <h1 className="mt-6 text-4xl font-black tracking-tight sm:text-5xl">{PROFILE.name}</h1>

          <div className="mt-2">
            <TypingRole roles={PROFILE.roles} />
          </div>

          {/* Etiqueta de estado */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-4 py-1.5 text-xs font-semibold text-emerald-300 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {PROFILE.available ? "Disponible para proyectos" : "Agenda cerrada por ahora"}
          </motion.div>

          <p className="mt-6 max-w-md text-sm leading-relaxed text-white/55">{PROFILE.bio}</p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-white/40">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" />
              {PROFILE.location}
            </span>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <Mail className="h-3.5 w-3.5" />
              {PROFILE.email}
            </a>
          </div>
        </motion.header>

        {/* ── Redes sociales ──────────────────────────────────────── */}
        <section className="mt-12" aria-label="Redes sociales">
          <div className="flex flex-col gap-3 sm:flex-row">
            {SOCIALS.map((social, i) => (
              <SocialButton key={social.id} social={social} index={i} />
            ))}
          </div>
        </section>

        {/* ── Portafolio ──────────────────────────────────────────── */}
        <section className="mt-20" aria-label="Portafolio">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8 flex items-center gap-3"
          >
            <Sparkles className="h-5 w-5 text-fuchsia-400" />
            <h2 className="text-2xl font-bold tracking-tight">Trabajo seleccionado</h2>
            <div className="h-px flex-1 bg-gradient-to-r from-white/20 to-transparent" />
          </motion.div>

          <div className="grid gap-5 sm:grid-cols-2">
            {PROJECTS.map((project, i) => (
              <ProjectCard key={project.title} project={project} index={i} />
            ))}
          </div>
        </section>

        {/* ── Footer ──────────────────────────────────────────────── */}
        <motion.footer
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-20 border-t border-white/5 pt-8 text-center text-xs text-white/30"
        >
          © {new Date().getFullYear()} {PROFILE.name} — Diseñado y construido con obsesión por el detalle.
        </motion.footer>
      </div>
    </main>
  );
}
