import { ArrowRight, Clock3, Plane, PlaneLanding, PlaneTakeoff, Wallet } from 'lucide-react';
import { formatDateTime, getMockPrice } from '../services/formatters';

function FlightCard({ flight, onSelect, variant = 'detailed' }) {
  const price = getMockPrice(flight);
  const airlineName = flight.airline?.name || 'Airline unavailable';
  const flightNumber = flight.flight?.iata || flight.flight?.number || 'TBA';
  const departureCode = flight.departure?.iata || '---';
  const arrivalCode = flight.arrival?.iata || '---';
  const flightStatus = flight.flight_status || 'Scheduled';

  if (variant === 'compact') {
    return (
      <article className="glass-panel h-full p-5 shadow-lg transition duration-300 hover:-translate-y-1 hover:border-brand-400/40 hover:bg-white/10">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-brand-300">{airlineName}</p>
            <h3 className="mt-2 font-display text-xl font-semibold text-white">{flightNumber}</h3>
          </div>
          <div className="rounded-full border border-accent-500/30 bg-accent-500/10 px-3 py-1 text-xs font-medium text-accent-500">
            {flightStatus}
          </div>
        </div>

        <div className="mt-5 grid gap-3 rounded-3xl border border-white/10 bg-slate-950/50 p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Departure</p>
            <p className="flex items-center gap-2 text-lg font-semibold text-white">
              <PlaneTakeoff className="h-4 w-4 text-brand-300" /> {departureCode}
            </p>
          </div>
          <div className="flex items-center justify-center text-slate-500">
            <Plane className="h-4 w-4" />
          </div>
          <div className="flex items-center justify-between">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Arrival</p>
            <p className="flex items-center gap-2 text-lg font-semibold text-white">
              <PlaneLanding className="h-4 w-4 text-brand-300" /> {arrivalCode}
            </p>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="glass-panel flex h-full flex-col justify-between p-6 transition duration-300 hover:-translate-y-1 hover:border-brand-400/40 hover:bg-white/10">
      <div className="space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-brand-300">{airlineName}</p>
            <h3 className="mt-2 font-display text-2xl font-semibold text-white">{flightNumber}</h3>
          </div>
          <div className="rounded-full border border-accent-500/30 bg-accent-500/10 px-3 py-1 text-sm text-accent-500">
            {flightStatus}
          </div>
        </div>

        <div className="grid gap-4 rounded-3xl border border-white/10 bg-slate-950/50 p-4 md:grid-cols-[1fr,auto,1fr]">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Departure</p>
            <p className="mt-2 flex items-center gap-2 text-xl font-semibold text-white"><PlaneTakeoff className="h-4 w-4 text-brand-300" /> {departureCode}</p>
            <p className="mt-1 text-sm text-slate-300">{flight.departure?.airport || 'Airport unavailable'}</p>
            <p className="mt-1 text-sm text-slate-400">{formatDateTime(flight.departure?.scheduled)}</p>
          </div>

          <div className="flex items-center justify-center text-slate-500">
            <Plane className="h-5 w-5" />
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Arrival</p>
            <p className="mt-2 flex items-center gap-2 text-xl font-semibold text-white"><PlaneLanding className="h-4 w-4 text-brand-300" /> {arrivalCode}</p>
            <p className="mt-1 text-sm text-slate-300">{flight.arrival?.airport || 'Airport unavailable'}</p>
            <p className="mt-1 text-sm text-slate-400">{formatDateTime(flight.arrival?.scheduled)}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 text-sm text-slate-300">
          <div className="rounded-full border border-white/10 px-3 py-2">
            <Clock3 className="mr-2 inline h-4 w-4 text-brand-300" /> {flight.departure?.terminal || 'Terminal TBA'}
          </div>
          <div className="rounded-full border border-white/10 px-3 py-2">
            <Wallet className="mr-2 inline h-4 w-4 text-brand-300" /> ${price} mock fare
          </div>
        </div>
      </div>

      <button type="button" onClick={() => onSelect(flight)} className="button-secondary mt-6 gap-2 self-start">
        View destination details
        <ArrowRight className="h-4 w-4" />
      </button>
    </article>
  );
}

export default FlightCard;
