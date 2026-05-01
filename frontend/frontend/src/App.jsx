import Login from "./Login";
import Dashboard from "./Dashboard";
import "./App.css";

function App() {
  const token = localStorage.getItem("token");

  return (
    <div className="container">
      <h1>Team Task Manager</h1>
      {token ? <Dashboard /> : <Login />}
    </div>
  );
}

export default App;