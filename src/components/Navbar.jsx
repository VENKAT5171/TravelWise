import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Compass, MoreVertical, ShieldCheck, X } from 'lucide-react';

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Flights', to: '/flights' },
  { label: 'Destination', to: '/destination' },
  { label: 'Plan Trip', to: '/plan' },
  { label: 'My Trips', to: '/trips' },
  { label: 'Privacy Policy', to: '/privacy' },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    function handlePointerDown(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpen(false);
      }
    }

    function handleEscape(event) {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    }

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
      <div className="shell flex items-center justify-between gap-3 py-3 sm:py-4">
        <Link to="/" className="min-w-0 flex items-center gap-3 text-white">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-brand-500/15 text-brand-300 shadow-glow sm:h-11 sm:w-11">
            <Compass className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <p className="truncate font-display text-base font-semibold tracking-tight sm:text-lg">TravelWise</p>
            <p className="truncate text-[11px] text-slate-400 sm:text-xs">Smart Travel Planner</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-2 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm transition ${
                  isActive ? 'bg-white/10 text-white' : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div ref={menuRef} className="relative md:hidden">
          <button
            type="button"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={open}
            onClick={() => setOpen((current) => !current)}
            className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-slate-100 shadow-lg transition hover:bg-white/10"
          >
            {open ? <X className="h-5 w-5" /> : <MoreVertical className="h-5 w-5" />}
          </button>

          <div
            className={`absolute right-0 mt-2 w-64 origin-top-right rounded-2xl border border-white/10 bg-slate-950/95 p-2 shadow-lg backdrop-blur-xl transition-all duration-200 ${
              open
                ? 'pointer-events-auto translate-y-0 opacity-100'
                : 'pointer-events-none -translate-y-2 opacity-0'
            }`}
          >
            <div className="mb-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-400">
              Navigate TravelWise
            </div>
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-3 text-sm transition ${
                      isActive ? 'bg-brand-500/15 text-white' : 'text-slate-300 hover:bg-white/5 hover:text-white'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
