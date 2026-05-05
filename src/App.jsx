import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CookieBanner from './components/CookieBanner';
import MobileBottomNav from './components/MobileBottomNav';
import HomePage from './pages/HomePage';
import FlightsPage from './pages/FlightsPage';
import DestinationPage from './pages/DestinationPage';
import PlanPage from './pages/PlanPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TripsPage from './pages/TripsPage';

function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] bg-[radial-gradient(circle_at_top,rgba(17,185,111,0.2),transparent_38%)]" />
      <div className="pointer-events-none absolute right-0 top-40 -z-10 h-72 w-72 rounded-full bg-accent-500/10 blur-3xl" />
      <Navbar />
      <main className="pb-24 md:pb-0">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/flights" element={<FlightsPage />} />
          <Route path="/destination" element={<DestinationPage />} />
          <Route path="/plan" element={<PlanPage />} />
          <Route path="/trips" element={<TripsPage />} />
          <Route path="/privacy" element={<PrivacyPolicyPage />} />
        </Routes>
      </main>
      <Footer />
      <CookieBanner />
      <MobileBottomNav />
    </div>
  );
}

export default App;
