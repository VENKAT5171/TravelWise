import { Trash2, PlaneTakeoff, NotebookPen, CalendarDays } from 'lucide-react';
import { useTravel } from '../context/TravelContext';
import { formatDate } from '../services/formatters';

function TripsPage() {
  const { trips, deleteTrip, clearTrips } = useTravel();

  return (
    <div className="shell pb-16 pt-10">
      <section className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-3xl">
          <p className="text-xs uppercase tracking-[0.25em] text-brand-300">Saved trips</p>
          <h1 className="section-title mt-3">Your planned journeys</h1>
          <p className="mt-4 text-sm leading-6 text-slate-400">
            Initial trips are loaded from a local JSON file, and anything you add later is stored in localStorage on this browser.
          </p>
        </div>
        <button
          type="button"
          onClick={clearTrips}
          disabled={!trips.length}
          className="button-secondary disabled:cursor-not-allowed disabled:opacity-50"
        >
          Clear all trips
        </button>
      </section>

      {!trips.length ? (
        <div className="glass-panel p-6 text-slate-300">No planned trips yet.</div>
      ) : (
        <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {trips.map((trip) => (
            <article key={trip.id} className="glass-panel flex h-full flex-col justify-between p-6 shadow-lg transition duration-300 hover:-translate-y-1 hover:border-brand-400/40 hover:bg-white/10">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.25em] text-brand-300">Planned trip</p>
                    <h2 className="mt-2 font-display text-2xl font-semibold text-white">{trip.from} to {trip.to}</h2>
                  </div>
                  <div className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300">
                    #{trip.id}
                  </div>
                </div>

                <div className="mt-6 space-y-4 rounded-3xl border border-white/10 bg-slate-950/50 p-4 text-sm text-slate-300">
                  <p><PlaneTakeoff className="mr-2 inline h-4 w-4 text-brand-300" /> {trip.from} to {trip.to}</p>
                  <p><CalendarDays className="mr-2 inline h-4 w-4 text-brand-300" /> {formatDate(trip.date)}</p>
                  <p><NotebookPen className="mr-2 inline h-4 w-4 text-brand-300" /> {trip.travelerName}</p>
                  <p className="leading-6 text-slate-400">{trip.notes || 'No notes added.'}</p>
                </div>
              </div>

              <button type="button" onClick={() => deleteTrip(trip.id)} className="button-secondary mt-6 gap-2 self-start text-red-200 hover:border-red-300/40 hover:text-red-100">
                <Trash2 className="h-4 w-4" /> Delete trip
              </button>
            </article>
          ))}
        </section>
      )}
    </div>
  );
}

export default TripsPage;
