import { useState } from "react";

function TaskForm({ onTaskCreated }) {
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);

  const handleCreate = async () => {
    if (!title.trim()) {
      alert("Enter task title");
      return;
    }

    setLoading(true);

    const token = localStorage.getItem("token");

    try {
      const res = await fetch("http://localhost:5000/api/tasks/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: token
        },
        body: JSON.stringify({
          title,
          project: "69f4bf41d35a91b5a40225ae",
          assignedTo: "69f4b67524ded984a88fb135"
        })
      });

      const data = await res.json();

      console.log(data);

      setTitle("");
      alert("Task created!");

      // 🔥 refresh task list
      if (onTaskCreated) {
        onTaskCreated();
      }

    } catch (err) {
      console.error(err);
      alert("Error creating task");
    }

    setLoading(false);
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <h3>Create Task</h3>

      <input
        placeholder="Task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <button onClick={handleCreate} disabled={loading}>
        {loading ? "Adding..." : "Add Task"}
      </button>
    </div>
  );
}

export default TaskForm;