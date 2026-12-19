import { Link, useSearchParams } from 'react-router-dom';
import AirlineManagement from '../components/AirlineManagement';
import AircraftManagement from '../components/AircraftManagement';
import AirportManagement from '../components/AirportManagement';
import GateManagement from '../components/GateManagement';
import FlightManagement from '../components/FlightManagement';
import '../styles/Admin.css';

const sections = [
    { id: 'airlines', label: 'Airlines', component: AirlineManagement },
    { id: 'aircraft', label: 'Aircraft', component: AircraftManagement },
    { id: 'airports', label: 'Airports', component: AirportManagement },
    { id: 'gates', label: 'Gates', component: GateManagement },
    { id: 'flights', label: 'Flights', component: FlightManagement },
];

export default function Admin() {
    const [searchParams] = useSearchParams();
    const selected = searchParams.get('section');
    const active = sections.find(section => section.id === selected) || sections[0];
    const Management = active.component;

    return (
        <section className="admin">
            <h2>Admin</h2>
            <nav className="admin-navigation" aria-label="Management sections">
                {sections.map(section => (
                    <Link
                        key={section.id}
                        to={`/admin?section=${section.id}`}
                        aria-current={section.id === active.id ? 'page' : undefined}
                    >
                        {section.label}
                    </Link>
                ))}
            </nav>
            <Management />
        </section>
    );
}
