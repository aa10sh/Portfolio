import {
  Award,
  Briefcase,
  CheckCircle2,
  Download,
  ExternalLink,
  GraduationCap,
  MapPin,
  Users,
} from 'lucide-react';
import { portfolioConfig, type TimelineEntry } from '../data/portfolioConfig';
import { PageMeta } from '../components/PageMeta';
import { PageShell, Reveal, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/translations';

function TimelineBadge({
  type,
  labels,
}: {
  type: TimelineEntry['type'];
  labels: { internship: string; education: string; leadership: string };
}) {
  if (type === 'experience') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/30 bg-sky-400/10 px-2.5 py-0.5 font-mono text-[11px] text-sky-300">
        <Briefcase className="h-3 w-3" />
        {labels.internship}
      </span>
    );
  }
  if (type === 'education') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
        <GraduationCap className="h-3 w-3" />
        {labels.education}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/30 bg-indigo-400/10 px-2.5 py-0.5 font-mono text-[11px] text-indigo-300">
      <Users className="h-3 w-3" />
      {labels.leadership}
    </span>
  );
}

export function AboutPage() {
  const { lang } = useLanguage();
  const t = translations[lang].about;

  return (
    <PageShell>
      <PageMeta title={t.metaTitle} description={t.metaDescription} />

      {/* A. SHORT INTRODUCTION */}
      <section className="border-b border-slate-800/80 bg-grid-pattern">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <Reveal>
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-400">
                  {t.eyebrow}
                </p>
                <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                  {t.heading}
                </h1>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                  {t.shortIntro}
                </p>
              </div>

              {/* Profile Snapshot Card */}
              <div className="lg:col-span-4">
                <div className="surface-card rounded-2xl p-5">
                  <div className="flex items-center gap-4">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-sky-400/35 bg-slate-900">
                      {portfolioConfig.personal.avatarImage ? (
                        <img
                          src={portfolioConfig.personal.avatarImage}
                          alt={portfolioConfig.personal.name}
                          className="h-full w-full object-cover object-top"
                        />
                      ) : (
                        <span className="font-display text-xl font-bold text-sky-300">
                          {portfolioConfig.personal.initials}
                        </span>
                      )}
                    </div>
                    <div>
                      <h2 className="font-display text-lg font-bold text-white">
                        {portfolioConfig.personal.name}
                      </h2>
                      <p className="text-xs text-slate-400">{t.shortRole}</p>
                      <p className="mt-1 inline-flex items-center gap-1 text-xs text-slate-400">
                        <MapPin className="h-3 w-3 text-sky-400" />
                        <span>{portfolioConfig.personal.location}</span>
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-2 border-t border-slate-800/80 pt-4">
                    {t.highlights.map((item) => (
                      <div
                        key={item.label}
                        className="rounded-xl border border-slate-800/80 bg-[#080B12] px-3 py-2"
                      >
                        <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                          {item.label}
                        </p>
                        <p className="mt-0.5 text-[11px] font-medium text-slate-100">
                          {item.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* B. MY PROFESSIONAL JOURNEY */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-400">
              {t.timelineEyebrow}
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {t.timelineHeading}
            </h2>
            <p className="mt-2 text-sm text-slate-400 sm:text-base">{t.timelineSubheading}</p>
          </div>
        </Reveal>

        <div className="relative mt-10 space-y-6 before:absolute before:bottom-2 before:left-4 before:top-2 before:w-px before:bg-slate-800 sm:before:left-6">
          {portfolioConfig.timeline.map((entry, idx) => {
            const loc = t.timelineById[entry.id];
            return (
              <Reveal key={entry.id} delay={idx * 0.04}>
                <div className="relative pl-11 sm:pl-16">
                  <span
                    aria-hidden="true"
                    className="absolute left-[11px] top-6 h-2.5 w-2.5 rounded-full border-2 border-sky-400 bg-[#07090E] sm:left-[19px]"
                  />
                  <div className="surface-card surface-card-hover rounded-2xl p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <TimelineBadge
                          type={entry.type}
                          labels={{
                            internship: t.badgeInternship,
                            education: t.badgeEducation,
                            leadership: t.badgeLeadership,
                          }}
                        />
                        <span className="font-mono text-xs text-slate-400">
                          {loc?.period ?? entry.period}
                        </span>
                      </div>
                    </div>

                    <h3 className="mt-3 font-display text-lg font-bold text-white sm:text-xl">
                      {loc?.title ?? entry.title}
                    </h3>
                    <p className="text-sm font-medium text-sky-300">
                      {loc?.organization ?? entry.organization}
                    </p>
                    <p className="mt-2 text-sm text-slate-300">{loc?.summary ?? entry.summary}</p>

                    <ul className="mt-3.5 space-y-2">
                      {(loc?.bullets ?? entry.bullets).map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5 text-sm text-slate-400">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400/80" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {entry.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-slate-800 bg-slate-900/80 px-2.5 py-0.5 font-mono text-[11px] text-slate-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Achievements Highlight */}
        <Reveal delay={0.1}>
          <div className="mt-12 rounded-2xl border border-slate-800/80 bg-[#0A0E17] p-6 sm:p-8">
            <div className="flex items-center gap-2.5">
              <Award className="h-5 w-5 text-sky-400" />
              <h3 className="font-display text-lg font-bold text-white">{t.achievementsHeading}</h3>
            </div>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {t.achievements.map((ach) => (
                <div
                  key={ach.title}
                  className="rounded-xl border border-slate-800/90 bg-[#0D121D] p-4"
                >
                  <p className="text-sm font-semibold text-white">{ach.title}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{ach.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* C. TECHNICAL SKILLS */}
      <section className="border-y border-slate-800/80 bg-[#0A0E17]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-400">
                {t.skillsEyebrow}
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {t.skillsHeading}
              </h2>
              <p className="mt-2 text-sm text-slate-400 sm:text-base">{t.skillsSubheading}</p>
            </div>
          </Reveal>

          <StaggerGrid className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {portfolioConfig.skillGroups.map((group) => {
              const locGroup = t.skillGroupsByCategory[group.category];
              return (
                <StaggerItem key={group.category}>
                  <div className="surface-card flex h-full flex-col rounded-2xl p-5">
                    <h3 className="font-display text-base font-bold text-white">
                      {locGroup?.title ?? group.category}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                      {locGroup?.description ?? group.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {group.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md border border-slate-800 bg-[#090D16] px-2.5 py-1 font-mono text-[11px] text-slate-200"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* D. VIEW / DOWNLOAD RESUME */}
      <section className="bg-[#090C14]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <Reveal>
            <div className="surface-card flex flex-col items-start justify-between gap-6 rounded-2xl p-6 sm:flex-row sm:items-center sm:p-8">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-400">
                  {t.resumeEyebrow}
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold text-white">
                  {t.resumeHeading}
                </h2>
                <p className="mt-1.5 max-w-xl text-sm text-slate-400">{t.resumeDesc}</p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={portfolioConfig.personal.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-sky-400 px-5 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-300"
                >
                  <span>{t.viewResumeBtn}</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
                <a
                  href={portfolioConfig.personal.resumePath}
                  download={portfolioConfig.personal.resumeFilename}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-4 py-3 text-sm font-semibold text-slate-200 transition-colors hover:border-slate-600 hover:text-white"
                >
                  <Download className="h-4 w-4" />
                  <span>{t.downloadPdfBtn}</span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}
