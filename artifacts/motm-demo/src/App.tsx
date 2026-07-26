import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Route, Switch, Router as WouterRouter } from 'wouter';
import { FormProvider } from '@/components/forms/FormContext';
import { PopupForm } from '@/components/forms/PopupForm';
import Layout from '@/components/layout/Layout';
import Home from '@/pages/Home';
import ServicesPage from '@/pages/ServicesPage';
import IndustriesPage from '@/pages/IndustriesPage';
import AboutPage from '@/pages/AboutPage';
import InsightsPage from '@/pages/InsightsPage';
import ContactPage from '@/pages/ContactPage';
import { HelmetProvider } from 'react-helmet-async';
import { AnimatePresence } from 'framer-motion';

const queryClient = new QueryClient();

function Router() {
  return (
    <AnimatePresence mode="wait">
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/services" component={ServicesPage} />
        <Route path="/industries" component={IndustriesPage} />
        <Route path="/about" component={AboutPage} />
        <Route path="/insights" component={InsightsPage} />
        <Route path="/contact" component={ContactPage} />
        <Route>
          {/* 404 */}
          <Layout>
            <div className="min-h-screen flex items-center justify-center text-slate-400 bg-[#050B16]">
              <div className="text-center">
                <p className="text-8xl font-space font-bold gradient-text mb-4">404</p>
                <p className="text-xl mb-6">The system cannot find the page specified.</p>
                <a href="/" className="inline-flex items-center justify-center rounded-full font-medium transition-all duration-300 border border-cyan-500/20 bg-cyan-500/10 text-cyan-400 hover:bg-cyan-500/20 hover:border-cyan-500/40 h-11 px-6 text-sm">
                  ← Return to Command Center
                </a>
              </div>
            </div>
          </Layout>
        </Route>
      </Switch>
    </AnimatePresence>
  );
}

function App() {
  return (
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <FormProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
            <PopupForm />
            <Router />
          </WouterRouter>
        </FormProvider>
      </QueryClientProvider>
    </HelmetProvider>
  );
}

export default App;