import { Camera, Zap, BadgeCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

/**
 * HeroSection — Variant B.
 *
 * A conversion-focused, benefit-led alternative to the default hero
 * (HeroSection.tsx). Differs deliberately on all three A/B levers:
 *   - HEADLINE: outcome/speed framing ("Your car, sold in 24 hours.")
 *     instead of the mechanic-led "One click, one snap, sold" line.
 *   - LAYOUT:  left-aligned two-column copy + a stacked proof-point rail,
 *     versus variant A's single centered column.
 *   - CTA:     explicit primary action ("Snap your car") plus a secondary
 *     valuation link, versus variant A having no button at all.
 *
 * Rendered by src/pages/Index.tsx when the visitor resolves to variant "b"
 * via ?variant=b (see src/hooks/useHeroVariant.ts).
 */
const HeroSectionB = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white">
      <div className="absolute inset-0">
        <img
          src="/output.png"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover opacity-20"
        />
      </div>
      {/* accent glow */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          {/* Left: copy + CTAs */}
          <div className="text-center lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-1.5 text-sm font-medium text-blue-200">
              <Zap className="h-4 w-4" />
              AI-powered instant offers
            </span>

            <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.05] tracking-tight">
              Your car, sold in{" "}
              <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                24 hours.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-lg md:text-xl text-slate-300 mx-auto lg:mx-0">
              Snap one photo and let AI identify your car, value it, and put a
              real dealer offer in front of you — no haggling, no tyre-kickers,
              no Sunday-afternoon browsers.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
              <Button
                asChild
                size="lg"
                className="bg-blue-600 hover:bg-blue-500 text-white font-semibold px-8"
              >
                <Link to="/snap-ai">
                  <Camera className="mr-2 h-5 w-5" />
                  Snap your car
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-slate-500 bg-transparent text-white hover:bg-white/10 hover:text-white px-8"
              >
                <Link to="/value-my-car">Get a free valuation</Link>
              </Button>
            </div>
          </div>

          {/* Right: proof-point rail */}
          <div className="mx-auto w-full max-w-md space-y-4">
            {[
              {
                icon: Camera,
                title: "One snap, done",
                body: "AI auto-fills make, model, year, specs and features.",
              },
              {
                icon: Zap,
                title: "Instant offer",
                body: "A price prediction and a real online offer in seconds.",
              },
              {
                icon: BadgeCheck,
                title: "Accredited dealers",
                body: "Finalise the sale with vetted buyers in as little as a day.",
              },
            ].map(({ icon: Icon, title, body }) => (
              <div
                key={title}
                className="flex items-start gap-4 rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm"
              >
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-blue-500/20 text-blue-300">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold text-white">{title}</p>
                  <p className="text-sm text-slate-300">{body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSectionB;
