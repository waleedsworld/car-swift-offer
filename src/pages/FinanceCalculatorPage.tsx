import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TrustedBanner from "@/components/TrustedBanner";
import FinanceCalculator from "@/components/FinanceCalculator";
import { CalculatorIcon } from "lucide-react";

const FinanceCalculatorPage = () => {
  return (
    <div className="flex min-h-screen flex-col">
      <TrustedBanner />
      <Navbar />
      <main className="flex-grow bg-gray-50">
        <section className="bg-gradient-to-r from-gray-900 to-gray-800 text-white">
          <div className="mx-auto max-w-6xl px-4 py-12 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-white/10">
              <CalculatorIcon className="h-7 w-7" />
            </div>
            <h1 className="text-3xl font-bold md:text-4xl">
              Car Finance Calculator
            </h1>
            <p className="mx-auto mt-3 max-w-2xl text-lg text-gray-300">
              Know your numbers before you buy. Work out your monthly repayments,
              total interest and the real cost of your next car in seconds.
            </p>
          </div>
        </section>
        <FinanceCalculator />
      </main>
      <Footer />
    </div>
  );
};

export default FinanceCalculatorPage;
