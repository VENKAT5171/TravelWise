import BookingForm from '../components/BookingForm';
import { useTravel } from '../context/TravelContext';

function PlanPage() {
  const { searchParams } = useTravel();

  return (
    <div className="shell pb-16 pt-10">
      <section className="mb-8 max-w-3xl">
        <p className="text-xs uppercase tracking-[0.25em] text-brand-300">Plan and book</p>
        <h1 className="section-title mt-3">Capture your trip details with explicit consent</h1>
        <p className="mt-4 text-sm leading-6 text-slate-400">
          This frontend-only form validates required fields, checks email formatting, and requires consent before a planning request is saved locally.
        </p>
      </section>

      <BookingForm
        defaultOrigin={searchParams.origin}
        defaultDestination={searchParams.destination}
        defaultDate={searchParams.date}
      />
    </div>
  );
}

export default PlanPage;
