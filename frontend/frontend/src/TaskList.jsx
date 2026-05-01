import { useEffect, useState } from "react";

function TaskList({ refresh }) {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    const token = localStorage.getItem("token");

    const res = await fetch("http://localhost:5000/api/tasks/my-tasks", {
      headers: {
        Authorization: token
      }
    });

    const data = await res.json();
    setTasks(data);
  };

  useEffect(() => {
    fetchTasks();
  }, [refresh]);

  const updateStatus = async (id, status) => {
    const token = localStorage.getItem("token");

    await fetch(`http://localhost:5000/api/tasks/update/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: token
      },
      body: JSON.stringify({ status })
    });

    fetchTasks();
  };

  return (
    <div>
      <h2>My Tasks</h2>

      {tasks.length === 0 && <p>No tasks yet</p>}

      {tasks.map((task) => (
        <div className="card" key={task._id}>
          <h3>{task.title}</h3>

          <p>
            Status: <b>{task.status}</b>
          </p>

          <p>
            Project: {task.project?.name}
          </p>

          <div style={{ marginTop: "10px" }}>
            <button onClick={() => updateStatus(task._id, "todo")}>
              Todo
            </button>

            <button onClick={() => updateStatus(task._id, "in-progress")}>
              In Progress
            </button>

            <button onClick={() => updateStatus(task._id, "done")}>
              Done
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TaskList;