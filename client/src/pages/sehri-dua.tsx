import { useLocation } from "wouter";
import { GlassCard } from "@/components/glass-card";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function SehriDua() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-slate-100 to-indigo-50 dark:from-[hsl(271,60%,6%)] dark:via-[hsl(280,50%,10%)] dark:to-[hsl(260,40%,8%)]">
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/60 dark:bg-black/40 border-b border-white/20 dark:border-white/10">
        <div className="max-w-xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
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
            <h1 className="text-lg font-bold text-foreground truncate" data-testid="text-sehri-dua-title">
              Sehri Niyat
            </h1>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="max-w-xl mx-auto px-4 py-8 space-y-6">
        <GlassCard className="p-6 sm:p-8 text-center space-y-6">
          <h2 className="text-xl font-semibold text-primary dark:text-purple-300" data-testid="text-sehri-niyat-heading">
            সেহরির নিয়ত
          </h2>

          <p
            className="text-2xl sm:text-3xl leading-relaxed text-foreground"
            dir="rtl"
            lang="ar"
            style={{ fontFamily: "'Amiri', 'Noto Naskh Arabic', serif", lineHeight: "2.2" }}
            data-testid="text-sehri-arabic"
          >
            نَوَيْتُ اَنْ اُصُوْمَ غَدًا مِّنْ شَهْرِ رَمْضَانَ الْمُبَارَكِ فَرْضَا لَكَ يَا اللهُ فَتَقَبَّل مِنِّى اِنَّكَ اَنْتَ السَّمِيْعُ الْعَلِيْم
          </p>

          <div className="border-t border-white/20 dark:border-white/10 pt-5">
            <p className="text-sm font-semibold text-primary dark:text-purple-300 mb-2">অর্থ</p>
            <p
              className="text-base leading-relaxed text-foreground/90"
              style={{ fontFamily: "'Hind Siliguri', sans-serif" }}
              data-testid="text-sehri-bangla"
            >
              হে আল্লাহ! আমি আগামীকাল পবিত্র রমজানের তোমার পক্ষ থেকে নির্ধারিত ফরজ রোজা রাখার ইচ্ছা পোষণ (নিয়ত) করলাম। অতএব তুমি আমার পক্ষ থেকে (আমার রোজা তথা পানাহার থেকে বিরত থাকাকে) কবুল কর, নিশ্চয়ই তুমি সর্বশ্রোতা ও সর্বজ্ঞানী।
            </p>
          </div>
        </GlassCard>

        <p
          className="text-center text-sm text-muted-foreground leading-relaxed px-4"
          style={{ fontFamily: "'Hind Siliguri', sans-serif" }}
          data-testid="text-quran-verse"
        >
          "শীঘ্রই তোমার রব তোমাকে এত দিবেন, যে তুমি খুশি হয়ে যাবে।"
          <br />
          <span className="text-xs">(সূরা আদ দুহা:৫)</span>
        </p>
      </main>
    </div>
  );
}
