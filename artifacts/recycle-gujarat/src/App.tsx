import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import { Route, Switch, Router as WouterRouter } from 'wouter';

import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ContactUs } from '@/components/ContactUs';
import { ScrollToTop } from '@/components/ScrollToTop';

import Home from '@/pages/Home';
import WasteGuide from '@/pages/WasteGuide';
import Schemes from '@/pages/Schemes';
import MapPage from '@/pages/Map';
import StartBusiness from '@/pages/StartBusiness';
import Tools from '@/pages/Tools';
import Stories from '@/pages/Stories';

const queryClient = new QueryClient();

function Router() {
  return (
    <div className="flex flex-col min-h-screen">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1 w-full">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/waste-guide" component={WasteGuide} />
          <Route path="/schemes" component={Schemes} />
          <Route path="/map" component={MapPage} />
          <Route path="/start-business" component={StartBusiness} />
          <Route path="/tools" component={Tools} />
          <Route path="/stories" component={Stories} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <ContactUs />
      <Footer />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
