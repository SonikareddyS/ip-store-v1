import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { AuthProvider } from '@/context/AuthContext';
import { ToastProvider } from '@/components/ui/Toast';
import { HomePage } from '@/pages/HomePage';
import { SebiRulePage } from '@/pages/SebiRulePage';
import { ComparePage } from '@/pages/ComparePage';
import { ReliabilityPage } from '@/pages/ReliabilityPage';
import { PricingPage } from '@/pages/PricingPage';
import { BrokersPage } from '@/pages/BrokersPage';
import { BrokerDetailPage } from '@/pages/BrokerDetailPage';
import { SetupGuidesPage } from '@/pages/SetupGuidesPage';
import { HelpPage } from '@/pages/HelpPage';
import { GetIpPage } from '@/pages/GetIpPage';
import { LoginPage } from '@/pages/LoginPage';
import { DashboardPage } from '@/pages/DashboardPage';
import { NotFoundPage } from '@/pages/NotFoundPage';

/**
 * Client-side SPA routes. Parameterised routes are data-driven:
 *   /brokers/:brokerId          broker detail, from the broker catalogue
 *   /setup-guides/:brokerId     that broker's registration steps
 *   /pricing/:term              1 | 3 | 6 | 12 months, shareable
 *   /get-ip/:protocol           ipv4 | ipv6, shareable
 * Unknown params render the 404 route, so no URL dead-ends.
 */
export function App() {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <AuthProvider>
        <ToastProvider>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<HomePage />} />
              <Route path="/sebi-static-ip-rule" element={<SebiRulePage />} />
              <Route path="/compare" element={<ComparePage />} />
              <Route path="/reliability-and-security" element={<ReliabilityPage />} />
              <Route path="/pricing" element={<PricingPage />} />
              <Route path="/pricing/:term" element={<PricingPage />} />
              <Route path="/brokers" element={<BrokersPage />} />
              <Route path="/brokers/:brokerId" element={<BrokerDetailPage />} />
              <Route path="/setup-guides" element={<SetupGuidesPage />} />
              <Route path="/setup-guides/:brokerId" element={<SetupGuidesPage />} />
              <Route path="/help" element={<HelpPage />} />
              <Route path="/get-ip" element={<GetIpPage />} />
              <Route path="/get-ip/:protocol" element={<GetIpPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </ToastProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
