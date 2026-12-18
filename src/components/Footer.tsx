import { Link } from 'react-router-dom';
import { Mail, ArrowUpRight, MapPin } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { portfolioConfig } from '../data/portfolioConfig';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/translations';

export function Footer() {
  const year = new Date().getFullYear();
  const { lang } = useLanguage();
  const t = translations[lang].footer;

  return (
    <footer className="border-t border-slate-800/80 bg-[#06080D]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Identity & Philosophy */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-sky-400/30 bg-sky-400/10 font-display text-sm font-bold text-sky-300">
                {portfolioConfig.personal.initials}
              </span>
              <div>
                <p className="font-display text-base font-semibold text-white">
                  {portfolioConfig.personal.name}
                </p>
                <p className="text-xs text-slate-400">{t.headlineTitle}</p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
              &ldquo;{t.philosophy}&rdquo;
            </p>
            <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-slate-400">
              <MapPin className="h-3.5 w-3.5 text-sky-400" />
              <span>{portfolioConfig.personal.location}</span>
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
              {t.navigationTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-slate-300 transition-colors hover:text-sky-300">
                  {t.home}
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-slate-300 transition-colors hover:text-sky-300">
                  {t.about}
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-slate-300 transition-colors hover:text-sky-300">
                  {t.services}
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Connect */}
          <div className="md:col-span-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
              {t.connectTitle}
            </h3>
            <div className="mt-4 flex flex-col gap-2.5 text-sm">
              <a
                href={`mailto:${portfolioConfig.personal.email}`}
                className="inline-flex items-center gap-2 text-slate-300 transition-colors hover:text-sky-300"
              >
                <Mail className="h-4 w-4 text-sky-400" />
                <span>{portfolioConfig.personal.email}</span>
              </a>
              <a
                href={portfolioConfig.social.githubRepositories}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-slate-300 transition-colors hover:text-sky-300"
              >
                <GithubIcon className="h-4 w-4 text-sky-400" />
                <span>GitHub (@aa10sh)</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
              </a>
              <a
                href={portfolioConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-slate-300 transition-colors hover:text-sky-300"
              >
                <LinkedinIcon className="h-4 w-4 text-sky-400" />
                <span>LinkedIn (in/adarsh60)</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-slate-800/70 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            &copy; {year} {portfolioConfig.personal.name}. {t.builtWith}
          </p>
          <p className="font-mono text-[11px] text-slate-500">{t.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
