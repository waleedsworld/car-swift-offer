import { Camera, ShieldCheck, Sparkles, Timer, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const stats = [
  { value: "24 hrs", label: "Average time to sold" },
  { value: "150k+", label: "Cars valued" },
  { value: "4.9/5", label: "Seller rating" },
];

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-mesh-brand text-white">
      {/* Photographic layer, dimmed under the mesh */}
      <div className="absolute inset-0">
        <img
          src="/output.png"
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover opacity-[0.18] mix-blend-luminosity"
        />
      </div>

      {/* Ambient floating orbs */}
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-[hsl(var(--brand))]/30 blur-3xl animate-float" />
      <div
        className="pointer-events-none absolute right-0 top-1/3 h-80 w-80 rounded-full bg-[hsl(var(--brand-accent))]/20 blur-3xl animate-float"
        style={{ animationDelay: "-2.5s" }}
      />

      {/* Fine grid texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "linear-gradient(hsl(0 0% 100% / 0.6) 1px, transparent 1px), linear-gradient(90deg, hsl(0 0% 100% / 0.6) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse 70% 60% at 50% 40%, black, transparent)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 60% at 50% 40%, black, transparent)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-4xl text-center">
          <span
            className="animate-enter inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-sm font-medium text-white/90 backdrop-blur"
            style={{ animationDelay: "0.05s" }}
          >
            <Sparkles className="h-4 w-4 text-[hsl(var(--brand-accent))]" />
            AI-powered car selling
          </span>

          <h1
            className="animate-enter mt-7 font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl"
            style={{ animationDelay: "0.12s" }}
          >
            One snap. One click.
            <br />
            <span className="text-gradient-brand">Sold.</span>
          </h1>

          <p
            className="animate-enter mx-auto mt-6 max-w-2xl text-lg text-white/75 sm:text-xl"
            style={{ animationDelay: "0.2s" }}
          >
            Photograph your car and let AI handle the listing, valuation and
            paperwork. Sell to an accredited dealer in as fast as 24 hours.
          </p>

          <div
            className="animate-enter mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
            style={{ animationDelay: "0.28s" }}
          >
            <Link to="/snap-ai" className="w-full sm:w-auto">
              <Button
                size="lg"
                className="shine group h-12 w-full gap-2 rounded-full px-8 text-base font-semibold shadow-brand sm:w-auto"
              >
                <Camera className="h-5 w-5 transition-transform group-hover:scale-110" />
                Snap &amp; sell now
              </Button>
            </Link>
            <Link to="/value-my-car" className="w-full sm:w-auto">
              <Button
                size="lg"
                variant="outline"
                className="h-12 w-full gap-2 rounded-full border-white/25 bg-white/5 px-8 text-base font-semibold text-white backdrop-blur hover:bg-white/15 hover:text-white sm:w-auto"
              >
                <Timer className="h-5 w-5" />
                Value my car
              </Button>
            </Link>
          </div>

          {/* Trust row */}
          <div
            className="animate-enter mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-white/70"
            style={{ animationDelay: "0.36s" }}
          >
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-[hsl(var(--brand-accent))]" />
              Accredited dealers only
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              Rated 4.9 by sellers
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Timer className="h-4 w-4 text-[hsl(var(--brand-accent))]" />
              No obligation offers
            </span>
          </div>
        </div>

        {/* Stat band */}
        <div
          className="animate-enter mx-auto mt-14 grid max-w-3xl grid-cols-3 divide-x divide-white/10 rounded-2xl border border-white/10 bg-white/5 backdrop-blur"
          style={{ animationDelay: "0.44s" }}
        >
          {stats.map((s) => (
            <div key={s.label} className="px-4 py-5 text-center">
              <div className="font-display text-2xl font-bold text-white sm:text-3xl">
                {s.value}
              </div>
              <div className="mt-1 text-xs text-white/60 sm:text-sm">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
