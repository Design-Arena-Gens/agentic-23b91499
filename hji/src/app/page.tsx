const pillars = [
  {
    title: "Human",
    headline:
      "Empathy-first analytics that honor the people behind every data point.",
    detail:
      "HJI blends qualitative context with behavioral signals so teams can craft journeys that feel curated, not calculated.",
    accent: "from-[#3b82f6] to-[#1d4ed8]",
  },
  {
    title: "Journey",
    headline:
      "Orchestrate guidance across product, marketing, and service touchpoints.",
    detail:
      "Our adaptive journey engine scores intent in real time and nudges the next best action across channels without adding ops overhead.",
    accent: "from-[#ec4899] to-[#db2777]",
  },
  {
    title: "Intelligence",
    headline:
      "Bring explainable AI to customer decisioning with transparent insights.",
    detail:
      "Trusted models surface narratives, not just metrics, helping teams defend investments and iterate with confidence.",
    accent: "from-[#f59e0b] to-[#b45309]",
  },
];

const programs = [
  {
    name: "Journey Pulse",
    summary:
      "Live feedback observatory blending surveys, product usage, and support signals.",
    points: [
      "Unified sentiment model with weighted confidence scoring.",
      "Change detection that flags emerging friction in under 60 minutes.",
      "Shareable snapshots designed for exec-ready storytelling.",
    ],
  },
  {
    name: "Blueprint Studio",
    summary: "Collaborative space to simulate, compare, and launch journey experiments.",
    points: [
      "Drag-and-drop paths with guardrails that enforce compliance rules.",
      "Scenario planner projecting impact by segment, intent, and channel.",
      "Auto-synced backlog that pushes tasks into Jira, Linear, or Asana.",
    ],
  },
  {
    name: "Signal Mesh",
    summary:
      "API and data infrastructure powering composable, privacy-safe intelligence.",
    points: [
      "Event ingestion with schema governance and drift alerts.",
      "Bring-your-own models with managed feature stores.",
      "Federated insights that keep sensitive attributes in-region.",
    ],
  },
];

const timeline = [
  {
    phase: "Discover",
    title: "Illuminate invisible friction",
    description:
      "Instrument every journey touchpoint, centralize context, and expose correlations across teams and tools.",
  },
  {
    phase: "Design",
    title: "Prototype future-state experiences",
    description:
      "Use predictive canvases, fast hypothesis validation, and guardrailed automation to architect ideal journeys.",
  },
  {
    phase: "Deliver",
    title: "Operationalize at scale",
    description:
      "Launch adaptive flows, monitor compliance, and activate human touch where it matters most.",
  },
  {
    phase: "Delight",
    title: "Measure, learn, and evolve",
    description:
      "Close the loop with revenue, retention, and satisfaction metrics to continuously refine the journey portfolio.",
  },
];

