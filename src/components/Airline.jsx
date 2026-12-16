import { useState, useEffect } from "react";
import "../styles/Airline.css";

function Airline() {

    const [airlines, setAirlines] = useState([]);
    const [name, setName] = useState("");
    const [airlineCode, setAirlineCode] = useState("");
    const [search, setSearch] = useState("");

    const apiUrl = "http://localhost:8080/airlines";

    // Gets all airlines from the backend
    const getAllAirlines = () => {
        fetch(`${apiUrl}/getAllAirlines`)
            .then(response => response.json())
            .then(data => setAirlines(data))
            .catch(error => console.log(error));
    };

    useEffect(() => {
        getAllAirlines();
    }, []);

    // Adds a new airline
    const addAirline = (event) => {
        event.preventDefault();

        const newAirline = {
            name: name,
            airlineCode: airlineCode
        };

        fetch(apiUrl, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newAirline)
        })
            .then(response => {
                if (response.ok) {
                    setName("");
                    setAirlineCode("");
                    getAllAirlines();
                }
            })
            .catch(error => console.log(error));
    };

    // Deletes an airline by its ID
    const deleteAirline = (id) => {
        fetch(`${apiUrl}/${id}`, {
            method: "DELETE"
        })
            .then(response => {
                if (response.ok) {
                    getAllAirlines();
                }
            })
            .catch(error => console.log(error));
    };

    // Searches for an airline by name
    const searchAirline = () => {
        if (search.trim() === "") {
            getAllAirlines();
            return;
        }

        fetch(`${apiUrl}/searchByName/${encodeURIComponent(search)}`)
            .then(response => response.json())
            .then(data => setAirlines(data))
            .catch(error => console.log(error));
    };

    return (
        <div className="airline-container">

            <h1>Airline Management</h1>

            <form onSubmit={addAirline}>

                <h2>Add Airline</h2>

                <input
                    type="text"
                    placeholder="Airline Name"
                    value={name}
                    onChange={event => setName(event.target.value)}
                    required
                />

                <input
                    type="text"
                    placeholder="Airline Code"
                    value={airlineCode}
                    onChange={event => setAirlineCode(event.target.value)}
                    required
                />

                <button type="submit">Add Airline</button>

            </form>

            <div className="airline-search">

                <input
                    type="text"
                    placeholder="Search by airline name"
                    value={search}
                    onChange={event => setSearch(event.target.value)}
                />

                <button onClick={searchAirline}>
                    Search
                </button>

                <button onClick={getAllAirlines}>
                    Show All
                </button>

            </div>

            <h2>All Airlines</h2>

            <table className="airline-table">
                <thead>
                <tr>
                    <th>ID</th>
                    <th>Airline Name</th>
                    <th>Airline Code</th>
                    <th>Actions</th>
                </tr>
                </thead>

                <tbody>
                {airlines.map(airline => (
                    <tr key={airline.id}>
                        <td>{airline.id}</td>
                        <td>{airline.name}</td>
                        <td>{airline.airlineCode}</td>
                        <td>
                            <button onClick={() => deleteAirline(airline.id)}>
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

export default Airline;