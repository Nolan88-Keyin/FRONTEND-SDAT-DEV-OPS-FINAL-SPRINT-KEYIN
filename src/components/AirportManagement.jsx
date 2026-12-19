import { useEffect, useRef, useState } from 'react';
import { fetchCollection } from '../utils/fetchCollection.js';
import '../styles/Management.css';

const endpoint = '/api/airports';

export default function AirportManagement() {
    const [name, setName] = useState('');
    const [code, setCode] = useState('');
    const [city, setCity] = useState('');
    const [country, setCountry] = useState('');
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
                    setLoadError(`Unable to retrieve airport records. ${error.message}`);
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

    function openDialog(airport = null) {
        setEditing(airport);
        setName(airport?.name ?? '');
        setCode(airport?.code ?? '');
        setCity(airport?.city ?? '');
        setCountry(airport?.country ?? '');
        setSaveError('');
        dialog.current.showModal();
    }

    async function handleSubmit(event) {
        event.preventDefault();
        if (busy) return;
        const airport = { name: name.trim(), code: code.trim(), city: city.trim(), country: country.trim() };
        setSaveError('');
        if (Object.values(airport).some(value => value === '')) {
            setSaveError('Please fill in every field.');
            return;
        }
        setBusy(true);
        try {
            const response = await fetch(editing ? `${endpoint}/${encodeURIComponent(editing.id)}` : endpoint, {
                method: editing ? 'PUT' : 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(airport),
            });
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            dialog.current?.close();
            setMessage(`Airport ${editing ? 'updated' : 'added'} successfully.`);
            reload();
        } catch (error) {
            setSaveError(`Unable to ${editing ? 'update' : 'add'} airport. ${error.message}`);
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
            setMessage('Airport deleted successfully.');
            reload();
        } catch (error) {
            setMessage(`Unable to delete airport. ${error.message}`);
        } finally {
            setBusy(false);
        }
    }

    return (
        <section className="management">
            <h2>Airport Management</h2>
            <div className="management-heading">
                <h3>All Airports</h3>
                <button type="button" disabled={busy} onClick={() => openDialog()}>Add Airport</button>
            </div>
            <dialog
                ref={dialog}
                className="management-dialog"
                aria-labelledby="add-airport-title"
                onCancel={event => { if (busy) event.preventDefault(); }}
            >
                <h2 id="add-airport-title">{editing ? 'Edit' : 'Add'} Airport</h2>
                <form onSubmit={handleSubmit}>
                    <label>
                        Airport Name
                        <input value={name} onChange={event => setName(event.target.value)} required />
                    </label>
                    <label>
                        Airport Code
                        <input value={code} onChange={event => setCode(event.target.value)} minLength={3} maxLength={3} required />
                    </label>
                    <label>
                        City
                        <input value={city} onChange={event => setCity(event.target.value)} required />
                    </label>
                    <label>
                        Country
                        <input value={country} onChange={event => setCountry(event.target.value)} required />
                    </label>
                    {saveError && <p role="alert">{saveError}</p>}
                    <div className="dialog-actions">
                        <button disabled={busy} type="submit">{busy ? 'Saving...' : editing ? 'Save Changes' : 'Add Airport'}</button>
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
                                <th scope="col">Airport Name</th>
                                <th scope="col">Airport Code</th>
                                <th scope="col">City</th>
                                <th scope="col">Country</th>
                                <th scope="col">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {items.map(airport => (
                                <tr key={airport.id}>
                                    <td>{airport.id}</td>
                                    <td>{airport.name}</td>
                                    <td>{airport.code}</td>
                                    <td>{airport.city}</td>
                                    <td>{airport.country}</td>
                                    <td>
                                        <button type="button" className="delete-button" disabled={busy} onClick={() => remove(airport.id)} aria-label={`Delete Airport ${airport.id}`}>
                                            Delete
                                        </button>
                                        <button type="button" disabled={busy} onClick={() => openDialog(airport)} aria-label={`Edit Airport ${airport.id}`}>...</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {!loadError && items.length === 0 && <p>No airports to display.</p>}
                </div>
            )}
            <button type="button" disabled={loading || busy} onClick={reload}>Refresh</button>
        </section>
    );
}
