import TaskList from "./TaskList";
import TaskForm from "./TaskForm";
import { useEffect, useState } from "react";

function Dashboard() {
  const [data, setData] = useState(null);
  const [refresh, setRefresh] = useState(false);

  const fetchData = async () => {
    const token = localStorage.getItem("token");

    const res = await fetch("http://localhost:5000/api/dashboard", {
      headers: {
        Authorization: token
      }
    });

    const result = await res.json();
    setData(result);
  };

  useEffect(() => {
    fetchData();
  }, [refresh]);

  const handleRefresh = () => {
    setRefresh(prev => !prev);
  };

  if (!data) return <p>Loading...</p>;

  return (
    <div>

      {/* 🔥 Dashboard Stats */}
      <div className="card">
        <h2>Dashboard</h2>
        <p>Total Tasks: {data.total}</p>
        <p>Completed: {data.completed}</p>
        <p>Pending: {data.pending}</p>
        <p>Overdue: {data.overdue}</p>
      </div>

      {/* 🔥 Create Task */}
      <div className="card">
        <TaskForm onTaskCreated={handleRefresh} />
      </div>

      {/* 🔥 Task List */}
      <div className="card">
        <TaskList refresh={refresh} />
      </div>

    </div>
  );
}

export default Dashboard;