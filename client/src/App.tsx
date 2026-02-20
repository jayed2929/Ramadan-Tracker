import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/lib/theme-context";
import FormPage from "@/pages/form-page";
import MainPage from "@/pages/main-page";
import ZakatCalculator from "@/pages/zakat-calculator";
import SehriDua from "@/pages/sehri-dua";
import IftarDua from "@/pages/iftar-dua";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={FormPage} />
      <Route path="/dashboard" component={MainPage} />
      <Route path="/zakat" component={ZakatCalculator} />
      <Route path="/sehri-dua" component={SehriDua} />
      <Route path="/iftar-dua" component={IftarDua} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ThemeProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Router />
          <div
            className="fixed bottom-4 right-3 text-xs text-muted-foreground/60 select-none pointer-events-none z-50"
            style={{ fontFamily: "'Exo 2', sans-serif" }}
            data-testid="text-watermark"
          >
            Creation Of JAYED
          </div>
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export default App;
