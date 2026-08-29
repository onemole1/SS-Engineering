import { createFileRoute, Link, notFound, useRouter } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { getProduct, products, type Product } from "@/lib/products";
import { ArrowLeft, ArrowRight, CheckCircle2, ClipboardList, Phone } from "lucide-react";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData, params }) => {
    const p = loaderData?.product;
    return {
      meta: [
        { title: `${p?.name ?? "Product"} — Shankar Shakti Engineering` },
        {
          name: "description",
          content: p?.tagline ?? "Heavy-duty crushing equipment from Shankar Shakti Engineering.",
        },
        { property: "og:url", content: `/products/${params.slug}` },
        { property: "og:title", content: p?.name ?? "Product" },
        { property: "og:type", content: "product" },
      ],
      links: [{ rel: "canonical", href: `/products/${params.slug}` }],
    };
  },
  notFoundComponent: NotFound,
  errorComponent: ErrBoundary,
  component: ProductPage,
});

function NotFound() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main id="main-content" className="container-x py-32 text-center">
        <h1 className="text-5xl">Product not found</h1>
        <Link to="/products" className="btn-ember mt-8 inline-flex">
          Back to products
        </Link>
      </main>
      <SiteFooter />
    </div>
  );
}

function ErrBoundary({ reset }: { error: Error; reset: () => void }) {
  const router = useRouter();
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main id="main-content" className="container-x py-32 text-center">
        <h1 className="text-4xl">Something went wrong loading this product.</h1>
        <button
          className="btn-ember mt-8"
          onClick={() => {
            router.invalidate();
            reset();
          }}
        >
          Try again
        </button>
      </main>
      <SiteFooter />
    </div>
  );
}

function ProductPage() {
  const { product } = Route.useLoaderData() as { product: Product };
  const others = products.filter((p) => p.slug !== product.slug).slice(0, 2);

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main id="main-content">
        <section className="border-b border-border bg-card/20">
          <div className="container-x py-6">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted-foreground hover:text-primary"
            >
              <ArrowLeft size={14} /> All products
            </Link>
          </div>
          <div className="container-x grid gap-12 pb-16 md:grid-cols-[1fr_0.9fr] md:items-start">
            <div className="border border-border bg-background p-6">
              <img
                src={product.image}
                alt={product.name}
                width={1200}
                height={900}
                className="aspect-[4/3] w-full object-contain"
              />
            </div>
            <div>
              <div className="font-mono text-xs uppercase tracking-[0.25em] text-primary">
                {product.category}
              </div>
              <h1 className="mt-3 text-4xl md:text-6xl">{product.name}</h1>
              <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
                {product.tagline}
              </p>
              <p className="mt-4 text-muted-foreground leading-relaxed">{product.description}</p>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {product.specs.slice(0, 2).map((spec) => (
                  <div key={spec.label} className="border border-border bg-background/70 p-4">
                    <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                      {spec.label}
                    </div>
                    <div className="mt-1 font-display text-xl uppercase text-accent-cool">
                      {spec.value}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Link to="/contact" className="btn-ember">
                  Request quote <ArrowRight size={18} />
                </Link>
                <a href="tel:+9779856021853" className="btn-ghost">
                  <Phone size={17} /> Call sales
                </a>
              </div>
              <div className="mt-8 flex flex-wrap gap-2">
                {product.applications.map((a) => (
                  <span
                    key={a}
                    className="font-mono text-[10px] uppercase tracking-widest border border-border px-3 py-1.5 text-muted-foreground"
                  >
                    {a}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="container-x grid gap-12 py-20 md:grid-cols-[0.9fr_1.1fr] md:py-24">
          <div>
            <div className="divider-slash font-mono text-xs uppercase tracking-[0.25em] text-primary">
              Highlights
            </div>
            <h2 className="mt-4 text-3xl md:text-4xl">Why it works.</h2>
            <ul className="mt-8 space-y-4">
              {product.highlights.map((h) => (
                <li key={h} className="flex gap-3 text-muted-foreground">
                  <CheckCircle2 size={20} className="text-primary mt-0.5 shrink-0" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            <div className="mt-10 border border-border bg-card/45 p-6">
              <ClipboardList size={24} className="text-accent-cool" />
              <div className="mt-4 font-display text-2xl uppercase">
                Need a confirmed configuration?
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Final plant layout, motor sizing and delivered pricing are confirmed after site and
                feed details are reviewed.
              </p>
              <Link to="/contact" className="btn-steel mt-5 px-4 py-3 text-xs">
                Send site details <ArrowRight size={15} />
              </Link>
            </div>
          </div>
          <div>
            <div className="divider-slash font-mono text-xs uppercase tracking-[0.25em] text-primary">
              Specifications
            </div>
            <h2 className="mt-4 text-3xl md:text-4xl">Technical data.</h2>
            <div className="mt-8 border border-border">
              {product.specs.map((s, i) => (
                <div
                  key={s.label}
                  className={`grid gap-2 p-4 sm:grid-cols-[0.45fr_0.55fr] ${i !== product.specs.length - 1 ? "border-b border-border" : ""}`}
                >
                  <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                    {s.label}
                  </div>
                  <div className="font-display text-xl uppercase sm:text-right">{s.value}</div>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-muted-foreground font-mono">
              Specifications are indicative. Final configuration confirmed at quotation.
            </p>
          </div>
        </section>

        <section className="border-t border-border bg-card/30">
          <div className="container-x py-20">
            <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <h2 className="text-3xl md:text-4xl">More equipment</h2>
              <Link to="/products" className="btn-ghost">
                All products
              </Link>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {others.map((p) => (
                <Link
                  key={p.slug}
                  to="/products/$slug"
                  params={{ slug: p.slug }}
                  className="group border border-border bg-background hover:border-primary transition-colors"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-secondary p-5">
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
                    <div className="font-mono text-[10px] uppercase tracking-widest text-primary">
                      {p.category}
                    </div>
                    <div className="mt-2 font-display text-2xl uppercase">{p.name}</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
