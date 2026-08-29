import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ArrowRight, CheckCircle2, Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { useState, type FormEvent } from "react";

export const Route = createFileRoute("/contact")({
  component: Contact,
  head: () => ({
    meta: [
      { title: "Contact — Shankar Shakti Engineering & Metal Industries" },
      {
        name: "description",
        content:
          "Get in touch with Shankar Shakti Engineering & Metal Industries Pvt. Ltd. in Pokhara, Nepal for jaw crushers, crushing plants, service and spare parts.",
      },
      { property: "og:url", content: "/contact" },
      { property: "og:title", content: "Contact Shankar Shakti Engineering" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
});

function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const get = (key: string) => String(formData.get(key) ?? "").trim();
    const subject = `Equipment enquiry from ${get("name") || "website visitor"}`;
    const body = [
      `Full name: ${get("name")}`,
      `Company: ${get("company")}`,
      `Phone: ${get("phone")}`,
      `Email: ${get("email")}`,
      `Site location: ${get("location")}`,
      `Required output: ${get("tph")}`,
      "",
      "Project details:",
      get("message"),
    ].join("\n");

    window.location.href = `mailto:mail.shankarshakti@gmail.com?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main id="main-content">
        <section className="border-b border-border">
          <div className="container-x grid gap-8 py-16 md:grid-cols-[1.15fr_0.85fr] md:items-end md:py-24">
            <div>
              <div className="font-mono text-xs uppercase tracking-[0.25em] text-primary">
                Get in touch
              </div>
              <h1 className="mt-4 max-w-3xl text-5xl md:text-7xl">Let's talk about your site.</h1>
              <p className="mt-6 max-w-2xl text-muted-foreground leading-relaxed">
                Tell us about your feed material, target output and location. We'll come back with a
                sized machine and a delivered quote.
              </p>
            </div>
            <div className="border border-border bg-card/55 p-5">
              <div className="font-display text-2xl uppercase">What to include</div>
              <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                {[
                  "Feed material and size",
                  "Required output in TPH",
                  "Site location",
                  "Timeline or urgency",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <CheckCircle2 size={17} className="text-accent-cool" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="container-x grid gap-12 py-20 lg:grid-cols-5">
          <div className="lg:col-span-2 space-y-8">
            {[
              {
                icon: MapPin,
                t: "Address",
                b: (
                  <>
                    Pokhara, Gandaki
                    <br />
                    33700 Nepal
                  </>
                ),
              },
              {
                icon: Phone,
                t: "Phone",
                b: (
                  <>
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
                  </>
                ),
              },
              {
                icon: Mail,
                t: "Email",
                b: (
                  <a
                    href="mailto:mail.shankarshakti@gmail.com"
                    className="break-all hover:text-primary"
                  >
                    mail.shankarshakti@gmail.com
                  </a>
                ),
              },
              {
                icon: Clock,
                t: "Hours",
                b: (
                  <>
                    Sun–Fri, 9:00 – 18:00
                    <br />
                    Service line: 24/7
                  </>
                ),
              },
            ].map((c) => (
              <div key={c.t} className="border-l-2 border-primary pl-5">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  <c.icon size={14} className="text-primary" /> {c.t}
                </div>
                <div className="mt-2 font-display uppercase text-lg leading-tight">{c.b}</div>
              </div>
            ))}
          </div>

          <form
            className="lg:col-span-3 border border-border bg-card/40 p-8 md:p-10"
            onSubmit={handleSubmit}
          >
            {sent ? (
              <div className="py-16 text-center" role="status" aria-live="polite">
                <CheckCircle2 size={42} className="mx-auto text-accent-cool" />
                <div className="mt-4 font-display text-3xl">Thank you.</div>
                <p className="mt-3 text-muted-foreground">
                  Your email draft has been opened with the enquiry details. If it did not open, use
                  the phone or email details on this page.
                </p>
                <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
                  <button type="button" onClick={() => setSent(false)} className="btn-ghost">
                    Send another enquiry
                  </button>
                  <Link to="/products" className="btn-ember">
                    Back to products <ArrowRight size={18} />
                  </Link>
                </div>
              </div>
            ) : (
              <>
                <div className="font-mono text-xs uppercase tracking-widest text-primary">
                  Enquiry form
                </div>
                <h2 className="mt-2 text-3xl">Send us the details.</h2>
                <div className="mt-8 grid sm:grid-cols-2 gap-5">
                  <Field label="Full name" name="name" required />
                  <Field label="Company" name="company" />
                  <Field label="Phone" name="phone" type="tel" required />
                  <Field label="Email" name="email" type="email" required />
                  <Field label="Site location" name="location" />
                  <Field label="Required output (TPH)" name="tph" />
                </div>
                <div className="mt-5">
                  <label
                    htmlFor="project-details"
                    className="block font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-2"
                  >
                    Project details
                  </label>
                  <textarea
                    id="project-details"
                    name="message"
                    rows={5}
                    className="w-full border border-border bg-background px-4 py-3 text-foreground transition-colors placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                    placeholder="Feed material, feed size, target product size, timeline…"
                  />
                </div>
                <button type="submit" className="btn-ember mt-8">
                  Send enquiry <Send size={16} />
                </button>
              </>
            )}
          </form>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  const fieldId = `contact-${name}`;

  return (
    <div>
      <label
        htmlFor={fieldId}
        className="block font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-2"
      >
        {label}
        {required && <span className="text-primary"> *</span>}
      </label>
      <input
        id={fieldId}
        type={type}
        name={name}
        required={required}
        autoComplete={
          name === "name"
            ? "name"
            : name === "email"
              ? "email"
              : name === "phone"
                ? "tel"
                : undefined
        }
        className="w-full border border-border bg-background px-4 py-3 text-foreground transition-colors focus:border-primary focus:outline-none"
      />
    </div>
  );
}
