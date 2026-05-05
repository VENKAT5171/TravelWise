import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import tripsData from '../data/trips.json';

const SEARCH_STORAGE_KEY = 'travelwise-search-state';
const TRIPS_STORAGE_KEY = 'trips';

const defaultSearch = {
  origin: '',
  destination: '',
  date: '',
};

const TravelContext = createContext(null);

function readStoredSearch() {
  try {
    // The provider was restoring the last searched route from local storage.
    const raw = window.localStorage.getItem(SEARCH_STORAGE_KEY);
    return raw ? { ...defaultSearch, ...JSON.parse(raw) } : defaultSearch;
  } catch {
    return defaultSearch;
  }
}

function readStoredTrips() {
  try {
    const raw = window.localStorage.getItem(TRIPS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : tripsData;
  } catch {
    return tripsData;
  }
}

export function TravelProvider({ children }) {
  const [searchParams, setSearchParamsState] = useState(readStoredSearch);
  const [selectedDestination, setSelectedDestination] = useState(searchParams.destination || '');
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [trips, setTrips] = useState(readStoredTrips);

  // The selected destination was staying aligned with the latest route search.
  useEffect(() => {
    setSelectedDestination(searchParams.destination || '');
  }, [searchParams.destination]);

  // The current search state was being persisted for refresh-safe navigation.
  useEffect(() => {
    window.localStorage.setItem(SEARCH_STORAGE_KEY, JSON.stringify(searchParams));
  }, [searchParams]);

  useEffect(() => {
    window.localStorage.setItem(TRIPS_STORAGE_KEY, JSON.stringify(trips));
  }, [trips]);

  const setSearchParams = (nextParams) => {
    const normalized = { ...defaultSearch, ...nextParams };
    setSearchParamsState(normalized);
  };

  const addTrip = (trip) => {
    setTrips((current) => [...current, trip]);
  };

  const deleteTrip = (tripId) => {
    setTrips((current) => current.filter((trip) => trip.id !== tripId));
  };

  const clearTrips = () => {
    setTrips([]);
  };

  const value = useMemo(
    () => ({
      searchParams,
      setSearchParams,
      selectedDestination,
      setSelectedDestination,
      selectedFlight,
      setSelectedFlight,
      trips,
      addTrip,
      deleteTrip,
      clearTrips,
    }),
    [searchParams, selectedDestination, selectedFlight, trips],
  );

  return <TravelContext.Provider value={value}>{children}</TravelContext.Provider>;
}

export function useTravel() {
  const context = useContext(TravelContext);

  if (!context) {
    throw new Error('useTravel must be used within a TravelProvider');
  }

  return context;
}