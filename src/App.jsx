import Airline from './components/Airline';
import Aircraft from './components/Aircraft';
import './App.css';

function App() {

    return (
        <div className="app">

            <header>
                <h1>Airport Management System</h1>
            </header>

            <main>
                <Airline />
                <Aircraft />
            </main>

        </div>
    );
}

export default App;