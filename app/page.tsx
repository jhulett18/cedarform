import Link from "next/link";

const CODE_SNIPPET = `<!-- Paste before </body> on your website -->
<div id="cedarform-embed"></div>
<script src="https://cedarform.vercel.app/embed.js"
  data-director-email="you@yourfuneralhome.com"
  data-home-name="Your Funeral Home"
  async>
</script>`;

export default function HomePage() {
  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: "var(--cedar-cream)", color: "var(--cedar-slate)" }}
    >
      {/* ── HEADER ── */}
      <header
        className="sticky top-0 z-50 border-b"
        style={{
          backgroundColor: "rgba(250,247,242,0.95)",
          backdropFilter: "blur(8px)",
          borderColor: "var(--cedar-200)",
        }}
      >
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <path
                d="M14 2 C14 2 6 8 6 16 C6 20.4 9.6 24 14 24 C18.4 24 22 20.4 22 16 C22 8 14 2 14 2Z"
                fill="var(--cedar-700)"
              />
              <path d="M14 24 L14 28" stroke="var(--cedar-700)" strokeWidth="2" strokeLinecap="round" />
              <path d="M10 20 C10 20 8 22 9 24" stroke="var(--cedar-500)" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M18 20 C18 20 20 22 19 24" stroke="var(--cedar-500)" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <span
              className="text-xl font-semibold tracking-tight"
              style={{ fontFamily: "var(--font-cormorant)", fontSize: "1.5rem" }}
            >
              CedarForm
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm" style={{ color: "var(--cedar-700)" }}>
            <a href="#how-it-works" className="hover:text-cedar-900 transition-colors">
              How it works
            </a>
            <a href="#demo" className="hover:text-cedar-900 transition-colors">
              Live demo
            </a>
            <a href="#install" className="hover:text-cedar-900 transition-colors">
              Install
            </a>
          </nav>
          <a
            href="mailto:hello@automationbyjt.com?subject=CedarForm%20Demo%20Request"
            className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all"
            style={{
              backgroundColor: "var(--cedar-700)",
              color: "#fff",
            }}
          >
            Get Early Access
          </a>
        </div>
      </header>

      {/* ── HERO ── */}
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-16 text-center">
        <div
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium mb-8 border"
          style={{
            backgroundColor: "var(--cedar-50)",
            borderColor: "var(--cedar-300)",
            color: "var(--cedar-700)",
          }}
        >
          <span className="inline-block w-1.5 h-1.5 rounded-full" style={{ backgroundColor: "var(--cedar-500)" }} />
          Built for independent funeral homes
        </div>

        <h1
          className="text-5xl md:text-7xl font-semibold leading-tight mb-6"
          style={{ fontFamily: "var(--font-cormorant)", color: "var(--cedar-900)", lineHeight: "1.1" }}
        >
          Give every family
          <br />
          <em className="font-normal" style={{ color: "var(--cedar-gold)" }}>
            the dignity
          </em>{" "}
          of planning ahead.
        </h1>

        <p
          className="text-xl md:text-2xl max-w-2xl mx-auto mb-10 leading-relaxed"
          style={{ color: "var(--cedar-600)", fontFamily: "var(--font-cormorant)" }}
        >
          CedarForm is a two-line embed that adds a dignified preneed planning inquiry form
          to any funeral home website — routing structured leads directly to your preneed counselor.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="#demo"
            className="px-8 py-3.5 rounded-full text-base font-medium transition-all shadow-sm"
            style={{ backgroundColor: "var(--cedar-700)", color: "#fff" }}
          >
            See the live form →
          </a>
          <a
            href="#install"
            className="px-8 py-3.5 rounded-full text-base font-medium transition-all border"
            style={{ borderColor: "var(--cedar-300)", color: "var(--cedar-700)" }}
          >
            Get the embed code
          </a>
        </div>

        {/* Stats row */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-3xl mx-auto">
          {[
            { stat: "$8,000–$12,000", label: "Average preneed contract value" },
            { stat: "19,900+", label: "US funeral home locations" },
            { stat: "45%", label: "Operate without centralized software" },
          ].map((item) => (
            <div key={item.stat} className="text-center">
              <div
                className="text-3xl font-semibold mb-1"
                style={{ fontFamily: "var(--font-cormorant)", color: "var(--cedar-700)" }}
              >
                {item.stat}
              </div>
              <div className="text-sm" style={{ color: "var(--cedar-muted)" }}>
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── PROBLEM ── */}
      <section
        className="py-16"
        style={{ backgroundColor: "var(--cedar-warm)" }}
      >
        <div className="max-w-4xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2
                className="text-3xl md:text-4xl font-semibold mb-4"
                style={{ fontFamily: "var(--font-cormorant)", color: "var(--cedar-900)" }}
              >
                Your highest-margin revenue has no digital front door.
              </h2>
              <p className="text-base leading-relaxed mb-4" style={{ color: "var(--cedar-700)" }}>
                Preneed contracts average{" "}
                <strong>$8,000–$12,000 per family</strong> — yet the average funeral home
                website offers a generic &ldquo;Contact Us&rdquo; form that captures zero
                planning intent.
              </p>
              <p className="text-base leading-relaxed" style={{ color: "var(--cedar-700)" }}>
                When a family visits your website at midnight, wondering how to protect their
                loved ones, they deserve a dignified path forward — not a blank text box.
              </p>
            </div>
            <div
              className="rounded-2xl p-8 border"
              style={{ backgroundColor: "var(--cedar-cream)", borderColor: "var(--cedar-200)" }}
            >
              <div className="space-y-4">
                {[
                  { icon: "✕", text: "Generic 'Contact Us' form", style: { color: "#DC2626" } },
                  { icon: "✕", text: "No preneed intent captured", style: { color: "#DC2626" } },
                  { icon: "✕", text: "Cold mailers and community events", style: { color: "#DC2626" } },
                  { icon: "✓", text: "CedarForm: 6 qualifying questions", style: { color: "var(--cedar-500)" } },
                  { icon: "✓", text: "Structured lead routed to your counselor", style: { color: "var(--cedar-500)" } },
                  { icon: "✓", text: "Gentle confirmation for the prospect", style: { color: "var(--cedar-500)" } },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span className="font-bold mt-0.5" style={item.style}>
                      {item.icon}
                    </span>
                    <span className="text-sm" style={{ color: "var(--cedar-slate)" }}>
                      {item.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="how-it-works" className="py-20 max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <h2
            className="text-3xl md:text-4xl font-semibold mb-3"
            style={{ fontFamily: "var(--font-cormorant)", color: "var(--cedar-900)" }}
          >
            How CedarForm works
          </h2>
          <p style={{ color: "var(--cedar-600)" }} className="text-lg">
            From install to first qualified lead in under five minutes.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              step: "01",
              title: "Paste two lines of code",
              description:
                "Add the CedarForm embed script to your funeral home website — works with any platform, from WordPress to Squarespace.",
            },
            {
              step: "02",
              title: "Families fill out 6 gentle questions",
              description:
                "The form asks about planning intent, service preferences, timeline, and contact — in language that respects the gravity of the moment.",
            },
            {
              step: "03",
              title: "Your counselor receives a structured lead",
              description:
                "The preneed director gets an organized summary email with all the information needed to make a warm, informed follow-up call.",
            },
          ].map((item) => (
            <div
              key={item.step}
              className="rounded-2xl p-8 border"
              style={{ borderColor: "var(--cedar-200)", backgroundColor: "var(--cedar-50)" }}
            >
              <div
                className="text-4xl font-bold mb-4"
                style={{ fontFamily: "var(--font-cormorant)", color: "var(--cedar-200)" }}
              >
                {item.step}
              </div>
              <h3
                className="text-xl font-semibold mb-3"
                style={{ fontFamily: "var(--font-cormorant)", color: "var(--cedar-900)" }}
              >
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--cedar-600)" }}>
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── LIVE DEMO ── */}
      <section
        id="demo"
        className="py-20"
        style={{ backgroundColor: "var(--cedar-warm)" }}
      >
        <div className="max-w-2xl mx-auto px-6">
          <div className="text-center mb-10">
            <h2
              className="text-3xl md:text-4xl font-semibold mb-3"
              style={{ fontFamily: "var(--font-cormorant)", color: "var(--cedar-900)" }}
            >
              See the form in action
            </h2>
            <p style={{ color: "var(--cedar-600)" }}>
              This is exactly what families see on your website.
            </p>
          </div>
          <div
            className="rounded-2xl overflow-hidden shadow-lg border"
            style={{ borderColor: "var(--cedar-200)" }}
          >
            <iframe
              src="/embed?home=Heritage%20Memorial%20Chapel&demo=true"
              width="100%"
              height="620"
              style={{ border: "none", display: "block" }}
              title="CedarForm preneed inquiry form demo"
            />
          </div>
        </div>
      </section>

      {/* ── INSTALL ── */}
      <section id="install" className="py-20 max-w-4xl mx-auto px-6">
        <div className="text-center mb-10">
          <h2
            className="text-3xl md:text-4xl font-semibold mb-3"
            style={{ fontFamily: "var(--font-cormorant)", color: "var(--cedar-900)" }}
          >
            Install in two lines of code
          </h2>
          <p style={{ color: "var(--cedar-600)" }}>
            Paste before the <code className="text-sm bg-cedar-100 px-1.5 py-0.5 rounded">&lt;/body&gt;</code>{" "}
            tag on any page of your website.
          </p>
        </div>
        <div
          className="rounded-2xl overflow-hidden border font-mono text-sm"
          style={{ borderColor: "var(--cedar-300)", backgroundColor: "#1C2B22" }}
        >
          <div
            className="px-5 py-3 flex items-center gap-2 border-b"
            style={{ borderColor: "rgba(255,255,255,0.1)" }}
          >
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/60" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
              <div className="w-3 h-3 rounded-full bg-green-500/60" />
            </div>
            <span className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>
              your-website.html
            </span>
          </div>
          <pre
            className="p-6 overflow-x-auto text-sm leading-relaxed"
            style={{ color: "var(--cedar-300)" }}
          >
            <code>{CODE_SNIPPET}</code>
          </pre>
        </div>
        <div className="mt-6 text-center">
          <p className="text-sm mb-4" style={{ color: "var(--cedar-600)" }}>
            Replace <code style={{ color: "var(--cedar-gold)" }}>you@yourfuneralhome.com</code> with
            your preneed counselor&apos;s email.
          </p>
          <a
            href="mailto:hello@automationbyjt.com?subject=CedarForm%20Setup"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-base font-medium"
            style={{ backgroundColor: "var(--cedar-700)", color: "#fff" }}
          >
            Get your embed code →
          </a>
        </div>
      </section>

      {/* ── WHAT THEY RECEIVE ── */}
      <section
        className="py-16"
        style={{ backgroundColor: "var(--cedar-50)" }}
      >
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2
              className="text-3xl md:text-4xl font-semibold mb-3"
              style={{ fontFamily: "var(--font-cormorant)", color: "var(--cedar-900)" }}
            >
              What your counselor receives
            </h2>
          </div>
          <div
            className="max-w-2xl mx-auto rounded-2xl border p-8"
            style={{ backgroundColor: "var(--cedar-cream)", borderColor: "var(--cedar-200)" }}
          >
            <div
              className="text-xs font-medium mb-1"
              style={{ color: "var(--cedar-muted)" }}
            >
              FROM: CedarForm &lt;leads@cedarform.vercel.app&gt;
            </div>
            <div
              className="text-xs font-medium mb-4 pb-4 border-b"
              style={{ color: "var(--cedar-muted)", borderColor: "var(--cedar-200)" }}
            >
              SUBJECT: New Preneed Inquiry — Margaret L.
            </div>
            <h3
              className="text-lg font-semibold mb-5"
              style={{ fontFamily: "var(--font-cormorant)", color: "var(--cedar-900)" }}
            >
              New Preneed Planning Inquiry
            </h3>
            <div className="space-y-3 text-sm">
              {[
                { label: "Name", value: "Margaret L." },
                { label: "Planning for", value: "Myself" },
                { label: "Service preference", value: "Traditional burial" },
                { label: "Timeline", value: "Within the next year" },
                { label: "What matters most", value: "Protecting my family from making difficult decisions" },
                { label: "Phone", value: "(954) 555-0182" },
                { label: "Email", value: "margaret@example.com" },
                { label: "Notes", value: "Would prefer to meet at my home if possible." },
              ].map((row) => (
                <div key={row.label} className="flex gap-3">
                  <span
                    className="w-36 shrink-0 font-medium"
                    style={{ color: "var(--cedar-700)" }}
                  >
                    {row.label}
                  </span>
                  <span style={{ color: "var(--cedar-slate)" }}>{row.value}</span>
                </div>
              ))}
            </div>
            <div
              className="mt-6 pt-4 border-t text-xs"
              style={{ color: "var(--cedar-muted)", borderColor: "var(--cedar-200)" }}
            >
              Submitted via CedarForm · Heritage Memorial Chapel · 2 minutes ago
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer
        className="py-12 border-t"
        style={{ borderColor: "var(--cedar-200)" }}
      >
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <svg width="20" height="20" viewBox="0 0 28 28" fill="none">
              <path
                d="M14 2 C14 2 6 8 6 16 C6 20.4 9.6 24 14 24 C18.4 24 22 20.4 22 16 C22 8 14 2 14 2Z"
                fill="var(--cedar-400)"
              />
            </svg>
            <span
              className="text-base font-medium"
              style={{ fontFamily: "var(--font-cormorant)", color: "var(--cedar-700)" }}
            >
              CedarForm
            </span>
          </div>
          <p className="text-xs text-center" style={{ color: "var(--cedar-muted)" }}>
            Built with care by{" "}
            <a
              href="https://automationbyjt.com"
              className="underline"
              style={{ color: "var(--cedar-600)" }}
            >
              automationbyJT
            </a>
            {" "}· For independent funeral homes across America
          </p>
          <p className="text-xs" style={{ color: "var(--cedar-muted)" }}>
            Serving families with dignity.
          </p>
        </div>
      </footer>
    </div>
  );
}
