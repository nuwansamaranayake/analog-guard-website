import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Team from "@/pages/Team";
import Contact from "@/pages/Contact";
import Solutions from "@/pages/Solutions";
import UseCases from "@/pages/UseCases";
import News from "@/pages/News";
import HowItWorks from "@/pages/HowItWorks";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/company/team" component={Team} />
      <Route path="/contact" component={Contact} />
      <Route path="/solutions" component={Solutions} />
      <Route path="/use-cases" component={UseCases} />
      <Route path="/news" component={News} />
      <Route path="/how-it-works" component={HowItWorks} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
