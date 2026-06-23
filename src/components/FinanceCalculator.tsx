import { useMemo, useState } from "react";
import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
} from "recharts";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  CarIcon,
  PercentIcon,
  CalendarIcon,
  WalletIcon,
  BanknoteIcon,
  ArrowRightIcon,
} from "lucide-react";
import { Link } from "react-router-dom";

const currency = new Intl.NumberFormat("en-AU", {
  style: "currency",
  currency: "AUD",
  maximumFractionDigits: 0,
});

const currency2 = new Intl.NumberFormat("en-AU", {
  style: "currency",
  currency: "AUD",
  maximumFractionDigits: 2,
});

interface ControlProps {
  icon: React.ReactNode;
  label: string;
  value: number;
  display: string;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
  prefix?: string;
  suffix?: string;
}

const Control = ({
  icon,
  label,
  value,
  display,
  min,
  max,
  step,
  onChange,
  prefix,
  suffix,
}: ControlProps) => {
  const clamp = (n: number) => Math.min(max, Math.max(min, n));
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <Label className="flex items-center gap-2 text-sm font-medium text-gray-700">
          <span className="text-blue-600">{icon}</span>
          {label}
        </Label>
        <div className="flex items-center rounded-md border border-gray-200 bg-gray-50 px-2 py-1">
          {prefix && <span className="text-sm text-gray-400">{prefix}</span>}
          <Input
            type="number"
            value={value}
            min={min}
            max={max}
            step={step}
            onChange={(e) => {
              const n = Number(e.target.value);
              if (!Number.isNaN(n)) onChange(clamp(n));
            }}
            className="h-6 w-24 border-0 bg-transparent p-0 text-right text-sm font-semibold shadow-none focus-visible:ring-0"
          />
          {suffix && <span className="text-sm text-gray-400">{suffix}</span>}
        </div>
      </div>
      <Slider
        value={[value]}
        min={min}
        max={max}
        step={step}
        onValueChange={(v) => onChange(v[0])}
      />
      <div className="flex justify-between text-xs text-gray-400">
        <span>{display.split("|")[0]}</span>
        <span>{display.split("|")[1]}</span>
      </div>
    </div>
  );
};

