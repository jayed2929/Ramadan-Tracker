import { useState, useEffect, useMemo } from "react";
import { useLocation } from "wouter";
import { GlassCard } from "@/components/glass-card";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  getUserData,
  getZakatHistory,
  saveZakatEntry,
  deleteZakatEntry,
  clearZakatHistory,
  type ZakatEntry,
} from "@/lib/storage";
import {
  ArrowLeft,
  Calculator,
  Landmark,
  CreditCard,
  Trash2,
  Save,
  History,
  Info,
} from "lucide-react";

interface FieldDef {
  key: string;
  label: string;
  placeholder: string;
}

const ASSET_FIELDS: FieldDef[] = [
  { key: "cash", label: "Cash in Hand", placeholder: "0" },
  { key: "bank", label: "Bank Savings", placeholder: "0" },
  { key: "gold", label: "Gold (value)", placeholder: "0" },
  { key: "silver", label: "Silver (value)", placeholder: "0" },
  { key: "business", label: "Business Inventory", placeholder: "0" },
  { key: "investments", label: "Investments", placeholder: "0" },
  { key: "receivables", label: "Money Owed to You", placeholder: "0" },
];

const LIABILITY_FIELDS: FieldDef[] = [
  { key: "debts", label: "Short-term Debts", placeholder: "0" },
  { key: "bills", label: "Bills Due", placeholder: "0" },
  { key: "otherLiabilities", label: "Other Liabilities", placeholder: "0" },
];

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

