function PrivacyPolicyPage() {
  return (
    <div className="shell pb-16 pt-10">
      <section className="max-w-4xl">
        <p className="text-xs uppercase tracking-[0.25em] text-brand-300">Privacy policy</p>
        <h1 className="section-title mt-3">GDPR-friendly privacy notice</h1>
        <p className="mt-4 text-sm leading-6 text-slate-400">
          TravelWise is a frontend-only application designed around minimal data collection, transparent API usage, and user consent.
        </p>
      </section>

      <section className="mt-8 grid gap-6">
        <article className="glass-panel p-6">
          <h2 className="font-display text-2xl font-semibold text-white">What data is collected</h2>
          <p className="mt-3 text-sm leading-6 text-slate-300">
            TravelWise stores your cookie consent choice and the latest route search fields in localStorage. When you use the planning form, the values stay in browser memory only and are not sent to a backend.
          </p>
        </article>

        <article className="glass-panel p-6">
          <h2 className="font-display text-2xl font-semibold text-white">How APIs are used</h2>
          <p className="mt-3 text-sm leading-6 text-slate-300">
            Flight search requests are sent directly from your browser to Aviationstack using the documented <code className="rounded bg-white/10 px-2 py-1">access_key</code> query parameter. Weather requests are sent directly to WeatherAPI using the documented <code className="rounded bg-white/10 px-2 py-1">key</code> query parameter. These providers may process the destination query needed to return live data.
          </p>
        </article>

        <article className="glass-panel p-6">
          <h2 className="font-display text-2xl font-semibold text-white">Legal basis and consent</h2>
          <p className="mt-3 text-sm leading-6 text-slate-300">
            Consent is requested for cookie preferences and again in the booking form before a user can submit planning details. Only the minimum fields needed for a travel planning request are presented.
          </p>
        </article>

        <article className="glass-panel p-6">
          <h2 className="font-display text-2xl font-semibold text-white">Your controls</h2>
          <p className="mt-3 text-sm leading-6 text-slate-300">
            You can clear localStorage in your browser at any time to remove saved consent and search preferences. Because there is no backend or database in this project, TravelWise does not maintain server-side personal records.
          </p>
        </article>
      </section>
    </div>
  );
}

export default PrivacyPolicyPage;
