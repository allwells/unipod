function Logo({ className = "" }: { className?: string }) {
  return (
    <a href="#top" className={`flex items-center gap-2 ${className}`}>
      <svg
        width="30"
        height="30"
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
      >
        <rect width="32" height="32" rx="9" fill="currentColor" />
        <path
          d="M10 9v9a6 6 0 0 0 12 0V9"
          stroke="#fff"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </svg>
      <span className="text-xl font-semibold tracking-tight">Unipod</span>
    </a>
  );
}

const stats = [
  { value: "120+", label: "Startups incubated" },
  { value: "$48M", label: "Raised by alumni" },
  { value: "14 wks", label: "Program length" },
  { value: "85%", label: "Still operating after 3 years" },
];

const programs = [
  {
    name: "Idea Lab",
    tag: "Pre-seed",
    body: "Got a problem worth solving but no product yet? Validate your idea, talk to real customers, and ship a prototype in six weeks.",
  },
  {
    name: "Launch Track",
    tag: "MVP to first revenue",
    body: "Our flagship 14-week program. Weekly mentor sessions, hands-on product and growth coaching, and a demo day in front of investors.",
  },
  {
    name: "Scale Pod",
    tag: "Post-seed",
    body: "For teams with traction. Hiring help, fundraising prep and introductions to our network of operators and angels.",
  },
];

const steps = [
  {
    title: "Apply",
    body: "Send us a short application. No pitch deck required — tell us what you're building and why.",
  },
  {
    title: "Meet the team",
    body: "A 30-minute conversation with our partners to see if we're the right fit for each other.",
  },
  {
    title: "Join a cohort",
    body: "Get workspace, mentors, credits and a small starting grant. Each cohort is capped at 12 startups.",
  },
  {
    title: "Demo day",
    body: "Pitch to investors and partners, and leave with a clear plan for your next stage.",
  },
];

const perks = [
  "Up to $25k in seed funding",
  "$150k in cloud & software credits",
  "1:1 mentorship from founders and operators",
  "Shared workspace in the Unipod hub",
  "Legal, accounting and hiring support",
  "Investor introductions and demo day",
];

const startups = [
  { name: "Ledgerly", what: "Bookkeeping on autopilot for freelancers" },
  { name: "FarmLoop", what: "Marketplace linking smallholder farms to buyers" },
  { name: "Tutora", what: "AI study partner for university students" },
  { name: "Kiln", what: "Carbon-tracking for small manufacturers" },
  { name: "Pipeline9", what: "Sales tooling for two-person teams" },
  { name: "Moxie Health", what: "Remote care for chronic conditions" },
];

const faqs = [
  {
    q: "Who can apply to Unipod?",
    a: "Anyone building a startup — solo founders and teams, technical or not. We care more about the problem you're tackling and how fast you learn than about your résumé.",
  },
  {
    q: "Does Unipod take equity?",
    a: "Yes. We take a standard 6% stake in exchange for funding, credits, mentorship and workspace. There are no hidden fees.",
  },
  {
    q: "Do I have to relocate?",
    a: "No. Launch Track runs in a hybrid format. Founders join weekly in-person sessions at the hub, and everything else happens online.",
  },
  {
    q: "How long does the program last?",
    a: "Launch Track is 14 weeks. Idea Lab is 6 weeks. Scale Pod is a rolling 6-month engagement.",
  },
  {
    q: "When are applications open?",
    a: "We run two cohorts a year, in March and September. Applications open eight weeks before each cohort starts.",
  },
];

