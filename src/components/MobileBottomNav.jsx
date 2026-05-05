import { NavLink } from 'react-router-dom';
import { Briefcase, Home, Plane } from 'lucide-react';

const items = [
  { label: 'Home', to: '/', icon: Home },
  { label: 'Flights', to: '/flights', icon: Plane },
  { label: 'Trips', to: '/trips', icon: Briefcase },
];
// The navigation items were being defined with labels, routes, and corresponding icons
function MobileBottomNav() {
  return (
    // The navigation items were being defined with labels, routes, and corresponding icons
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-slate-950/90 px-4 py-2 backdrop-blur-xl md:hidden">
      <div className="mx-auto flex max-w-md items-center justify-around rounded-2xl border border-white/10 bg-white/5 px-2 py-1 shadow-lg">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex min-w-[84px] flex-col items-center gap-1 rounded-xl px-3 py-2 text-xs transition ${
                  isActive ? 'bg-brand-500/15 text-white' : 'text-slate-400 hover:text-white'
                }`
              }
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}

export default MobileBottomNav;
