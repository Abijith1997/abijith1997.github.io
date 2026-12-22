import { ArrowUpRight, Cloud, Cpu, Layers, ShieldCheck, Terminal } from "lucide-react";

interface ProjectItem {
  id: number;
  title: string;
  subtitle?: string;
  description: string;
  tags: string[];
  image?: string;
  badge?: string;
  link: string;
  repoLink?: string;
}

export const Projects = () => {
  const emotistLayers = [
    {
      icon: Layers,
      name: "Client App (emotist)",
      detail: "React, TypeScript, Vite & Supabase client powering the core user experience.",
      repo: "https://github.com/Abijith1997/emotist",
    },
    {
      icon: Cloud,
      name: "AWS IaC (Emotist-Infra)",
      detail:
        "Terraform (ap-south-1) provisioning AWS App Runner, Amazon ECR, Secrets Manager, and IAM OIDC roles for GitHub Actions.",
      repo: "https://github.com/Abijith1997/Emotist-Infra",
    },
    {
      icon: ShieldCheck,
      name: "Observability (emotist-monitor)",
      detail:
        "NestJS API + React 19 dashboard with AWS Cognito JWT auth, CloudWatch Logs/Metrics, CloudFront, and App Runner health checks.",
      repo: "https://emotist-monitor.vercel.app",
    },
  ];

  const projects: ProjectItem[] = [
    {
      id: 1,
      title: "ആരാ Imposter? — Kerala Party Game",
      badge: "MOBILE WEB APP",
      description:
        "Mobile-first Pass-and-Play social deduction game tailored for Kerala audiences. Features 140+ local words with Malayalam script subtitles, press-and-hold privacy cards, per-player secret voting, and live Wikipedia Kerala word pack sync.",
      tags: ["React", "TypeScript", "Vite", "PWA", "Wikipedia API", "GitHub Pages"],
      link: "https://abijith1997.github.io/imposter/",
      repoLink: "https://github.com/Abijith1997/imposter",
    },
    {
      id: 2,
      title: "Emotist Operations & Log Monitor",
      badge: "CLOUD OBSERVABILITY",
      description:
        "Full-stack monitoring suite for Emotist services across Dev, Test, and Prod. Combines a NestJS backend with a React 19 dashboard for live CloudWatch log streaming, service health checks, and Cognito-authenticated metrics.",
      tags: ["NestJS", "React 19", "TypeScript", "AWS CloudWatch", "Cognito", "App Runner"],
      link: "https://emotist-monitor.vercel.app",
      repoLink: "https://github.com/Abijith1997/emotist-monitor",
    },
    {
      id: 3,
      title: "Kanso (簡素) — Zen Countdown Wallpaper",
      badge: "MACOS DESKTOP APP",
      description:
        "Minimalist macOS live desktop and lock-screen countdown sanctuary. Pins a 1-second ticking timer behind desktop icons via kCGDesktopWindowLevel and syncs with the macOS Lock Screen using native NSWorkspace APIs.",
      tags: ["Tauri v2", "React 19", "TypeScript", "Tailwind v4", "Rust", "macOS Native"],
      link: "https://github.com/Abijith1997/countdown-wallpaper",
    },
    {
      id: 4,
      title: "ZenTask",
      description:
        "A smart task management application combining to-do lists, note-taking, and AI-powered assistance. Integrated with Google’s Gemini, it helps users organize, summarize, and prioritize workflows.",
      tags: ["React.js", "TypeScript", "Supabase", "TailwindCSS", "Gemini API", "Redux"],
      image: "SVG/Zentask.png",
      link: "https://zen-task-ten.vercel.app/#",
    },
    {
      id: 5,
      title: "Msort Issue Tracker",
      badge: "FULL-STACK",
      description:
        "Collaborative issue tracking web application for organizing tasks, filtering priorities, and streamlining engineering workflows.",
      tags: ["React", "TypeScript", "Full-Stack", "Vercel"],
      link: "https://msort-issue-tracker-vr4v.vercel.app",
      repoLink: "https://github.com/Abijith1997/msort-issue-tracker",
    },
    {
      id: 6,
      title: "Algorank — Resume ATS Scorer",
      badge: "CAREER TOOLING",
      description:
        "Full-stack Resume ATS score generator pairing a React frontend with a dedicated backend service to evaluate resume-to-job compatibility.",
      tags: ["React", "TypeScript", "Backend API", "ATS Scoring"],
      link: "https://github.com/Abijith1997/Algorank",
    },
    {
      id: 7,
      title: "Habit Tracker Web App",
      description:
        "A full-stack Habit Tracker with user authentication, daily logging routines, and visual progress tracking grids built with Supabase real-time services.",
      tags: ["React", "TypeScript", "Tailwind CSS", "Supabase", "Auth", "Full-Stack"],
      image: "SVG/habit_tracker.png",
      link: "https://abijith1997.github.io/HabitTracker",
    },
    {
      id: 8,
      title: "Global Renewable Energy Trends and GDP",
      description:
        "Explores the correlation between global renewable energy adoption and economic growth using time series and correlation analysis on public datasets.",
      tags: ["RStudio", "Kaggle", "Data Analysis", "Data Visualization"],
      image: "SVG/renewable.png",
      link: "https://www.kaggle.com/code/abijithasokan/global-renewable-energy-trends-and-gdp",
    },
    {
      id: 9,
      title: "Berlin Precipitation Prediction Model",
      description:
        "Analyzes historical weather data in Berlin and builds machine learning models to predict precipitation levels, assessing potential risks for airport operations.",
      tags: [
        "Python",
        "NumPy",
        "Pandas",
        "Machine Learning",
        "Predictive Modeling",
        "Data Visualization",
      ],
      image: "SVG/Berlin.png",
      link: "https://www.kaggle.com/code/abijithasokan/berlin-weather-visualization-and-prediction-model",
    },
  ];

  return (
    <div className="projects-pagefull w-full py-16 px-4 md:px-12 max-w-7xl mx-auto z-20 relative border-t border-neutral-200/50 dark:border-neutral-850">
      <div className="w-full">
        {/* Header */}
        <div className="max-w-2xl mb-12">
          <h2 className="text-xl font-bold tracking-tight text-neutral-900 dark:text-white uppercase">
            Featured Projects
          </h2>
          <div className="h-[1px] w-12 bg-neutral-300 dark:bg-neutral-800 my-4" />
          <p className="text-xs md:text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">
            A curated selection of cloud architectures, full-stack applications, native macOS
            utilities, and data analytics projects.
          </p>
        </div>

        {/* Emotist Architecture Spotlight */}
        <div className="mb-12 border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/20 rounded-xl p-6 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-1">
                <Cpu size={13} />
                <span>System Architecture</span>
              </div>
              <h3 className="text-base md:text-lg font-bold text-neutral-900 dark:text-white">
                Emotist Platform — Cloud, IaC &amp; Observability
              </h3>
            </div>
            <a
              href="https://github.com/Abijith1997/Emotist-Infra"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-800 text-xs font-mono text-neutral-700 dark:text-neutral-300 hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors"
            >
              <span>Explore Infra</span>
              <ArrowUpRight size={14} />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {emotistLayers.map((layer) => {
              const Icon = layer.icon;
              return (
                <a
                  key={layer.name}
                  href={layer.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-4 rounded-lg border border-neutral-200/80 dark:border-neutral-800/80 bg-neutral-50/70 dark:bg-neutral-950/40 hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors flex flex-col justify-between gap-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Icon size={16} className="text-neutral-700 dark:text-neutral-300" />
                      <ArrowUpRight
                        size={14}
                        className="text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-white transition-colors"
                      />
                    </div>
                    <div className="text-xs font-semibold text-neutral-900 dark:text-white">
                      {layer.name}
                    </div>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                      {layer.detail}
                    </p>
                  </div>
                </a>
              );
            })}
          </div>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group flex flex-col justify-between border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/10 rounded-xl overflow-hidden hover:border-neutral-400 dark:hover:border-neutral-700 transition-all duration-300"
            >
              {/* Image & Link Wrapper */}
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block relative aspect-video overflow-hidden border-b border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-950"
              >
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover grayscale opacity-90 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-[1.02] transition-all duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-neutral-100 via-neutral-50 to-neutral-200 dark:from-neutral-900 dark:via-neutral-950 dark:to-neutral-900 group-hover:scale-[1.02] transition-transform duration-500">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-neutral-300 dark:border-neutral-800 text-[10px] font-mono tracking-widest text-neutral-600 dark:text-neutral-400 mb-3">
                      <Terminal size={11} />
                      <span>{project.badge ?? "PROJECT"}</span>
                    </div>
                    <div className="text-base md:text-lg font-bold tracking-tight text-neutral-900 dark:text-white max-w-xs">
                      {project.title}
                    </div>
                  </div>
                )}
              </a>

              {/* Text details */}
              <div className="p-6 flex-1 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="text-sm font-semibold text-neutral-900 dark:text-white">
                      {project.title}
                    </h3>
                    <div className="flex items-center gap-2">
                      {project.repoLink && (
                        <a
                          href={project.repoLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[10px] font-mono text-neutral-500 hover:text-neutral-900 dark:hover:text-white transition-colors px-1.5 py-0.5 rounded border border-neutral-200 dark:border-neutral-800"
                        >
                          Code
                        </a>
                      )}
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors p-1"
                      >
                        <ArrowUpRight size={16} />
                      </a>
                    </div>
                  </div>

                  <p className="text-xs md:text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 mt-auto">
                  {project.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-2 py-0.5 border border-neutral-200 dark:border-neutral-800/80 bg-neutral-50 dark:bg-neutral-900/60 rounded text-[10px] font-mono text-neutral-600 dark:text-neutral-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
