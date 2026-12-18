import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  Coffee,
  Copy,
  Globe,
  Layers,
  Loader2,
  Mail,
  Send,
  Smartphone,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { portfolioConfig } from '../data/portfolioConfig';
import { GithubIcon, LinkedinIcon } from '../components/BrandIcons';
import { PageMeta } from '../components/PageMeta';
import { PageShell, Reveal, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';
import { TeaTalkIllustration } from '../components/ServiceMockups';

type BusinessCategory =
  | 'Education'
  | 'Retail / Grocery'
  | 'Restaurant / Hotel'
  | 'Media / Creative'
  | 'Professional services'
  | 'Personal brand'
  | 'Other';

type ServiceRequired =
  | 'Personal Brand Website'
  | 'Business / Marketing Website'
  | 'Business Management Application'
  | 'Android Application'
  | 'Website + Mobile Application'
  | 'Custom Software / Other';

interface ProjectEnquiryState {
  fullName: string;
  organization: string;
  email: string;
  phone: string;
  businessCategory: BusinessCategory;
  serviceRequired: ServiceRequired;
  problemDescription: string;
  budget: string;
  timeline: string;
  consent: boolean;
}

const initialEnquiryState: ProjectEnquiryState = {
  fullName: '',
  organization: '',
  email: '',
  phone: '',
  businessCategory: 'Professional services',
  serviceRequired: 'Business / Marketing Website',
  problemDescription: '',
  budget: 'Need consultation',
  timeline: 'Flexible',
  consent: false,
};

interface TeaTalkState {
  name: string;
  contact: string;
  profileUrl: string;
  topic: string;
  message: string;
}

const initialTeaTalkState: TeaTalkState = {
  name: '',
  contact: '',
  profileUrl: '',
  topic: 'Building products & startup ideas',
  message: '',
};

type FormSubmitResult =
  | { type: 'idle' }
  | { type: 'submitting' }
  | { type: 'submitted_api'; message: string }
  | { type: 'fallback_ready'; mailtoHref: string; summaryText: string }
  | { type: 'error'; message: string; mailtoHref: string; summaryText: string };

const EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

const EMAIL_DOMAIN_TYPOS: Record<string, string> = {
  'gamil.com': 'gmail.com',
  'gmial.com': 'gmail.com',
  'gmal.com': 'gmail.com',
  'gmaill.com': 'gmail.com',
  'gnail.com': 'gmail.com',
  'gmail.co': 'gmail.com',
  'gmail.con': 'gmail.com',
  'gmail.cm': 'gmail.com',
  'gmail.om': 'gmail.com',
  'yaho.com': 'yahoo.com',
  'yahoo.con': 'yahoo.com',
  'outlok.com': 'outlook.com',
  'hotmal.com': 'hotmail.com',
};

function validateEmailAddress(raw: string): string | null {
  const email = raw.trim().toLowerCase();
  if (!email) {
    return 'Please enter your email address.';
  }
  if (email.includes('..') || !EMAIL_REGEX.test(email)) {
    return 'Please enter a valid email address (e.g. name@gmail.com).';
  }
  const [, domain = ''] = email.split('@');
  const tld = domain.split('.').pop() ?? '';
  if (tld.length < 2 || /^\d+$/.test(tld)) {
    return 'Please enter a valid email domain (e.g. .com, .in, .org).';
  }
  if (EMAIL_DOMAIN_TYPOS[domain]) {
    return `Did you mean @${EMAIL_DOMAIN_TYPOS[domain]}? Please check the spelling.`;
  }
  return null;
}

function getMobileValidation(raw: string): {
  error: string | null;
  digitCount: number;
  expectedCountLabel: string;
} {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { error: null, digitCount: 0, expectedCountLabel: '' };
  }

  if (/[^0-9+\-\s()]/.test(trimmed)) {
    const digitsOnly = trimmed.replace(/\D/g, '');
    return {
      error: 'Phone number can only contain digits, spaces, hyphens, and an optional +91 prefix.',
      digitCount: digitsOnly.length,
      expectedCountLabel: `${digitsOnly.length}/10 digits`,
    };
  }

  const plusCount = (trimmed.match(/\+/g) || []).length;
  if (plusCount > 1 || (plusCount === 1 && !trimmed.startsWith('+'))) {
    const digitsOnly = trimmed.replace(/\D/g, '');
    return {
      error: 'The + country prefix can only appear at the beginning.',
      digitCount: digitsOnly.length,
      expectedCountLabel: `${digitsOnly.length}/10 digits`,
    };
  }

  const allDigits = trimmed.replace(/\D/g, '');

  // Handle +91 / 91 (12-digit) or leading 0 (11-digit) Indian numbers by checking the 10-digit subscriber number
  let localDigits = allDigits;
  if (trimmed.startsWith('+91') || (allDigits.length > 10 && allDigits.startsWith('91'))) {
    localDigits = allDigits.slice(2);
  } else if (trimmed.startsWith('0') && allDigits.length === 11) {
    localDigits = allDigits.slice(1);
  }

  // International non-+91 numbers
  if (trimmed.startsWith('+') && !trimmed.startsWith('+91')) {
    if (allDigits.length < 10 || allDigits.length > 15) {
      return {
        error: `International phone number must have 10 to 15 digits (currently ${allDigits.length}).`,
        digitCount: allDigits.length,
        expectedCountLabel: `${allDigits.length} digits`,
      };
    }
    return {
      error: null,
      digitCount: allDigits.length,
      expectedCountLabel: `${allDigits.length} digits`,
    };
  }

  if (localDigits.length !== 10) {
    return {
      error: `Mobile number must be exactly 10 digits (currently ${localDigits.length}/10).`,
      digitCount: localDigits.length,
      expectedCountLabel: `${localDigits.length}/10 digits`,
    };
  }

  return {
    error: null,
    digitCount: localDigits.length,
    expectedCountLabel: '10/10 digits',
  };
}

