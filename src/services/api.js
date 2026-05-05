const AVIATIONSTACK_BASE_URL = 'https://api.aviationstack.com/v1';
const WEATHER_BASE_URL = 'https://api.weatherapi.com/v1';
export const LIMITED_FLIGHT_DATA_MESSAGE = 'Limited flight data due to API restrictions';

function buildQueryString(params) {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      searchParams.append(key, value);
    }
  });

  return searchParams.toString();
}

function createError(message, extra = {}) {
  const error = new Error(message);
  Object.assign(error, extra);
  return error;
}

function getFlightKey() {
  const apiKey = import.meta.env.VITE_FLIGHT_KEY;

  if (!apiKey) {
    throw createError('Missing Aviationstack API key. Set VITE_FLIGHT_KEY in your .env file.');
  }

  return apiKey;
}

function getWeatherKey() {
  const apiKey = import.meta.env.VITE_WEATHER_KEY;

  if (!apiKey) {
    throw createError('Missing WeatherAPI key. Set VITE_WEATHER_KEY in your .env file.');
  }

  return apiKey;
}

async function requestJson(url) {
  const response = await fetch(url);
  let payload = null;

  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  const apiErrorCode = payload?.error?.code;
  const apiErrorMessage = payload?.error?.message;
  const isRestricted = response.status === 403 || apiErrorCode === 403;

  if (isRestricted) {
    throw createError(LIMITED_FLIGHT_DATA_MESSAGE, {
      status: 403,
      isRestricted: true,
      details: apiErrorMessage,
    });
  }

  if (!response.ok) {
    throw createError(`Request failed with status ${response.status}`, {
      status: response.status,
      details: apiErrorMessage,
    });
  }

  if (payload?.error) {
    throw createError(apiErrorMessage || 'Request failed.', {
      status: response.status,
      details: apiErrorMessage,
    });
  }

  return payload;
}

async function requestAviationstackCollection(path) {
  const basicUrl = `${AVIATIONSTACK_BASE_URL}${path}?${buildQueryString({ access_key: getFlightKey() })}`;

  try {
    const payload = await requestJson(basicUrl);
    return {
      data: payload?.data || [],
      limited: false,
    };
  } catch (firstError) {
    // The app was retrying once because free-tier responses were sometimes inconsistent.
    try {
      const retryPayload = await requestJson(basicUrl);
      return {
        data: retryPayload?.data || [],
        limited: firstError?.isRestricted || false,
        message: firstError?.isRestricted ? LIMITED_FLIGHT_DATA_MESSAGE : '',
      };
    } catch (retryError) {
      if (firstError?.isRestricted || retryError?.isRestricted) {
        return {
          data: [],
          limited: true,
          message: LIMITED_FLIGHT_DATA_MESSAGE,
        };
      }

      throw retryError;
    }
  }
}

export async function fetchFlights() {
  return requestAviationstackCollection('/flights');
}

export async function fetchAirlines() {
  return requestAviationstackCollection('/airlines');
}

export function filterFlightsBySearch(flights, searchParams) {
  const origin = searchParams?.origin?.trim().toUpperCase();
  const destination = searchParams?.destination?.trim().toUpperCase();
  const date = searchParams?.date;

  // The broad flight feed was being narrowed on the client by route and date.
  return flights.filter((flight) => {
    const departureCode = flight.departure?.iata?.trim().toUpperCase();
    const arrivalCode = flight.arrival?.iata?.trim().toUpperCase();
    const flightDate = flight.flight_date;
    const departureDate = flight.departure?.scheduled?.slice(0, 10);

    const originMatches = !origin || departureCode === origin;
    const destinationMatches = !destination || arrivalCode === destination;
    const dateMatches = !date || flightDate === date || departureDate === date;

    return originMatches && destinationMatches && dateMatches;
  });
}

export async function fetchWeather(city) {
  const payload = await requestJson(
    `${WEATHER_BASE_URL}/current.json?${buildQueryString({
      key: getWeatherKey(),
      q: city,
      aqi: 'no',
    })}`,
  );

  return payload;
}

export async function fetchWeatherForecast(city, days = 3) {
  const payload = await requestJson(
    `${WEATHER_BASE_URL}/forecast.json?${buildQueryString({
      key: getWeatherKey(),
      q: city,
      days: String(days),
      aqi: 'no',
      alerts: 'no',
    })}`,
  );

  return payload;
}
