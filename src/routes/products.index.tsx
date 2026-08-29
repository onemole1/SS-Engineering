import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { products, categories, type ProductCategory } from "@/lib/products";
import { ArrowRight, Search, SlidersHorizontal } from "lucide-react";

export const Route = createFileRoute("/products/")({
  validateSearch: (search: Record<string, unknown>) => {
    const category = typeof search.category === "string" ? search.category : undefined;
    return {
      category: categories.includes(category as ProductCategory)
        ? (category as ProductCategory)
        : undefined,
    };
  },
  component: ProductsIndex,
  head: () => ({
    meta: [
      {
        title: "Products — Crushers, Batching, Asphalt, Washing & Feeders | Shankar Shakti",
      },
      {
        name: "description",
        content:
          "Our full equipment lineup: jaw crushers, cone crushers, VSI & HSI impactors, washing systems, screens, feeders, concrete batching solutions and asphalt drum mix plants — supplied and serviced across Nepal.",
      },
      { property: "og:title", content: "Products — Shankar Shakti Engineering" },
      {
        property: "og:description",
        content:
          "Crushers, impactors, washing systems, screens, feeders, concrete batching and asphalt drum mix plants.",
      },
    ],
    links: [{ rel: "canonical", href: "/products" }],
  }),
});

function ProductsIndex() {
  const navigate = Route.useNavigate();
  const search = Route.useSearch();
  const active: ProductCategory | "All" = search.category ?? "All";
  const [query, setQuery] = useState("");
  const trimmedQuery = query.trim().toLowerCase();

  useEffect(() => {
    if (!search.category) return;
    document.getElementById("equipment-catalog")?.scrollIntoView({ block: "start" });
  }, [search.category]);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory = active === "All" || p.category === active;
      const haystack = [
        p.name,
        p.tagline,
        p.description,
        p.category,
        ...p.applications,
        ...p.highlights,
        ...p.specs.map((spec) => `${spec.label} ${spec.value}`),
      ]
        .join(" ")
        .toLowerCase();

      return matchesCategory && (!trimmedQuery || haystack.includes(trimmedQuery));
    });
  }, [active, trimmedQuery]);

  const categoryOptions: Array<ProductCategory | "All"> = ["All", ...categories];
  const categoryCounts = categoryOptions.map((cat) => ({
    cat,
    count: cat === "All" ? products.length : products.filter((p) => p.category === cat).length,
  }));

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main id="main-content">
        <section className="border-b border-border">
          <div className="container-x grid gap-8 py-16 md:grid-cols-[1.15fr_0.85fr] md:items-end md:py-24">
            <div>
              <div className="font-mono text-xs uppercase tracking-[0.25em] text-primary">
                Equipment catalog
              </div>
              <h1 className="mt-4 max-w-4xl text-5xl md:text-7xl">
                Find the right machine faster.
              </h1>
              <p className="mt-6 max-w-2xl text-muted-foreground leading-relaxed">
                Browse crushers, impactors, washing systems, screens, feeders, concrete batching
                solutions and asphalt drum mix plants by category, application or specification.
                Each product page includes practical details for a quote conversation.
              </p>
            </div>
            <div className="border border-border bg-card/55 p-5">
              <div className="font-display text-2xl uppercase">Quote-ready details</div>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Keep feed size, target output, rock type and site location ready before you contact
                sales.
              </p>
            </div>
          </div>
        </section>

        <section id="equipment-catalog" className="container-x scroll-mt-24 py-10 md:py-14">
          <div className="grid gap-5 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <label
                htmlFor="product-search"
                className="mb-2 block font-mono text-[10px] uppercase tracking-widest text-muted-foreground"
              >
                Search equipment
              </label>
              <div className="flex items-center gap-3 border border-border bg-card/45 px-4 py-3 focus-within:border-primary">
                <Search size={18} className="shrink-0 text-primary" />
                <input
                  id="product-search"
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search by model, application, capacity or duty"
                  className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
                />
              </div>
            </div>
            <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              Showing <span className="text-foreground">{filtered.length}</span> of{" "}
              {products.length} machines
            </div>
          </div>

          <div
            className="mt-8 flex items-center gap-3 overflow-x-auto border-b border-border pb-6 no-scrollbar"
            aria-label="Product categories"
            role="group"
          >
            <SlidersHorizontal size={18} className="shrink-0 text-primary" />
            {categoryCounts.map(({ cat, count }) => {
              const isActive = active === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() =>
                    navigate({
                      search: { category: cat === "All" ? undefined : cat },
                    })
                  }
                  aria-pressed={isActive}
                  className={`shrink-0 border px-5 py-3 font-display text-sm uppercase tracking-widest transition-colors ${
                    isActive
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border text-foreground hover:border-primary hover:text-primary"
                  }`}
                >
                  {cat} <span className="ml-2 font-mono text-[10px]">{count}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p) => (
              <Link
                key={p.slug}
                to="/products/$slug"
                params={{ slug: p.slug }}
                className="group flex min-h-full flex-col border border-border bg-card/40 transition-colors hover:border-primary"
              >
                <div className="aspect-square overflow-hidden bg-background p-6">
                  <img
                    src={p.image}
                    alt={p.name}
                    width={800}
                    height={800}
                    loading="lazy"
                    className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </div>
                <div className="flex flex-1 flex-col border-t border-border p-6">
                  <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-primary">
                    {p.category}
                  </div>
                  <h2 className="mt-2 font-display text-2xl uppercase leading-none">{p.name}</h2>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {p.tagline}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {p.applications.slice(0, 3).map((application) => (
                      <span
                        key={application}
                        className="border border-border px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground"
                      >
                        {application}
                      </span>
                    ))}
                  </div>
                  <div className="mt-5 inline-flex items-center gap-2 font-display text-sm uppercase tracking-widest text-primary">
                    View details <ArrowRight size={16} />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="mt-16 border border-border bg-card/45 p-8 text-center">
              <h2 className="text-3xl">No matching equipment found.</h2>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
                Try a broader search term or contact us with your feed material and required output.
              </p>
              <Link to="/contact" className="btn-ember mt-6">
                Ask for help <ArrowRight size={18} />
              </Link>
            </div>
          )}
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
