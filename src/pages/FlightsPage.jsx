import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, LoaderCircle, PlaneTakeoff } from 'lucide-react';
import SearchForm from '../components/SearchForm';
import FilterPanel from '../components/FilterPanel';
import FlightCard from '../components/FlightCard';
import WeatherCard from '../components/WeatherCard';
import { useTravel } from '../context/TravelContext';
import {
  fetchAirlines,
  fetchFlights,
  fetchWeather,
  fetchWeatherForecast,
  filterFlightsBySearch,
  LIMITED_FLIGHT_DATA_MESSAGE,
} from '../services/api';
import { getMockPrice, getTimeBucket } from '../services/formatters';

const defaultFilters = {
  airline: 'all',
  price: 'all',
  time: 'all',
  sort: 'soonest',
};

function FlightsPage() {
  const navigate = useNavigate();
  const { searchParams, setSelectedDestination, setSelectedFlight } = useTravel();
  const [flights, setFlights] = useState([]);
  const [airlines, setAirlines] = useState([]);
  const [filters, setFilters] = useState(defaultFilters);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [weatherLoading, setWeatherLoading] = useState(false);
  const [weatherError, setWeatherError] = useState('');
  const [previewCity, setPreviewCity] = useState('');

  useEffect(() => {
    async function loadFlights() {
      if (!searchParams.origin || !searchParams.destination || !searchParams.date) {
        return;
      }

      setLoading(true);
      setError('');

      try {
        const [flightResults, airlineResults] = await Promise.all([fetchFlights(), fetchAirlines()]);

        setFlights(flightResults.data);
        setAirlines(airlineResults.data);

        if (flightResults.limited || airlineResults.limited) {
          setError(LIMITED_FLIGHT_DATA_MESSAGE);
        }

        const searchMatches = filterFlightsBySearch(flightResults.data, searchParams);
        const initialFlight = searchMatches[0] || flightResults.data[0] || null;
        const initialCity = initialFlight?.arrival?.city || initialFlight?.arrival?.airport || '';

        // The first matching result was priming the destination preview and shared context.
        if (initialFlight && initialCity) {
          setPreviewCity(initialCity);
          setSelectedDestination(initialCity);
          setSelectedFlight(initialFlight);
        }
      } catch (requestError) {
        setError(requestError.message || 'Unable to load flights right now.');
      } finally {
        setLoading(false);
      }
    }

    loadFlights();
  }, [searchParams, setSelectedDestination, setSelectedFlight]);

  useEffect(() => {
    async function loadWeather() {
      if (!previewCity) {
        return;
      }

      setWeatherLoading(true);
      setWeatherError('');

      try {
        const [currentWeather, forecastWeather] = await Promise.all([
          fetchWeather(previewCity),
          fetchWeatherForecast(previewCity),
        ]);
        setWeather(currentWeather);
        setForecast(forecastWeather);
      } catch (requestError) {
        setWeatherError(requestError.message || 'Unable to load destination weather.');
      } finally {
        setWeatherLoading(false);
      }
    }

    loadWeather();
  }, [previewCity]);

  const airlineOptions = useMemo(() => {
    const namesFromApi = airlines.map((airline) => airline.airline_name).filter(Boolean);
    const namesFromFlights = flights.map((flight) => flight.airline?.name).filter(Boolean);
    return [...new Set([...namesFromApi, ...namesFromFlights])].sort();
  }, [airlines, flights]);

  const routeMatchedFlights = useMemo(() => filterFlightsBySearch(flights, searchParams), [flights, searchParams]);

  const filteredFlights = useMemo(() => {
    const filtered = routeMatchedFlights.filter((flight) => {
      const mockPrice = getMockPrice(flight);
      const timeBucket = getTimeBucket(flight);
      const airlineName = flight.airline?.name || '';

      if (filters.airline !== 'all' && airlineName !== filters.airline) {
        return false;
      }

      if (filters.time !== 'all' && timeBucket !== filters.time) {
        return false;
      }

      if (filters.price === 'under-250' && mockPrice >= 250) {
        return false;
      }

      if (filters.price === '250-400' && (mockPrice < 250 || mockPrice > 400)) {
        return false;
      }

      if (filters.price === '400-plus' && mockPrice < 400) {
        return false;
      }

      return true;
    });

    return filtered.sort((first, second) => {
      if (filters.sort === 'price-low') {
        return getMockPrice(first) - getMockPrice(second);
      }

      if (filters.sort === 'price-high') {
        return getMockPrice(second) - getMockPrice(first);
      }

      if (filters.sort === 'airline') {
        return (first.airline?.name || '').localeCompare(second.airline?.name || '');
      }

      return new Date(first.departure?.scheduled || 0) - new Date(second.departure?.scheduled || 0);
    });
  }, [filters, routeMatchedFlights]);

  const handleFlightSelect = (flight) => {
    const nextDestination = flight.arrival?.city || flight.arrival?.airport || '';
    // The chosen flight was updating shared state before the route changed pages.
    setSelectedFlight(flight);
    setSelectedDestination(nextDestination);
    setPreviewCity(nextDestination);
    navigate('/destination');
  };

  return (
    <div className="shell pb-16 pt-10">
      <section className="mb-8 space-y-4">
        <p className="text-xs uppercase tracking-[0.25em] text-brand-300">Flight planner</p>
        <h1 className="section-title">Compare live route options and destination weather</h1>
        <p className="max-w-3xl text-sm leading-6 text-slate-400">
          Flight data is fetched from Aviationstack's free-tier-safe basic endpoints, then narrowed client-side by route and date before your airline and price filters are applied.
        </p>
      </section>

      <SearchForm compact submitLabel="Refresh search" />

      {!searchParams.origin || !searchParams.destination || !searchParams.date ? (
        <div className="glass-panel mt-8 flex items-center gap-3 p-6 text-slate-300">
          <PlaneTakeoff className="h-5 w-5 text-brand-300" /> Start by entering origin, destination, and date above.
        </div>
      ) : null}

      {error ? (
        <div className="glass-panel mt-8 flex items-center gap-3 p-6 text-red-200">
          <AlertCircle className="h-5 w-5" /> {error}
        </div>
      ) : null}

      <section className="mt-8 grid gap-6 xl:grid-cols-[300px,1fr]">
        <FilterPanel filters={filters} setFilters={setFilters} airlineOptions={airlineOptions} />

        <div className="space-y-6">
          <WeatherCard
            weather={weather}
            forecast={forecast}
            loading={weatherLoading}
            error={weatherError}
            cityLabel={previewCity}
          />

          {loading ? (
            <div className="glass-panel flex items-center gap-3 p-6 text-slate-300">
              <LoaderCircle className="h-5 w-5 animate-spin text-brand-300" /> Loading live flight results...
            </div>
          ) : null}

          {!loading && filteredFlights.length === 0 && searchParams.origin ? (
            <div className="glass-panel p-6 text-slate-300">
              No flights in the current Aviationstack feed matched your route, date, or active filters. {error === LIMITED_FLIGHT_DATA_MESSAGE ? 'Free-tier restrictions may limit the available results.' : ''}
            </div>
          ) : null}

          <div className="grid gap-6 lg:grid-cols-2">
            {filteredFlights.map((flight, index) => (
              <FlightCard
                key={`${flight.flight?.iata || flight.flight?.number || 'flight'}-${flight.departure?.scheduled || 'unscheduled'}-${index}`}
                flight={flight}
                onSelect={handleFlightSelect}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default FlightsPage;
