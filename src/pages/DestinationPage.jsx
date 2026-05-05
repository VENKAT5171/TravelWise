import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarRange, CloudSun, PlaneLanding, Route, ShieldCheck } from 'lucide-react';
import WeatherCard from '../components/WeatherCard';
import { useTravel } from '../context/TravelContext';
import { formatDate } from '../services/formatters';
import { fetchWeather, fetchWeatherForecast } from '../services/api';

function DestinationPage() {
  const { selectedDestination, selectedFlight, searchParams } = useTravel();
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // The destination view was loading weather only after a city had been selected.
  useEffect(() => {
    async function loadWeather() {
      if (!selectedDestination) {
        return;
      }

      setLoading(true);
      setError('');

      try {
        const [currentWeather, forecastWeather] = await Promise.all([
          fetchWeather(selectedDestination),
          fetchWeatherForecast(selectedDestination),
        ]);
        setWeather(currentWeather);
        setForecast(forecastWeather);
      } catch (requestError) {
        setError(requestError.message || 'Unable to load destination weather.');
      } finally {
        setLoading(false);
      }
    }

    loadWeather();
  }, [selectedDestination]);

  return (
    <div className="shell pb-16 pt-10">
      <section className="grid gap-6 lg:grid-cols-[1.05fr,0.95fr]">
        <div className="glass-panel p-8">
          <p className="text-xs uppercase tracking-[0.25em] text-brand-300">Destination view</p>
          <h1 className="mt-3 font-display text-4xl font-semibold text-white">{selectedDestination || 'Choose a flight to unlock destination insight'}</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">
            Weather conditions are loaded from WeatherAPI using the destination city returned by the selected flight result.
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-slate-950/50 p-5">
              <p className="text-sm text-slate-400"><Route className="mr-2 inline h-4 w-4 text-brand-300" /> Route</p>
              <p className="mt-2 text-xl font-semibold text-white">
                {searchParams.origin || '---'} to {searchParams.destination || '---'}
              </p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-slate-950/50 p-5">
              <p className="text-sm text-slate-400"><CalendarRange className="mr-2 inline h-4 w-4 text-brand-300" /> Travel date</p>
              <p className="mt-2 text-xl font-semibold text-white">{formatDate(searchParams.date)}</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-slate-950/50 p-5">
              <p className="text-sm text-slate-400"><PlaneLanding className="mr-2 inline h-4 w-4 text-brand-300" /> Arrival airport</p>
              <p className="mt-2 text-xl font-semibold text-white">{selectedFlight?.arrival?.airport || 'Waiting for selection'}</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-slate-950/50 p-5">
              <p className="text-sm text-slate-400"><ShieldCheck className="mr-2 inline h-4 w-4 text-brand-300" /> Privacy</p>
              <p className="mt-2 text-xl font-semibold text-white">Minimal data only</p>
            </div>
          </div>
        </div>

        <div className="glass-panel p-8">
          <div className="flex items-center gap-3 text-brand-300">
            <CloudSun className="h-5 w-5" />
            <p className="text-sm uppercase tracking-[0.25em]">Travel summary</p>
          </div>
          <div className="mt-5 space-y-4 text-sm leading-6 text-slate-300">
            <p>
              {selectedDestination
                ? `Expect live weather guidance for ${selectedDestination}, including current temperature, condition, humidity, wind, and a short forecast.`
                : 'Once a destination is selected, TravelWise will show a weather snapshot here.'}
            </p>
            <p>
              Use this view to decide whether to continue to the booking form, especially if climate or arrival timing affects your plans.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/plan" className="button-primary">Continue to planning</Link>
            <Link to="/flights" className="button-secondary">Back to flights</Link>
          </div>
        </div>
      </section>

      <section className="mt-8">
        <WeatherCard weather={weather} forecast={forecast} loading={loading} error={error} cityLabel={selectedDestination} />
      </section>
    </div>
  );
}

export default DestinationPage;