const faqs = [
  {
    q: "Can HJI integrate with our existing stack?",
    a: "Absolutely. Signal Mesh supports webhooks, Reverse ETL destinations, and native connectors for top-tier CRMs, analytics platforms, and data warehouses.",
  },
  {
    q: "How long does it take to get value?",
    a: "Teams typically unlock actionable intelligence within the first 21 days by activating Pulse out-of-the-box journeys and connecting their core tools.",
  },
  {
    q: "What about data privacy?",
    a: "HJI enforces field-level permissions, granular audit trails, and regional data residency policies so compliance teams stay confident.",
  },
  {
    q: "Do you offer hands-on services?",
    a: "Our Journey Strategy Guild partners with your enablement teams to co-run workshops, accelerate adoption, and co-create playbooks.",
  },
];

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <div className="pointer-events-none absolute inset-0 opacity-[0.45]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.35),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,_rgba(236,72,153,0.28),transparent_45%)]" />
      </div>

      <main className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-24 px-6 pb-32 pt-20 sm:px-10 lg:px-16">
        <header className="flex items-center justify-between gap-6 rounded-2xl border border-white/10 bg-white/5 px-6 py-4 backdrop-blur">
          <span className="text-sm uppercase tracking-[0.3em] text-blue-200">HJI</span>
          <div className="hidden items-center gap-6 text-sm text-slate-200 md:flex">
            <span className="font-medium text-blue-100">Platform</span>
            <span>Solutions</span>
            <span>Guild</span>
            <span>Resources</span>
          </div>
          <button className="rounded-full bg-blue-500 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-500/30 transition hover:bg-blue-400">
            Request access
          </button>
        </header>

        <section className="flex flex-col gap-10 text-balance lg:flex-row lg:items-end lg:gap-14">
          <div className="flex-1 space-y-6">
            <p className="text-xs uppercase tracking-[0.95em] text-blue-200/70">Human Journey Intelligence</p>
            <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
              Design journeys that listen, learn, and lead with empathy.
            </h1>
            <p className="max-w-xl text-lg text-slate-300">
              HJI unifies operational, behavioral, and emotional signals into a living intelligence layer so teams can
              orchestrate customer experiences that feel intuitive at every step.
            </p>
            <div className="flex flex-wrap gap-3">
              <button className="rounded-full bg-white/90 px-6 py-3 text-sm font-semibold text-slate-900 shadow-2xl shadow-blue-500/20 transition hover:bg-white">
                Explore the platform
              </button>
              <button className="rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-blue-200 hover:text-blue-100">
                Watch product tour
              </button>
            </div>
            <dl className="grid gap-6 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <dt className="text-xs uppercase tracking-widest text-slate-300/70">Signals unified</dt>
                <dd className="mt-2 text-3xl font-semibold text-white">27B+</dd>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <dt className="text-xs uppercase tracking-widest text-slate-300/70">Avg time to insight</dt>
                <dd className="mt-2 text-3xl font-semibold text-white">17 min</dd>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <dt className="text-xs uppercase tracking-widest text-slate-300/70">Retention lift</dt>
                <dd className="mt-2 text-3xl font-semibold text-white">+24%</dd>
              </div>
            </dl>
          </div>

          <div className="flex flex-1 flex-col gap-5 rounded-3xl border border-white/10 bg-gradient-to-br from-white/15 via-white/5 to-transparent p-6 shadow-[0_40px_120px_-32px_rgba(14,165,233,0.4)] backdrop-blur">
            <h2 className="text-sm uppercase tracking-[0.6em] text-blue-100/70">Signal Story</h2>
            <div className="space-y-4">
              <p className="text-sm text-slate-200/90">
                “HJI helps us decode the emotional intent that quantitative dashboards usually miss. Our retention playbooks
                feel human again.”
              </p>
              <div className="flex items-center gap-3 text-sm text-slate-300">
                <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-blue-400 via-pink-400 to-amber-300" />
                <div>
                  <p className="font-semibold text-white">Amelie Chen</p>
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400/70">Journey Operations · Lumo</p>
                </div>
              </div>
            </div>
            <div className="grid gap-3 text-xs text-slate-200/70">
              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                <span>Emotion resonance score</span>
                <span className="font-semibold text-blue-100">92</span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                <span>Risk intervention time</span>
                <span className="font-semibold text-blue-100">↓ 48%</span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                <span>Advocacy conversion</span>
                <span className="font-semibold text-blue-100">+19 pts</span>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-12">
          <h2 className="text-center text-3xl font-semibold text-white sm:text-4xl">
            Every letter of HJI anchors a different dimension of mastery.
          </h2>
          <div className="grid gap-8 lg:grid-cols-3">
            {pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur"
              >
                <div
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${pillar.accent} opacity-40`}
                />
                <div className="relative space-y-4">
                  <h3 className="text-5xl font-black tracking-tight text-white/90">{pillar.title}</h3>
                  <p className="text-sm uppercase tracking-[0.4em] text-slate-200/80">Pillar</p>
                  <p className="text-lg font-medium text-white">{pillar.headline}</p>
                  <p className="text-sm leading-6 text-slate-200">{pillar.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-[32px] border border-white/10 bg-white/5 px-8 py-12 backdrop-blur">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-xl space-y-4">
              <p className="text-xs uppercase tracking-[0.75em] text-blue-200/70">Programs</p>
              <h2 className="text-3xl font-semibold text-white sm:text-4xl">
                Modular intelligence programs that scale with ambition.
              </h2>
              <p className="text-base text-slate-300">
                Activate one program at a time or orchestrate the full stack. Each module plugs into your existing ecosystem
                and shares a unified language of trust signals, intents, and actions.
              </p>
            </div>
            <div className="grid flex-1 gap-6">
              {programs.map((program) => (
                <div key={program.name} className="rounded-2xl border border-white/10 bg-slate-950/70 p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-semibold text-white">{program.name}</h3>
                    <span className="text-xs uppercase tracking-[0.3em] text-blue-100/80">New</span>
                  </div>
                  <p className="mt-3 text-sm text-slate-300">{program.summary}</p>
                  <ul className="mt-5 space-y-2 text-sm text-slate-200/90">
                    {program.points.map((point) => (
                      <li key={point} className="flex gap-2">
                        <span className="mt-0.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-blue-300" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="space-y-10">
          <h2 className="text-center text-3xl font-semibold text-white sm:text-4xl">
            The HJI journey framework moves teams from reactive to resonant.
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {timeline.map((step, index) => (
              <div
                key={step.phase}
                className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur"
              >
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent" />
                <div className="relative space-y-3">
                  <p className="text-xs uppercase tracking-[0.5em] text-blue-200/70">
                    {String(index + 1).padStart(2, "0")} · {step.phase}
                  </p>
                  <h3 className="text-2xl font-semibold text-white">{step.title}</h3>
                  <p className="text-sm text-slate-200">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-[32px] border border-white/10 bg-white/5 px-8 py-12 backdrop-blur">
          <div className="grid gap-10 lg:grid-cols-2">
            <div className="space-y-6">
              <p className="text-xs uppercase tracking-[0.75em] text-blue-200/80">Frequently Asked</p>
              <h2 className="text-3xl font-semibold text-white sm:text-4xl">
                Everything you need to champion Human Journey Intelligence.
              </h2>
              <p className="text-base text-slate-300">
                From architecture details to governance questions, our team equips you with the clarity required to secure
                internal alignment and make confident investments.
              </p>
              <button className="rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-blue-200 hover:text-blue-100">
                Talk with a strategist
              </button>
            </div>
            <div className="space-y-5">
              {faqs.map((faq) => (
                <div key={faq.q} className="rounded-2xl border border-white/10 bg-slate-950/70 p-6">
                  <h3 className="text-lg font-semibold text-white">{faq.q}</h3>
                  <p className="mt-3 text-sm text-slate-300">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <footer className="flex flex-col gap-6 rounded-3xl border border-white/10 bg-gradient-to-br from-blue-500/30 via-purple-500/20 to-transparent px-8 py-10 text-sm text-slate-200 backdrop-blur sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.45em] text-blue-100/80">HJI Collective</p>
            <p className="mt-2 text-lg font-semibold text-white">Build experiences customers can feel.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button className="rounded-full bg-white/90 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-white">
              Join the waitlist
            </button>
            <button className="rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-blue-100 hover:text-blue-50">
              Download product brief
            </button>
          </div>
        </footer>
      </main>
    </div>
  );
}
