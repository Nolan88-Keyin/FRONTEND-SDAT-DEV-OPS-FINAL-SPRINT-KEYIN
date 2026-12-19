import { Link } from 'react-router-dom';

export default function Header() {
    return (
        <header>
            <h1>Airport Management System</h1>
            <nav aria-label="Main navigation">
                <Link to="/">Home</Link>
                <Link to="/flighttracker">Flights</Link>
                <Link to="/admin">Admin</Link>
            </nav>
        </header>
    );
}

