import { Route, Routes } from 'react-router-dom';
import Admin from './pages/Admin.jsx';
import Flights from './pages/Flights.jsx';
import Home from './pages/Home.jsx';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import './App.css';

function App() {
    return (
        <div className="app">

            <Header />

            <main>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/flighttracker" element={<Flights />} />
                    <Route path="/admin" element={<Admin />} />
                    <Route path="*" element={<p>Page not found.</p>} />
                </Routes>
            </main>

            <Footer />
        </div>
    );
}

export default App;