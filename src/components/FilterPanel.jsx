function FilterPanel({ filters, setFilters, airlineOptions }) {
  const handleChange = (event) => {
    const { name, value } = event.target;
    setFilters((current) => ({ ...current, [name]: value }));
  };

  return (
    <aside className="glass-panel h-fit p-5">
      <div className="mb-5">
        <p className="text-xs uppercase tracking-[0.25em] text-brand-300">Refine results</p>
        <h3 className="mt-2 font-display text-2xl font-semibold text-white">Filters</h3>
      </div>

      <div className="space-y-4">
        <label className="block space-y-2 text-sm text-slate-300">
          <span>Airline</span>
          <select className="input-base" name="airline" value={filters.airline} onChange={handleChange}>
            <option value="all">All airlines</option>
            {airlineOptions.map((airline) => (
              <option key={airline} value={airline}>{airline}</option>
            ))}
          </select>
        </label>

        <label className="block space-y-2 text-sm text-slate-300">
          <span>Price range</span>
          <select className="input-base" name="price" value={filters.price} onChange={handleChange}>
            <option value="all">All fares</option>
            <option value="under-250">Under $250</option>
            <option value="250-400">$250 to $400</option>
            <option value="400-plus">$400+</option>
          </select>
        </label>

        <label className="block space-y-2 text-sm text-slate-300">
          <span>Departure time</span>
          <select className="input-base" name="time" value={filters.time} onChange={handleChange}>
            <option value="all">Any time</option>
            <option value="morning">Morning</option>
            <option value="afternoon">Afternoon</option>
            <option value="evening">Evening</option>
          </select>
        </label>

        <label className="block space-y-2 text-sm text-slate-300">
          <span>Sort by</span>
          <select className="input-base" name="sort" value={filters.sort} onChange={handleChange}>
            <option value="soonest">Soonest departure</option>
            <option value="price-low">Lowest mock fare</option>
            <option value="price-high">Highest mock fare</option>
            <option value="airline">Airline name</option>
          </select>
        </label>
      </div>
    </aside>
  );
}

export default FilterPanel;
