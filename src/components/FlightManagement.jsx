import { useEffect, useRef, useState } from 'react';
import { fetchCollection } from '../utils/fetchCollection.js';
import '../styles/Management.css';

const endpoint = '/flights';

async function fetchFlights(signal) {
    const response = await fetch(endpoint, { signal });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    if (!Array.isArray(data)) throw new Error('Invalid flights response');
    return data;
}

export default function FlightManagement() {
    const [flights, setFlights] = useState([]);
    const [airports, setAirports] = useState([]);
    const [aircraft, setAircraft] = useState([]);
    const [gates, setGates] = useState([]);
    const [flightNumber, setFlightNumber] = useState('');
    const [departureTime, setDepartureTime] = useState('');
    const [arrivalTime, setArrivalTime] = useState('');
    const [status, setStatus] = useState('');
    const [departureAirportId, setDepartureAirportId] = useState('');
    const [arrivalAirportId, setArrivalAirportId] = useState('');
    const [aircraftId, setAircraftId] = useState('');
    const [departureGateId, setDepartureGateId] = useState('');
    const [arrivalGateId, setArrivalGateId] = useState('');
    const [refresh, setRefresh] = useState(0);
    const [loading, setLoading] = useState(true);
    const [busy, setBusy] = useState(false);
    const [message, setMessage] = useState('');
    const [loadError, setLoadError] = useState('');
    const [saveError, setSaveError] = useState('');
    const [editing, setEditing] = useState(null);
    const dialog = useRef(null);

    useEffect(() => {
        const controller = new AbortController();
        async function load() {
            setLoading(true);
            try {
                const [flightData, airportData, aircraftResponse, gateData] = await Promise.all([
                    fetchFlights(controller.signal),
                    fetchCollection('/api/airports', controller.signal),
                    fetch('/aircraft', { signal: controller.signal }),
                    fetchCollection('/api/gates', controller.signal),
                ]);
                if (!aircraftResponse.ok) throw new Error(`HTTP ${aircraftResponse.status}`);
                const aircraftData = await aircraftResponse.json();
                if (!Array.isArray(aircraftData)) throw new Error('Invalid aircraft response');
                if (controller.signal.aborted) return;
                setFlights(flightData);
                setAirports(airportData);
                setAircraft(aircraftData);
                setGates(gateData);
                setLoadError('');
            } catch (error) {
                if (!controller.signal.aborted && error.name !== 'AbortError') {
                    setLoadError(`Unable to load flight management data. ${error.message}`);
                }
            } finally {
                if (!controller.signal.aborted) setLoading(false);
            }
        }
        load();
        return () => controller.abort();
    }, [refresh]);

    function reload() {
        setRefresh(value => value + 1);
    }

    function openDialog(flight = null) {
        setEditing(flight);
        setFlightNumber(flight?.flightNumber ?? '');
        setDepartureTime(flight?.departureTime ?? '');
        setArrivalTime(flight?.arrivalTime ?? '');
        setStatus(flight?.status ?? 'SCHEDULED');
        setDepartureAirportId(flight?.departureAirport?.id == null ? '' : String(flight.departureAirport.id));
        setArrivalAirportId(flight?.arrivalAirport?.id == null ? '' : String(flight.arrivalAirport.id));
        setAircraftId(flight?.aircraft?.id == null ? '' : String(flight.aircraft.id));
        setDepartureGateId(flight?.departureGate?.id == null ? '' : String(flight.departureGate.id));
        setArrivalGateId(flight?.arrivalGate?.id == null ? '' : String(flight.arrivalGate.id));
        setSaveError('');
        dialog.current.showModal();
    }

    async function handleSubmit(event) {
        event.preventDefault();
        if (busy) return;
        if (new Date(departureTime) >= new Date(arrivalTime)) {
            setSaveError('Arrival time must be after departure time.');
            return;
        }

        const flight = {
            flightNumber: flightNumber.trim(),
            departureTime,
            arrivalTime,
            status: status.trim(),
            departureAirport: { id: Number(departureAirportId) },
            arrivalAirport: { id: Number(arrivalAirportId) },
            aircraft: { id: Number(aircraftId) },
            departureGate: departureGateId ? { id: Number(departureGateId) } : null,
            arrivalGate: arrivalGateId ? { id: Number(arrivalGateId) } : null,
        };
        if (!flight.flightNumber || !flight.status) {
            setSaveError('Please fill in every required field.');
            return;
        }

        setBusy(true);
        setSaveError('');
        try {
            const response = await fetch(editing ? `${endpoint}/${encodeURIComponent(editing.id)}` : endpoint, {
                method: editing ? 'PUT' : 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(flight),
            });
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            dialog.current?.close();
            setMessage(`Flight ${editing ? 'updated' : 'added'} successfully.`);
            reload();
        } catch (error) {
            setSaveError(`Unable to ${editing ? 'update' : 'add'} flight. ${error.message}`);
        } finally {
            setBusy(false);
        }
    }

    async function remove(id) {
        setBusy(true);
        setMessage('');
        try {
            const response = await fetch(`${endpoint}/${encodeURIComponent(id)}`, { method: 'DELETE' });
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            setMessage('Flight deleted successfully.');
            reload();
        } catch (error) {
            setMessage(`Unable to delete flight. ${error.message}`);
        } finally {
            setBusy(false);
        }
    }

    const departureGates = gates.filter(gate => String(gate.airportId) === departureAirportId);
    const arrivalGates = gates.filter(gate => String(gate.airportId) === arrivalAirportId);

    return (
        <section className="management">
            <h2>Flight Management</h2>
            <div className="management-heading">
                <h3>All Flights</h3>
                <button type="button" disabled={busy || loading || !!loadError} onClick={() => openDialog()}>Add Flight</button>
            </div>
            <dialog
                ref={dialog}
                className="management-dialog"
                aria-labelledby="add-flight-title"
                onCancel={event => { if (busy) event.preventDefault(); }}
            >
                <h2 id="add-flight-title">{editing ? 'Edit' : 'Add'} Flight</h2>
                <form onSubmit={handleSubmit}>
                    <label>
                        Flight Number
                        <input value={flightNumber} onChange={event => setFlightNumber(event.target.value)} required />
                    </label>
                    <label>
                        Departure Time
                        <input type="datetime-local" step="1" value={departureTime} onChange={event => setDepartureTime(event.target.value)} required />
                    </label>
                    <label>
                        Arrival Time
                        <input type="datetime-local" step="1" value={arrivalTime} onChange={event => setArrivalTime(event.target.value)} required />
                    </label>
                    <label>
                        Status
                        <input value={status} onChange={event => setStatus(event.target.value)} required />
                    </label>
                    <label>
                        Departure Airport
                        <select value={departureAirportId} onChange={event => { setDepartureAirportId(event.target.value); setDepartureGateId(''); }} required>
                            <option value="">Select departure airport</option>
                            {airports.map(airport => <option key={airport.id} value={airport.id}>{airport.name} ({airport.code})</option>)}
                        </select>
                    </label>
                    <label>
                        Arrival Airport
                        <select value={arrivalAirportId} onChange={event => { setArrivalAirportId(event.target.value); setArrivalGateId(''); }} required>
                            <option value="">Select arrival airport</option>
                            {airports.map(airport => <option key={airport.id} value={airport.id}>{airport.name} ({airport.code})</option>)}
                        </select>
                    </label>
                    <label>
                        Aircraft
                        <select value={aircraftId} onChange={event => setAircraftId(event.target.value)} required>
                            <option value="">Select aircraft</option>
                            {aircraft.map(plane => <option key={plane.id} value={plane.id}>{plane.type} — {plane.airlineName}</option>)}
                        </select>
                    </label>
                    <label>
                        Departure Gate (optional)
                        <select value={departureGateId} onChange={event => setDepartureGateId(event.target.value)} disabled={!departureAirportId}>
                            <option value="">No gate selected</option>
                            {departureGates.map(gate => <option key={gate.id} value={gate.id}>{gate.gateNumber} — {gate.terminal}</option>)}
                        </select>
                    </label>
                    <label>
                        Arrival Gate (optional)
                        <select value={arrivalGateId} onChange={event => setArrivalGateId(event.target.value)} disabled={!arrivalAirportId}>
                            <option value="">No gate selected</option>
                            {arrivalGates.map(gate => <option key={gate.id} value={gate.id}>{gate.gateNumber} — {gate.terminal}</option>)}
                        </select>
                    </label>
                    {saveError && <p role="alert">{saveError}</p>}
                    <div className="dialog-actions">
                        <button type="submit" disabled={busy}>{busy ? 'Saving...' : editing ? 'Save Changes' : 'Add Flight'}</button>
                        <button type="button" disabled={busy} onClick={() => dialog.current.close()}>Cancel</button>
                    </div>
                </form>
            </dialog>
            <p role="status">{message}</p>
            {loadError && <p role="alert">{loadError}</p>}
            {loading ? <p role="status">Loading flights...</p> : (
                <div className="management-table">
                    <table>
                        <thead>
                            <tr>
                                <th scope="col">Flight</th>
                                <th scope="col">Departure</th>
                                <th scope="col">Arrival</th>
                                <th scope="col">Aircraft</th>
                                <th scope="col">Status</th>
                                <th scope="col">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {flights.map(flight => (
                                <tr key={flight.id}>
                                    <td>{flight.flightNumber}</td>
                                    <td>{flight.departureAirport?.code || '—'} · {flight.departureTime || '—'}</td>
                                    <td>{flight.arrivalAirport?.code || '—'} · {flight.arrivalTime || '—'}</td>
                                    <td>{flight.aircraft?.type || '—'}</td>
                                    <td>{flight.status || '—'}</td>
                                    <td>
                                        <button type="button" className="delete-button" disabled={busy} onClick={() => remove(flight.id)} aria-label={`Delete Flight ${flight.id}`}>
                                            Delete
                                        </button>
                                        <button type="button" disabled={busy || !!loadError} onClick={() => openDialog(flight)} aria-label={`Edit Flight ${flight.id}`}>...</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {!loadError && flights.length === 0 && <p>No flights to display.</p>}
                </div>
            )}
            <button type="button" disabled={loading || busy} onClick={reload}>Refresh</button>
        </section>
    );
}
