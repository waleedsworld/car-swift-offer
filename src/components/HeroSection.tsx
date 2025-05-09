import { Shield } from "lucide-react";
const HeroSection = () => {
  return <section className="relative bg-gradient-to-r from-gray-900 to-gray-800 text-white">
      <div className="absolute inset-0">
        <img src="/output.png" alt="Hero background" className="w-full h-full object-cover opacity-30" />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8 text-center">
          <Shield className="w-10 h-10 sm:w-12 sm:h-12 flex-shrink-0" />
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold leading-tight">One click, one snap, sold—AI handles every detail.</h1>
        </div>
        <div className="max-w-3xl mx-auto text-center mb-8">
          <p className="text-xl md:text-2xl text-gray-300">
            Sell your car with a single click – fast, easy, and reliable!
          </p>
        </div>
      </div>
    </section>;
};
export default HeroSection;