export default function ZakatCalculator() {
  const [, setLocation] = useLocation();
  const userData = getUserData();

  const [assets, setAssets] = useState<Record<string, string>>({});
  const [liabilities, setLiabilities] = useState<Record<string, string>>({});
  const [nisabType, setNisabType] = useState<"gold" | "silver">("gold");
  const [nisabValue, setNisabValue] = useState("");
  const [calculated, setCalculated] = useState(false);
  const [history, setHistory] = useState<ZakatEntry[]>([]);

  const district = userData?.city || "Dhaka";

  useEffect(() => {
    if (!userData) {
      setLocation("/");
      return;
    }
    setHistory(getZakatHistory(district));
  }, []);

  const parseNum = (v: string) => {
    const n = parseFloat(v);
    return isNaN(n) || n < 0 ? 0 : n;
  };

  const totalAssets = useMemo(
    () => ASSET_FIELDS.reduce((sum, f) => sum + parseNum(assets[f.key] || ""), 0),
    [assets]
  );

  const totalLiabilities = useMemo(
    () => LIABILITY_FIELDS.reduce((sum, f) => sum + parseNum(liabilities[f.key] || ""), 0),
    [liabilities]
  );

  const netWealth = totalAssets - totalLiabilities;
  const nisab = parseNum(nisabValue);
  const zakatDue = netWealth >= nisab && nisab > 0 ? netWealth * 0.025 : 0;

  const handleCalculate = () => {
    setCalculated(true);
  };

  const handleSave = () => {
    const entry: ZakatEntry = {
      id: generateId(),
      date: new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      }),
      assets: totalAssets,
      liabilities: totalLiabilities,
      netWealth,
      nisab,
      zakatDue,
    };
    saveZakatEntry(district, entry);
    setHistory(getZakatHistory(district));
  };

  const handleDeleteEntry = (id: string) => {
    deleteZakatEntry(district, id);
    setHistory(getZakatHistory(district));
  };

  const handleClearHistory = () => {
    clearZakatHistory(district);
    setHistory([]);
  };

  const updateAsset = (key: string, value: string) => {
    setAssets((prev) => ({ ...prev, [key]: value }));
    setCalculated(false);
  };

  const updateLiability = (key: string, value: string) => {
    setLiabilities((prev) => ({ ...prev, [key]: value }));
    setCalculated(false);
  };

  if (!userData) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-slate-100 to-indigo-50 dark:from-[hsl(271,60%,6%)] dark:via-[hsl(280,50%,10%)] dark:to-[hsl(260,40%,8%)]">
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/60 dark:bg-black/40 border-b border-white/20 dark:border-white/10">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 min-w-0">
            <Button
              size="icon"
              variant="ghost"
              onClick={() => setLocation("/dashboard")}
              data-testid="button-back-dashboard"
              className="text-foreground/70"
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <h1 className="text-lg font-bold text-foreground truncate" data-testid="text-zakat-title">
              Zakat Calculator
            </h1>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6 space-y-5">
        <GlassCard className="p-5">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-primary dark:text-purple-300 mt-0.5 shrink-0" />
            <p className="text-sm text-muted-foreground leading-relaxed" data-testid="text-zakat-info">
              Zakat is 2.5% (1/40) of your net eligible wealth, payable when your net wealth meets or exceeds the Nisab threshold.
            </p>
          </div>
        </GlassCard>

        <GlassCard className="p-5">
          <div className="flex items-center gap-2 mb-4">
            <Landmark className="w-5 h-5 text-primary dark:text-purple-300" />
            <h2 className="text-base font-semibold text-foreground" data-testid="text-assets-heading">
              Assets
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ASSET_FIELDS.map((f) => (
              <div key={f.key} className="space-y-1.5">
                <Label htmlFor={`asset-${f.key}`} className="text-sm text-foreground/80">
                  {f.label}
                </Label>
                <Input
                  id={`asset-${f.key}`}
                  type="number"
                  min="0"
                  placeholder={f.placeholder}
                  value={assets[f.key] || ""}
                  onChange={(e) => updateAsset(f.key, e.target.value)}
                  data-testid={`input-asset-${f.key}`}
                />
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="p-5">
          <div className="flex items-center gap-2 mb-4">
            <CreditCard className="w-5 h-5 text-primary dark:text-purple-300" />
            <h2 className="text-base font-semibold text-foreground" data-testid="text-liabilities-heading">
              Liabilities <span style={{ fontFamily: "'Hind Siliguri', sans-serif" }} className="font-bold">(ঋণ)</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {LIABILITY_FIELDS.map((f) => (
              <div key={f.key} className="space-y-1.5">
                <Label htmlFor={`liability-${f.key}`} className="text-sm text-foreground/80">
                  {f.label}
                </Label>
                <Input
                  id={`liability-${f.key}`}
                  type="number"
                  min="0"
                  placeholder={f.placeholder}
                  value={liabilities[f.key] || ""}
                  onChange={(e) => updateLiability(f.key, e.target.value)}
                  data-testid={`input-liability-${f.key}`}
                />
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="p-5">
          <h2 className="text-base font-semibold text-foreground mb-4" data-testid="text-nisab-heading">
            Nisab Threshold
          </h2>
          <div className="flex gap-3 mb-4">
            <Button
              variant={nisabType === "gold" ? "default" : "outline"}
              onClick={() => setNisabType("gold")}
              className="flex-1"
              data-testid="button-nisab-gold"
            >
              Gold Nisab
            </Button>
            <Button
              variant={nisabType === "silver" ? "default" : "outline"}
              onClick={() => setNisabType("silver")}
              className="flex-1"
              data-testid="button-nisab-silver"
            >
              Silver Nisab
            </Button>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="nisab-value" className="text-sm text-foreground/80">
              Nisab Value (in your currency)
            </Label>
            <Input
              id="nisab-value"
              type="number"
              min="0"
              placeholder={nisabType === "gold" ? "e.g. 87.48g x current gold price/g" : "e.g. 612.36g x current silver price/g"}
              value={nisabValue}
              onChange={(e) => {
                setNisabValue(e.target.value);
                setCalculated(false);
              }}
              data-testid="input-nisab-value"
            />
            <p className="text-xs text-muted-foreground">
              {nisabType === "gold"
                ? "Gold Nisab = 87.48g of gold at current market price"
                : "Silver Nisab = 612.36g of silver at current market price"}
            </p>
          </div>
        </GlassCard>

        <Button
          className="w-full gap-2"
          onClick={handleCalculate}
          data-testid="button-calculate-zakat"
        >
          <Calculator className="w-4 h-4" />
          Calculate Zakat
        </Button>

        {calculated && (
          <GlassCard className="p-6 text-center space-y-3" data-testid="section-zakat-result">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Net Wealth</p>
              <p className="text-xl font-bold text-foreground" data-testid="text-net-wealth">
                {netWealth.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
            </div>

            {nisab <= 0 ? (
              <p className="text-sm text-destructive font-medium" data-testid="text-nisab-warning">
                Please enter a valid Nisab value above 0.
              </p>
            ) : netWealth >= nisab ? (
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Zakat Due (2.5%)</p>
                <p className="text-3xl font-bold text-primary dark:text-purple-300" data-testid="text-zakat-due">
                  {zakatDue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
                <p className="text-xs text-muted-foreground">
                  Zakat = 2.5% (1/40) of net eligible wealth
                </p>
              </div>
            ) : (
              <p className="text-base font-medium text-foreground" data-testid="text-no-zakat">
                No Zakat due — your net wealth is below the Nisab threshold.
              </p>
            )}

            <Button
              variant="outline"
              className="gap-2 mt-2"
              onClick={handleSave}
              data-testid="button-save-calculation"
            >
              <Save className="w-4 h-4" />
              Save Calculation
            </Button>
          </GlassCard>
        )}

        {history.length > 0 && (
          <GlassCard className="p-5">
            <div className="flex items-center justify-between gap-4 mb-4">
              <div className="flex items-center gap-2">
                <History className="w-5 h-5 text-primary dark:text-purple-300" />
                <h2 className="text-base font-semibold text-foreground" data-testid="text-history-heading">
                  Saved Calculations
                </h2>
              </div>
              <Button
                size="sm"
                variant="ghost"
                className="text-destructive"
                onClick={handleClearHistory}
                data-testid="button-clear-history"
              >
                Clear All
              </Button>
            </div>
            <div className="space-y-3">
              {history.map((entry) => (
                <div
                  key={entry.id}
                  className="flex items-center justify-between gap-3 p-3 rounded-md bg-white/5 dark:bg-white/5 border border-white/10"
                  data-testid={`row-history-${entry.id}`}
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-foreground truncate" data-testid={`text-history-date-${entry.id}`}>
                      {entry.date}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Net: {entry.netWealth.toLocaleString(undefined, { maximumFractionDigits: 2 })} | Zakat: {entry.zakatDue.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                    </p>
                  </div>
                  <Button
                    size="icon"
                    variant="ghost"
                    className="text-destructive shrink-0"
                    onClick={() => handleDeleteEntry(entry.id)}
                    data-testid={`button-delete-history-${entry.id}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          </GlassCard>
        )}
      </main>
    </div>
  );
}
