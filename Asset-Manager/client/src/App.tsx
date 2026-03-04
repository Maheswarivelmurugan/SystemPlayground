import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Provider as ReduxProvider } from 'react-redux';
import { store } from '@/shared/store';
import { Navigation } from "@/components/Navigation";

import Dashboard from "@/pages/dashboard";
import PerformanceDemo from "@/pages/performance";
import ArchitectureComparison from "@/pages/architecture";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/performance" component={PerformanceDemo} />
      <Route path="/architecture" component={ArchitectureComparison} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ReduxProvider store={store}>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <div className="pb-24"> 
            <Router />
          </div>
          <Navigation />
          <Toaster />
        </TooltipProvider>
      </QueryClientProvider>
    </ReduxProvider>
  );
}

export default App;
