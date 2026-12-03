"use client";

import { useEffect, useMemo, useState } from "react";
import { Icon, WhatsAppIcon } from "../../components/Icon";
import {
  addOns,
  departures,
  exclusions,
  hotelUpgrades,
  inclusions,
  inr,
  itinerary,
  pkg,
  WHATSAPP_NUMBER,
  PHONE_NUMBER,
} from "./data";

const sections = [
  { id: "overview", label: "Overview" },
  { id: "inclusions", label: "What's included" },
  { id: "itinerary", label: "Itinerary" },
  { id: "dates", label: "Dates" },
  { id: "customise", label: "Customise" },
];

export function PackageBody() {
  const [date, setDate] = useState<string | null>(null);
  const [extras, setExtras] = useState<string[]>([]);
  const [hotels, setHotels] = useState<Record<string, string>>({});
  const [travellers, setTravellers] = useState(pkg.minTravellers);
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  const perPerson = useMemo(() => {
    const extrasTotal = addOns.filter((a) => extras.includes(a.id)).reduce((s, a) => s + a.price, 0);
    const hotelTotal = hotelUpgrades.reduce((s, h) => {
      const opt = h.options.find((o) => o.id === hotels[h.city]);
      return s + (opt?.price ?? 0);
    }, 0);
    return pkg.price + extrasTotal + hotelTotal;
  }, [extras, hotels]);

  const total = perPerson * travellers;
  const extrasCount = extras.length + Object.values(hotels).filter(Boolean).length;

  const toggleExtra = (id: string) =>
    setExtras((e) => (e.includes(id) ? e.filter((x) => x !== id) : [...e, id]));

  const whatsappText = encodeURIComponent(
    [
      `Hi Travel Stop, I'm interested in the ${pkg.title} package (${pkg.nights}N/${pkg.days}D).`,
      date ? `Travel date: ${date}` : null,
      `Travellers: ${travellers}`,
      extras.length ? `Add-ons: ${addOns.filter((a) => extras.includes(a.id)).map((a) => a.name).join(", ")}` : null,
      `Estimated total: ${inr(total)}`,
    ]
      .filter(Boolean)
      .join("\n"),
  );
  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappText}`;

  return (
    <>
      {/* Section tabs */}
      <div className="sticky top-16 z-30 border-b border-slate-200 bg-white/90 backdrop-blur-md">
        <nav className="no-scrollbar mx-auto flex max-w-6xl gap-1 overflow-x-auto px-4 sm:px-6" aria-label="Sections">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="shrink-0 border-b-2 border-transparent px-3 py-3.5 text-sm font-semibold text-slate-500 transition hover:border-brand hover:text-brand"
            >
              {s.label}
            </a>
          ))}
        </nav>
      </div>

      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[1fr_360px] lg:py-12">
        <div className="min-w-0 space-y-8 lg:space-y-10">
          {/* Overview */}
          <section id="overview" className="scroll-mt-32">
            <SectionTitle eyebrow="At a glance" title="Everything you need, in one booking" />
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {pkg.highlights.map((h) => (
                <div key={h.label} className="rounded-2xl border border-slate-200 bg-white p-4">
                  <span className="mb-3 grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand">
                    <Icon name={h.icon} />
                  </span>
                  <p className="text-sm font-bold">{h.label}</p>
                  <p className="mt-0.5 text-xs text-slate-500">{h.sub}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
              <Icon name="info" className="mt-0.5 h-5 w-5 shrink-0" />
              <p>
                Price is per person — <strong>minimum {pkg.minTravellers} travellers</strong>. Book
                before <strong>{pkg.bookBy}</strong> to lock in this fare.
              </p>
            </div>
          </section>

          {/* Inclusions */}
          <section id="inclusions" className="scroll-mt-32">
            <SectionTitle eyebrow="Inclusions" title="What's included" />
            <div className="grid gap-4 sm:grid-cols-2">
              {inclusions.map((g, gi) => (
                <div key={g.title} className={`rounded-2xl border border-slate-200 bg-white p-5 ${gi === 0 ? "sm:col-span-2" : ""}`}>
                  <h3 className="mb-3 flex items-center gap-2 text-base font-bold">
                    <span className="text-xl">{g.flag}</span> {g.title}
                  </h3>
                  <ul className={gi === 0 ? "grid gap-2.5 sm:grid-cols-3" : "space-y-2.5"}>
                    {g.items.map((i) => (
                      <li key={i.text} className="flex gap-2.5 text-sm">
                        <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-emerald-100 text-emerald-700">
                          <Icon name="check" className="h-3.5 w-3.5" />
                        </span>
                        <span>
                          <span className="text-slate-800">{i.text}</span>
                          {i.note && <span className="mt-1 block text-xs leading-relaxed text-slate-500">{i.note}</span>}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <h3 className="mb-3 text-base font-bold">Not included</h3>
                <ul className="space-y-2.5">
                  {exclusions.map((e) => (
                    <li key={e} className="flex items-center gap-2.5 text-sm text-slate-700">
                      <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-rose-100 text-rose-600">
                        <Icon name="x" className="h-3.5 w-3.5" />
                      </span>
                      {e}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <h3 className="mb-3 text-base font-bold">Good to know</h3>
                <ul className="space-y-2.5 text-sm text-slate-700">
                  <li className="flex gap-2.5">
                    <Icon name="clock" className="h-5 w-5 shrink-0 text-slate-400" />
                    Hotel check-in from 2–3 PM, check-out by 11 AM–noon.
                  </li>
                  <li className="flex gap-2.5">
                    <Icon name="bus" className="h-5 w-5 shrink-0 text-slate-400" />
                    All optional tours include transfers.
                  </li>
                  <li className="flex gap-2.5">
                    <Icon name="hotel" className="h-5 w-5 shrink-0 text-slate-400" />
                    More hotel options available — ask any Travel Stop branch.
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Itinerary */}
          <section id="itinerary" className="scroll-mt-32">
            <SectionTitle eyebrow="Day by day" title="Your itinerary" />
            <ol className="relative space-y-3 before:absolute before:bottom-6 before:left-[19px] before:top-6 before:w-0.5 before:bg-brand-100">
              {itinerary.map((d, i) => (
                <li key={d.day} className="relative pl-14">
                  <span className="absolute left-0 top-3 grid h-10 w-10 place-items-center rounded-full bg-brand text-sm font-bold text-white ring-4 ring-[#f7f8fb]">
                    {d.day}
                  </span>
                  <details open={i < 2} className="group rounded-2xl border border-slate-200 bg-white open:shadow-sm">
                    <summary className="flex cursor-pointer items-center justify-between gap-3 p-4">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-brand">
                          Day {d.day} · {d.place}
                        </p>
                        <p className="mt-0.5 font-bold">{d.title}</p>
                      </div>
                      <Icon name="chevron" className="h-5 w-5 shrink-0 text-slate-400 transition group-open:rotate-180" />
                    </summary>
                    <div className="px-4 pb-4">
                      <p className="text-sm leading-relaxed text-slate-600">{d.text}</p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {d.tags.map((t) => (
                          <span key={t} className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </details>
                </li>
              ))}
            </ol>
          </section>

          {/* Dates */}
          <section id="dates" className="scroll-mt-32">
            <SectionTitle eyebrow="Fixed departures" title="Pick your travel dates" />
            <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5">
              {departures.map((m) => (
                <div key={m.month}>
                  <p className="mb-2 text-sm font-bold text-slate-500">{m.month}</p>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
                    {m.dates.map((d) => {
                      const active = date === d;
                      return (
                        <button
                          key={d}
                          type="button"
                          onClick={() => setDate(active ? null : d)}
                          aria-pressed={active}
                          className={`rounded-xl border px-3 py-2.5 text-sm font-semibold transition ${
                            active
                              ? "border-brand bg-brand text-white shadow-md shadow-brand/20"
                              : "border-slate-200 text-slate-700 hover:border-brand hover:text-brand"
                          }`}
                        >
                          {d}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Customise */}
          <section id="customise" className="scroll-mt-32">
            <SectionTitle eyebrow="Make it yours" title="Add sightseeing & upgrade hotels" />
            <p className="-mt-2 mb-4 text-sm text-slate-500">
              Prices are per person and include transfers. Your estimate updates as you choose.
            </p>

            {(["Singapore", "Malaysia"] as const).map((country) => (
              <div key={country} className="mb-5">
                <p className="mb-2 text-sm font-bold text-slate-500">
                  {country === "Singapore" ? "🇸🇬" : "🇲🇾"} {country}
                </p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {addOns
                    .filter((a) => a.country === country)
                    .map((a) => {
                      const on = extras.includes(a.id);
                      return (
                        <button
                          key={a.id}
                          type="button"
                          onClick={() => toggleExtra(a.id)}
                          aria-pressed={on}
                          className={`flex items-center gap-3 rounded-2xl border bg-white p-3 text-left transition ${
                            on ? "border-brand ring-2 ring-brand/15" : "border-slate-200 hover:border-slate-300"
                          }`}
                        >
                          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-slate-100 text-xl">
                            {a.emoji}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block text-sm font-semibold leading-snug">{a.name}</span>
                            <span className="text-sm text-slate-500">+{inr(a.price)}</span>
                          </span>
                          <span
                            className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border transition ${
                              on ? "border-brand bg-brand text-white" : "border-slate-300 text-transparent"
                            }`}
                          >
                            <Icon name="check" className="h-3.5 w-3.5" />
                          </span>
                        </button>
                      );
                    })}
                </div>
              </div>
            ))}

            <div className="grid gap-4 md:grid-cols-2">
              {hotelUpgrades.map((h) => (
                <fieldset key={h.city} className="rounded-2xl border border-slate-200 bg-white p-4">
                  <legend className="sr-only">{h.city} hotel</legend>
                  <p className="mb-3 flex items-center gap-2 text-sm font-bold">
                    <Icon name="hotel" className="h-4 w-4 text-brand" /> {h.city} hotel
                    <span className="font-normal text-slate-400">· with breakfast</span>
                  </p>
                  <div className="space-y-2">
                    {[{ id: "", name: h.included, price: 0 }, ...h.options].map((o) => {
                      const checked = (hotels[h.city] ?? "") === o.id;
                      return (
                        <label
                          key={o.id || "incl"}
                          className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl border px-3 py-2.5 text-sm transition ${
                            checked ? "border-brand bg-brand-50" : "border-slate-200 hover:border-slate-300"
                          }`}
                        >
                          <span className="flex items-center gap-2.5">
                            <input
                              type="radio"
                              name={h.city}
                              checked={checked}
                              onChange={() => setHotels((s) => ({ ...s, [h.city]: o.id }))}
                              className="h-4 w-4 accent-brand"
                            />
                            <span className="font-medium">{o.name}</span>
                          </span>
                          <span className="shrink-0 text-slate-500">{o.price ? `+${inr(o.price)}` : "Included"}</span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>
              ))}
            </div>
          </section>
        </div>

        {/* Booking sidebar */}
        <aside id="enquire" className="scroll-mt-32">
          <div className="space-y-4 lg:sticky lg:top-36">
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5">
              <div className="bg-gradient-to-br from-brand to-brand-600 p-5 text-white">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-sun px-2.5 py-1 text-xs font-bold text-ink">
                    Save {inr(pkg.mrp - pkg.price)}
                  </span>
                  <span className="text-xs text-white/80">Book by {pkg.bookBy}</span>
                </div>
                <p className="mt-4 text-sm text-white/80">
                  <span className="line-through">{inr(pkg.mrp)}</span> · per person
                </p>
                <p className="text-3xl font-extrabold tracking-tight">{inr(perPerson)}</p>
                {extrasCount > 0 && (
                  <p className="mt-1 text-xs text-white/80">
                    Includes {extrasCount} add-on{extrasCount > 1 ? "s" : ""} / upgrade{extrasCount > 1 ? "s" : ""}
                  </p>
                )}
              </div>

              <div className="space-y-4 p-5">
                <a
                  href="#dates"
                  className="flex items-center justify-between rounded-xl border border-slate-200 px-3 py-2.5 text-sm hover:border-brand"
                >
                  <span className="flex items-center gap-2 text-slate-500">
                    <Icon name="calendar" className="h-4 w-4" /> Travel date
                  </span>
                  <span className="font-semibold">{date ?? "Select date"}</span>
                </a>

                <div className="flex items-center justify-between rounded-xl border border-slate-200 px-3 py-2">
                  <span className="flex items-center gap-2 text-sm text-slate-500">
                    <Icon name="users" className="h-4 w-4" /> Travellers
                  </span>
                  <div className="flex items-center gap-3">
                    <StepButton
                      label="Remove traveller"
                      icon="minus"
                      disabled={travellers <= pkg.minTravellers}
                      onClick={() => setTravellers((t) => Math.max(pkg.minTravellers, t - 1))}
                    />
                    <span className="w-5 text-center font-semibold">{travellers}</span>
                    <StepButton label="Add traveller" icon="plus" onClick={() => setTravellers((t) => t + 1)} />
                  </div>
                </div>

                <div className="flex items-end justify-between border-t border-dashed border-slate-200 pt-4">
                  <div>
                    <p className="text-xs text-slate-500">Estimated total</p>
                    <p className="text-xs text-slate-400">excl. tourism tax</p>
                  </div>
                  <p className="text-2xl font-extrabold">{inr(total)}</p>
                </div>

                <button
                  type="button"
                  onClick={() => setEnquiryOpen(true)}
                  className="w-full rounded-xl bg-brand py-3.5 font-bold text-white shadow-lg shadow-brand/25 transition hover:bg-brand-600"
                >
                  Enquire now
                </button>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 py-3 font-semibold text-emerald-700 transition hover:bg-emerald-100"
                >
                  <WhatsAppIcon className="h-5 w-5" /> Chat on WhatsApp
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-sm">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-50 text-brand">
                <Icon name="phone" className="h-5 w-5" />
              </span>
              <div>
                <p className="font-semibold">Talk to a travel expert</p>
                <a href={`tel:${PHONE_NUMBER.replace(/\s/g, "")}`} className="text-slate-500 hover:text-brand">
                  {PHONE_NUMBER}
                </a>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* Mobile bottom bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-4 py-3 backdrop-blur-md lg:hidden">
        <div className="mx-auto flex max-w-6xl items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-xs text-slate-500">
              <span className="line-through">{inr(pkg.mrp)}</span> per person
            </p>
            <p className="text-xl font-extrabold leading-tight">{inr(perPerson)}</p>
          </div>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="grid h-12 w-12 place-items-center rounded-xl bg-emerald-500 text-white"
          >
            <WhatsAppIcon className="h-6 w-6" />
          </a>
          <button
            type="button"
            onClick={() => setEnquiryOpen(true)}
            className="h-12 rounded-xl bg-brand px-6 font-bold text-white shadow-lg shadow-brand/25"
          >
            Enquire
          </button>
        </div>
      </div>

      {enquiryOpen && (
        <EnquiryModal
          onClose={() => setEnquiryOpen(false)}
          summary={{ date, travellers, total, extrasCount }}
          onPickDate={() => setEnquiryOpen(false)}
        />
      )}
    </>
  );
}

function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-4">
      <p className="text-xs font-bold uppercase tracking-widest text-brand">{eyebrow}</p>
      <h2 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-[28px]">{title}</h2>
    </div>
  );
}

function StepButton({
  label,
  icon,
  onClick,
  disabled,
}: {
  label: string;
  icon: string;
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      className="grid h-8 w-8 place-items-center rounded-full border border-slate-200 text-slate-700 transition hover:border-brand hover:text-brand disabled:opacity-30 disabled:hover:border-slate-200 disabled:hover:text-slate-700"
    >
      <Icon name={icon} className="h-4 w-4" />
    </button>
  );
}

function EnquiryModal({
  onClose,
  onPickDate,
  summary,
}: {
  onClose: () => void;
  onPickDate: () => void;
  summary: { date: string | null; travellers: number; total: number; extrasCount: number };
}) {
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 backdrop-blur-sm sm:items-center sm:p-4" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="enquiry-title"
        onClick={(e) => e.stopPropagation()}
        className="max-h-[92vh] w-full overflow-y-auto rounded-t-3xl bg-white p-6 shadow-2xl sm:max-w-md sm:rounded-3xl"
      >
        <div className="mb-4 flex items-start justify-between">
          <div>
            <h2 id="enquiry-title" className="text-xl font-extrabold">
              {sent ? "Thank you! 🎉" : "Enquire about this trip"}
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {sent ? "Our travel expert will call you back shortly." : `${pkg.title} · ${pkg.nights}N/${pkg.days}D`}
            </p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="grid h-9 w-9 place-items-center rounded-full hover:bg-slate-100">
            <Icon name="x" />
          </button>
        </div>

        {!sent && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="space-y-3"
          >
            <div className="grid grid-cols-3 gap-2 rounded-2xl bg-slate-50 p-3 text-center text-xs">
              <div>
                <p className="text-slate-500">Date</p>
                {summary.date ? (
                  <p className="font-semibold">{summary.date}</p>
                ) : (
                  <a href="#dates" onClick={onPickDate} className="font-semibold text-brand">
                    Choose
                  </a>
                )}
              </div>
              <div>
                <p className="text-slate-500">Travellers</p>
                <p className="font-semibold">{summary.travellers}</p>
              </div>
              <div>
                <p className="text-slate-500">Estimate</p>
                <p className="font-semibold">{inr(summary.total)}</p>
              </div>
            </div>
            <Field label="Full name" name="name" autoComplete="name" />
            <Field label="Mobile number" name="phone" type="tel" autoComplete="tel" inputMode="tel" />
            <Field label="Email (optional)" name="email" type="email" autoComplete="email" required={false} />
            <label className="block">
              <span className="mb-1 block text-sm font-medium text-slate-700">Anything else?</span>
              <textarea
                name="message"
                rows={3}
                placeholder="e.g. travelling with kids, need a vegetarian meal…"
                className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/15"
              />
            </label>
            <button type="submit" className="w-full rounded-xl bg-brand py-3.5 font-bold text-white hover:bg-brand-600">
              Request a callback
            </button>
            <p className="text-center text-xs text-slate-400">No payment needed now. We’ll confirm availability first.</p>
          </form>
        )}

        {sent && (
          <button type="button" onClick={onClose} className="w-full rounded-xl bg-ink py-3.5 font-bold text-white">
            Done
          </button>
        )}
      </div>
    </div>
  );
}

function Field({
  label,
  required = true,
  ...props
}: { label: string; required?: boolean } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium text-slate-700">{label}</span>
      <input
        required={required}
        {...props}
        className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/15"
      />
    </label>
  );
}
