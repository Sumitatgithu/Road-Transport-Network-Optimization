const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Request failed');
  return data;
}

export const getLocations = () => request('/locations');
export const addLocation = payload => request('/locations', {
  method: 'POST', body: JSON.stringify(payload)
});
export const deleteLocation = id => request(`/locations/${id}`, { method: 'DELETE' });
export const optimizeRoute = payload => request('/routes/optimize', {
  method: 'POST', body: JSON.stringify(payload)
});
