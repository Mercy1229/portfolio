import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
  type RefCallback,
} from "react";

/* ============================================================
   EDIT THIS BLOCK: it holds all the text on your portfolio.
   ============================================================ */
const profile = {
  name: "Mercy Devakirubai S",
  role: "Associate Software Developer",
  photo: "/image.png", // Place image.png in the public folder. If it is missing, your initials show instead.
  location: "Tamil Nadu, India",
  availability: "Open to new opportunities",
  years: 2,
  intro:
    "I build dynamic web applications with React, Next.js, Node.js and Express, and I care about quality, performance and shipping on time.",
  about: [
    "I'm a self-motivated software developer who enjoys building dynamic web applications. I work on both the frontend and the backend, using React, Next.js, Node.js and Express.",
    "I'm passionate about delivering high-quality solutions, optimizing performance and meeting project deadlines. I'm looking for a company that values best practices and offers diverse, innovative projects.",
  ],
  email: "devakirubaimercy@gmail.com",
  github: "https://github.com/Mercy1229", // add your GitHub profile link, e.g. "https://github.com/your-username". Leave empty to hide it.
  linkedin: "https://www.linkedin.com/in/mercy-devakirubai-s-268539278/",
  resume: "", // e.g. "/resume.pdf" (file in the public folder). Leave empty to hide the button.
};

const stack = ["react", "next", "node", "express"];

const skills = [
  { group: "Languages & Frameworks", items: ["JavaScript", "TypeScript", "React.js", "Next.js", "Node.js", "Express.js"] },
  { group: "Web Technologies", items: ["HTML", "CSS", "Material-UI", "Tailwind CSS", "shadcn/ui"] },
  { group: "State Management", items: ["Redux", "Zustand"] },
  { group: "Tools", items: ["VS Code", "Git", "Postman", "Bitbucket"] },
];

const experience = [
  {
    when: "2025 – Present",
    title: "Associate Software Developer",
    org: "Entrans Technologies",
    points: [
      "Build dynamic web applications with React.js, Next.js, TypeScript, Node.js and Express.js.",
      "Work across the frontend and backend, with a focus on performance and meeting project deadlines.",
    ],
  },
  {
    when: "July 2024 – 2025",
    title: "Software Developer Intern",
    org: "Entrans Technologies Pvt Ltd",
    points: [
      "Started as a Software Developer Intern in July 2024.",
      "Contributed to both frontend and backend development.",
    ],
  },
  {
    when: "3 months",
    title: "Data Science Intern",
    org: "Techvolt Solutions",
    points: ["Completed a 3-month internship in the data science domain."],
  },
];

const projects = [
  {
    title: "Thunai AI",
    subtitle: "Thunai Omni, chatbot and voice agent",
    wide: true, // shows this card across the full width
    points: [
      "Worked on three Thunai AI products: Thunai Omni, the Thunai chatbot and the Thunai voice agent.",
    ],
    tags: ["Thunai Omni", "Chatbot", "Voice agent"],
    code: "",
    demo: "",
  },
  {
    title: "Optimized CV",
    subtitle: "AI-powered resume builder",
    points: [
      "Built a custom text editor that renders data extracted from uploaded files, for seamless resume editing.",
      "Ran a proof of concept for extracting and processing resume data from different file formats.",
      "Worked on both frontend and backend, mainly the resume editor module.",
      "Implemented three ways to create a resume: manual entry, extraction from an uploaded resume, and JD-based generation.",
      "Integrated AI-powered resume generation and editing to improve the user experience.",
    ],
    tags: ["Frontend", "Backend", "AI generation", "Resume parsing"],
    code: "", // optional link, shown only when filled in
    demo: "", // optional link, shown only when filled in
  },
  {
    title: "SICCI",
    subtitle: "Business & Event Management Platform",
    points: [
      "Developed the Home and Hall Booking modules, improving event management.",
      "Built a responsive, user-friendly interface with React.js, TypeScript and Tailwind CSS.",
      "Added browsing, filtering and reserving halls, with form validation and date selection.",
      "Gained experience building scalable web applications for large business and networking platforms.",
    ],
    tags: ["React.js", "TypeScript", "Tailwind CSS"],
    code: "",
    demo: "",
  },
];

