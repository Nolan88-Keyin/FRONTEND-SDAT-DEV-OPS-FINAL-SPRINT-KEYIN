import { useEffect, useState } from 'react';
import { fetchCollection } from '../utils/fetchCollection.js';
import { fetchFlights } from '../utils/fetchFlights.js';
import '../styles/Flights.css';

export default function Flights() {
    const [airports, setAirports] = useState([]);
    const [airportId, setAirportId] = useState('');
    const [direction, setDirection] = useState('arrivals');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [retry, setRetry] = useState(0);
    const [flights, setFlights] = useState([]);
    const [flightsLoading, setFlightsLoading] = useState(false);
    const [flightsError, setFlightsError] = useState('');
    const [flightRefresh, setFlightRefresh] = useState(0);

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

    useEffect(() => {
        if (!airportId) return;
        const controller = new AbortController();
        async function loadFlights() {
            setFlightsLoading(true);
            setFlightsError('');
            try {
                const data = await fetchFlights(controller.signal);
                if (!controller.signal.aborted) setFlights(data);
            } catch (loadError) {
                if (!controller.signal.aborted && loadError.name !== 'AbortError') {
                    setFlightsError(`Unable to load flights. ${loadError.message}`);
                }
            } finally {
                if (!controller.signal.aborted) setFlightsLoading(false);
            }
        }
        loadFlights();
        return () => controller.abort();
    }, [airportId, flightRefresh]);

    const selectedAirport = airports.find(airport => String(airport.id) === airportId);
    const isArrivals = direction === 'arrivals';
    const matchingFlights = flights
        .filter(flight => String((isArrivals ? flight.arrivalAirport : flight.departureAirport)?.id) === airportId)
        .sort((a, b) => ((isArrivals ? a.arrivalTime : a.departureTime) ?? '').localeCompare(
            (isArrivals ? b.arrivalTime : b.departureTime) ?? ''
        ));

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
                    <h3>{isArrivals ? 'Arrivals' : 'Departures'} at {selectedAirport.name} ({selectedAirport.code})</h3>
                    <button type="button" disabled={flightsLoading} onClick={() => setFlightRefresh(value => value + 1)}>
                        Refresh flights
                    </button>
                    {flightsLoading && <p role="status">Loading flights...</p>}
                    {flightsError && (
                        <div role="alert">
                            <p>{flightsError}</p>
                            <button type="button" disabled={flightsLoading} onClick={() => setFlightRefresh(value => value + 1)}>Retry flights</button>
                        </div>
                    )}
                    {!flightsLoading && !flightsError && (
                        matchingFlights.length === 0 ? <p>No {direction} to display.</p> : (
                            <div className="flights-table">
                                <table>
                                    <thead>
                                        <tr>
                                            <th scope="col">Flight</th>
                                            <th scope="col">{isArrivals ? 'From' : 'To'}</th>
                                            <th scope="col">{isArrivals ? 'Arrival' : 'Departure'} time</th>
                                            <th scope="col">Gate</th>
                                            <th scope="col">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {matchingFlights.map(flight => {
                                            const otherAirport = isArrivals ? flight.departureAirport : flight.arrivalAirport;
                                            const gate = isArrivals ? flight.arrivalGate : flight.departureGate;
                                            const time = isArrivals ? flight.arrivalTime : flight.departureTime;
                                            return (
                                                <tr key={flight.id}>
                                                    <td>{flight.flightNumber || '—'}</td>
                                                    <td>{otherAirport ? `${otherAirport.name} (${otherAirport.code})` : '—'}</td>
                                                    <td>{time ? time.replace('T', ' ') : '—'}</td>
                                                    <td>{gate?.gateNumber || '—'}</td>
                                                    <td>{flight.status || '—'}</td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        )
                    )}
                </div>
            )}
        </section>
    );
}
