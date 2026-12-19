import { useEffect, useRef, useState } from 'react';
import { fetchCollection } from '../utils/fetchCollection.js';
import '../styles/Management.css';

const endpoint = '/api/gates';

export default function GateManagement() {
    const [gateNumber, setGateNumber] = useState('');
    const [terminal, setTerminal] = useState('');
    const [status, setStatus] = useState('');
    const [airportId, setAirportId] = useState('');
    const [items, setItems] = useState([]);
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
                const data = await fetchCollection(endpoint, controller.signal);
                if (controller.signal.aborted) return;
                setItems(data);
                setLoadError('');
            } catch (error) {
                if (!controller.signal.aborted && error.name !== 'AbortError') {
                    setItems([]);
                    setLoadError(`Unable to retrieve gate records. ${error.message}`);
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

    function openDialog(gate = null) {
        setEditing(gate);
        setGateNumber(gate?.gateNumber ?? '');
        setTerminal(gate?.terminal ?? '');
        setStatus(gate?.status ?? '');
        setAirportId(gate?.airportId == null ? '' : String(gate.airportId));
        setSaveError('');
        dialog.current.showModal();
    }

    async function handleSubmit(event) {
        event.preventDefault();
        if (busy) return;
        const gate = { gateNumber: gateNumber.trim(), terminal: terminal.trim(), status, airportId: Number(airportId) };
        setSaveError('');
        if (Object.values(gate).some(value => value === '')) {
            setSaveError('Please fill in every field.');
            return;
        }
        setBusy(true);
        try {
            const response = await fetch(editing ? `${endpoint}/${encodeURIComponent(editing.id)}` : endpoint, {
                method: editing ? 'PUT' : 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(gate),
            });
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            dialog.current?.close();
            setMessage(`Gate ${editing ? 'updated' : 'added'} successfully.`);
            reload();
        } catch (error) {
            setSaveError(`Unable to ${editing ? 'update' : 'add'} gate. ${error.message}`);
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
            setMessage('Gate deleted successfully.');
            reload();
        } catch (error) {
            setMessage(`Unable to delete gate. ${error.message}`);
        } finally {
            setBusy(false);
        }
    }

    return (
        <section className="management">
            <h2>Gate Management</h2>
            <div className="management-heading">
                <h3>All Gates</h3>
                <button type="button" disabled={busy} onClick={() => openDialog()}>Add Gate</button>
            </div>
            <dialog
                ref={dialog}
                className="management-dialog"
                aria-labelledby="add-gate-title"
                onCancel={event => { if (busy) event.preventDefault(); }}
            >
                <h2 id="add-gate-title">{editing ? 'Edit' : 'Add'} Gate</h2>
                <form onSubmit={handleSubmit}>
                    <label>
                        Gate Number
                        <input value={gateNumber} onChange={event => setGateNumber(event.target.value)} required />
                    </label>
                    <label>
                        Terminal
                        <input value={terminal} onChange={event => setTerminal(event.target.value)} required />
                    </label>
                    <label>
                        Status
                        <select value={status} onChange={event => setStatus(event.target.value)} required>
                            <option value="">Select status</option>
                            <option value="AVAILABLE">AVAILABLE</option>
                            <option value="OCCUPIED">OCCUPIED</option>
                            <option value="CLOSED">CLOSED</option>
                        </select>
                    </label>
                    <label>
                        Airport ID
                        <input type="number" min="1" value={airportId} onChange={event => setAirportId(event.target.value)} required />
                    </label>
                    {saveError && <p role="alert">{saveError}</p>}
                    <div className="dialog-actions">
                        <button disabled={busy} type="submit">{busy ? 'Saving...' : editing ? 'Save Changes' : 'Add Gate'}</button>
                        <button type="button" disabled={busy} onClick={() => dialog.current.close()}>Cancel</button>
                    </div>
                </form>
            </dialog>
            <p role="status">{message}</p>
            {loadError && <p role="alert">{loadError}</p>}
            {loading ? <p>Loading...</p> : (
                <div className="management-table">
                    <table>
                        <thead>
                            <tr>
                                <th scope="col">ID</th>
                                <th scope="col">Gate Number</th>
                                <th scope="col">Terminal</th>
                                <th scope="col">Status</th>
                                <th scope="col">Airport ID</th>
                                <th scope="col">Airport Code</th>
                                <th scope="col">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {items.map(gate => (
                                <tr key={gate.id}>
                                    <td>{gate.id}</td>
                                    <td>{gate.gateNumber}</td>
                                    <td>{gate.terminal}</td>
                                    <td>{gate.status}</td>
                                    <td>{gate.airportId}</td>
                                    <td>{gate.airportCode}</td>
                                    <td>
                                        <button type="button" className="delete-button" disabled={busy} onClick={() => remove(gate.id)} aria-label={`Delete Gate ${gate.id}`}>
                                            Delete
                                        </button>
                                        <button type="button" disabled={busy} onClick={() => openDialog(gate)} aria-label={`Edit Gate ${gate.id}`}>...</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {!loadError && items.length === 0 && <p>No gates to display.</p>}
                </div>
            )}
            <button type="button" disabled={loading || busy} onClick={reload}>Refresh</button>
        </section>
    );
}
