import { useState, useEffect, useRef } from 'react';
import '../styles/Management.css';

function AirlineManagement() {

    const [airlines, setAirlines] = useState([]);
    const [name, setName] = useState("");
    const [airlineCode, setAirlineCode] = useState("");
    const [message, setMessage] = useState("");
    const [saveError, setSaveError] = useState("");
    const [isSaving, setIsSaving] = useState(false);
    const dialog = useRef(null);

    const apiUrl = "/airlines";

    // Gets all airlines from the backend
    const getAllAirlines = () => {
        fetch(`${apiUrl}/getAllAirlines`)
            .then(response => {
                if (!response.ok) throw new Error();
                return response.json();
            })
            .then(data => setAirlines(data))
            .catch(() => setMessage("Unable to retrieve airlines"));
    };

    useEffect(() => {
        getAllAirlines();
    }, []);

    // Adds a new airline
    const openDialog = () => {
        setName("");
        setAirlineCode("");
        setSaveError("");
        dialog.current.showModal();
    };

    const addAirline = async (event) => {
        event.preventDefault();
        if (isSaving) return;

        const newAirline = {
            name: name.trim(),
            airlineCode: airlineCode.trim()
        };
        if (!newAirline.name || !newAirline.airlineCode) {
            setSaveError("Please fill in every field.");
            return;
        }

        setSaveError("");
        setIsSaving(true);
        try {
            const response = await fetch(apiUrl, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(newAirline)
            });
            if (!response.ok) throw new Error();
            dialog.current?.close();
            setMessage("Airline added successfully");
            getAllAirlines();
        } catch {
            setSaveError("Unable to add airline");
        } finally {
            setIsSaving(false);
        }
    };

    // Deletes an airline by its ID
    const deleteAirline = (id) => {
        fetch(`${apiUrl}/${id}`, {
            method: "DELETE"
        })
            .then(response => {
                if (response.ok) {
                    setMessage("Airline deleted successfully");
                    getAllAirlines();
                } else {
                    setMessage("Unable to delete airline");
                }
            })
            .catch(() => setMessage("Unable to delete airline"));
    };

    return (
        <section className="management">
            <h2>Airline Management</h2>
            <div className="management-heading">
                <h3>All Airlines</h3>
                <button type="button" onClick={openDialog}>Add Airline</button>
            </div>
            <dialog
                ref={dialog}
                className="management-dialog"
                aria-labelledby="add-airline-title"
                onCancel={event => { if (isSaving) event.preventDefault(); }}
            >
                <h2 id="add-airline-title">Add Airline</h2>
                <form onSubmit={addAirline}>
                    <label>
                        Airline Name
                        <input value={name} onChange={event => setName(event.target.value)} required />
                    </label>
                    <label>
                        Airline Code
                        <input value={airlineCode} onChange={event => setAirlineCode(event.target.value)} required />
                    </label>
                    {saveError && <p role="alert">{saveError}</p>}
                    <div className="dialog-actions">
                        <button type="submit" disabled={isSaving}>{isSaving ? "Adding..." : "Add Airline"}</button>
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
                            <th scope="col">Airline Name</th>
                            <th scope="col">Airline Code</th>
                            <th scope="col">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {airlines.map(airline => (
                            <tr key={airline.id}>
                                <td>{airline.id}</td>
                                <td>{airline.name}</td>
                                <td>{airline.airlineCode}</td>
                                <td>
                                    <button type="button" className="delete-button" onClick={() => deleteAirline(airline.id)} aria-label={`Delete Airline ${airline.id}`}>
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <button type="button" onClick={() => { setMessage(""); getAllAirlines(); }}>Refresh</button>
        </section>
    );
}

export default AirlineManagement;