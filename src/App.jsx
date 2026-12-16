import Airline from "./components/Airline";
import Aircraft from "./components/Aircraft";
import "./App.css";

function App() {
  return (
      <div>
        <h1>Airport Management System</h1>
        <Airline />
        <Aircraft />
      </div>
  );
}

export default App;