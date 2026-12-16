import { useState, useEffect } from 'react';
import '../styles/Aircraft.css';

function Aircraft() {

    const [aircraft, setAircraft] = useState([]);
    const [type, setType] = useState('');
    const [airlineName, setAirlineName] = useState('');
    const [numberOfPassengers, setNumberOfPassengers] = useState('');
    const [searchId, setSearchId] = useState('');
    const [message, setMessage] = useState('');

    const url = 'http://localhost:8080/aircraft';

    // Get all aircraft
    const getAllAircraft = async () => {
        try {
            const response = await fetch(url);

            if (!response.ok) {
                throw new Error();
            }

            const data = await response.json();
            setAircraft(data);
        } catch {
            setMessage('Unable to retrieve aircraft');
        }
    };

    useEffect(() => {
        getAllAircraft();
    }, []);

    // Add a new aircraft
    const addAircraft = async (event) => {
        event.preventDefault();

        const newAircraft = {
            type: type,
            airlineName: airlineName,
            numberOfPassengers: Number(numberOfPassengers)
        };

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

            setType('');
            setAirlineName('');
            setNumberOfPassengers('');
            setMessage('Aircraft added successfully');
            getAllAircraft();
        } catch {
            setMessage('Unable to add aircraft');
        }
    };

    // Search for aircraft by ID
    const searchAircraft = async () => {
        if (searchId === '') {
            return;
        }

        try {
            const response = await fetch(`${url}/${searchId}`);

            if (!response.ok) {
                throw new Error();
            }

            const data = await response.json();

            if (data) {
                setAircraft([data]);
                setMessage('');
            } else {
                setMessage('Aircraft not found');
            }
        } catch {
            setMessage('Aircraft not found');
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
        <div className="aircraft-container">

            <h2>Aircraft Management</h2>

            <form onSubmit={addAircraft}>

                <input
                    type="text"
                    placeholder="Aircraft Type"
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                    required
                />

                <input
                    type="text"
                    placeholder="Airline Name"
                    value={airlineName}
                    onChange={(e) => setAirlineName(e.target.value)}
                    required
                />

                <input
                    type="number"
                    placeholder="Number of Passengers"
                    value={numberOfPassengers}
                    onChange={(e) => setNumberOfPassengers(e.target.value)}
                    min="0"
                    required
                />

                <button type="submit">Add Aircraft</button>

            </form>

            <div className="aircraft-search">

                <input
                    type="number"
                    placeholder="Search by ID"
                    value={searchId}
                    onChange={(e) => setSearchId(e.target.value)}
                />

                <button onClick={searchAircraft}>Search</button>

                <button onClick={getAllAircraft}>Show All</button>

            </div>

            <p>{message}</p>

            <table>
                <thead>
                <tr>
                    <th>ID</th>
                    <th>Type</th>
                    <th>Airline</th>
                    <th>Passengers</th>
                    <th>Actions</th>
                </tr>
                </thead>

                <tbody>
                {aircraft.map((plane) => (
                    <tr key={plane.id}>
                        <td>{plane.id}</td>
                        <td>{plane.type}</td>
                        <td>{plane.airlineName}</td>
                        <td>{plane.numberOfPassengers}</td>
                        <td>
                            <button onClick={() => deleteAircraft(plane.id)}>
                                Delete
                            </button>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>

        </div>
    );
}

export default Aircraft;