function formatEnquiryText(form: ProjectEnquiryState): string {
  return [
    `Full Name: ${form.fullName.trim()}`,
    `Business / Organisation: ${form.organization.trim() || 'Not specified'}`,
    `Email Address: ${form.email.trim()}`,
    `Phone Number: ${form.phone.trim() || 'Not provided'}`,
    `Business Category: ${form.businessCategory}`,
    `Service Required: ${form.serviceRequired}`,
    `Approximate Budget: ${form.budget || 'Need consultation'}`,
    `Expected Timeline: ${form.timeline || 'Flexible'}`,
    '',
    'Problem / Requirement Description:',
    form.problemDescription.trim(),
  ].join('\n');
}

function formatTeaTalkText(form: TeaTalkState): string {
  return [
    `Name: ${form.name.trim()}`,
    `Email / Contact: ${form.contact.trim()}`,
    `LinkedIn / GitHub: ${form.profileUrl.trim() || 'Not provided'}`,
    `Topic: ${form.topic.trim() || 'Tea Talk'}`,
    '',
    'Message:',
    form.message.trim(),
  ].join('\n');
}

async function postSubmission(endpoint: string, payload: Record<string, unknown>): Promise<void> {
  const isGoogleAppsScript = endpoint.includes('script.google.com');
  const response = await fetch(endpoint, {
    method: 'POST',
    // Google Apps Script does not answer OPTIONS preflight, so send a CORS-simple text/plain payload.
    headers: isGoogleAppsScript
      ? { 'Content-Type': 'text/plain;charset=utf-8' }
      : { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  const text = await response.text();
  if (text) {
    try {
      const parsed = JSON.parse(text) as { ok?: boolean; error?: string };
      if (parsed.ok === false) {
        throw new Error(parsed.error || 'Submission rejected by webhook');
      }
    } catch (err) {
      if (err instanceof Error && err.message !== 'Unexpected end of JSON input') {
        if (text.trim().startsWith('{')) throw err;
      }
    }
  }
}

export function ServicesContactPage() {
  const [enquiry, setEnquiry] = useState<ProjectEnquiryState>(initialEnquiryState);
  const [enquiryErrors, setEnquiryErrors] = useState<
    Partial<Record<keyof ProjectEnquiryState, string>>
  >({});
  const [enquiryStatus, setEnquiryStatus] = useState<FormSubmitResult>({ type: 'idle' });
  const [lastEnquiryFingerprint, setLastEnquiryFingerprint] = useState<string>('');
  const [copiedEnquiry, setCopiedEnquiry] = useState(false);

  const [expandedService, setExpandedService] = useState<Record<string, boolean>>({
    'business-management': true,
  });
  const [activeMgmtDomain, setActiveMgmtDomain] = useState<string>(
    portfolioConfig.managementDomains[0].id
  );

  // Tea Talk state
  const [teaTalkOpen, setTeaTalkOpen] = useState(false);
  const [teaTalk, setTeaTalk] = useState<TeaTalkState>(initialTeaTalkState);
  const [teaTalkErrors, setTeaTalkErrors] = useState<
    Partial<Record<keyof TeaTalkState, string>>
  >({});
  const [teaTalkStatus, setTeaTalkStatus] = useState<FormSubmitResult>({ type: 'idle' });
  const [lastTeaFingerprint, setLastTeaFingerprint] = useState<string>('');
  const [copiedTea, setCopiedTea] = useState(false);

  const selectServiceAndOpenForm = (
    service: ServiceRequired,
    suggestedBusinessCategory?: BusinessCategory
  ) => {
    setEnquiry((prev) => ({
      ...prev,
      serviceRequired: service,
      businessCategory: suggestedBusinessCategory ?? prev.businessCategory,
    }));
    setEnquiryStatus({ type: 'idle' });
    const el = document.getElementById('enquiry');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const toggleDeliverables = (id: string) => {
    setExpandedService((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const validateEnquiry = (): boolean => {
    const errors: Partial<Record<keyof ProjectEnquiryState, string>> = {};
    if (!enquiry.fullName.trim()) {
      errors.fullName = 'Please enter your full name.';
    }
    const emailErr = validateEmailAddress(enquiry.email);
    if (emailErr) {
      errors.email = emailErr;
    }
    const phoneCheck = getMobileValidation(enquiry.phone);
    if (phoneCheck.error) {
      errors.phone = phoneCheck.error;
    }
    if (enquiry.problemDescription.trim().length < 20) {
      errors.problemDescription =
        'Please share at least 20 characters describing your business problem or requirement.';
    }
    if (!enquiry.consent) {
      errors.consent = 'Please confirm consent before sending your enquiry.';
    }
    setEnquiryErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleEnquirySubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (enquiryStatus.type === 'submitting') return;
    if (!validateEnquiry()) return;

    const summaryText = formatEnquiryText(enquiry);
    if (summaryText === lastEnquiryFingerprint && enquiryStatus.type === 'submitted_api') {
      return;
    }

    const mailtoHref = `mailto:${portfolioConfig.personal.email}?subject=${encodeURIComponent(
      `[Project Enquiry] ${enquiry.serviceRequired} — ${enquiry.fullName.trim()}`
    )}&body=${encodeURIComponent(summaryText)}`;

    const endpoint = portfolioConfig.contactForm.endpoint.trim();
    if (!endpoint) {
      setEnquiryStatus({
        type: 'fallback_ready',
        mailtoHref,
        summaryText,
      });
      return;
    }

    setEnquiryStatus({ type: 'submitting' });
    try {
      await postSubmission(endpoint, {
        kind: 'project_enquiry',
        name: enquiry.fullName.trim(),
        organization: enquiry.organization.trim(),
        email: enquiry.email.trim(),
        phone: enquiry.phone.trim(),
        businessCategory: enquiry.businessCategory,
        serviceRequired: enquiry.serviceRequired,
        problemDescription: enquiry.problemDescription.trim(),
        budget: enquiry.budget,
        timeline: enquiry.timeline,
        consent: enquiry.consent,
      });

      setLastEnquiryFingerprint(summaryText);
      setEnquiryStatus({
        type: 'submitted_api',
        message:
          'Your project enquiry has been sent. Thank you for sharing your requirements—we will review them and reach out via email.',
      });
      setEnquiry(initialEnquiryState);
      setEnquiryErrors({});
    } catch (err) {
      const reason = err instanceof Error ? err.message : 'Unexpected submission error';
      setEnquiryStatus({
        type: 'error',
        message: `Submission could not be completed (${reason}). Nothing was lost—send the prepared enquiry directly through your email app or copy it below.`,
        mailtoHref,
        summaryText,
      });
    }
  };

  const validateTeaTalk = (): boolean => {
    const errors: Partial<Record<keyof TeaTalkState, string>> = {};
    if (!teaTalk.name.trim()) {
      errors.name = 'Please share your name.';
    }
    const contactVal = teaTalk.contact.trim();
    if (!contactVal) {
      errors.contact = 'Please enter an email or 10-digit mobile number so I can reply.';
    } else if (contactVal.includes('@')) {
      const emailErr = validateEmailAddress(contactVal);
      if (emailErr) errors.contact = emailErr;
    } else if (/^[\d+\-\s()]+$/.test(contactVal)) {
      const phoneCheck = getMobileValidation(contactVal);
      if (phoneCheck.error) errors.contact = phoneCheck.error;
    }
    if (teaTalk.message.trim().length < 10) {
      errors.message = 'Please write a short note about what you would like to discuss.';
    }
    setTeaTalkErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleTeaTalkSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (teaTalkStatus.type === 'submitting') return;
    if (!validateTeaTalk()) return;

    const summaryText = formatTeaTalkText(teaTalk);
    if (summaryText === lastTeaFingerprint && teaTalkStatus.type === 'submitted_api') {
      return;
    }

    const mailtoHref = `mailto:${portfolioConfig.personal.email}?subject=${encodeURIComponent(
      `[Tea Talk] ${teaTalk.topic.trim() || 'Hello'} — ${teaTalk.name.trim()}`
    )}&body=${encodeURIComponent(summaryText)}`;

    const endpoint = portfolioConfig.contactForm.endpoint.trim();
    if (!endpoint) {
      setTeaTalkStatus({
        type: 'fallback_ready',
        mailtoHref,
        summaryText,
      });
      return;
    }

    setTeaTalkStatus({ type: 'submitting' });
    try {
      await postSubmission(endpoint, {
        kind: 'tea_talk',
        name: teaTalk.name.trim(),
        contact: teaTalk.contact.trim(),
        profileUrl: teaTalk.profileUrl.trim(),
        topic: teaTalk.topic.trim(),
        message: teaTalk.message.trim(),
      });

      setLastTeaFingerprint(summaryText);
      setTeaTalkStatus({
        type: 'submitted_api',
        message: 'Your Tea Talk note has been sent! Looking forward to connecting.',
      });
      setTeaTalk(initialTeaTalkState);
      setTeaTalkErrors({});
    } catch (err) {
      const reason = err instanceof Error ? err.message : 'Unexpected submission error';
      setTeaTalkStatus({
        type: 'error',
        message: `Submission could not be completed (${reason}). Use the pre-filled email button or copy your message below.`,
        mailtoHref,
        summaryText,
      });
    }
  };

  const copyText = async (text: string, which: 'enquiry' | 'tea') => {
    try {
      await navigator.clipboard.writeText(text);
      if (which === 'enquiry') {
        setCopiedEnquiry(true);
        setTimeout(() => setCopiedEnquiry(false), 2500);
      } else {
        setCopiedTea(true);
        setTimeout(() => setCopiedTea(false), 2500);
      }
    } catch {
      // Clipboard blocked
    }
  };

  const activeDomain =
    portfolioConfig.managementDomains.find((d) => d.id === activeMgmtDomain) ??
    portfolioConfig.managementDomains[0];

  const livePhoneCheck = getMobileValidation(enquiry.phone);

  return (
    <PageShell>
      <PageMeta
        title="Services & Contact — Custom Websites & Business Applications | Adarsh Singh"
        description="We understand your business and build technology around your needs. Custom personal brand websites, business marketing sites, and tailored business management applications."
      />

      {/* 1. STARTUP-FOCUSED HERO SECTION */}
      <section className="relative overflow-hidden border-b border-slate-800/80 bg-grid-pattern">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-40 mx-auto h-[380px] max-w-4xl rounded-full bg-sky-500/10 blur-[120px]"
        />

        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-1 font-mono text-xs text-sky-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Founder-Led Technology Services · Early-Stage Venture</span>
                </span>

                <h1 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.12]">
                  We don&apos;t just build websites or applications. We build technology around your
                  actual business needs.
                </h1>

                <p className="mt-4 font-display text-lg font-semibold tracking-wide text-sky-300 sm:text-xl">
                  Customized. Affordable. Reliable.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <a
                    href="#enquiry"
                    className="inline-flex items-center gap-2 rounded-xl bg-sky-400 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-sm transition-all hover:bg-sky-300 active:scale-[0.98]"
                  >
                    <span>Tell Me About Your Project</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href="#services"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/75 px-5 py-3.5 text-sm font-semibold text-slate-200 transition-colors hover:border-sky-400/50 hover:text-white"
                  >
                    <span>Explore Three Service Pillars</span>
                    <ArrowDown className="h-4 w-4 text-sky-400" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-4">
                <div className="surface-card rounded-2xl p-5 sm:p-6">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-sky-400">
                    Three Ways We Help
                  </p>
                  <div className="mt-4 space-y-3">
                    {[
                      {
                        title: '1. Personal Brand Websites',
                        sub: 'Digital identity, portfolio & public credibility',
                        href: '#service-personal',
                      },
                      {
                        title: '2. Business & Marketing Sites',
                        sub: 'Visibility, catalogues & customer enquiries',
                        href: '#service-business',
                      },
                      {
                        title: '3. Business Management Apps',
                        sub: 'Web & mobile software for daily operations',
                        href: '#service-management',
                      },
                    ].map((pill) => (
                      <a
                        key={pill.title}
                        href={pill.href}
                        className="block rounded-xl border border-slate-800/90 bg-[#0A0E17] p-3.5 transition-colors hover:border-sky-400/40"
                      >
                        <p className="font-display text-sm font-semibold text-white">{pill.title}</p>
                        <p className="mt-0.5 text-xs text-slate-400">{pill.sub}</p>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. THREE MAIN SERVICE CATEGORIES */}
      <section id="services" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-400">
              How We Help You Establish, Improve &amp; Manage Your Digital Presence
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Three Practical Ways We Work With You
            </h2>
            <p className="mt-2 text-sm text-slate-400 sm:text-base">
              Choose the category closest to your current goal—every project is scoped around how
              you actually operate.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 space-y-8">
          {/* SERVICE 1 — Personal Brand Websites */}
          <Reveal>
            <article
              id="service-personal"
              className="surface-card surface-card-hover rounded-3xl p-6 sm:p-8"
            >
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
                <div className="max-w-3xl">
                  <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-400/10 px-3 py-1 font-mono text-xs text-sky-300">
                    <UserCheck className="h-3.5 w-3.5" />
                    <span>{portfolioConfig.services[0].badge}</span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
                    {portfolioConfig.services[0].headline}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {portfolioConfig.services[0].problemStatement}
                  </p>

                  <div className="mt-4">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      Built For
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {portfolioConfig.services[0].targetCustomers.map((cust) => (
                        <span
                          key={cust}
                          className="rounded-md border border-slate-800 bg-[#0B1019] px-2.5 py-1 text-xs text-slate-300"
                        >
                          {cust}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Expandable Deliverables */}
                  <div className="mt-5">
                    <button
                      type="button"
                      onClick={() => toggleDeliverables('personal-brand')}
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-sky-300 hover:text-sky-200"
                    >
                      <span>
                        {expandedService['personal-brand']
                          ? 'Hide what we can build'
                          : 'See what we can build'}
                      </span>
                      {expandedService['personal-brand'] ? (
                        <ChevronUp className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" />
                      )}
                    </button>

                    {expandedService['personal-brand'] && (
                      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                        {portfolioConfig.services[0].deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-xs text-slate-300">
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>

                <div className="shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      selectServiceAndOpenForm('Personal Brand Website', 'Personal brand')
                    }
                    className="inline-flex items-center gap-2 rounded-xl bg-sky-400 px-5 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-300"
                  >
                    <span>{portfolioConfig.services[0].ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </article>
          </Reveal>

          {/* SERVICE 2 — Business & Marketing Websites */}
          <Reveal delay={0.05}>
            <article
              id="service-business"
              className="surface-card surface-card-hover rounded-3xl p-6 sm:p-8"
            >
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
                <div className="max-w-3xl">
                  <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-400/10 px-3 py-1 font-mono text-xs text-sky-300">
                    <Globe className="h-3.5 w-3.5" />
                    <span>{portfolioConfig.services[1].badge}</span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
                    {portfolioConfig.services[1].headline}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {portfolioConfig.services[1].problemStatement}
                  </p>

                  <div className="mt-4">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      Ideal For
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {portfolioConfig.services[1].targetCustomers.map((cust) => (
                        <span
                          key={cust}
                          className="rounded-md border border-slate-800 bg-[#0B1019] px-2.5 py-1 text-xs text-slate-300"
                        >
                          {cust}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5">
                    <button
                      type="button"
                      onClick={() => toggleDeliverables('business-marketing')}
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-sky-300 hover:text-sky-200"
                    >
                      <span>
                        {expandedService['business-marketing']
                          ? 'Hide website features included'
                          : 'See website features we build'}
                      </span>
                      {expandedService['business-marketing'] ? (
                        <ChevronUp className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" />
                      )}
                    </button>

                    {expandedService['business-marketing'] && (
                      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                        {portfolioConfig.services[1].deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-xs text-slate-300">
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>

                <div className="shrink-0">
                  <button
                    type="button"
                    onClick={() => selectServiceAndOpenForm('Business / Marketing Website')}
                    className="inline-flex items-center gap-2 rounded-xl bg-sky-400 px-5 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-300"
                  >
                    <span>{portfolioConfig.services[1].ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </article>
          </Reveal>

          {/* SERVICE 3 — Business Management Web Applications & Mobile Apps (STRONGEST EMPHASIS) */}
          <Reveal delay={0.08}>
            <article
              id="service-management"
              className="surface-card relative overflow-hidden rounded-3xl border border-sky-400/35 bg-gradient-to-b from-[#0E1626] to-[#0A0E17] p-6 sm:p-8 lg:p-10"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-sky-500/10 blur-3xl"
              />

              <div className="relative">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/40 bg-sky-400/15 px-3 py-1 font-mono text-xs font-medium text-sky-200">
                    <Layers className="h-3.5 w-3.5" />
                    <span>{portfolioConfig.services[2].badge}</span>
                  </div>
                  <span className="rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-1 font-mono text-[11px] text-sky-300">
                    Primary Long-Term Focus
                  </span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
                  {portfolioConfig.services[2].headline}
                </h3>
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
                  {portfolioConfig.services[2].problemStatement}
                </p>

                {/* Target customers */}
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {portfolioConfig.services[2].targetCustomers.map((cust) => (
                    <span
                      key={cust}
                      className="rounded-md border border-slate-700/80 bg-[#080C15] px-2.5 py-1 text-xs text-slate-200"
                    >
                      {cust}
                    </span>
                  ))}
                </div>

                {/* Industry-specific domain tabs */}
                <div className="mt-7 rounded-2xl border border-slate-800/90 bg-[#080C15]/90 p-5">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-sky-400">
                    What We Can Build By Industry
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {portfolioConfig.managementDomains.map((domain) => {
                      const active = domain.id === activeMgmtDomain;
                      return (
                        <button
                          key={domain.id}
                          type="button"
                          onClick={() => setActiveMgmtDomain(domain.id)}
                          className={`rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors ${
                            active
                              ? 'border-sky-400/60 bg-sky-400/15 text-sky-200'
                              : 'border-slate-800 bg-[#0B1019] text-slate-400 hover:border-slate-700 hover:text-slate-200'
                          }`}
                        >
                          {domain.label}
                        </button>
                      );
                    })}
                  </div>

                  <ul className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                    {activeDomain.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 rounded-xl border border-slate-800/80 bg-[#0D1320] px-3.5 py-2.5 text-xs text-slate-200 sm:text-sm"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Platform options */}
                <div className="mt-6">
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-300">
                      Flexible Platform Options
                    </p>
                    <p className="text-xs text-slate-400">
                      We never push mobile apps automatically—the right option depends on your
                      workflow, users, and budget.
                    </p>
                  </div>

                  <div className="mt-3 grid gap-3 md:grid-cols-3">
                    {portfolioConfig.platformOptions.map((opt, idx) => (
                      <div
                        key={opt.title}
                        className="rounded-xl border border-slate-800/90 bg-[#0B101A] p-4"
                      >
                        <p className="flex items-center gap-2 font-display text-sm font-semibold text-white">
                          {idx === 0 && <Globe className="h-4 w-4 text-sky-400" />}
                          {idx === 1 && <Smartphone className="h-4 w-4 text-sky-400" />}
                          {idx === 2 && <Building2 className="h-4 w-4 text-sky-400" />}
                          <span>{opt.title}</span>
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                          {opt.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800/80 pt-6">
                  <button
                    type="button"
                    onClick={() => selectServiceAndOpenForm('Business Management Application')}
                    className="inline-flex items-center gap-2 rounded-xl bg-sky-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-sm transition-colors hover:bg-sky-300"
                  >
                    <span>{portfolioConfig.services[2].ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <span className="text-xs text-slate-400">
                    Also available for Android or combined Web + Mobile systems.
                  </span>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      {/* WHY WORK WITH US (TRUST & DIFFERENTIATION) */}
      <section className="border-y border-slate-800/80 bg-[#0A0E17]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-400">
                  Why Work With Us
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  Technology Should Fit Your Business. Not the Other Way Around.
                </h2>
              </div>
              <p className="max-w-md text-xs leading-relaxed text-slate-400">
                As a founder-led early-stage venture, every project gets direct attention—with a
                long-term roadmap to add an AI-powered business guidance tool that helps owners
                explore digital options with clarity.
              </p>
            </div>
          </Reveal>

          <StaggerGrid className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {portfolioConfig.differentiators.map((diff) => (
              <StaggerItem key={diff.title}>
                <div className="surface-card surface-card-hover flex h-full flex-col rounded-2xl p-6">
                  <h3 className="font-display text-base font-bold text-white">{diff.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{diff.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* MAIN PROJECT ENQUIRY FORM */}
      <section id="enquiry" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left guidance & direct contact column */}
            <div className="lg:col-span-5">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-400">
                Start Your Project
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Tell Me About Your Project.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Share a little about your business and what you want to build. Let&apos;s understand
                the requirement and explore the right solution.
              </p>

              <div className="mt-6 rounded-2xl border border-slate-800/80 bg-[#0A0E17] p-5">
                <p className="font-mono text-xs font-semibold text-slate-200">
                  What happens next?
                </p>
                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-400">
                  <li>1. We review your business category, challenge, and goals.</li>
                  <li>2. We reply via email to schedule a clear discovery conversation.</li>
                  <li>3. You receive an honest scope &amp; estimation before any commitment.</li>
                </ul>
              </div>

              <div className="mt-6 space-y-3">
                <a
                  href={`mailto:${portfolioConfig.personal.email}`}
                  className="surface-card surface-card-hover flex items-center justify-between rounded-xl p-4"
                >
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-sky-400" />
                    <div>
                      <p className="font-mono text-[11px] text-slate-400">Direct Email</p>
                      <p className="text-sm font-medium text-white">
                        {portfolioConfig.personal.email}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-slate-400" />
                </a>

                <a
                  href={portfolioConfig.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="surface-card surface-card-hover flex items-center justify-between rounded-xl p-4"
                >
                  <div className="flex items-center gap-3">
                    <LinkedinIcon className="h-5 w-5 text-sky-400" />
                    <div>
                      <p className="font-mono text-[11px] text-slate-400">LinkedIn</p>
                      <p className="text-sm font-medium text-white">linkedin.com/in/adarsh60</p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-slate-400" />
                </a>

                <a
                  href={portfolioConfig.social.githubRepositories}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="surface-card surface-card-hover flex items-center justify-between rounded-xl p-4"
                >
                  <div className="flex items-center gap-3">
                    <GithubIcon className="h-5 w-5 text-sky-400" />
                    <div>
                      <p className="font-mono text-[11px] text-slate-400">GitHub</p>
                      <p className="text-sm font-medium text-white">github.com/aa10sh</p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-slate-400" />
                </a>
              </div>
            </div>

            {/* Right Enquiry Form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleEnquirySubmit}
                noValidate
                className="surface-card rounded-2xl border border-sky-400/20 p-6 sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-4">
                  <div>
                    <h3 className="font-display text-xl font-bold text-white">
                      Project Enquiry Form
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-400">
                      Fields marked with * are required.
                    </p>
                  </div>
                  <span className="rounded-full border border-sky-400/25 bg-sky-400/10 px-3 py-1 font-mono text-[11px] text-sky-300">
                    {enquiry.serviceRequired}
                  </span>
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enquiry-full-name"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Full Name <span className="text-sky-400">*</span>
                    </label>
                    <input
                      id="enquiry-full-name"
                      type="text"
                      required
                      value={enquiry.fullName}
                      onChange={(e) => setEnquiry({ ...enquiry, fullName: e.target.value })}
                      placeholder="Your full name"
                      className="mt-1.5 w-full rounded-xl border border-slate-800 bg-[#080B12] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-400/60 focus:outline-none"
                    />
                    {enquiryErrors.fullName && (
                      <p className="mt-1 text-xs text-rose-400">{enquiryErrors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-org"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Business / Organisation Name{' '}
                      <span className="text-slate-500">(optional)</span>
                    </label>
                    <input
                      id="enquiry-org"
                      type="text"
                      value={enquiry.organization}
                      onChange={(e) => setEnquiry({ ...enquiry, organization: e.target.value })}
                      placeholder="School, store, hotel, studio, or company"
                      className="mt-1.5 w-full rounded-xl border border-slate-800 bg-[#080B12] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-400/60 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-email"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Email Address <span className="text-sky-400">*</span>
                    </label>
                    <input
                      id="enquiry-email"
                      type="email"
                      required
                      value={enquiry.email}
                      onChange={(e) => {
                        const value = e.target.value;
                        setEnquiry({ ...enquiry, email: value });
                        if (enquiryErrors.email) {
                          setEnquiryErrors((prev) => ({
                            ...prev,
                            email: validateEmailAddress(value) ?? undefined,
                          }));
                        }
                      }}
                      onBlur={() =>
                        setEnquiryErrors((prev) => ({
                          ...prev,
                          email: enquiry.email.trim()
                            ? validateEmailAddress(enquiry.email) ?? undefined
                            : prev.email,
                        }))
                      }
                      placeholder="you@gmail.com or you@business.com"
                      className="mt-1.5 w-full rounded-xl border border-slate-800 bg-[#080B12] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-400/60 focus:outline-none"
                    />
                    {enquiryErrors.email && (
                      <p className="mt-1 text-xs text-rose-400">{enquiryErrors.email}</p>
                    )}
                  </div>

                  <div>
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="enquiry-phone"
                        className="block text-xs font-medium text-slate-300"
                      >
                        Phone Number <span className="text-slate-500">(optional)</span>
                      </label>
                      {enquiry.phone.trim() && (
                        <span
                          className={`font-mono text-[11px] ${
                            livePhoneCheck.error ? 'text-amber-300' : 'text-emerald-400'
                          }`}
                        >
                          {livePhoneCheck.expectedCountLabel}
                        </span>
                      )}
                    </div>
                    <input
                      id="enquiry-phone"
                      type="tel"
                      inputMode="tel"
                      maxLength={16}
                      value={enquiry.phone}
                      onChange={(e) => {
                        const value = e.target.value;
                        setEnquiry({ ...enquiry, phone: value });
                        if (enquiryErrors.phone) {
                          setEnquiryErrors((prev) => ({
                            ...prev,
                            phone: getMobileValidation(value).error ?? undefined,
                          }));
                        }
                      }}
                      onBlur={() =>
                        setEnquiryErrors((prev) => ({
                          ...prev,
                          phone: getMobileValidation(enquiry.phone).error ?? undefined,
                        }))
                      }
                      placeholder="10-digit mobile (e.g. 9876543210 or +91 ...)"
                      className="mt-1.5 w-full rounded-xl border border-slate-800 bg-[#080B12] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-400/60 focus:outline-none"
                    />
                    {enquiryErrors.phone && (
                      <p className="mt-1 text-xs text-rose-400">{enquiryErrors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-biz-cat"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Business Category
                    </label>
                    <select
                      id="enquiry-biz-cat"
                      value={enquiry.businessCategory}
                      onChange={(e) =>
                        setEnquiry({
                          ...enquiry,
                          businessCategory: e.target.value as BusinessCategory,
                        })
                      }
                      className="mt-1.5 w-full rounded-xl border border-slate-800 bg-[#080B12] px-3.5 py-2.5 text-sm text-white focus:border-sky-400/60 focus:outline-none"
                    >
                      <option value="Education">Education</option>
                      <option value="Retail / Grocery">Retail / Grocery</option>
                      <option value="Restaurant / Hotel">Restaurant / Hotel</option>
                      <option value="Media / Creative">Media / Creative</option>
                      <option value="Professional services">Professional services</option>
                      <option value="Personal brand">Personal brand</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-service"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Service Required
                    </label>
                    <select
                      id="enquiry-service"
                      value={enquiry.serviceRequired}
                      onChange={(e) =>
                        setEnquiry({
                          ...enquiry,
                          serviceRequired: e.target.value as ServiceRequired,
                        })
                      }
                      className="mt-1.5 w-full rounded-xl border border-slate-800 bg-[#080B12] px-3.5 py-2.5 text-sm text-white focus:border-sky-400/60 focus:outline-none"
                    >
                      <option value="Personal Brand Website">Personal Brand Website</option>
                      <option value="Business / Marketing Website">
                        Business / Marketing Website
                      </option>
                      <option value="Business Management Application">
                        Business Management Application
                      </option>
                      <option value="Android Application">Android Application</option>
                      <option value="Website + Mobile Application">
                        Website + Mobile Application
                      </option>
                      <option value="Custom Software / Other">Custom Software / Other</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-budget"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Approximate Budget <span className="text-slate-500">(optional)</span>
                    </label>
                    <select
                      id="enquiry-budget"
                      value={enquiry.budget}
                      onChange={(e) => setEnquiry({ ...enquiry, budget: e.target.value })}
                      className="mt-1.5 w-full rounded-xl border border-slate-800 bg-[#080B12] px-3.5 py-2.5 text-sm text-white focus:border-sky-400/60 focus:outline-none"
                    >
                      <option value="Below ₹25,000">Below ₹25,000</option>
                      <option value="₹25,000–₹50,000">₹25,000–₹50,000</option>
                      <option value="₹50,000–₹1 lakh">₹50,000–₹1 lakh</option>
                      <option value="₹1–₹3 lakh">₹1–₹3 lakh</option>
                      <option value="Above ₹3 lakh">Above ₹3 lakh</option>
                      <option value="Need consultation">Need consultation</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-timeline"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Expected Timeline <span className="text-slate-500">(optional)</span>
                    </label>
                    <select
                      id="enquiry-timeline"
                      value={enquiry.timeline}
                      onChange={(e) => setEnquiry({ ...enquiry, timeline: e.target.value })}
                      className="mt-1.5 w-full rounded-xl border border-slate-800 bg-[#080B12] px-3.5 py-2.5 text-sm text-white focus:border-sky-400/60 focus:outline-none"
                    >
                      <option value="As soon as possible">As soon as possible</option>
                      <option value="Within one month">Within one month</option>
                      <option value="Within three months">Within three months</option>
                      <option value="Flexible">Flexible</option>
                    </select>
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="enquiry-problem"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Brief Description of the Problem or Requirement{' '}
                    <span className="text-sky-400">*</span>
                  </label>
                  <textarea
                    id="enquiry-problem"
                    rows={4}
                    required
                    value={enquiry.problemDescription}
                    onChange={(e) =>
                      setEnquiry({ ...enquiry, problemDescription: e.target.value })
                    }
                    placeholder="Tell us how your work or business operates today and what problem you want software to solve..."
                    className="mt-1.5 w-full rounded-xl border border-slate-800 bg-[#080B12] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-400/60 focus:outline-none"
                  />
                  {enquiryErrors.problemDescription && (
                    <p className="mt-1 text-xs text-rose-400">
                      {enquiryErrors.problemDescription}
                    </p>
                  )}
                </div>

                <div className="mt-4 rounded-xl border border-slate-800/80 bg-[#080B12] p-3.5">
                  <label className="flex cursor-pointer items-start gap-2.5 text-xs text-slate-300">
                    <input
                      type="checkbox"
                      checked={enquiry.consent}
                      onChange={(e) => setEnquiry({ ...enquiry, consent: e.target.checked })}
                      className="mt-0.5 h-4 w-4 rounded border-slate-700 bg-slate-900 text-sky-400 focus:ring-sky-400"
                    />
                    <span>
                      I consent to sharing these details so Adarsh Singh can review my project
                      requirement and respond via email.
                    </span>
                  </label>
                  <p className="mt-2 text-[11px] leading-relaxed text-slate-500">
                    Privacy Notice: {portfolioConfig.contactForm.privacyNotice}
                  </p>
                  {enquiryErrors.consent && (
                    <p className="mt-1.5 text-xs text-rose-400">{enquiryErrors.consent}</p>
                  )}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="submit"
                    disabled={enquiryStatus.type === 'submitting'}
                    className="inline-flex items-center gap-2 rounded-xl bg-sky-400 px-6 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-300 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {enquiryStatus.type === 'submitting' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Submitting Enquiry...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        <span>
                          {portfolioConfig.contactForm.endpoint
                            ? 'Submit Project Enquiry'
                            : 'Prepare Project Enquiry'}
                        </span>
                      </>
                    )}
                  </button>

                  {!portfolioConfig.contactForm.endpoint && (
                    <span className="font-mono text-[11px] text-slate-500">
                      Prepares a verified email / brief (set VITE_CONTACT_ENDPOINT for direct API)
                    </span>
                  )}
                </div>

                {enquiryStatus.type === 'submitted_api' && (
                  <div
                    role="status"
                    className="mt-5 flex items-start gap-3 rounded-xl border border-emerald-400/35 bg-emerald-400/10 p-4 text-sm text-emerald-200"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                    <p>{enquiryStatus.message}</p>
                  </div>
                )}

                {enquiryStatus.type === 'fallback_ready' && (
                  <div
                    role="status"
                    className="mt-5 rounded-xl border border-sky-400/35 bg-sky-400/10 p-4 text-sm text-slate-200"
                  >
                    <p className="font-semibold text-sky-200">
                      Your project enquiry is formatted and ready to send
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">
                      Direct server submission is not configured in this environment, so your
                      enquiry was not silently dropped. Open your email client with all fields
                      pre-filled or copy the brief below:
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2.5">
                      <a
                        href={enquiryStatus.mailtoHref}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-sky-400 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-300"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>Open Pre-filled Email</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => copyText(enquiryStatus.summaryText, 'enquiry')}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-medium text-slate-200 hover:border-slate-600"
                      >
                        {copiedEnquiry ? (
                          <>
                            <ClipboardCheck className="h-3.5 w-3.5 text-emerald-400" />
                            <span>Copied Brief</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Copy Brief</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}

                {enquiryStatus.type === 'error' && (
                  <div
                    role="alert"
                    className="mt-5 rounded-xl border border-amber-400/35 bg-amber-400/10 p-4 text-sm text-amber-100"
                  >
                    <div className="flex items-start gap-2.5">
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
                      <p className="text-xs leading-relaxed">{enquiryStatus.message}</p>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2.5">
                      <a
                        href={enquiryStatus.mailtoHref}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-sky-400 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-300"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>Send via Email Client</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => copyText(enquiryStatus.summaryText, 'enquiry')}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-medium text-slate-200"
                      >
                        <Copy className="h-3.5 w-3.5" />
                        <span>{copiedEnquiry ? 'Copied' : 'Copy Brief'}</span>
                      </button>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 7. TEA TALK — FOR DEVELOPERS, FOUNDERS & TECHNOLOGY ENTHUSIASTS */}
      <section
        id="tea-talk"
        className="border-t border-amber-400/15 bg-gradient-to-b from-[#0E0B09] via-[#0B0A0D] to-[#07090E]"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <Reveal>
            <div className="rounded-3xl border border-amber-400/20 bg-[#110E0B]/85 p-7 sm:p-10">
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 font-mono text-xs text-amber-200">
                    <Coffee className="h-3.5 w-3.5" />
                    <span>For Developers, Founders &amp; Builders</span>
                  </span>

                  <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    {portfolioConfig.teaTalk.heading}
                  </h2>

                  <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                    {portfolioConfig.teaTalk.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>

                  <p className="mt-4 border-l-2 border-amber-400/60 pl-4 font-display text-base font-semibold text-amber-200 sm:text-lg">
                    {portfolioConfig.teaTalk.centralLine}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setTeaTalkOpen((prev) => !prev)}
                      className="inline-flex items-center gap-2 rounded-xl border border-amber-400/45 bg-amber-400/15 px-5 py-2.5 text-sm font-semibold text-amber-100 transition-colors hover:bg-amber-400/25"
                    >
                      <span>{portfolioConfig.teaTalk.ctaLabel}</span>
                    </button>
                    <a
                      href={portfolioConfig.social.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700/80 px-4 py-2.5 text-xs font-medium text-slate-300 transition-colors hover:border-amber-400/35 hover:text-white"
                    >
                      <span>Or message on LinkedIn</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <TeaTalkIllustration />
                </div>
              </div>

              {/* Expandable Casual Tea Talk Form */}
              {teaTalkOpen && (
                <form
                  onSubmit={handleTeaTalkSubmit}
                  noValidate
                  className="mt-8 border-t border-amber-400/15 pt-7"
                >
                  <h3 className="font-display text-lg font-bold text-white">
                    Say Hello &amp; Grab a Virtual Tea
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">
                    No project scope needed—just drop a note about what you&apos;re exploring or
                    building.
                  </p>

                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="tea-name"
                        className="block text-xs font-medium text-slate-300"
                      >
                        Name <span className="text-amber-300">*</span>
                      </label>
                      <input
                        id="tea-name"
                        type="text"
                        required
                        value={teaTalk.name}
                        onChange={(e) => setTeaTalk({ ...teaTalk, name: e.target.value })}
                        placeholder="Your name"
                        className="mt-1.5 w-full rounded-xl border border-slate-800 bg-[#08090D] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-amber-400/60 focus:outline-none"
                      />
                      {teaTalkErrors.name && (
                        <p className="mt-1 text-xs text-rose-400">{teaTalkErrors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="tea-contact"
                        className="block text-xs font-medium text-slate-300"
                      >
                        Email or Contact <span className="text-amber-300">*</span>
                      </label>
                      <input
                        id="tea-contact"
                        type="text"
                        required
                        value={teaTalk.contact}
                        onChange={(e) => setTeaTalk({ ...teaTalk, contact: e.target.value })}
                        placeholder="Email or handle"
                        className="mt-1.5 w-full rounded-xl border border-slate-800 bg-[#08090D] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-amber-400/60 focus:outline-none"
                      />
                      {teaTalkErrors.contact && (
                        <p className="mt-1 text-xs text-rose-400">{teaTalkErrors.contact}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="tea-profile"
                        className="block text-xs font-medium text-slate-300"
                      >
                        LinkedIn / GitHub <span className="text-slate-500">(optional)</span>
                      </label>
                      <input
                        id="tea-profile"
                        type="url"
                        value={teaTalk.profileUrl}
                        onChange={(e) => setTeaTalk({ ...teaTalk, profileUrl: e.target.value })}
                        placeholder="https://github.com/... or linkedin.com/in/..."
                        className="mt-1.5 w-full rounded-xl border border-slate-800 bg-[#08090D] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-amber-400/60 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="tea-topic"
                        className="block text-xs font-medium text-slate-300"
                      >
                        What would you like to talk about?
                      </label>
                      <input
                        id="tea-topic"
                        type="text"
                        value={teaTalk.topic}
                        onChange={(e) => setTeaTalk({ ...teaTalk, topic: e.target.value })}
                        placeholder="AI systems, startup ideas, engineering, collaboration..."
                        className="mt-1.5 w-full rounded-xl border border-slate-800 bg-[#08090D] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-amber-400/60 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="mt-4">
                    <label
                      htmlFor="tea-message"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Your Message <span className="text-amber-300">*</span>
                    </label>
                    <textarea
                      id="tea-message"
                      rows={3}
                      required
                      value={teaTalk.message}
                      onChange={(e) => setTeaTalk({ ...teaTalk, message: e.target.value })}
                      placeholder="What are you working on or curious about right now?"
                      className="mt-1.5 w-full rounded-xl border border-slate-800 bg-[#08090D] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-amber-400/60 focus:outline-none"
                    />
                    {teaTalkErrors.message && (
                      <p className="mt-1 text-xs text-rose-400">{teaTalkErrors.message}</p>
                    )}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <button
                      type="submit"
                      disabled={teaTalkStatus.type === 'submitting'}
                      className="inline-flex items-center gap-2 rounded-xl bg-amber-300 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-200 disabled:opacity-60"
                    >
                      {teaTalkStatus.type === 'submitting' ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Sending Note...</span>
                        </>
                      ) : (
                        <>
                          <Coffee className="h-4 w-4" />
                          <span>
                            {portfolioConfig.contactForm.endpoint
                              ? 'Send Tea Talk Note'
                              : 'Prepare Tea Talk Email'}
                          </span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setTeaTalkOpen(false)}
                      className="rounded-xl border border-slate-700 px-4 py-2 text-xs text-slate-300 hover:text-white"
                    >
                      Collapse
                    </button>
                  </div>

                  {teaTalkStatus.type === 'submitted_api' && (
                    <div
                      role="status"
                      className="mt-4 flex items-start gap-2.5 rounded-xl border border-emerald-400/35 bg-emerald-400/10 p-3.5 text-xs text-emerald-200"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <p>{teaTalkStatus.message}</p>
                    </div>
                  )}

                  {teaTalkStatus.type === 'fallback_ready' && (
                    <div
                      role="status"
                      className="mt-4 rounded-xl border border-amber-400/35 bg-amber-400/10 p-4 text-xs text-slate-200"
                    >
                      <p className="font-semibold text-amber-200">
                        Your Tea Talk note is ready to send
                      </p>
                      <p className="mt-1 text-slate-300">
                        Open your email app with the note pre-filled or copy it below:
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2.5">
                        <a
                          href={teaTalkStatus.mailtoHref}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-amber-300 px-4 py-2 font-semibold text-slate-950 hover:bg-amber-200"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          <span>Open Pre-filled Email</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => copyText(teaTalkStatus.summaryText, 'tea')}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 font-medium text-slate-200"
                        >
                          <Copy className="h-3.5 w-3.5" />
                          <span>{copiedTea ? 'Copied Note' : 'Copy Note'}</span>
                        </button>
                      </div>
                    </div>
                  )}

                  {teaTalkStatus.type === 'error' && (
                    <div
                      role="alert"
                      className="mt-4 rounded-xl border border-amber-400/35 bg-amber-400/10 p-4 text-xs text-amber-100"
                    >
                      <p>{teaTalkStatus.message}</p>
                      <div className="mt-3 flex flex-wrap gap-2.5">
                        <a
                          href={teaTalkStatus.mailtoHref}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-amber-300 px-4 py-2 font-semibold text-slate-950"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          <span>Send via Email Client</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => copyText(teaTalkStatus.summaryText, 'tea')}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 font-medium text-slate-200"
                        >
                          <Copy className="h-3.5 w-3.5" />
                          <span>{copiedTea ? 'Copied' : 'Copy Note'}</span>
                        </button>
                      </div>
                    </div>
                  )}
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}
