import { useEffect, useState } from 'react';
import { fetchCollection } from '../utils/fetchCollection.js';
import '../styles/Flights.css';

export default function Flights() {
    const [airports, setAirports] = useState([]);
    const [airportId, setAirportId] = useState('');
    const [direction, setDirection] = useState('arrivals');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [retry, setRetry] = useState(0);

    useEffect(() => {
        const controller = new AbortController();
        async function loadAirports() {
            setLoading(true);
            try {
                const data = await fetchCollection('/api/airports', controller.signal);
                if (controller.signal.aborted) return;
                setAirports(data);
                setError('');
            } catch (loadError) {
                if (!controller.signal.aborted && loadError.name !== 'AbortError') {
                    setError(`Unable to load airports. ${loadError.message}`);
                }
            } finally {
                if (!controller.signal.aborted) setLoading(false);
            }
        }
        loadAirports();
        return () => controller.abort();
    }, [retry]);

    const selectedAirport = airports.find(airport => String(airport.id) === airportId);

    return (
        <section className="flights">
            <h2>Flights</h2>
            <p>Select an airport to view arrivals or departures.</p>
            {loading && <p role="status">Loading airports...</p>}
            {error && (
                <div role="alert">
                    <p>{error}</p>
                    <button type="button" disabled={loading} onClick={() => setRetry(value => value + 1)}>Retry</button>
                </div>
            )}
            {!loading && !error && airports.length === 0 && <p>No airports are available.</p>}
            <label htmlFor="flight-airport">Airport</label>
            <select
                id="flight-airport"
                value={airportId}
                onChange={event => setAirportId(event.target.value)}
                disabled={loading || !!error || airports.length === 0}
            >
                <option value="">Select an airport</option>
                {airports.map(airport => (
                    <option key={airport.id} value={airport.id}>{airport.name} ({airport.code})</option>
                ))}
            </select>

            <fieldset>
                <legend>Flight direction</legend>
                <label><input type="radio" name="direction" value="arrivals" checked={direction === 'arrivals'} onChange={event => setDirection(event.target.value)} /> Arrivals</label>
                <label><input type="radio" name="direction" value="departures" checked={direction === 'departures'} onChange={event => setDirection(event.target.value)} /> Departures</label>
            </fieldset>

            {selectedAirport && !error && (
                <div aria-live="polite">
                    <h3>{direction === 'arrivals' ? 'Arrivals' : 'Departures'} at {selectedAirport.name} ({selectedAirport.code})</h3>
                    <p>Flight information is not available until the backend provides flight data.</p>
                </div>
            )}
        </section>
    );
}
