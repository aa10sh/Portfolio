import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import {
  Award,
  BookOpen,
  Building2,
  Calendar,
  Camera,
  CheckCircle2,
  Coffee,
  GraduationCap,
  HeartHandshake,
  Hotel,
  MapPin,
  MessageCircle,
  Package,
  ShoppingBag,
  Store,
  Users,
  UtensilsCrossed,
} from 'lucide-react';

export function PersonalBrandMockup() {
  return (
    <div className="surface-card overflow-hidden rounded-2xl border border-slate-800/90 bg-[#0A0F1A]">
      {/* Browser chrome */}
      <div className="flex items-center justify-between border-b border-slate-800/80 bg-[#080C15] px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-sky-400/70" />
        </div>
        <span className="rounded-md bg-slate-900 px-3 py-0.5 font-mono text-[10px] text-slate-400">
          personal-identity-concept.web
        </span>
        <span className="font-mono text-[10px] text-slate-500">Illustrative Concept</span>
      </div>

      <div className="p-5 sm:p-6">
        {/* Mini header */}
        <div className="flex items-center justify-between border-b border-slate-800/70 pb-3 text-[11px] text-slate-400">
          <span className="font-display font-semibold text-slate-200">Raghavendra Verma</span>
          <div className="hidden gap-3 sm:flex">
            <span>About</span>
            <span>Initiatives</span>
            <span>Recognition</span>
            <span className="text-sky-300">Contact</span>
          </div>
        </div>

        {/* Profile intro */}
        <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-sky-400/30 bg-sky-400/10 text-sky-300">
            <HeartHandshake className="h-7 w-7" />
          </div>
          <div>
            <span className="inline-block rounded-full border border-sky-400/25 bg-sky-400/10 px-2.5 py-0.5 font-mono text-[10px] text-sky-300">
              Social Worker &amp; Community Educator
            </span>
            <h4 className="mt-1.5 font-display text-base font-bold text-white">
              Dedicated to Rural Literacy &amp; Youth Skill Programs
            </h4>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">
              One clear digital home uniting community initiatives, public recognition, event
              galleries, and direct volunteer or speaking enquiries.
            </p>
          </div>
        </div>

        {/* Content blocks */}
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-800/90 bg-[#0D1320] p-3">
            <p className="flex items-center gap-1.5 text-xs font-semibold text-slate-200">
              <Users className="h-3.5 w-3.5 text-sky-400" />
              <span>Social Initiatives</span>
            </p>
            <p className="mt-1 text-[11px] text-slate-400">
              Evening study centres, health awareness drives &amp; volunteer stories.
            </p>
          </div>
          <div className="rounded-xl border border-slate-800/90 bg-[#0D1320] p-3">
            <p className="flex items-center gap-1.5 text-xs font-semibold text-slate-200">
              <Award className="h-3.5 w-3.5 text-sky-400" />
              <span>Achievements &amp; Press</span>
            </p>
            <p className="mt-1 text-[11px] text-slate-400">
              Community honours, local media features &amp; annual activity reports.
            </p>
          </div>
          <div className="rounded-xl border border-slate-800/90 bg-[#0D1320] p-3">
            <p className="flex items-center gap-1.5 text-xs font-semibold text-slate-200">
              <Calendar className="h-3.5 w-3.5 text-sky-400" />
              <span>Events &amp; Contact</span>
            </p>
            <p className="mt-1 text-[11px] text-slate-400">
              Photo galleries, speaking invitations &amp; downloadable profile PDF.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function IndustryWebsiteMockups() {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {/* 1. Schools & Educational Institutions */}
      <div className="surface-card overflow-hidden rounded-2xl border border-slate-800/90">
        <div className="flex items-center justify-between border-b border-slate-800/80 bg-[#080C15] px-4 py-2.5">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-4 w-4 text-sky-400" />
            <span className="font-display text-xs font-semibold text-white">
              Schools &amp; Educational Institutions
            </span>
          </div>
          <span className="font-mono text-[10px] text-slate-500">Illustrative Concept</span>
        </div>
        <div className="p-5">
          <div className="rounded-xl border border-slate-800/80 bg-gradient-to-br from-sky-950/35 to-[#0A0E17] p-4">
            <div className="flex items-center justify-between text-[10px] text-slate-400">
              <span className="font-semibold text-slate-200">Bright Horizon Public School</span>
              <span className="rounded bg-sky-400/15 px-2 py-0.5 text-sky-300">Admissions Open</span>
            </div>
            <p className="mt-2 font-display text-sm font-bold text-white">
              Clear Courses, Campus Facilities &amp; Parent Enquiries
            </p>
            <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[10px]">
              <div className="rounded-lg border border-slate-800 bg-[#0B1019] p-2 text-slate-300">
                Academic Streams
              </div>
              <div className="rounded-lg border border-slate-800 bg-[#0B1019] p-2 text-slate-300">
                Labs &amp; Library
              </div>
              <div className="rounded-lg border border-slate-800 bg-[#0B1019] p-2 text-sky-300">
                Admission Form
              </div>
            </div>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-slate-400">
            Helps parents explore curriculum, campus infrastructure, fee notices, and submit
            admission enquiries online.
          </p>
        </div>
      </div>

      {/* 2. Hotels & Restaurants */}
      <div className="surface-card overflow-hidden rounded-2xl border border-slate-800/90">
        <div className="flex items-center justify-between border-b border-slate-800/80 bg-[#080C15] px-4 py-2.5">
          <div className="flex items-center gap-2">
            <Hotel className="h-4 w-4 text-amber-300" />
            <span className="font-display text-xs font-semibold text-white">
              Hotels &amp; Restaurants
            </span>
          </div>
          <span className="font-mono text-[10px] text-slate-500">Illustrative Concept</span>
        </div>
        <div className="p-5">
          <div className="rounded-xl border border-slate-800/80 bg-gradient-to-br from-amber-950/25 to-[#0A0E17] p-4">
            <div className="flex items-center justify-between text-[10px] text-slate-400">
              <span className="font-semibold text-slate-200">The Courtyard Kitchen &amp; Stay</span>
              <span className="rounded bg-amber-400/15 px-2 py-0.5 text-amber-200">Book / Reserve</span>
            </div>
            <p className="mt-2 font-display text-sm font-bold text-white">
              Rooms, Digital Menu, Ambience Gallery &amp; Direct Bookings
            </p>
            <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[10px]">
              <div className="rounded-lg border border-slate-800 bg-[#0B1019] p-2 text-slate-300">
                Room Tariffs
              </div>
              <div className="rounded-lg border border-slate-800 bg-[#0B1019] p-2 text-slate-300">
                Signature Menu
              </div>
              <div className="rounded-lg border border-slate-800 bg-[#0B1019] p-2 text-amber-200">
                Table Enquiry
              </div>
            </div>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-slate-400">
            Displays rooms, dining menus, photo galleries, Google Maps directions, and direct table
            or room booking enquiries.
          </p>
        </div>
      </div>

      {/* 3. Media Studios */}
      <div className="surface-card overflow-hidden rounded-2xl border border-slate-800/90">
        <div className="flex items-center justify-between border-b border-slate-800/80 bg-[#080C15] px-4 py-2.5">
          <div className="flex items-center gap-2">
            <Camera className="h-4 w-4 text-sky-400" />
            <span className="font-display text-xs font-semibold text-white">Media Studios</span>
          </div>
          <span className="font-mono text-[10px] text-slate-500">Illustrative Concept</span>
        </div>
        <div className="p-5">
          <div className="rounded-xl border border-slate-800/80 bg-gradient-to-br from-indigo-950/30 to-[#0A0E17] p-4">
            <div className="flex items-center justify-between text-[10px] text-slate-400">
              <span className="font-semibold text-slate-200">Framecraft Visual Studio</span>
              <span className="rounded bg-slate-800 px-2 py-0.5 text-slate-300">Showreel</span>
            </div>
            <p className="mt-2 font-display text-sm font-bold text-white">
              Visual Portfolio, Shoot Packages &amp; Client Bookings
            </p>
            <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[10px]">
              <div className="rounded-lg border border-slate-800 bg-[#0B1019] p-2 text-slate-300">
                Brand Films
              </div>
              <div className="rounded-lg border border-slate-800 bg-[#0B1019] p-2 text-slate-300">
                Photography
              </div>
              <div className="rounded-lg border border-slate-800 bg-[#0B1019] p-2 text-sky-300">
                Book a Shoot
              </div>
            </div>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-slate-400">
            Highlights photography galleries, production packages, past creative work, and project
            enquiry capture.
          </p>
        </div>
      </div>

      {/* 4. Retail & Local Businesses */}
      <div className="surface-card overflow-hidden rounded-2xl border border-slate-800/90">
        <div className="flex items-center justify-between border-b border-slate-800/80 bg-[#080C15] px-4 py-2.5">
          <div className="flex items-center gap-2">
            <Store className="h-4 w-4 text-emerald-400" />
            <span className="font-display text-xs font-semibold text-white">
              Retail &amp; Local Businesses
            </span>
          </div>
          <span className="font-mono text-[10px] text-slate-500">Illustrative Concept</span>
        </div>
        <div className="p-5">
          <div className="rounded-xl border border-slate-800/80 bg-gradient-to-br from-emerald-950/25 to-[#0A0E17] p-4">
            <div className="flex items-center justify-between text-[10px] text-slate-400">
              <span className="font-semibold text-slate-200">Shree Ganesh Traders &amp; Mart</span>
              <span className="inline-flex items-center gap-1 rounded bg-emerald-400/15 px-2 py-0.5 text-emerald-300">
                <MessageCircle className="h-2.5 w-2.5" /> WhatsApp
              </span>
            </div>
            <p className="mt-2 font-display text-sm font-bold text-white">
              Product Catalogue, Store Location &amp; Quick Enquiries
            </p>
            <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[10px]">
              <div className="rounded-lg border border-slate-800 bg-[#0B1019] p-2 text-slate-300">
                Catalogue
              </div>
              <div className="inline-flex items-center justify-center gap-1 rounded-lg border border-slate-800 bg-[#0B1019] p-2 text-slate-300">
                <MapPin className="h-2.5 w-2.5 text-sky-400" /> Map
              </div>
              <div className="rounded-lg border border-slate-800 bg-[#0B1019] p-2 text-emerald-300">
                Bulk Quote
              </div>
            </div>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-slate-400">
            Showcases product ranges, services, store hours, Google Maps pin, and direct WhatsApp or
            form enquiries.
          </p>
        </div>
      </div>
    </div>
  );
}

type DashboardTab = 'school' | 'inventory' | 'restaurant';

export function ManagementDashboardMockup() {
  const [tab, setTab] = useState<DashboardTab>('school');

  return (
    <div className="surface-card overflow-hidden rounded-2xl border border-slate-800/90 bg-[#090D16]">
      <div className="flex flex-col justify-between gap-3 border-b border-slate-800/80 bg-[#070A12] px-4 py-3 sm:flex-row sm:items-center">
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'school' as const, label: 'School Management', icon: BookOpen },
            { id: 'inventory' as const, label: 'Inventory & Mart', icon: Package },
            { id: 'restaurant' as const, label: 'Restaurant & Orders', icon: UtensilsCrossed },
          ].map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'bg-sky-400/15 text-sky-200 ring-1 ring-sky-400/40'
                    : 'text-slate-400 hover:bg-slate-800/70 hover:text-slate-200'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
        <span className="font-mono text-[10px] text-slate-500">
          Illustrative Product Concept (Not Client Data)
        </span>
      </div>

      {tab === 'school' && (
        <div className="p-5 sm:p-6">
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-800 bg-[#0D1320] p-3.5">
              <p className="text-[11px] text-slate-400">Daily Attendance</p>
              <p className="mt-1 font-display text-lg font-bold text-white">Class I – XII</p>
              <p className="mt-0.5 text-[11px] text-sky-300">Digital roll call &amp; parent alerts</p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-[#0D1320] p-3.5">
              <p className="text-[11px] text-slate-400">Fee Records</p>
              <p className="mt-1 font-display text-lg font-bold text-white">Term &amp; Monthly</p>
              <p className="mt-0.5 text-[11px] text-emerald-300">Receipts &amp; pending dues list</p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-[#0D1320] p-3.5">
              <p className="text-[11px] text-slate-400">Exams &amp; Results</p>
              <p className="mt-1 font-display text-lg font-bold text-white">Marksheets</p>
              <p className="mt-0.5 text-[11px] text-slate-400">Teacher entry &amp; report export</p>
            </div>
          </div>

          <div className="mt-4 rounded-xl border border-slate-800/80 bg-[#0B101B] p-4">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-200">
              <span>Example Administrative Modules</span>
              <span className="font-mono text-[10px] text-sky-300">Role-Based Access</span>
            </div>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {[
                'Student & teacher directory with document records',
                'Section-wise attendance summary & monthly export',
                'Fee ledger tracking with printable payment slips',
                'Exam timetable, marks entry & report card view',
              ].map((row) => (
                <div
                  key={row}
                  className="flex items-center gap-2 rounded-lg border border-slate-800/80 bg-[#080C15] px-3 py-2 text-xs text-slate-300"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-sky-400" />
                  <span>{row}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'inventory' && (
        <div className="p-5 sm:p-6">
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-800 bg-[#0D1320] p-3.5">
              <p className="text-[11px] text-slate-400">Stock Control</p>
              <p className="mt-1 font-display text-lg font-bold text-white">Live Inventory</p>
              <p className="mt-0.5 text-[11px] text-amber-300">Low-stock &amp; expiry reminders</p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-[#0D1320] p-3.5">
              <p className="text-[11px] text-slate-400">Suppliers &amp; Purchases</p>
              <p className="mt-1 font-display text-lg font-bold text-white">Vendor Ledger</p>
              <p className="mt-0.5 text-[11px] text-sky-300">Purchase entries &amp; dues</p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-[#0D1320] p-3.5">
              <p className="text-[11px] text-slate-400">Daily Counter</p>
              <p className="mt-1 font-display text-lg font-bold text-white">Sales Summary</p>
              <p className="mt-0.5 text-[11px] text-emerald-300">Category &amp; staff-wise totals</p>
            </div>
          </div>

          <div className="mt-4 rounded-xl border border-slate-800/80 bg-[#0B101B] p-4">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-200">
              <span>Sample Store Stock View</span>
              <span className="inline-flex items-center gap-1 font-mono text-[10px] text-slate-400">
                <ShoppingBag className="h-3 w-3 text-sky-400" /> Grocery &amp; Retail Mart
              </span>
            </div>
            <div className="mt-3 space-y-2 text-xs">
              {[
                { item: 'Staples & Grains', state: 'Reorder Alert', badge: 'text-amber-300 bg-amber-400/10 border-amber-400/30' },
                { item: 'Packaged Beverages', state: 'In Stock', badge: 'text-emerald-300 bg-emerald-400/10 border-emerald-400/30' },
                { item: 'Personal Care', state: 'Supplier Order Pending', badge: 'text-sky-300 bg-sky-400/10 border-sky-400/30' },
              ].map((row) => (
                <div
                  key={row.item}
                  className="flex items-center justify-between rounded-lg border border-slate-800/80 bg-[#080C15] px-3 py-2"
                >
                  <span className="text-slate-200">{row.item}</span>
                  <span className={`rounded border px-2 py-0.5 font-mono text-[10px] ${row.badge}`}>
                    {row.state}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'restaurant' && (
        <div className="p-5 sm:p-6">
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-800 bg-[#0D1320] p-3.5">
              <p className="text-[11px] text-slate-400">Dine-In &amp; Takeaway</p>
              <p className="mt-1 font-display text-lg font-bold text-white">Order Queue</p>
              <p className="mt-0.5 text-[11px] text-sky-300">Table-wise status tracking</p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-[#0D1320] p-3.5">
              <p className="text-[11px] text-slate-400">Hotel &amp; Rooms</p>
              <p className="mt-1 font-display text-lg font-bold text-white">Room Calendar</p>
              <p className="mt-0.5 text-[11px] text-emerald-300">Check-in &amp; booking register</p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-[#0D1320] p-3.5">
              <p className="text-[11px] text-slate-400">Menu &amp; Staff</p>
              <p className="mt-1 font-display text-lg font-bold text-white">Daily Control</p>
              <p className="mt-0.5 text-[11px] text-slate-400">Item availability &amp; shift log</p>
            </div>
          </div>

          <div className="mt-4 rounded-xl border border-slate-800/80 bg-[#0B101B] p-4">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-200">
              <span>Live Floor &amp; Kitchen Coordination</span>
              <span className="inline-flex items-center gap-1 font-mono text-[10px] text-slate-400">
                <Building2 className="h-3 w-3 text-sky-400" /> Hospitality Workflow
              </span>
            </div>
            <div className="mt-3 grid gap-2 sm:grid-cols-3 text-xs">
              {[
                { label: 'Table 04 · Dine-In', status: 'Preparing' },
                { label: 'Table 07 · Group', status: 'Served' },
                { label: 'Room 203 · Stay', status: 'Checked In' },
              ].map((ticket) => (
                <div
                  key={ticket.label}
                  className="rounded-lg border border-slate-800/80 bg-[#080C15] p-3"
                >
                  <p className="font-medium text-slate-200">{ticket.label}</p>
                  <p className="mt-1 font-mono text-[10px] text-sky-300">{ticket.status}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function TeaTalkIllustration() {
  const { lang } = useLanguage();

  const badgeText =
    lang === 'hi'
      ? 'विचार · सिस्टम्स · बिल्डर संवाद'
      : lang === 'hinglish'
        ? 'Ideas · Systems · Builder Conversations'
        : 'Ideas · Systems · Builder Conversations';

  const captionText =
    lang === 'hi'
      ? 'कोई सेल्स पिच नहीं—बस सॉफ़्टवेयर, AI, उत्पादों और वास्तविक समस्याओं के समाधान पर एक सहज बातचीत।'
      : lang === 'hinglish'
        ? 'Koi pitch deck ya sales pressure nahi—bas software, AI, products aur real-world problem solving par ek thoughtful baat-cheet.'
        : 'No pitch decks or sales pressure—just a thoughtful conversation about software, AI, products, and real-world problem solving.';

  return (
    <div className="relative overflow-hidden rounded-2xl border border-amber-400/20 bg-gradient-to-br from-[#19130D] via-[#100E12] to-[#0B0D14] p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-amber-400/10 blur-3xl"
      />
      <div className="relative flex flex-col items-center text-center">
        {/* Refined minimalist SVG table & two tea cups scene */}
        <svg
          viewBox="0 0 280 140"
          className="h-32 w-full max-w-[260px]"
          fill="none"
          aria-hidden="true"
        >
          {/* Ambient idea nodes */}
          <circle cx="52" cy="30" r="3" fill="#FBBF24" fillOpacity="0.6" />
          <circle cx="140" cy="20" r="3.5" fill="#38BDF8" fillOpacity="0.7" />
          <circle cx="228" cy="30" r="3" fill="#FBBF24" fillOpacity="0.6" />
          <path
            d="M55 30 L136 21 L225 30"
            stroke="#FBBF24"
            strokeOpacity="0.25"
            strokeDasharray="4 4"
          />

          {/* Left person silhouette (minimal geometric) */}
          <circle cx="58" cy="64" r="11" stroke="#FCD34D" strokeOpacity="0.75" strokeWidth="1.6" />
          <path
            d="M38 106 C38 89 78 89 78 106"
            stroke="#FCD34D"
            strokeOpacity="0.6"
            strokeWidth="1.6"
          />

          {/* Right person silhouette */}
          <circle cx="222" cy="64" r="11" stroke="#7DD3FC" strokeOpacity="0.75" strokeWidth="1.6" />
          <path
            d="M202 106 C202 89 242 89 242 106"
            stroke="#7DD3FC"
            strokeOpacity="0.6"
            strokeWidth="1.6"
          />

          {/* Table */}
          <line x1="78" y1="108" x2="202" y2="108" stroke="#94A3B8" strokeOpacity="0.45" strokeWidth="2" />
          <line x1="140" y1="108" x2="140" y2="130" stroke="#94A3B8" strokeOpacity="0.35" strokeWidth="2" />
          <line x1="118" y1="130" x2="162" y2="130" stroke="#94A3B8" strokeOpacity="0.35" strokeWidth="2" />

          {/* Two tea cups + steam */}
          <rect x="104" y="94" width="18" height="13" rx="3" stroke="#FBBF24" strokeWidth="1.5" />
          <path d="M122 97 C126 97 126 104 122 104" stroke="#FBBF24" strokeWidth="1.4" />
          <path d="M110 88 C108 83 113 80 111 75" stroke="#FDE68A" strokeOpacity="0.65" strokeWidth="1.3" strokeLinecap="round" />

          <rect x="158" y="94" width="18" height="13" rx="3" stroke="#FBBF24" strokeWidth="1.5" />
          <path d="M176 97 C180 97 180 104 176 104" stroke="#FBBF24" strokeWidth="1.4" />
          <path d="M167 88 C165 83 170 80 168 75" stroke="#FDE68A" strokeOpacity="0.65" strokeWidth="1.3" strokeLinecap="round" />
        </svg>

        <div className="mt-2 inline-flex items-center gap-2 rounded-full border border-amber-400/25 bg-amber-400/10 px-3 py-1 font-mono text-[11px] text-amber-200">
          <Coffee className="h-3.5 w-3.5" />
          <span>{badgeText}</span>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-slate-300">{captionText}</p>
      </div>
    </div>
  );
}
