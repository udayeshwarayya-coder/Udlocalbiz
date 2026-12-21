/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PortalProvider, usePortal } from './context/PortalContext';
import { AssistantProvider } from './context/AssistantContext';
import { Layout } from './components/Layout';
import { CartDrawer } from './components/CartDrawer';
import { FloatingAssistant } from './components/FloatingAssistant';
import { HomePage } from './pages/HomePage';
import { MarketplacePage } from './pages/MarketplacePage';
import { AssistantPage } from './pages/AssistantPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { LearningPage } from './pages/LearningPage';
import { AboutPage } from './pages/AboutPage';
import { AuthPage } from './pages/AuthPage';
import { SellerPage } from './pages/SellerPage';
import { AdminPage } from './pages/AdminPage';
import { OrdersPage } from './pages/OrdersPage';

function PortalRouter() {
  const { route } = usePortal();

  switch (route) {
    case 'marketplace':
      return <MarketplacePage />;
    case 'assistant':
      return <AssistantPage />;
    case 'analytics':
      return <AnalyticsPage />;
    case 'learning':
      return <LearningPage />;
    case 'about':
      return <AboutPage />;
    case 'auth':
      return <AuthPage />;
    case 'seller':
      return <SellerPage />;
    case 'admin':
      return <AdminPage />;
    case 'orders':
      return <OrdersPage />;
    case 'home':
    default:
      return <HomePage />;
  }
}

export default function App() {
  return (
    <PortalProvider>
      <AssistantProvider>
        <Layout>
          <PortalRouter />
        </Layout>
        <CartDrawer />
        <FloatingAssistant />
      </AssistantProvider>
    </PortalProvider>
  );
}
