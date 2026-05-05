import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BadgeCheck,
  CloudSun,
  Compass,
  LoaderCircle,
  ShieldCheck,
  Sparkles,
  Ticket,
} from 'lucide-react';
import FlightCard from '../components/FlightCard';
import SearchForm from '../components/SearchForm';
import { fetchFlights, LIMITED_FLIGHT_DATA_MESSAGE } from '../services/api';

const featureCards = [
  {
    title: 'Flight-first planning',
    description:
      'Search live Aviationstack flight data by route, compare airline details, and move from discovery to planning in one flow.',
    icon: Ticket,
  },
  {
    title: 'Destination weather context',
    description:
      'Preview current conditions and forecast snapshots from WeatherAPI before choosing the trip that fits your timing.',
    icon: CloudSun,
  },
  {
    title: 'Privacy-aware by default',
    description:
      'Cookie consent, transparent API usage, and minimal client-side data storage keep the experience GDPR-conscious.',
    icon: ShieldCheck,
  },
];

// The component was fetching live flight data, managing loading and error states, and updating the UI accordingly
function HomePage() {
  const [liveFlights, setLiveFlights] = useState([]);
  const [flightsLoading, setFlightsLoading] = useState(true);
  const [flightsError, setFlightsError] = useState('');

  useEffect(() => {
    async function loadLiveFlights() {
      setFlightsLoading(true);
      setFlightsError('');

      try {
        const flightResults = await fetchFlights();
        setLiveFlights((flightResults.data || []).slice(0, 8));

        if (flightResults.limited) {
          setFlightsError(LIMITED_FLIGHT_DATA_MESSAGE);
        }
      } catch (requestError) {
        setFlightsError(requestError.message || 'Unable to load flights right now.');
        setLiveFlights([]);
      } finally {
        setFlightsLoading(false);
      }
    }

    loadLiveFlights();
  }, []);

  return (
    <div className="shell pb-16 pt-10 sm:pt-16">
      <section className="grid gap-10 lg:grid-cols-[1.1fr,0.9fr] lg:items-center">
        <div className="space-y-8 animate-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-400/30 bg-brand-500/10 px-4 py-2 text-sm text-brand-200">
            <Sparkles className="h-4 w-4" /> Travel planning with live route and weather data
          </div>

          <div className="space-y-5">
            <h1 className="font-display text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
              Plan smarter trips with flights, weather, and privacy in one interface.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-slate-300">
              TravelWise combines route-based flight search, destination weather intelligence, and a clean booking workflow so travelers can evaluate options faster and plan with confidence.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <Link to="/flights" className="button-primary gap-2">
              Explore flights
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/plan" className="button-secondary">Open booking form</Link>
          </div>
        </div>

        <div className="animate-float">
          <div className="glass-panel overflow-hidden p-5 shadow-glow sm:p-6">
            <div className="rounded-[1.75rem] border border-white/10 bg-slate-950/70 p-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.25em] text-brand-300">Travel cockpit</p>
                  <h2 className="mt-3 font-display text-2xl font-semibold text-white">From route idea to trip-ready plan</h2>
                </div>
                <div className="rounded-3xl bg-brand-500/15 p-3 text-brand-300">
                  <Compass className="h-6 w-6" />
                </div>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                  <p className="text-sm text-slate-400">Search</p>
                  <p className="mt-2 text-xl font-semibold text-white">Route + date</p>
                  <p className="mt-2 text-sm leading-6 text-slate-400">Start with origin, destination, and departure timing.</p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                  <p className="text-sm text-slate-400">Compare</p>
                  <p className="mt-2 text-xl font-semibold text-white">Flights + filters</p>
                  <p className="mt-2 text-sm leading-6 text-slate-400">Narrow results by airline, mock price, and departure window.</p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/5 p-4 sm:col-span-2">
                  <p className="text-sm text-slate-400">Decide</p>
                  <p className="mt-2 text-xl font-semibold text-white">Weather-backed destination insight</p>
                  <p className="mt-2 text-sm leading-6 text-slate-400">See destination conditions before moving into the consent-based planning form.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-12">
        <SearchForm submitLabel="Search my route" />
      </section>

      <section className="mt-16 space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-brand-300">Live feed</p>
            <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">Live Flights Around the World</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
              Real-time global flight activity from the Aviationstack free plan, shown without route filters to stay compatible with the basic endpoint.
            </p>
          </div>
          <Link to="/flights" className="button-secondary">Open full planner</Link>
        </div>

        {flightsLoading ? (
          <div className="glass-panel flex items-center gap-3 p-6 text-slate-300">
            <LoaderCircle className="h-5 w-5 animate-spin text-brand-300" /> Loading live flights...
          </div>
        ) : null}

        {!flightsLoading && flightsError ? (
          <div className="glass-panel p-6 text-red-200">{flightsError}</div>
        ) : null}

        {!flightsLoading && !flightsError && liveFlights.length === 0 ? (
          <div className="glass-panel p-6 text-slate-300">No flights available</div>
        ) : null}

        {!flightsLoading && liveFlights.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {liveFlights.map((flight, index) => (
              <FlightCard
                key={`${flight.flight?.iata || flight.flight?.number || 'live-flight'}-${flight.departure?.iata || 'dep'}-${flight.arrival?.iata || 'arr'}-${index}`}
                flight={flight}
                variant="compact"
              />
            ))}
          </div>
        ) : null}
      </section>

      <section className="mt-16 grid gap-6 lg:grid-cols-[1fr,320px]">
        <div className="grid gap-6 md:grid-cols-3">
          {featureCards.map((card, index) => {
            const Icon = card.icon;

            return (
              <article
                key={card.title}
                className="glass-panel p-6 opacity-0 animate-fade-up"
                style={{ animationDelay: `${index * 120}ms`, animationFillMode: 'forwards' }}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-500/15 text-brand-300">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-2xl font-semibold text-white">{card.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-400">{card.description}</p>
              </article>
            );
          })}
        </div>

        <aside className="glass-panel p-6">
          <p className="text-xs uppercase tracking-[0.25em] text-brand-300">Why teams like it</p>
          <h2 className="mt-3 font-display text-2xl font-semibold text-white">Clear planning flow</h2>
          <div className="mt-5 space-y-4 text-sm leading-6 text-slate-300">
            <p className="flex gap-3"><BadgeCheck className="mt-1 h-4 w-4 shrink-0 text-brand-300" /> Flight results and weather context appear in a connected experience instead of isolated tools.</p>
            <p className="flex gap-3"><BadgeCheck className="mt-1 h-4 w-4 shrink-0 text-brand-300" /> The landing page points directly into the route search flow, so users can act immediately.</p>
            <p className="flex gap-3"><BadgeCheck className="mt-1 h-4 w-4 shrink-0 text-brand-300" /> Privacy expectations are surfaced early, not buried after the form.</p>
          </div>
          <Link to="/privacy" className="button-secondary mt-6 w-full justify-center">Read privacy policy</Link>
        </aside>
      </section>
    </div>
  );
}

export default HomePage;
