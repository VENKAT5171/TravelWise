import { CloudSun, Droplets, Gauge, LoaderCircle, Sunrise, Wind } from 'lucide-react';
// The component was displaying weather details along with forecast information for a selected destination
function WeatherCard({ weather, forecast, loading, error, cityLabel }) {
  if (loading) {
    return (
      <div className="glass-panel flex items-center gap-3 p-6 text-sm text-slate-300">
        <LoaderCircle className="h-5 w-5 animate-spin text-brand-300" /> Loading destination weather...
      </div>
    );
  }

  if (error) {
    return <div className="glass-panel p-6 text-sm text-red-200">{error}</div>;
  }

  if (!weather) {
    return <div className="glass-panel p-6 text-sm text-slate-300">Select a flight to preview destination weather.</div>;
  }

  const forecastDays = forecast?.forecast?.forecastday || [];
  // The forecast data was being extracted and prepared for rendering multiple days
  return (
    <div className="glass-panel p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-brand-300">Destination weather</p>
          <h3 className="mt-2 font-display text-3xl font-semibold text-white">{cityLabel || weather.location?.name}</h3>
          <p className="mt-1 text-slate-400">{weather.current?.condition?.text}</p>
        </div>
        <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-brand-500/15 text-brand-300">
          <CloudSun className="h-8 w-8" />
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-3xl border border-white/10 bg-slate-950/50 p-4">
          <p className="text-sm text-slate-400">Temperature</p>
          <p className="mt-2 text-3xl font-semibold text-white">{weather.current?.temp_c}C</p>
        </div>
        <div className="rounded-3xl border border-white/10 bg-slate-950/50 p-4">
          <p className="text-sm text-slate-400"><Droplets className="mr-2 inline h-4 w-4 text-brand-300" /> Humidity</p>
          <p className="mt-2 text-3xl font-semibold text-white">{weather.current?.humidity}%</p>
        </div>
        <div className="rounded-3xl border border-white/10 bg-slate-950/50 p-4">
          <p className="text-sm text-slate-400"><Wind className="mr-2 inline h-4 w-4 text-brand-300" /> Wind</p>
          <p className="mt-2 text-3xl font-semibold text-white">{weather.current?.wind_kph} kph</p>
        </div>
        <div className="rounded-3xl border border-white/10 bg-slate-950/50 p-4">
          <p className="text-sm text-slate-400"><Gauge className="mr-2 inline h-4 w-4 text-brand-300" /> Feels like</p>
          <p className="mt-2 text-3xl font-semibold text-white">{weather.current?.feelslike_c}C</p>
        </div>
      </div>

      {forecastDays.length ? (
        <div className="mt-6 grid gap-3 md:grid-cols-3">
          {forecastDays.map((day) => (
            <div key={day.date} className="rounded-3xl border border-white/10 bg-white/5 p-4">
              <p className="text-sm text-slate-400"><Sunrise className="mr-2 inline h-4 w-4 text-brand-300" /> {day.date}</p>
              <p className="mt-2 text-lg font-semibold text-white">{day.day?.condition?.text}</p>
              <p className="mt-2 text-sm text-slate-300">{day.day?.avgtemp_c}C average</p>
              <p className="text-sm text-slate-400">{day.day?.maxwind_kph} kph max wind</p>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export default WeatherCard;
