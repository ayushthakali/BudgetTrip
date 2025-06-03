const API_BASE_URL = 'http://localhost:5000';

export async function fetchDestinations() {
  const res = await fetch(`${API_BASE_URL}/destination`);
   if (!res.ok) throw new Error('Failed to fetch destinations');
  return res.json();
}

export async function addDestination(data) {
  const res = await fetch(`${API_BASE_URL}/destination`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to add destination');
}