const StatTile = ({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) => (
  <div
    className={`rounded-lg border p-4 ${
      accent
        ? "border-blue-200 bg-blue-50"
        : "border-gray-100 bg-white"
    }`}
  >
    <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
      {label}
    </p>
    <p
      className={`mt-1 text-xl font-bold ${
        accent ? "text-blue-700" : "text-gray-900"
      }`}
    >
      {value}
    </p>
  </div>
);

const FinanceCalculator = () => {
  const [price, setPrice] = useState(35000);
  const [deposit, setDeposit] = useState(5000);
  const [rate, setRate] = useState(7.5);
  const [termYears, setTermYears] = useState(5);
  const [balloonPct, setBalloonPct] = useState(0);

  const result = useMemo(() => {
    const safeDeposit = Math.min(deposit, price);
    const balloon = (balloonPct / 100) * price;
    const principal = Math.max(price - safeDeposit, 0);
    const months = termYears * 12;
    const monthlyRate = rate / 100 / 12;

    // Payment on the amount financed with a residual (balloon) at the end.
    let monthly: number;
    if (months === 0) {
      monthly = 0;
    } else if (monthlyRate === 0) {
      monthly = (principal - balloon) / months;
    } else {
      const pow = Math.pow(1 + monthlyRate, months);
      monthly =
        (principal * monthlyRate * pow - balloon * monthlyRate) / (pow - 1);
    }

    const totalRepaid = monthly * months + balloon;
    const totalInterest = Math.max(totalRepaid - principal, 0);
    const totalCost = safeDeposit + totalRepaid;

    // Weekly / fortnightly equivalents (informational).
    const weekly = (monthly * 12) / 52;
    const fortnightly = (monthly * 12) / 26;

    return {
      principal,
      balloon,
      monthly: Number.isFinite(monthly) ? monthly : 0,
      weekly,
      fortnightly,
      totalInterest,
      totalCost,
      months,
      safeDeposit,
    };
  }, [price, deposit, rate, termYears, balloonPct]);

  const chartData = [
    { name: "Principal", value: Math.round(result.principal - result.balloon) },
    { name: "Interest", value: Math.round(result.totalInterest) },
    { name: "Balloon", value: Math.round(result.balloon) },
    { name: "Deposit", value: Math.round(result.safeDeposit) },
  ].filter((d) => d.value > 0);

  const chartColors: Record<string, string> = {
    Principal: "#2563eb",
    Interest: "#f97316",
    Balloon: "#a855f7",
    Deposit: "#22c55e",
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <div className="grid gap-6 lg:grid-cols-5">
        {/* Inputs */}
        <Card className="lg:col-span-3 border-gray-100 shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg text-gray-900">
              Estimate your repayments
            </CardTitle>
            <p className="text-sm text-gray-500">
              Adjust the sliders to see how price, deposit, rate and term shape
              your car loan.
            </p>
          </CardHeader>
          <CardContent className="space-y-7">
            <Control
              icon={<CarIcon className="h-4 w-4" />}
              label="Car price"
              value={price}
              display={`${currency.format(5000)}|${currency.format(200000)}`}
              min={5000}
              max={200000}
              step={500}
              onChange={setPrice}
              prefix="$"
            />
            <Control
              icon={<WalletIcon className="h-4 w-4" />}
              label="Deposit"
              value={deposit}
              display={`${currency.format(0)}|${currency.format(price)}`}
              min={0}
              max={price}
              step={500}
              onChange={setDeposit}
              prefix="$"
            />
            <Control
              icon={<PercentIcon className="h-4 w-4" />}
              label="Interest rate (p.a.)"
              value={rate}
              display="1%|20%"
              min={1}
              max={20}
              step={0.1}
              onChange={setRate}
              suffix="%"
            />
            <Control
              icon={<CalendarIcon className="h-4 w-4" />}
              label="Loan term"
              value={termYears}
              display="1 yr|9 yrs"
              min={1}
              max={9}
              step={1}
              onChange={setTermYears}
              suffix="yrs"
            />
            <Control
              icon={<BanknoteIcon className="h-4 w-4" />}
              label="Balloon / residual"
              value={balloonPct}
              display="0%|50%"
              min={0}
              max={50}
              step={1}
              onChange={setBalloonPct}
              suffix="%"
            />
          </CardContent>
        </Card>

        {/* Results */}
        <div className="space-y-4 lg:col-span-2">
          <Card className="overflow-hidden border-gray-100 shadow-sm">
            <div className="bg-gradient-to-r from-gray-900 to-gray-800 p-6 text-white">
              <p className="text-sm text-gray-300">Estimated monthly repayment</p>
              <p className="mt-1 text-4xl font-bold">
                {currency2.format(result.monthly)}
              </p>
              <div className="mt-4 flex gap-4 text-sm text-gray-300">
                <span>{currency2.format(result.weekly)} / wk</span>
                <span>{currency2.format(result.fortnightly)} / fortnight</span>
              </div>
            </div>
            <CardContent className="space-y-3 p-4">
              <div className="grid grid-cols-2 gap-3">
                <StatTile
                  label="Amount financed"
                  value={currency.format(result.principal)}
                />
                <StatTile
                  label="Total interest"
                  value={currency.format(result.totalInterest)}
                  accent
                />
                <StatTile
                  label="Total cost"
                  value={currency.format(result.totalCost)}
                />
                <StatTile
                  label="Payments"
                  value={`${result.months} mo`}
                />
              </div>

              <div className="pt-2">
                <p className="mb-1 text-xs font-medium uppercase tracking-wide text-gray-500">
                  Where your money goes
                </p>
                <div className="h-44">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={chartData}
                        dataKey="value"
                        nameKey="name"
                        innerRadius={45}
                        outerRadius={70}
                        paddingAngle={2}
                        isAnimationActive={false}
                      >
                        {chartData.map((entry) => (
                          <Cell
                            key={entry.name}
                            fill={chartColors[entry.name]}
                          />
                        ))}
                      </Pie>
                      <RechartsTooltip
                        formatter={(value: number, name: string) => [
                          currency.format(value),
                          name,
                        ]}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-2 grid grid-cols-2 gap-1 text-xs">
                  {chartData.map((d) => (
                    <div key={d.name} className="flex items-center gap-2">
                      <span
                        className="inline-block h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: chartColors[d.name] }}
                      />
                      <span className="text-gray-600">{d.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <Button asChild className="w-full bg-blue-600 hover:bg-blue-700">
            <Link to="/search?condition=used">
              Browse cars in your budget
              <ArrowRightIcon className="ml-1 h-4 w-4" />
            </Link>
          </Button>
          <p className="text-center text-xs text-gray-400">
            Estimate only. Actual rates and repayments depend on lender approval,
            fees and your circumstances.
          </p>
        </div>
      </div>
    </section>
  );
};

export default FinanceCalculator;
