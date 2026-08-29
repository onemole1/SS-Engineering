import { Link } from "@tanstack/react-router";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import type { ProductCategory } from "@/lib/products";

const equipmentLinks: Array<{ label: string; category: ProductCategory }> = [
  { label: "Crushers", category: "Crusher" },
  { label: "Impactors", category: "Impactors" },
  { label: "Washing systems", category: "Washing System" },
  { label: "Screens", category: "Screens" },
  { label: "Feeders", category: "Feeders" },
  { label: "Concrete batching", category: "Concrete Batching Solutions" },
  { label: "Asphalt drum mix", category: "Asphalt Drum Mix Plant" },
];

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border bg-card/55">
      <div className="container-x grid gap-8 py-16 lg:grid-cols-[1.4fr_0.8fr_1fr_1.1fr]">
        <div className="max-w-md">
          <div className="flex items-center gap-3">
            <div className="flex h-14 w-14 items-center justify-center border border-primary/35 bg-[#f3efe4] p-1.5 shadow-[inset_0_0_0_1px_rgba(0,0,0,0.18)]">
              <img
                src="/logo.png"
                alt="Shankar Shakti logo"
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <div className="font-display text-xl uppercase tracking-wide">Shankar Shakti</div>
              <div className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                Pokhara, Nepal
              </div>
            </div>
          </div>
          <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
            Heavy-duty crushing equipment supplied and serviced across Nepal. Built for quarries,
            mines and construction aggregate producers.
          </p>
          <Link to="/contact" className="btn-ember mt-6 px-4 py-3 text-xs">
            Start an enquiry <ArrowRight size={15} />
          </Link>
        </div>

        <div>
          <div className="mb-4 font-display text-xs uppercase tracking-wider text-muted-foreground">
            Explore
          </div>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/" className="hover:text-primary">
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-primary">
                About
              </Link>
            </li>
            <li>
              <Link to="/products" className="hover:text-primary">
                Products
              </Link>
            </li>
            <li>
              <Link to="/services" className="hover:text-primary">
                Service
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-primary">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <div className="mb-4 font-display text-xs uppercase tracking-wider text-muted-foreground">
            Equipment
          </div>
          <ul className="space-y-2 text-sm">
            {equipmentLinks.map((item) => (
              <li key={item.category}>
                <Link
                  to="/products"
                  search={{ category: item.category }}
                  className="hover:text-primary"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="mb-4 font-display text-xs uppercase tracking-wider text-muted-foreground">
            Contact
          </div>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <MapPin size={16} className="mt-0.5 text-primary shrink-0" /> Pokhara, Gandaki 33700,
              Nepal
            </li>
            <li className="flex items-start gap-2">
              <Phone size={16} className="mt-0.5 text-primary shrink-0" />
              <span>
                <a href="tel:+9779856021853" className="hover:text-primary">
                  +977 985-6021853
                </a>
                <br />
                <a href="tel:+9779856044853" className="hover:text-primary">
                  +977 985-6044853
                </a>
                <br />
                <a href="tel:+9779851190702" className="hover:text-primary">
                  +977 9851190702
                </a>
              </span>
            </li>
            <li className="flex items-start gap-2">
              <Mail size={16} className="mt-0.5 text-primary shrink-0" />
              <a
                href="mailto:mail.shankarshakti@gmail.com"
                className="break-all hover:text-primary"
              >
                mail.shankarshakti@gmail.com
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container-x py-6 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-muted-foreground font-mono">
          <div>
            © {new Date().getFullYear()} Shankar Shakti Engineering & Metal Industries Pvt. Ltd.
          </div>
          <div className="uppercase tracking-widest">Made in Nepal · Built for the field</div>
        </div>
      </div>
    </footer>
  );
}
