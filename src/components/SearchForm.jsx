import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, CalendarDays, MapPinned, PlaneTakeoff } from 'lucide-react';
import { useTravel } from '../context/TravelContext';

const emptyState = {
  origin: '',
  destination: '',
  date: '',
};

function SearchForm({ compact = false, submitLabel = 'Search flights' }) {
  const navigate = useNavigate();
  const { searchParams, setSearchParams } = useTravel();
  const [formValues, setFormValues] = useState(searchParams || emptyState);
  const [error, setError] = useState('');

  // The form fields were mirroring the shared search state between pages.
  useEffect(() => {
    setFormValues(searchParams || emptyState);
  }, [searchParams]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormValues((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!formValues.origin || !formValues.destination || !formValues.date) {
      setError('Origin, destination, and date are required to search flights.');
      return;
    }

    setError('');
    setSearchParams(formValues);
    navigate('/flights');
  };

  return (
    <form onSubmit={handleSubmit} className={`glass-panel ${compact ? 'p-5' : 'p-6 sm:p-8'} shadow-glow`}>
      <div className={`grid gap-4 ${compact ? 'lg:grid-cols-[1fr,1fr,1fr,auto]' : 'lg:grid-cols-[1fr,1fr,1fr,auto]'}`}>
        <label className="space-y-2 text-sm text-slate-300">
          <span className="flex items-center gap-2"><PlaneTakeoff className="h-4 w-4 text-brand-300" /> Origin (IATA)</span>
          <input
            className="input-base"
            type="text"
            name="origin"
            placeholder="DEL"
            maxLength={3}
            value={formValues.origin}
            onChange={handleChange}
          />
        </label>

        <label className="space-y-2 text-sm text-slate-300">
          <span className="flex items-center gap-2"><MapPinned className="h-4 w-4 text-brand-300" /> Destination (IATA)</span>
          <input
            className="input-base"
            type="text"
            name="destination"
            placeholder="DXB"
            maxLength={3}
            value={formValues.destination}
            onChange={handleChange}
          />
        </label>

        <label className="space-y-2 text-sm text-slate-300">
          <span className="flex items-center gap-2"><CalendarDays className="h-4 w-4 text-brand-300" /> Departure date</span>
          <input className="input-base" type="date" name="date" value={formValues.date} onChange={handleChange} />
        </label>

        <button type="submit" className="button-primary mt-auto h-12 gap-2">
          {submitLabel}
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-4 flex flex-col gap-2 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
        <p>Use IATA airport codes for flight routing. Weather is derived from the destination city returned by live flight data.</p>
        {error ? <p className="text-red-300">{error}</p> : null}
      </div>
    </form>
  );
}

export default SearchForm;