export default function Home() {
  return (
    <div id="top" className="text-foreground">
      {/* Nav */}
      <header className="sticky top-0 z-10 border-b border-black/5 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Logo className="text-accent [&_span]:text-foreground" />
          <nav className="hidden items-center gap-8 text-sm font-medium text-foreground/70 md:flex">
            <a href="#programs" className="hover:text-foreground">
              Programs
            </a>
            <a href="#how-it-works" className="hover:text-foreground">
              How it works
            </a>
            <a href="#startups" className="hover:text-foreground">
              Startups
            </a>
            <a href="#faq" className="hover:text-foreground">
              FAQ
            </a>
          </nav>
          <a
            href="#apply"
            className="rounded-full bg-accent px-5 py-2 text-sm font-medium text-white transition hover:opacity-90"
          >
            Apply now
          </a>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="bg-gradient-to-b from-accent/10 to-transparent">
          <div className="mx-auto max-w-4xl px-6 py-24 text-center sm:py-32">
            <p className="mb-4 inline-block rounded-full bg-accent/10 px-4 py-1 text-sm font-medium text-accent">
              Applications open for the September cohort
            </p>
            <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">
              Where early-stage ideas grow into real companies.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-foreground/70">
              Unipod is a startup incubator for founders who are just getting
              going. We give you funding, mentors and a community to build with,
              so you can find your first customers faster.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="#apply"
                className="w-full rounded-full bg-accent px-8 py-3 font-medium text-white transition hover:opacity-90 sm:w-auto"
              >
                Apply to Unipod
              </a>
              <a
                href="#programs"
                className="w-full rounded-full border border-black/10 px-8 py-3 font-medium transition hover:bg-black/5 sm:w-auto"
              >
                Explore programs
              </a>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="mx-auto max-w-6xl px-6">
          <dl className="grid grid-cols-2 gap-6 rounded-2xl border border-black/5 bg-white p-8 shadow-sm md:grid-cols-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="flex flex-col-reverse items-center text-center"
              >
                <dt className="mt-1 text-sm text-foreground/60">{s.label}</dt>
                <dd className="text-3xl font-semibold text-accent sm:text-4xl">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Programs */}
        <section id="programs" className="mx-auto max-w-6xl px-6 py-24">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Programs for every stage
          </h2>
          <p className="mt-3 max-w-2xl text-foreground/70">
            Pick the track that matches where you are today. You can move up as
            your startup grows.
          </p>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {programs.map((p) => (
              <article
                key={p.name}
                className="rounded-2xl border border-black/10 p-8 transition hover:border-accent/40 hover:shadow-md"
              >
                <span className="text-xs font-medium uppercase tracking-wider text-accent">
                  {p.tag}
                </span>
                <h3 className="mt-3 text-xl font-semibold">{p.name}</h3>
                <p className="mt-3 leading-7 text-foreground/70">{p.body}</p>
              </article>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="bg-foreground text-white">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              How it works
            </h2>
            <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((s, i) => (
                <li key={s.title}>
                  <span className="font-mono text-sm text-white/50">
                    0{i + 1}
                  </span>
                  <h3 className="mt-2 text-xl font-semibold">{s.title}</h3>
                  <p className="mt-2 leading-7 text-white/70">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Perks */}
        <section className="mx-auto max-w-6xl px-6 py-24">
          <div className="grid gap-12 md:grid-cols-2 md:items-center">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Everything you need to get moving
              </h2>
              <p className="mt-3 text-foreground/70">
                Every startup in the program gets the same package, so you can
                spend your time building instead of hunting for resources.
              </p>
            </div>
            <ul className="grid gap-3">
              {perks.map((perk) => (
                <li
                  key={perk}
                  className="flex items-center gap-3 rounded-xl bg-accent/5 px-5 py-4 font-medium"
                >
                  <span
                    aria-hidden="true"
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-xs text-white"
                  >
                    ✓
                  </span>
                  {perk}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Startups */}
        <section id="startups" className="bg-accent/5">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Startups we&apos;ve backed
            </h2>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {startups.map((s) => (
                <div
                  key={s.name}
                  className="rounded-xl border border-black/5 bg-white p-6"
                >
                  <h3 className="font-semibold">{s.name}</h3>
                  <p className="mt-1 text-sm text-foreground/70">{s.what}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="mx-auto max-w-3xl px-6 py-24">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Frequently asked questions
          </h2>
          <div className="mt-10 divide-y divide-black/10 border-y border-black/10">
            {faqs.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">
                  {f.q}
                  <span
                    aria-hidden="true"
                    className="text-xl text-accent transition group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 leading-7 text-foreground/70">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Apply */}
        <section id="apply" className="px-6 pb-24">
          <div className="mx-auto max-w-4xl rounded-3xl bg-accent px-8 py-16 text-center text-white">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Ready to build something?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-white/80">
              Tell us what you&apos;re working on. We read every application and
              reply within a week.
            </p>
            <a
              href="mailto:apply@unipod.example"
              className="mt-8 inline-block rounded-full bg-white px-8 py-3 font-medium text-accent transition hover:opacity-90"
            >
              apply@unipod.example
            </a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-black/5">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-foreground/60 sm:flex-row">
          <Logo className="text-accent [&_span]:text-foreground" />
          <p>© {new Date().getFullYear()} Unipod. Demo site.</p>
        </div>
      </footer>
    </div>
  );
}
