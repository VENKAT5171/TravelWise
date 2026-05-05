import { Link } from 'react-router-dom';
import { Globe2, Mail, Shield, Sparkles } from 'lucide-react';

function Footer() {
  return (
    <footer className="mt-20 border-t border-white/10 bg-slate-950/70">
      <div className="shell grid gap-10 py-10 md:grid-cols-[1.4fr,1fr,1fr]">
        <div className="space-y-4">
          <div className="flex items-center gap-3 text-white">
            <div className="rounded-2xl bg-white/5 p-3">
              <Sparkles className="h-5 w-5 text-brand-300" />
            </div>
            <div>
              <p className="font-display text-lg font-semibold">TravelWise</p>
              <p className="text-sm text-slate-400">Flight search, weather insight, privacy-first planning.</p>
            </div>
          </div>
          <p className="max-w-md text-sm leading-6 text-slate-400">
            Built as a frontend-only travel planner using Aviationstack and WeatherAPI with minimal data collection and clear consent.
          </p>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-slate-300">Explore</h3>
          <div className="mt-4 flex flex-col gap-3 text-sm text-slate-400">
            <Link to="/flights" className="hover:text-white">Flight Results</Link>
            <Link to="/destination" className="hover:text-white">Destination Weather</Link>
            <Link to="/plan" className="hover:text-white">Booking Form</Link>
            <Link to="/privacy" className="hover:text-white">Privacy Policy</Link>
          </div>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-slate-300">Trust</h3>
          <div className="mt-4 space-y-3 text-sm text-slate-400">
            <p className="flex items-center gap-2"><Shield className="h-4 w-4 text-brand-300" /> Cookie consent stored locally only</p>
            <p className="flex items-center gap-2"><Globe2 className="h-4 w-4 text-brand-300" /> Live flight and weather APIs</p>
            <p className="flex items-center gap-2"><Mail className="h-4 w-4 text-brand-300" /> planning@travelwise.app</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
