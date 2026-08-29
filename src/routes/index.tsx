import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Gauge,
  HardHat,
  PackageCheck,
  Wrench,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { categories, products } from "@/lib/products";
import heroImg from "@/assets/hero-crusher.jpg";
import quarryImg from "@/assets/quarry-site.jpg";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Shankar Shakti Engineering — Jaw Crushers & Crushing Plants, Nepal" },
      {
        name: "description",
        content:
          "Shankar Shakti Engineering & Metal Industries Pvt. Ltd. supplies heavy-duty crushers, screening, washing, concrete batching and asphalt plant solutions across Nepal.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main id="main-content">
        <Hero />
        <Marquee />
        <Capabilities />
        <ProductStrip />
        <ProcessSection />
        <CTASection />
      </main>
      <SiteFooter />
    </div>
  );
}

function Hero() {
  const proof = [
    { k: "20+", v: "Years in the field" },
    { k: "500 TPH", v: "Peak crushing capacity" },
    { k: "77+", v: "Districts served" },
    { k: "24/7", v: "Field service" },
  ];

  return (
    <section className="relative min-h-[calc(100svh-5rem)] overflow-hidden border-b border-border">
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Heavy jaw crusher operating in a quarry"
          width={1920}
          height={1200}
          className="h-full w-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
        <div className="absolute inset-0 grid-bg opacity-50" />
      </div>

      <div className="relative container-x flex min-h-[calc(100svh-5rem)] flex-col justify-center pt-16 pb-28 md:pb-32">
        <div className="max-w-4xl">
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-10 bg-primary" />
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary">
              Crushing equipment dealer and service partner
            </span>
          </div>
          <h1 className="max-w-4xl text-5xl font-display sm:text-6xl md:text-7xl lg:text-8xl">
            Shankar Shakti Engineering
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
            Shankar Shakti Engineering & Metal Industries Pvt. Ltd. supplies heavy-duty crushers,
            impactors, washing systems, screens, feeders, concrete batching and asphalt plant
            solutions for quarry, aggregate and road construction work across Nepal.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link to="/products" className="btn-ember">
              View Equipment <ArrowRight size={18} />
            </Link>
            <Link to="/contact" className="btn-ghost">
              Request a Quote
            </Link>
          </div>
          <div className="mt-10 grid max-w-2xl grid-cols-2 gap-px bg-border sm:grid-cols-4">
            {proof.map((s) => (
              <div key={s.v} className="bg-background/78 p-4 backdrop-blur">
                <div className="font-display text-2xl text-ember md:text-3xl">{s.k}</div>
                <div className="mt-1 text-[10px] uppercase tracking-widest text-muted-foreground">
                  {s.v}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 border-t border-border bg-background/80 backdrop-blur">
        <div className="container-x flex gap-5 overflow-x-auto py-4 no-scrollbar">
          {[
            "Primary crushing",
            "M-sand",
            "Aggregate shaping",
            "Water recovery",
            "Concrete batching",
            "Asphalt mixing",
            "Field service",
          ].map((item) => (
            <span
              key={item}
              className="shrink-0 font-display text-sm uppercase tracking-widest text-muted-foreground"
            >
              {item} <span className="ml-5 text-primary">/</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const items = [
    "Primary Crushing",
    "Aggregate Production",
    "Quarry Solutions",
    "Concrete Batching",
    "Asphalt Plants",
    "Field Service",
    "Spare Parts",
  ];
  return (
    <div className="border-b border-border bg-card/40 overflow-hidden">
      <div className="container-x py-4 flex items-center gap-8 whitespace-nowrap overflow-x-auto no-scrollbar">
        {items.map((t, i) => (
          <div key={i} className="flex items-center gap-8 shrink-0">
            <span className="font-display uppercase tracking-widest text-sm text-muted-foreground">
              {t}
            </span>
            <span className="text-primary">/</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Capabilities() {
  const caps = [
    {
      icon: HardHat,
      title: "Site-ready selection",
      body: "Machines are matched to rock type, feed size, target output and available plant space.",
    },
    {
      icon: Gauge,
      title: "Throughput planning",
      body: "Jaw, cone, VSI, HSI, washing, screen, feeder, batching and asphalt options can be combined into a practical plant plan.",
    },
    {
      icon: Wrench,
      title: "Field service",
      body: "Installation, commissioning, wear-part changeover and preventive maintenance support are built into the sale.",
    },
    {
      icon: PackageCheck,
      title: "Genuine parts",
      body: "Manganese jaw plates, toggle plates, bearings and drive belts are positioned to minimise downtime.",
    },
  ];

  return (
    <section className="container-x py-20 md:py-28">
      <div className="grid gap-12 md:grid-cols-12 md:items-start">
        <div className="md:col-span-4">
          <div className="divider-slash font-mono text-xs uppercase tracking-[0.25em] text-primary">
            What we do
          </div>
          <h2 className="mt-4 text-4xl md:text-5xl">Specify the right plant before you spend.</h2>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            Quarry buyers need fast, practical answers: which machine fits the feed, what output it
            can support, how it reaches site and who keeps it running.
          </p>
        </div>
        <div className="grid gap-px bg-border sm:grid-cols-2 md:col-span-8">
          {caps.map((c) => (
            <div key={c.title} className="group bg-background p-8 transition-colors hover:bg-card">
              <c.icon className="text-primary" size={28} strokeWidth={1.5} />
              <div className="mt-5 font-display uppercase text-xl">{c.title}</div>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{c.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductStrip() {
  const featuredSlugs = [
    "single-toggle-jaw-crusher",
    "cone-crusher-hc-series",
    "vertical-shaft-impactor-for-sand",
    "hydrocyclone",
    "concrete-batch-mix-plant",
    "asphalt-drum-mix-plant",
  ];
  const featured = featuredSlugs
    .map((slug) => products.find((product) => product.slug === slug))
    .filter((product): product is (typeof products)[number] => Boolean(product));
  const counts = categories.map((category) => ({
    category,
    count: products.filter((product) => product.category === category).length,
  }));

  return (
    <section className="border-t border-border bg-card/30">
      <div className="container-x py-20 md:py-28">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="divider-slash font-mono text-xs uppercase tracking-[0.25em] text-primary">
              The lineup
            </div>
            <h2 className="mt-4 max-w-2xl text-4xl md:text-5xl">
              Equipment organized by the job it needs to do.
            </h2>
          </div>
          <Link to="/products" className="btn-ghost self-start md:self-auto">
            All products <ArrowRight size={18} />
          </Link>
        </div>

        <div className="mb-10 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
          {counts.map((item) => (
            <Link
              key={item.category}
              to="/products"
              search={{ category: item.category }}
              className="bg-background p-5 transition-colors hover:bg-secondary"
            >
              <div className="font-display text-3xl text-accent-cool">{item.count}</div>
              <div className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">
                {item.category}
              </div>
            </Link>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {featured.map((p) => (
            <Link
              key={p.slug}
              to="/products/$slug"
              params={{ slug: p.slug }}
              className="group block border border-border bg-background transition-colors hover:border-primary"
            >
              <div className="aspect-[4/3] overflow-hidden bg-secondary p-4">
                <img
                  src={p.image}
                  alt={p.name}
                  width={1200}
                  height={900}
                  loading="lazy"
                  className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
              </div>
              <div className="p-6">
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary">
                  {p.category}
                </div>
                <div className="mt-2 font-display text-2xl uppercase">{p.name}</div>
                <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{p.tagline}</p>
                <div className="mt-5 flex items-center gap-2 text-sm font-display uppercase tracking-widest text-primary">
                  Specs and applications <ChevronRight size={16} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProcessSection() {
  const steps = [
    {
      n: "01",
      t: "Assessment",
      b: "We visit or review site data: rock type, feed size, target output and space constraints.",
    },
    {
      n: "02",
      t: "Specification",
      b: "The right jaw crusher and auxiliary equipment are matched to your throughput and CSS targets.",
    },
    {
      n: "03",
      t: "Delivery & Install",
      b: "We coordinate freight to site, mechanical installation and electrical commissioning.",
    },
    {
      n: "04",
      t: "Service & Parts",
      b: "Scheduled maintenance visits and same-region spare parts keep uptime high.",
    },
  ];
  return (
    <section className="container-x py-20 md:py-28">
      <div className="grid gap-14 md:grid-cols-2 md:items-center">
        <div className="relative">
          <img
            src={quarryImg}
            alt="Site crew inspecting crushing equipment at a Nepal quarry"
            width={1600}
            height={1000}
            loading="lazy"
            className="aspect-[4/3] w-full border border-border object-cover"
          />
          <div className="absolute bottom-4 left-4 max-w-xs border border-border bg-background/88 p-4 backdrop-blur">
            <div className="font-display text-2xl text-primary">Field-first support</div>
            <p className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">
              Sizing, install, service and parts
            </p>
          </div>
        </div>
        <div>
          <div className="divider-slash font-mono text-xs uppercase tracking-[0.25em] text-primary">
            How we work
          </div>
          <h2 className="mt-4 text-4xl md:text-5xl">From site visit to full production.</h2>
          <div className="mt-10 space-y-5">
            {steps.map((s) => (
              <div
                key={s.n}
                className="flex gap-5 border-l-2 border-border pl-5 transition-colors hover:border-primary"
              >
                <div className="font-display text-3xl text-primary min-w-[3ch]">{s.n}</div>
                <div>
                  <div className="font-display uppercase text-lg">{s.t}</div>
                  <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{s.b}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  const checklist = ["Feed material", "Feed size", "Required output", "Site location"];

  return (
    <section className="relative border-t border-border">
      <div className="container-x grid gap-10 py-20 md:grid-cols-[1.1fr_0.9fr] md:items-center md:py-28">
        <div>
          <div className="font-mono text-xs uppercase tracking-[0.3em] text-primary">
            Ready to spec your plant?
          </div>
          <h2 className="mt-6 text-5xl md:text-7xl">
            Tell us about your <span className="text-ember">rock.</span>
          </h2>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            Send us your feed size, required output and location. We'll come back with a sized
            machine and a delivered quote.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link to="/contact" className="btn-ember">
              Request Quote <ArrowRight size={18} />
            </Link>
            <a href="tel:+9779856021853" className="btn-ghost">
              Call +977 985-6021853
            </a>
          </div>
        </div>
        <div className="border border-border bg-card/55 p-6">
          <div className="font-display text-2xl uppercase">Quote checklist</div>
          <ul className="mt-5 space-y-4">
            {checklist.map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm text-muted-foreground">
                <CheckCircle2 size={18} className="text-accent-cool" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
