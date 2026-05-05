import { useEffect, useState } from 'react';
import { Cookie, ShieldCheck } from 'lucide-react';

const STORAGE_KEY = 'travelwise-cookie-consent';

function CookieBanner() {
  const [consent, setConsent] = useState(null);

  useEffect(() => {
    const savedConsent = window.localStorage.getItem(STORAGE_KEY);
    if (savedConsent) {
      setConsent(savedConsent);
    }
  }, []);

  const handleConsent = (value) => {
    window.localStorage.setItem(STORAGE_KEY, value);
    setConsent(value);
  };

  if (consent) {
    return null;
  }

  return (
    <div className="fixed inset-x-0 bottom-4 z-50 px-4">
      <div className="shell">
        <div className="glass-panel flex flex-col gap-4 p-5 shadow-glow lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-3">
            <div className="rounded-2xl bg-brand-500/15 p-3 text-brand-300">
              <Cookie className="h-5 w-5" />
            </div>
            <div>
              <p className="font-medium text-white">Cookie consent</p>
              <p className="mt-1 text-sm text-slate-300">
                TravelWise stores only your consent choice and travel search preferences in localStorage to improve your experience.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={() => handleConsent('declined')} className="button-secondary">Decline</button>
            <button type="button" onClick={() => handleConsent('accepted')} className="button-primary gap-2">
              <ShieldCheck className="h-4 w-4" /> Accept cookies
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CookieBanner;
