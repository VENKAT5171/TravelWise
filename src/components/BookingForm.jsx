import { useEffect, useMemo, useState } from 'react';
import { CalendarCheck2, LockKeyhole, Mail, MapPinned, NotebookPen, Send, UserRound } from 'lucide-react';
import { useTravel } from '../context/TravelContext';

function BookingForm({ defaultOrigin = '', defaultDestination = '', defaultDate = '' }) {
  const { addTrip } = useTravel();
  const [formValues, setFormValues] = useState({
    name: '',
    email: '',
    origin: defaultOrigin,
    destination: defaultDestination,
    date: defaultDate,
    notes: '',
    consent: false,
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // The booking form was filling empty fields from the latest selected route.
  useEffect(() => {
    setFormValues((current) => ({
      ...current,
      origin: current.origin || defaultOrigin,
      destination: current.destination || defaultDestination,
      date: current.date || defaultDate,
    }));
  }, [defaultDate, defaultDestination, defaultOrigin]);

  const destinationHint = useMemo(() => defaultDestination || 'Destination code will appear here after you choose a flight.', [defaultDestination]);
  const originHint = useMemo(() => defaultOrigin || 'Origin code from your flight search.', [defaultOrigin]);

  const handleChange = (event) => {
    const { name, type, checked, value } = event.target;
    setSubmitted(false);
    setFormValues((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const validate = () => {
    const nextErrors = {};

    if (!formValues.name.trim()) nextErrors.name = 'Name is required.';
    if (!formValues.email.trim()) nextErrors.email = 'Email is required.';
    if (formValues.email && !/^\S+@\S+\.\S+$/.test(formValues.email)) nextErrors.email = 'Enter a valid email address.';
    if (!formValues.origin.trim()) nextErrors.origin = 'Origin is required.';
    if (!formValues.destination.trim()) nextErrors.destination = 'Destination is required.';
    if (!formValues.date) nextErrors.date = 'Travel date is required.';
    if (!formValues.consent) nextErrors.consent = 'You must consent before submitting.';

    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(false);
      return;
    }

    // The submitted plan was being saved locally instead of being sent to a backend.
    addTrip({
      id: Date.now(),
      from: formValues.origin.trim().toUpperCase(),
      to: formValues.destination.trim().toUpperCase(),
      date: formValues.date,
      travelerName: formValues.name.trim(),
      notes: formValues.notes.trim(),
    });

    setSubmitted(true);
    setFormValues((current) => ({
      ...current,
      name: '',
      email: '',
      notes: '',
      consent: false,
    }));
  };

  return (
    <div className="glass-panel p-6 sm:p-8">
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-brand-300">Plan your trip</p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-white">Booking request</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
            Minimal data collection only. We keep your planning details in the browser session and save planned trips in localStorage on this device.
          </p>
        </div>
        <div className="rounded-3xl bg-brand-500/15 p-3 text-brand-300">
          <LockKeyhole className="h-6 w-6" />
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
        <label className="space-y-2 text-sm text-slate-300">
          <span><UserRound className="mr-2 inline h-4 w-4 text-brand-300" /> Name</span>
          <input className="input-base" name="name" value={formValues.name} onChange={handleChange} placeholder="Alex Morgan" />
          {errors.name ? <span className="text-xs text-red-300">{errors.name}</span> : null}
        </label>

        <label className="space-y-2 text-sm text-slate-300">
          <span><Mail className="mr-2 inline h-4 w-4 text-brand-300" /> Email</span>
          <input className="input-base" name="email" type="email" value={formValues.email} onChange={handleChange} placeholder="alex@example.com" />
          {errors.email ? <span className="text-xs text-red-300">{errors.email}</span> : null}
        </label>

        <label className="space-y-2 text-sm text-slate-300">
          <span><MapPinned className="mr-2 inline h-4 w-4 text-brand-300" /> Origin (IATA)</span>
          <input className="input-base" name="origin" value={formValues.origin} onChange={handleChange} placeholder={originHint} maxLength={3} />
          {errors.origin ? <span className="text-xs text-red-300">{errors.origin}</span> : null}
        </label>

        <label className="space-y-2 text-sm text-slate-300">
          <span><MapPinned className="mr-2 inline h-4 w-4 text-brand-300" /> Destination (IATA)</span>
          <input className="input-base" name="destination" value={formValues.destination} onChange={handleChange} placeholder={destinationHint} maxLength={3} />
          {errors.destination ? <span className="text-xs text-red-300">{errors.destination}</span> : null}
        </label>

        <label className="space-y-2 text-sm text-slate-300 md:col-span-2">
          <span><CalendarCheck2 className="mr-2 inline h-4 w-4 text-brand-300" /> Date</span>
          <input className="input-base" name="date" type="date" value={formValues.date} onChange={handleChange} />
          {errors.date ? <span className="text-xs text-red-300">{errors.date}</span> : null}
        </label>

        <label className="space-y-2 text-sm text-slate-300 md:col-span-2">
          <span><NotebookPen className="mr-2 inline h-4 w-4 text-brand-300" /> Notes</span>
          <textarea
            className="min-h-32 w-full rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-400 focus:border-brand-400 focus:ring-2 focus:ring-brand-400/30"
            name="notes"
            value={formValues.notes}
            onChange={handleChange}
            placeholder="Seat preference, budget, weather goals, or mobility requirements."
          />
        </label>

        <label className="md:col-span-2 flex items-start gap-3 rounded-3xl border border-white/10 bg-slate-950/50 p-4 text-sm text-slate-300">
          <input type="checkbox" name="consent" checked={formValues.consent} onChange={handleChange} className="mt-1 h-4 w-4 rounded border-white/20 bg-slate-900 text-brand-400 focus:ring-brand-400" />
          <span>
            I consent to TravelWise using the form details above only to prepare my travel plan request and understand that trips are stored locally in this browser.
            {errors.consent ? <span className="mt-2 block text-xs text-red-300">{errors.consent}</span> : null}
          </span>
        </label>

        <div className="md:col-span-2 flex flex-wrap items-center gap-4">
          <button type="submit" className="button-primary gap-2">
            Submit planning request
            <Send className="h-4 w-4" />
          </button>
          {submitted ? <p className="text-sm text-brand-200">Trip saved locally. You can review it on the Trips page.</p> : null}
        </div>
      </form>
    </div>
  );
}

export default BookingForm;
