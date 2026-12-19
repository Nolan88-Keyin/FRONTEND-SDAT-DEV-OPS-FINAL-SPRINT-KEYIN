import { useState, useEffect, useRef } from 'react';
import '../styles/Management.css';

function AircraftManagement() {

    const [aircraft, setAircraft] = useState([]);
    const [type, setType] = useState('');
    const [airlineName, setAirlineName] = useState('');
    const [numberOfPassengers, setNumberOfPassengers] = useState('');
    const [message, setMessage] = useState('');
    const [saveError, setSaveError] = useState('');
    const [isSaving, setIsSaving] = useState(false);
    const dialog = useRef(null);

    const url = '/aircraft';

    // Get all aircraft
    const getAllAircraft = () => {
        fetch(url)
            .then(response => {
                if (!response.ok) throw new Error();
                return response.json();
            })
            .then(data => setAircraft(data))
            .catch(() => setMessage('Unable to retrieve aircraft'));
    };

    useEffect(() => {
        getAllAircraft();
    }, []);

    const openDialog = () => {
        setType('');
        setAirlineName('');
        setNumberOfPassengers('');
        setSaveError('');
        dialog.current.showModal();
    };

    const addAircraft = async (event) => {
        event.preventDefault();
        if (isSaving) return;

        const newAircraft = {
            type: type.trim(),
            airlineName: airlineName.trim(),
            numberOfPassengers: Number(numberOfPassengers)
        };
        if (!newAircraft.type || !newAircraft.airlineName) {
            setSaveError('Please fill in every field.');
            return;
        }

        setSaveError('');
        setIsSaving(true);
        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(newAircraft)
            });

            if (!response.ok) {
                throw new Error();
            }

            dialog.current?.close();
            setMessage('Aircraft added successfully');
            getAllAircraft();
        } catch {
            setSaveError('Unable to add aircraft');
        } finally {
            setIsSaving(false);
        }
    };

    // Delete aircraft by ID
    const deleteAircraft = async (id) => {
        try {
            const response = await fetch(`${url}/${id}`, {
                method: 'DELETE'
            });

            if (!response.ok) {
                throw new Error();
            }

            setMessage('Aircraft deleted successfully');
            getAllAircraft();
        } catch {
            setMessage('Unable to delete aircraft');
        }
    };

    return (
        <section className="management">
            <h2>Aircraft Management</h2>
            <div className="management-heading">
                <h3>All Aircraft</h3>
                <button type="button" onClick={openDialog}>Add Aircraft</button>
            </div>
            <dialog
                ref={dialog}
                className="management-dialog"
                aria-labelledby="add-aircraft-title"
                onCancel={event => { if (isSaving) event.preventDefault(); }}
            >
                <h2 id="add-aircraft-title">Add Aircraft</h2>
                <form onSubmit={addAircraft}>
                    <label>
                        Aircraft Type
                        <input value={type} onChange={event => setType(event.target.value)} required />
                    </label>
                    <label>
                        Airline Name
                        <input value={airlineName} onChange={event => setAirlineName(event.target.value)} required />
                    </label>
                    <label>
                        Number of Passengers
                        <input type="number" value={numberOfPassengers} onChange={event => setNumberOfPassengers(event.target.value)} min="0" required />
                    </label>
                    {saveError && <p role="alert">{saveError}</p>}
                    <div className="dialog-actions">
                        <button type="submit" disabled={isSaving}>{isSaving ? 'Adding...' : 'Add Aircraft'}</button>
                        <button type="button" disabled={isSaving} onClick={() => dialog.current.close()}>Cancel</button>
                    </div>
                </form>
            </dialog>

            <p role="status">{message}</p>

            <div className="management-table">
                <table>
                    <thead>
                        <tr>
                            <th scope="col">ID</th>
                            <th scope="col">Type</th>
                            <th scope="col">Airline</th>
                            <th scope="col">Passengers</th>
                            <th scope="col">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {aircraft.map(plane => (
                            <tr key={plane.id}>
                                <td>{plane.id}</td>
                                <td>{plane.type}</td>
                                <td>{plane.airlineName}</td>
                                <td>{plane.numberOfPassengers}</td>
                                <td>
                                    <button type="button" className="delete-button" onClick={() => deleteAircraft(plane.id)} aria-label={`Delete Aircraft ${plane.id}`}>
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <button type="button" onClick={() => { setMessage(''); getAllAircraft(); }}>Refresh</button>
        </section>
    );
}

export default AircraftManagement;