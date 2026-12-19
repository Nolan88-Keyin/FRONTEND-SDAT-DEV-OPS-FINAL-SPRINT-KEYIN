import { Link } from 'react-router-dom';
import '../styles/Home.css';

export default function Home() {
    return (
        <section className="home">
            <h2>Welcome to the Airport Management System</h2>
            <p>Explore flight information or manage airport records.</p>
            <div className="home-links">
                <Link to="/flighttracker">
                    <strong>Flights</strong>
                    <span>Select an airport to view arrivals and departures.</span>
                </Link>
                <Link to="/admin">
                    <strong>Admin</strong>
                    <span>Manage airlines, aircraft, airports and gates.</span>
                </Link>
            </div>
        </section>
    );
}