const education = {
  degree: "MCA",
  score: "9.38",
  school: "Periyar Maniammai Institute of Science and Technology",
  place: "Thanjavur",
};

const certifications = ["Udemy: React.js", "Udemy: HTML & CSS, Build responsive websites"];

/* ---------- animation helpers ---------- */

const css = `
@keyframes fade-up { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
@keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
@keyframes drift { 0%, 100% { transform: translate(0, 0) scale(1); } 50% { transform: translate(28px, -18px) scale(1.08); } }
.enter { opacity: 0; animation: fade-up .7s cubic-bezier(.2,.7,.2,1) forwards; animation-delay: var(--d, 0ms); }
.float { animation: float 6s ease-in-out infinite; }
.drift { animation: drift 14s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) {
  .enter { opacity: 1; animation: none; }
  .float, .drift { animation: none; }
}
`;

const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function useInView(threshold: number = 0.15): [RefCallback<HTMLElement>, boolean] {
  const [element, setElement] = useState<HTMLElement | null>(null);
  const [seen, setSeen] = useState<boolean>(false);
  const ref = useCallback<RefCallback<HTMLElement>>((node) => setElement(node), []);
  useEffect(() => {
    const el = element;
    if (!el) return;
    if (!("IntersectionObserver" in window) || reducedMotion()) {
      setSeen(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [element, threshold]);
  return [ref, seen];
}

interface RevealProps {
  as?: "div" | "li";
  delay?: number;
  className?: string;
  children: ReactNode;
}

function Reveal({
  as = "div",
  delay = 0,
  className = "",
  children,
}: RevealProps) {
  const [ref, seen] = useInView();
  const sharedClassName = `transition-all duration-700 ease-out motion-reduce:transition-none ${
    seen ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
  } ${className}`;
  const style: CSSProperties = {
    transitionDelay: seen ? `${delay}ms` : "0ms",
  };

  if (as === "li") {
    return (
      <li
        ref={ref}
        style={style}
        className={sharedClassName}
      >
        {children}
      </li>
    );
  }

  return (
    <div
      ref={ref}
      style={style}
      className={sharedClassName}
    >
      {children}
    </div>
  );
}

interface CountUpProps {
  to: number;
  suffix?: string;
}

function CountUp({ to, suffix = "" }: CountUpProps) {
  const [ref, seen] = useInView(0.5);
  const [n, setN] = useState<number>(0);
  useEffect(() => {
    if (!seen) return;
    if (reducedMotion()) {
      setN(to);
      return;
    }
    let raf: number;
    const start = performance.now();
    const duration = 1100;
    const tick = (t: number) => {
      const p = Math.min((t - start) / duration, 1);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, to]);
  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

function ScrollProgress() {
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const update = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      if (ref.current) ref.current.style.transform = `scaleX(${max > 0 ? h.scrollTop / max : 0})`;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return (
    <div
      ref={ref}
      aria-hidden="true"
      style={{ transform: "scaleX(0)" }}
      className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-indigo-600 dark:bg-indigo-400"
    />
  );
}

/* ---------- small helpers ---------- */

const PATHS = {
  arrowDown: "M12 5v14M19 12l-7 7-7-7",
  arrowUpRight: "M7 17L17 7M7 7h10v10",
  mail: "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM22 6l-10 7L2 6",
  check: "M20 6L9 17l-5-5",
  copy: "M9 9h11v11H9zM5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1",
  pin: "M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0zM9 10a3 3 0 1 0 6 0a3 3 0 1 0-6 0",
  award: "M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM8.2 13.9L7 23l5-3 5 3-1.2-9.1",
  cap: "M22 10L12 5 2 10l10 5 10-5zM6 12v5c3 2.5 9 2.5 12 0v-5",
  github:
    "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
  linkedin:
    "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
};

type IconName = keyof typeof PATHS;

interface IconProps {
  name: IconName;
  className?: string;
  filled?: boolean;
}

function Icon({ name, className = "size-4", filled = false }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill={filled ? "currentColor" : "none"}
      stroke={filled ? "none" : "currentColor"}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={PATHS[name]} />
    </svg>
  );
}

const btn =
  "inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500";
const btnPrimary = `${btn} bg-indigo-600 text-white hover:bg-indigo-500 dark:bg-indigo-400 dark:text-slate-950 dark:hover:bg-indigo-300`;
const btnOutline = `${btn} border border-slate-300 hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800`;
const chip =
  "rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs text-slate-700 transition hover:-translate-y-0.5 hover:bg-indigo-100 hover:text-indigo-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-indigo-400/20 dark:hover:text-indigo-300";
const card =
  "rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900";

interface SectionProps {
  id: string;
  title: string;
  hint?: string;
  children: ReactNode;
}

function Section({ id, title, hint, children }: SectionProps) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-slate-200 py-16 dark:border-slate-800">
      <Reveal className="mb-8 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-3xl font-bold tracking-tight">{title}</h2>
        {hint && <p className="text-sm text-slate-500 dark:text-slate-400">{hint}</p>}
      </Reveal>
      {children}
    </section>
  );
}

interface AvatarProps {
  className?: string;
  textClass?: string;
}

function Avatar({ className = "size-24", textClass = "text-3xl" }: AvatarProps) {
  const [failed, setFailed] = useState(false);
  const initials = profile.name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

  return (
    <span className={`relative inline-flex shrink-0 overflow-hidden rounded-full ${className}`}>
      {profile.photo && !failed ? (
        <img
          src={profile.photo}
          alt={`Photo of ${profile.name}`}
          onError={() => setFailed(true)}
          className="size-full object-cover"
        />
      ) : (
        <span
          role="img"
          aria-label={profile.name}
          className={`flex size-full items-center justify-center bg-gradient-to-br from-indigo-500 to-indigo-700 font-bold text-white ${textClass}`}
        >
          {initials}
        </span>
      )}
    </span>
  );
}

/* ---------- page parts ---------- */

const NAV = ["About", "Skills", "Experience", "Projects", "Education"];

function Navbar() {
  const [active, setActive] = useState("");

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const ids = [...NAV.map((n) => n.toLowerCase()), "contact"];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/80 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/80">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4">
        <a href="#top" className="flex items-center gap-3 text-lg font-bold tracking-tight">
          <Avatar className="size-8" textClass="text-xs" />
          {profile.name}
        </a>
        <nav className="hidden items-center gap-7 text-sm md:flex">
          {NAV.map((l) => {
            const id = l.toLowerCase();
            const on = active === id;
            return (
              <a
                key={l}
                href={`#${id}`}
                className={`relative py-1 transition after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:rounded after:bg-indigo-600 after:transition-transform dark:after:bg-indigo-400 ${
                  on
                    ? "text-slate-900 after:scale-x-100 dark:text-white"
                    : "text-slate-600 after:scale-x-0 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                }`}
              >
                {l}
              </a>
            );
          })}
        </nav>
        <a href="#contact" className={`${btnPrimary} !py-2`}>
          Contact me
        </a>
      </div>
    </header>
  );
}

function Hero() {
  const techCount = skills.reduce((n, g) => n + g.items.length, 0);
  const stats: [number, string, string][] = [
    [profile.years, "+", "Years of experience"],
    [projects.length, "", "Projects delivered"],
    [techCount, "", "Technologies"],
  ];
  const key = "text-indigo-600 dark:text-indigo-400";
  const str = "text-emerald-600 dark:text-emerald-400";
  const d = (ms: number): CSSProperties =>
    ({ "--d": `${ms}ms` } as CSSProperties);
  const iconLink =
    "rounded-lg p-3 transition hover:-translate-y-0.5 hover:bg-slate-100 dark:hover:bg-slate-800";

  return (
    <section id="top" className="relative grid items-center gap-12 py-14 md:py-20 lg:grid-cols-[1.15fr_1fr]">
      <div aria-hidden="true" className="drift pointer-events-none absolute -top-10 right-0 -z-10 size-72 rounded-full bg-indigo-400/25 blur-3xl dark:bg-indigo-500/20" />
      <div aria-hidden="true" className="drift pointer-events-none absolute bottom-0 left-0 -z-10 size-56 rounded-full bg-emerald-400/15 blur-3xl [animation-delay:-6s]" />

      <div className="min-w-0">
        <div style={d(0)} className="enter relative mb-7 inline-block">
          <span
            aria-hidden="true"
            className="absolute -inset-1.5 rounded-full bg-gradient-to-tr from-indigo-500 via-sky-400 to-emerald-400 opacity-70 blur-md motion-safe:animate-pulse"
          />
          <span className="relative block rounded-full ring-4 ring-slate-50 dark:ring-slate-950">
            <Avatar className="size-28 sm:size-32" textClass="text-4xl" />
          </span>
        </div>
        <br />
        <span style={d(80)} className="enter inline-flex items-center gap-2 rounded-full border border-slate-300 py-1 pr-3 pl-2.5 text-[13px] dark:border-slate-700">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:animate-none" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
          </span>
          {profile.availability}
        </span>

        <h1 style={d(100)} className="enter mt-6 text-4xl leading-[1.08] font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl">
          Full stack developer building with <span className={key}>React</span> and <span className={key}>Node.js</span>.
        </h1>
        <p style={d(200)} className="enter mt-5 max-w-xl text-lg text-slate-600 dark:text-slate-400">
          {profile.intro}
        </p>
        <p style={d(280)} className="enter mt-4 flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
          <Icon name="pin" /> {profile.location}
        </p>

        <div style={d(360)} className="enter mt-8 flex flex-wrap items-center gap-3">
          <a href="#projects" className={`${btnPrimary} !px-6 !py-3 !text-base`}>
            View projects <Icon name="arrowDown" />
          </a>
          {profile.resume && (
            <a href={profile.resume} target="_blank" rel="noopener noreferrer" className={`${btnOutline} !px-6 !py-3 !text-base`}>
              Resume
            </a>
          )}
          {profile.github && (
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={iconLink}>
              <Icon name="github" filled className="size-5" />
            </a>
          )}
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={iconLink}>
            <Icon name="linkedin" filled className="size-5" />
          </a>
        </div>

        <dl style={d(440)} className="enter mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-slate-200 pt-6 dark:border-slate-800">
          {stats.map(([value, suffix, label]) => (
            <div key={label} className="flex flex-col-reverse">
              <dt className="text-xs text-slate-500 dark:text-slate-400">{label}</dt>
              <dd className="text-3xl font-bold tracking-tight">
                <CountUp to={value} suffix={suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div style={d(300)} className="enter min-w-0">
        <div
          className={`${card} float min-w-0 overflow-x-auto p-5 font-mono text-[13px] leading-7 shadow-lg shadow-indigo-500/5`}
          aria-label="Developer summary shown as a package.json file"
        >
          <div className="mb-4 flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
            <span className="size-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
            <span className="size-2.5 rounded-full bg-slate-300 dark:bg-slate-700" />
            <span className="ml-3 text-xs text-slate-500">package.json</span>
          </div>
          <pre className="m-0 font-[inherit]">
            <code>
              {"{\n  "}
              <span className={key}>"name"</span>: <span className={str}>"mercy-devakirubai"</span>,{"\n  "}
              <span className={key}>"role"</span>: <span className={str}>"associate-software-developer"</span>,{"\n  "}
              <span className={key}>"experience"</span>: <span className={str}>"{profile.years} years"</span>,{"\n  "}
              <span className={key}>"stack"</span>: [{"\n    "}
              {stack.map((s, i) => (
                <span key={s}>
                  <span className={str}>"{s}"</span>
                  {i < stack.length - 1 ? ", " : ""}
                </span>
              ))}
              {"\n  ],\n  "}
              <span className={key}>"status"</span>: <span className={str}>"open-to-work"</span>
              {"\n}"}
            </code>
          </pre>
        </div>
      </div>
    </section>
  );
}

function About() {
  const facts: [string, string][] = [
    ["Role", profile.role],
    ["Experience", `${profile.years} years`],
    ["Main stack", "React, Next.js, Node.js"],
    ["Education", "MCA"],
    ["Location", profile.location],
    ["Availability", profile.availability],
  ];
  return (
    <Section id="about" title="About">
      <div className="grid gap-10 md:grid-cols-2">
        <Reveal className="space-y-4 leading-7 text-slate-600 dark:text-slate-400">
          {profile.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Reveal>
        <Reveal delay={120}>
          <dl className="min-w-0 divide-y divide-slate-200 dark:divide-slate-800">
            {facts.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 py-3 text-[15px] first:pt-0">
                <dt className="text-slate-500 dark:text-slate-400">{k}</dt>
                <dd className="text-right font-medium">{v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  );
}

function Skills() {
  return (
    <Section id="skills" title="Skills" hint="What I use day to day">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((g, i) => (
          <Reveal key={g.group} delay={i * 90} className="h-full">
            <div className={`${card} h-full min-w-0 p-5 transition hover:-translate-y-1 hover:shadow-md`}>
              <h3 className="mb-4 font-semibold">{g.group}</h3>
              <div className="flex flex-wrap gap-2">
                {g.items.map((item) => (
                  <span key={item} className={chip}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className="ml-2 border-l border-slate-200 dark:border-slate-800">
        {experience.map((job, i) => (
          <Reveal as="li" key={job.when + job.title} delay={i * 120} className="relative pb-10 pl-8 last:pb-0">
            <span className="absolute top-1.5 -left-[5px] size-2.5 rounded-full border-2 border-indigo-600 bg-white dark:border-indigo-400 dark:bg-slate-950" />
            <p className="font-mono text-xs text-slate-500 dark:text-slate-400">{job.when}</p>
            <h3 className="mt-1 text-xl font-semibold">{job.title}</h3>
            <p className="text-sm text-indigo-600 dark:text-indigo-400">{job.org}</p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[15px] text-slate-600 marker:text-slate-400 dark:text-slate-400">
              {job.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}

function Projects() {
  return (
    <Section id="projects" title="Projects" hint="Selected work">
      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={i * 120} className={`h-full ${p.wide ? "md:col-span-2" : ""}`}>
            <article
              className={`${card} group flex h-full min-w-0 flex-col overflow-hidden shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg motion-reduce:transition-none motion-reduce:hover:translate-y-0`}
            >
              <div className="relative flex h-28 items-center justify-center overflow-hidden bg-gradient-to-br from-indigo-500/20 via-indigo-500/10 to-transparent font-mono text-3xl text-indigo-600/70 dark:text-indigo-400/70">
                <span className="transition-transform duration-500 group-hover:scale-125">{"</>"}</span>
              </div>
              <div className="flex flex-1 flex-col gap-4 p-6">
                <div>
                  <h3 className="text-xl font-semibold">{p.title}</h3>
                  <p className="mt-1 text-sm text-indigo-600 dark:text-indigo-400">{p.subtitle}</p>
                </div>
                <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-slate-600 marker:text-slate-400 dark:text-slate-400">
                  {p.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap gap-2 pt-2">
                  {p.tags.map((t) => (
                    <span key={t} className={chip}>
                      {t}
                    </span>
                  ))}
                </div>
                {(p.code || p.demo) && (
                  <div className="flex gap-4 text-sm font-medium">
                    {p.code && (
                      <a href={p.code} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-indigo-600 dark:hover:text-indigo-400">
                        <Icon name="github" filled /> Code
                      </a>
                    )}
                    {p.demo && (
                      <a href={p.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-indigo-600 dark:hover:text-indigo-400">
                        Live demo <Icon name="arrowUpRight" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function Education() {
  return (
    <Section id="education" title="Education & Certifications">
      <div className="grid gap-5 md:grid-cols-2">
        <Reveal className="h-full">
          <div className={`${card} flex h-full gap-4 p-6 transition hover:-translate-y-1 hover:shadow-md`}>
            <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-indigo-100 text-indigo-600 dark:bg-indigo-400/15 dark:text-indigo-300">
              <Icon name="cap" className="size-5" />
            </span>
            <div className="min-w-0">
              <h3 className="text-lg font-semibold">
                {education.degree} <span className="font-mono text-sm font-normal text-slate-500 dark:text-slate-400">· {education.score}</span>
              </h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{education.school}</p>
              <p className="text-sm text-slate-500">{education.place}</p>
            </div>
          </div>
        </Reveal>
        <Reveal delay={120} className="h-full">
          <div className={`${card} flex h-full gap-4 p-6 transition hover:-translate-y-1 hover:shadow-md`}>
            <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-indigo-100 text-indigo-600 dark:bg-indigo-400/15 dark:text-indigo-300">
              <Icon name="award" className="size-5" />
            </span>
            <div className="min-w-0">
              <h3 className="text-lg font-semibold">Certifications</h3>
              <ul className="mt-2 space-y-1.5 text-sm text-slate-600 dark:text-slate-400">
                {certifications.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard can be blocked; the address stays visible to copy by hand.
    }
  }

  const light = `${btn} bg-white/15 text-white hover:bg-white/25 dark:bg-slate-950/10 dark:text-slate-950 dark:hover:bg-slate-950/20`;

  return (
    <Section id="contact" title="Contact">
      <Reveal>
        <div className="flex flex-col gap-6 rounded-xl bg-indigo-600 p-6 text-white sm:p-10 dark:bg-indigo-400 dark:text-slate-950">
          <div>
            <h3 className="text-2xl font-bold sm:text-3xl">Let's build something together.</h3>
            <p className="mt-2 max-w-xl opacity-85">
              I'm looking for a role at a company that values best practices and works on diverse, innovative projects. Send me a message and let's talk.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <code className="rounded-lg bg-white/15 px-3 py-2 font-mono text-sm break-all dark:bg-slate-950/10">{profile.email}</code>
            <button type="button" onClick={copyEmail} className={light}>
              <Icon name={copied ? "check" : "copy"} /> {copied ? "Copied" : "Copy email"}
            </button>
            <a href={`mailto:${profile.email}`} className={light}>
              <Icon name="mail" /> Send email
            </a>
          </div>
          <div className="flex gap-5 text-sm font-medium">
            {profile.github && (
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 underline-offset-4 hover:underline">
                <Icon name="github" filled /> GitHub
              </a>
            )}
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 underline-offset-4 hover:underline">
              <Icon name="linkedin" filled /> LinkedIn
            </a>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

export default function App() {
  return (
    <div className="isolate min-h-screen overflow-x-clip bg-slate-50 text-slate-900 antialiased scroll-smooth dark:bg-slate-950 dark:text-slate-100">
      <style>{css}</style>
      <ScrollProgress />
      <Navbar />
      <main className="mx-auto max-w-5xl px-4">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      <footer className="mx-auto flex max-w-5xl flex-wrap justify-between gap-3 border-t border-slate-200 px-4 py-6 text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <span>Built with React, Vite and Tailwind CSS</span>
      </footer>
    </div>
  );
}