import "./App.css";
import Signup from "./Signup";
import Login from "./Login";
import Dashboard from "./Dashboard";

function App() {
  return (
    <div className="container">
      <Signup />
      <Login />
      <Dashboard />
    </div>
  );
}

export default App;