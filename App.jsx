import { useEffect, useMemo, useState } from 'react';
import { addLocation, deleteLocation, getLocations, optimizeRoute } from './api';

const depot = { name: 'Andheri Warehouse', latitude: 19.1197, longitude: 72.8468 };

export default function App() {
  const [locations, setLocations] = useState([]);
  const [route, setRoute] = useState(null);
  const [selectedIds, setSelectedIds] = useState([]);
  const [message, setMessage] = useState('');
  const [form, setForm] = useState({
    name: '', address: '', latitude: '', longitude: ''
  });

  async function loadLocations() {
    try {
      const data = await getLocations();
      setLocations(data);
      setSelectedIds(data.map(item => item.id));
    } catch (error) {
      setMessage(`${error.message} — check that the backend and MySQL are running.`);
    }
  }

  useEffect(() => { loadLocations(); }, []);

  const selectedStops = useMemo(
    () => locations.filter(item => selectedIds.includes(item.id)),
    [locations, selectedIds]
  );

  async function handleAdd(event) {
    event.preventDefault();
    try {
      await addLocation({
        ...form,
        latitude: Number(form.latitude),
        longitude: Number(form.longitude)
      });
      setForm({ name: '', address: '', latitude: '', longitude: '' });
      setMessage('Delivery location added.');
      await loadLocations();
    } catch (error) { setMessage(error.message); }
  }

  async function handleDelete(id) {
    try {
      await deleteLocation(id);
      setRoute(null);
      await loadLocations();
    } catch (error) { setMessage(error.message); }
  }

  async function handleOptimize() {
    setMessage('');
    setRoute(null);
    try {
      const result = await optimizeRoute({ start: depot, stops: selectedStops });
      setRoute(result);
    } catch (error) { setMessage(error.message); }
  }

  function toggleStop(id) {
    setSelectedIds(current =>
      current.includes(id) ? current.filter(value => value !== id) : [...current, id]
    );
  }

  return (
    <main className="shell">
      <header className="topbar">
        <div><p className="eyebrow">FLEET MANAGEMENT • DEMO</p><h1>Road Transport Optimizer</h1>
          <p className="subheading">Manage delivery points and plan an efficient stop sequence.</p></div>
        <div className="status"><span /> API-powered dashboard</div>
      </header>

      <section className="stats">
        <article className="stat"><span>Saved locations</span><strong>{locations.length}</strong></article>
        <article className="stat"><span>Selected stops</span><strong>{selectedStops.length}</strong></article>
        <article className="stat"><span>Estimated straight-line distance</span>
          <strong>{route ? `${route.totalDistanceKm} km` : '—'}</strong></article>
      </section>

      {message && <div className="notice">{message}</div>}

      <section className="content-grid">
        <article className="panel">
          <div className="panel-heading"><div><p className="eyebrow">LOCATION MANAGEMENT</p><h2>Add delivery point</h2></div></div>
          <form onSubmit={handleAdd} className="location-form">
            <label>Location name<input required value={form.name} onChange={e => setForm({...form, name:e.target.value})} placeholder="e.g. Customer - Thane" /></label>
            <label>Address<input required value={form.address} onChange={e => setForm({...form, address:e.target.value})} placeholder="Street, city" /></label>
            <div className="two-col">
              <label>Latitude<input required type="number" step="any" value={form.latitude} onChange={e => setForm({...form, latitude:e.target.value})} placeholder="19.0760" /></label>
              <label>Longitude<input required type="number" step="any" value={form.longitude} onChange={e => setForm({...form, longitude:e.target.value})} placeholder="72.8777" /></label>
            </div>
            <button className="primary" type="submit">Add location</button>
          </form>
          <p className="hint">Tip: use decimal latitude and longitude coordinates. You can find them in Google Maps by right-clicking a location.</p>
        </article>

        <article className="panel">
          <div className="panel-heading"><div><p className="eyebrow">ROUTE PLANNING</p><h2>Choose delivery stops</h2></div></div>
          <div className="depot"><span className="pin">D</span><div><strong>Starting depot</strong><small>Andheri Warehouse, Mumbai</small></div></div>
          <div className="stop-list">
            {locations.map(location => <div className="stop" key={location.id}>
              <input type="checkbox" checked={selectedIds.includes(location.id)} onChange={() => toggleStop(location.id)} aria-label={`Select ${location.name}`} />
              <div className="stop-info"><strong>{location.name}</strong><small>{location.address}</small></div>
              <button className="delete" onClick={() => handleDelete(location.id)} title="Delete location">×</button>
            </div>)}
            {locations.length === 0 && <p className="empty">No locations yet. Add a delivery point to begin.</p>}
          </div>
          <button className="primary full" disabled={!selectedStops.length} onClick={handleOptimize}>Optimize stop sequence</button>
          <p className="hint">The demo uses nearest-neighbour distance, not live road traffic.</p>
        </article>
      </section>

      <section className="panel results">
        <div className="panel-heading"><div><p className="eyebrow">OPTIMIZATION OUTPUT</p><h2>Recommended stop order</h2></div></div>
        {!route ? <p className="empty">Select delivery points and run the optimizer to see the suggested sequence.</p> :
          <>
            <div className="method">Method: {route.method}</div>
            <ol className="route-list">
              <li><span className="route-number">D</span><div><strong>Andheri Warehouse</strong><small>Starting point</small></div></li>
              {route.orderedStops.map((stop, index) => <li key={stop.id}>
                <span className="route-number">{index + 1}</span>
                <div><strong>{stop.name}</strong><small>{stop.address} · {stop.legDistanceKm} km from previous stop (straight-line)</small></div>
              </li>)}
            </ol>
            <div className="distance-total">Total estimated distance: <strong>{route.totalDistanceKm} km</strong></div>
          </>
        }
      </section>

      <footer>Road Transport Network Optimization · Educational project starter</footer>
    </main>
  );
}
