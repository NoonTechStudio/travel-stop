import Image from "next/image";
import { Header, Logo } from "../../components/Header";
import { Icon } from "../../components/Icon";
import { PackageBody } from "./PackageBody";
import { inr, pkg, related } from "./data";

export default function PackagePage() {
  const savePct = Math.round(((pkg.mrp - pkg.price) / pkg.mrp) * 100);

  return (
    <>
      <Header />

      <main className="flex-1 pb-24 lg:pb-0">
        {/* Hero */}
        <section className="relative isolate overflow-hidden bg-ink">
          <Image
            src={pkg.image}
            alt="Singapore Flyer against a blue sky"
            fill
            priority
            sizes="100vw"
            className="-z-10 object-cover object-center opacity-80"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/50 to-ink/10" />

          <div className="mx-auto flex min-h-[460px] max-w-6xl flex-col justify-end px-4 pb-8 pt-24 sm:min-h-[520px] sm:px-6 sm:pb-12">
            <nav aria-label="Breadcrumb" className="mb-4 text-xs font-medium text-white/70 sm:text-sm">
              <a href="#" className="hover:text-white">Home</a>
              <span className="mx-1.5">/</span>
              <a href="#" className="hover:text-white">Packages</a>
              <span className="mx-1.5">/</span>
              <a href="#" className="hover:text-white">International</a>
            </nav>

            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-sun px-3 py-1 text-xs font-bold text-ink">{savePct}% OFF</span>
              <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                {pkg.nights} Nights · {pkg.days} Days
              </span>
              <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                From {pkg.from}
              </span>
            </div>

            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-6xl">{pkg.title}</h1>
            <p className="mt-3 max-w-xl text-base text-white/80 sm:text-lg">{pkg.tagline}</p>

            <div className="mt-6 flex flex-wrap items-end gap-x-6 gap-y-4">
              <div>
                <p className="text-sm text-white/70">
                  Starting from <span className="line-through">{inr(pkg.mrp)}</span>
                </p>
                <p className="text-3xl font-extrabold text-white sm:text-4xl">
                  {inr(pkg.price)} <span className="text-base font-medium text-white/70">/ person</span>
                </p>
              </div>
              <div className="flex items-center gap-2 text-sm text-white/80">
                <Icon name="pin" className="h-4 w-4" /> Singapore → Kuala Lumpur
              </div>
              <div className="flex items-center gap-2 text-sm text-white/80">
                <Icon name="clock" className="h-4 w-4" /> Book by {pkg.bookBy}
              </div>
            </div>
          </div>
        </section>

        <PackageBody />

        {/* Related */}
        <section className="border-t border-slate-200 bg-white py-12">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mb-6 flex items-end justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-brand">Keep exploring</p>
                <h2 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-[28px]">You may also like</h2>
              </div>
              <a href="#" className="hidden items-center gap-1 text-sm font-semibold text-brand sm:flex">
                All packages <Icon name="arrow" className="h-4 w-4" />
              </a>
            </div>

            <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4">
              {related.map((r) => (
                <a
                  key={r.name}
                  href="#"
                  className="group w-[75%] shrink-0 snap-start overflow-hidden rounded-3xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-xl sm:w-auto"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={r.image}
                      alt={r.name}
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 75vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                    {r.mrp && (
                      <span className="absolute left-3 top-3 rounded-full bg-sun px-2.5 py-1 text-xs font-bold text-ink">
                        Save {inr(r.mrp - r.price)}
                      </span>
                    )}
                  </div>
                  <div className="p-4">
                    <p className="flex items-center gap-1 text-xs font-medium text-slate-500">
                      <Icon name="pin" className="h-3.5 w-3.5" /> {r.place}
                    </p>
                    <h3 className="mt-1 text-lg font-bold">{r.name}</h3>
                    <div className="mt-3 flex items-end justify-between">
                      <div>
                        {r.mrp && <p className="text-xs text-slate-400 line-through">{inr(r.mrp)}</p>}
                        <p className="text-lg font-extrabold text-brand">{inr(r.price)}</p>
                      </div>
                      <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-50 text-brand transition group-hover:bg-brand group-hover:text-white">
                        <Icon name="arrow" className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-ink pb-28 pt-12 text-white/70 lg:pb-12">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Logo light />
            <p className="mt-3 max-w-sm text-sm">
              Flights, holiday packages and visas — planned by people who travel. Visit any Travel Stop branch or chat
              with us on WhatsApp.
            </p>
          </div>
          <div>
            <p className="mb-3 text-sm font-bold text-white">Explore</p>
            <ul className="space-y-2 text-sm">
              {["International packages", "Domestic packages", "Flights", "Visa assistance"].map((l) => (
                <li key={l}><a href="#" className="hover:text-white">{l}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-3 text-sm font-bold text-white">Company</p>
            <ul className="space-y-2 text-sm">
              {["About us", "Our branches", "Contact", "Terms & privacy"].map((l) => (
                <li key={l}><a href="#" className="hover:text-white">{l}</a></li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mx-auto mt-10 max-w-6xl border-t border-white/10 px-4 pt-6 text-xs sm:px-6">
          © Travel Stop. Redesign concept.
        </p>
      </footer>
    </>
  );
}
