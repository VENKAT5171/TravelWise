export function formatDate(value) {
  if (!value) {
    return 'Flexible date';
  }

  return new Intl.DateTimeFormat('en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(value));
}

export function formatDateTime(value) {
  if (!value) {
    return 'Time unavailable';
  }

  return new Intl.DateTimeFormat('en-US', {
    day: 'numeric',
    month: 'short',
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(value));
}

export function getMockPrice(flight) {
  const seed = `${flight.flight?.iata || ''}${flight.airline?.name || ''}${flight.departure?.iata || ''}${flight.arrival?.iata || ''}`;
  const total = seed.split('').reduce((sum, char) => sum + char.charCodeAt(0), 0);
  return 180 + (total % 420);
}

export function getTimeBucket(flight) {
  const time = flight.departure?.scheduled;

  if (!time) {
    return 'unknown';
  }

  const hour = new Date(time).getHours();

  if (hour < 12) {
    return 'morning';
  }

  if (hour < 18) {
    return 'afternoon';
  }

  return 'evening';
}
