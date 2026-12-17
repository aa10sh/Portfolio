import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Briefcase,
  CheckCircle2,
  Code2,
  Cpu,
  Layers,
  Sparkles,
  Workflow,
  Wrench,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { portfolioConfig, type ProjectItem } from '../data/portfolioConfig';
import { GithubIcon, LinkedinIcon } from '../components/BrandIcons';
import { PageMeta } from '../components/PageMeta';
import { PageShell, Reveal, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';
import { ProjectMockup } from '../components/ProjectMockup';

const capabilityIcons = [Code2, Briefcase, Cpu, Workflow];

function FeaturedProjectModal({
  project,
  onClose,
}: {
  project: ProjectItem;
  onClose: () => void;
}) {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="home-case-study-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, scale: 0.97, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={prefersReduced ? undefined : { opacity: 0, scale: 0.97, y: 12 }}
        transition={{ duration: 0.2 }}
        onClick={(e) => e.stopPropagation()}
        className="surface-card relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl p-6 sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-800/80 pb-5">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-sky-400/30 bg-sky-400/10 px-2.5 py-0.5 font-mono text-[11px] text-sky-300">
                {project.primaryCategory}
              </span>
              {project.highlightBadge && (
                <span className="rounded-full border border-slate-700 bg-slate-800/80 px-2.5 py-0.5 font-mono text-[11px] text-slate-300">
                  {project.highlightBadge}
                </span>
              )}
            </div>
            <h2
              id="home-case-study-title"
              className="mt-2.5 font-display text-2xl font-bold text-white"
            >
              {project.title}
            </h2>
            <p className="mt-1 text-sm text-slate-400">{project.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-300 hover:border-slate-700 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6">
          <ProjectMockup variant={project.mockupVariant} />
        </div>

        <div className="mt-6 space-y-6 text-sm leading-relaxed">
          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-400">
              Problem Statement
            </h3>
            <p className="mt-2 text-slate-300">{project.problem}</p>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-400">
              Why It Was Developed
            </h3>
            <p className="mt-2 text-slate-300">{project.whyBuilt}</p>
          </div>

          <div>
            <h3 className="flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-sky-400">
              <Layers className="h-3.5 w-3.5" />
              <span>System Architecture &amp; Workflow</span>
            </h3>
            <ul className="mt-2.5 space-y-2">
              {project.architecture.map((step, index) => (
                <li
                  key={step}
                  className="flex items-start gap-2.5 rounded-xl border border-slate-800/80 bg-[#090D16] px-3.5 py-2.5 text-slate-300"
                >
                  <span className="font-mono text-xs font-semibold text-sky-400">
                    0{index + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-400">
              Main Features
            </h3>
            <ul className="mt-2.5 space-y-2">
              {project.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5 text-slate-300">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-sky-400">
              <Wrench className="h-3.5 w-3.5" />
              <span>Challenges Encountered</span>
            </h3>
            <ul className="mt-2.5 space-y-2">
              {project.challenges.map((challenge) => (
                <li
                  key={challenge}
                  className="rounded-xl border border-slate-800/80 bg-[#0A0E17] p-3.5 text-slate-300"
                >
                  {challenge}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-5">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-sky-400 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-300"
              >
                <GithubIcon className="h-4 w-4" />
                <span>View GitHub Repository</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              {project.liveDemoUrl && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/35 bg-emerald-400/10 px-4 py-2.5 text-sm font-semibold text-emerald-200 transition-colors hover:bg-emerald-400/20"
                >
                  <span>Open Live Demo</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-700 px-4 py-2 text-sm text-slate-300 hover:border-slate-600 hover:text-white"
            >
              Close
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export function HomePage() {
  const prefersReduced = useReducedMotion();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const featuredProjects = portfolioConfig.projects.filter((p) => p.featured);

  return (
    <PageShell>
      <PageMeta
        title="Adarsh Singh — Software Developer | AI/ML Enthusiast | Technology Entrepreneur"
        description="Portfolio of Adarsh Singh — Software Developer, AI/ML Systems Builder, and emerging Technology Entrepreneur building practical software products and AI-powered business solutions."
      />

      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-slate-800/80 bg-grid-pattern">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-40 mx-auto h-[420px] max-w-4xl rounded-full bg-sky-500/10 blur-[120px]"
        />

        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Large Profile Picture */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-5"
            >
              <div className="relative mx-auto max-w-sm lg:max-w-none">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-br from-sky-500/15 via-blue-500/5 to-transparent blur-2xl"
                />
                <div className="surface-card relative overflow-hidden rounded-3xl border border-sky-400/25 p-2.5 shadow-2xl">
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-slate-900">
                    {portfolioConfig.personal.avatarImage ? (
                      <img
                        src={portfolioConfig.personal.avatarImage}
                        alt={portfolioConfig.personal.name}
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      <span className="flex h-full w-full items-center justify-center font-display text-5xl font-bold tracking-tight text-sky-300">
                        {portfolioConfig.personal.initials}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Personal Introduction */}
            <div className="lg:col-span-7">
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <p className="font-display text-lg font-bold text-white sm:text-xl">
                  {portfolioConfig.personal.name}
                </p>
                <p className="mt-1 font-mono text-xs text-sky-300/95 sm:text-sm">
                  {portfolioConfig.personal.headlineTitle}
                </p>
              </motion.div>

              <motion.h1
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.48, delay: 0.06 }}
                className="mt-5 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]"
              >
                {portfolioConfig.personal.heroHeadline}
              </motion.h1>

              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.48, delay: 0.12 }}
                className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg"
              >
                {portfolioConfig.personal.heroSubheading}
              </motion.p>

              {/* CTAs */}
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.48, delay: 0.18 }}
                className="mt-8 flex flex-wrap items-center gap-3.5"
              >
                <a
                  href="#featured-projects"
                  className="inline-flex items-center gap-2 rounded-xl bg-sky-400 px-5 py-3 text-sm font-semibold text-slate-950 shadow-sm transition-all hover:bg-sky-300 active:scale-[0.98]"
                >
                  <span>Explore My Personal Work</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <Link
                  to="/services#enquiry"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/75 px-5 py-3 text-sm font-semibold text-slate-100 transition-colors hover:border-sky-400/50 hover:text-white"
                >
                  <span>Let&apos;s Build Something</span>
                  <ArrowUpRight className="h-4 w-4 text-sky-400" />
                </Link>
              </motion.div>

              {/* Social & Positioning Strip */}
              <motion.div
                initial={prefersReduced ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.25 }}
                className="mt-8 flex flex-wrap items-center gap-5 border-t border-slate-800/80 pt-6 text-sm text-slate-400"
              >
                <a
                  href={portfolioConfig.social.githubRepositories}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-slate-300 transition-colors hover:text-sky-300"
                >
                  <GithubIcon className="h-4 w-4 text-sky-400" />
                  <span>GitHub (@aa10sh)</span>
                </a>
                <a
                  href={portfolioConfig.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-slate-300 transition-colors hover:text-sky-300"
                >
                  <LinkedinIcon className="h-4 w-4 text-sky-400" />
                  <span>LinkedIn</span>
                </a>
                <span className="hidden text-slate-700 sm:inline">|</span>
                <span className="font-mono text-xs text-slate-400">
                  {portfolioConfig.personal.brandTagline}
                </span>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section
        id="featured-projects"
        className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
      >
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-400">
                Selected Engineering Work
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Featured Projects
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
                End-to-end systems built across agentic AI, MLOps cloud pipelines, RAG microservices,
                and intelligent business applications.
              </p>
            </div>
            <a
              href={portfolioConfig.social.githubRepositories}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-300 transition-colors hover:text-sky-200"
            >
              <span>View all on GitHub</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>

        <StaggerGrid className="mt-10 space-y-6">
          {featuredProjects.map((project) => (
            <StaggerItem key={project.id}>
              <article className="surface-card surface-card-hover grid gap-6 rounded-2xl p-5 sm:p-7 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-5">
                  <ProjectMockup variant={project.mockupVariant} />
                </div>

                <div className="flex h-full flex-col lg:col-span-7">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="font-mono text-[11px] font-medium text-sky-300">
                        {project.primaryCategory}
                      </span>
                      <h3 className="mt-1 font-display text-2xl font-bold text-white">
                        {project.title}
                      </h3>
                    </div>
                    {project.highlightBadge && (
                      <span className="shrink-0 rounded-full border border-sky-400/25 bg-sky-400/10 px-2.5 py-0.5 font-mono text-[11px] text-sky-300">
                        {project.highlightBadge}
                      </span>
                    )}
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {project.solutionOverview}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-slate-800 bg-slate-900/90 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-4 text-sm">
                    <div className="flex items-center gap-4">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-medium text-slate-300 transition-colors hover:text-white"
                      >
                        <GithubIcon className="h-4 w-4 text-sky-400" />
                        <span>GitHub</span>
                      </a>
                      {project.liveDemoUrl && (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-medium text-emerald-300 transition-colors hover:text-emerald-200"
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1 font-medium text-sky-300 transition-colors hover:text-sky-200"
                    >
                      <span>Case Study</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>

      {/* WHAT I DO */}
      <section className="border-y border-slate-800/80 bg-[#0A0E17]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-400">
                Capabilities
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                What I Do
              </h2>
              <p className="mt-2 text-sm text-slate-400 sm:text-base">
                Combining full-stack software development, AI/ML engineering, and quality automation
                to deliver dependable products.
              </p>
            </div>
          </Reveal>

          <StaggerGrid className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {portfolioConfig.homeCapabilities.map((item, idx) => {
              const Icon = capabilityIcons[idx % capabilityIcons.length];
              return (
                <StaggerItem key={item.id}>
                  <div className="surface-card surface-card-hover group flex h-full flex-col rounded-2xl p-6">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-400/10 text-sky-300 transition-transform duration-200 group-hover:-translate-y-0.5">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 font-display text-lg font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                      {item.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* ENTREPRENEURIAL / STARTUP VISION */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <Reveal>
          <div className="surface-card relative overflow-hidden rounded-3xl p-7 sm:p-10 lg:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-sky-500/10 blur-3xl"
            />
            <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-1 font-mono text-xs text-sky-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  {portfolioConfig.ventureVision.label}
                </span>
                <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {portfolioConfig.ventureVision.title}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {portfolioConfig.ventureVision.homeDescription}
                </p>
                <p className="mt-3 text-xs text-slate-400">
                  {portfolioConfig.ventureVision.disclaimer}
                </p>

                <div className="mt-6">
                  <Link
                    to="/services"
                    className="inline-flex items-center gap-2 rounded-xl border border-sky-400/40 bg-sky-400/10 px-5 py-2.5 text-sm font-semibold text-sky-200 transition-colors hover:bg-sky-400/20"
                  >
                    <span>Explore What I&apos;m Building</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-slate-800/90 bg-[#080B12]/90 p-5 sm:p-6">
                  <p className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-300">
                    <Bot className="h-4 w-4 text-sky-400" />
                    How It Helps Business Owners
                  </p>
                  <ul className="mt-4 space-y-3">
                    {portfolioConfig.ventureVision.goals.map((goal) => (
                      <li key={goal} className="flex items-start gap-2.5 text-sm text-slate-300">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                        <span>{goal}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* FINAL CTA */}
      <section className="border-t border-slate-800/80 bg-[#090C14]">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 sm:py-20 lg:px-8">
          <Reveal>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-400">
              {portfolioConfig.personal.philosophy}
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Have an idea or a business challenge? Let&apos;s discuss how technology can help.
            </h2>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/services#enquiry"
                className="inline-flex items-center gap-2 rounded-xl bg-sky-400 px-6 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-300"
              >
                <span>Start a Conversation</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-6 py-3 text-sm font-semibold text-slate-200 transition-colors hover:border-slate-600 hover:text-white"
              >
                <span>Read My Journey</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <AnimatePresence>
        {selectedProject && (
          <FeaturedProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </PageShell>
  );
}
