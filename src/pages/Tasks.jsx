import { useState, useEffect } from "react";

function Tasks() {
    const [editId, setEditId] = useState(null);
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  const [newTask, setNewTask] = useState("");

  // Save to localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const handleAddTask = () => {
    if (newTask.trim() === "") return;

    const task = {
      id: Date.now(),
      text: newTask,
      completed: false,
    };

    setTasks([...tasks, task]);
    setNewTask("");
  };

  const handleDelete = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const toggleComplete = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Task Management</h1>

      <div className="flex mb-4">
        <input
          type="text"
          placeholder="Enter new task..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          className="border p-2 flex-1 rounded-l"
        />
        <button
          onClick={handleAddTask}
          className="bg-blue-500 text-white px-4 rounded-r"
        >
          Add
        </button>
      </div>

      <div className="bg-white shadow rounded p-5">
        <ul className="space-y-3">
  {tasks.map((task) => (
    <li
      key={task.id}
      className="flex justify-between items-center bg-gray-100 p-3 rounded"
    >
      {editId === task.id ? (
        <input
          type="text"
          value={task.text}
          onChange={(e) =>
            setTasks(
              tasks.map((t) =>
                t.id === task.id ? { ...t, text: e.target.value } : t
              )
            )
          }
          className="border p-1 flex-1 mr-2"
        />
      ) : (
        <span
          onClick={() => toggleComplete(task.id)}
          className={`cursor-pointer flex-1 ${
            task.completed ? "line-through text-gray-500" : ""
          }`}
        >
          {task.text}
        </span>
      )}

      <div className="space-x-2">
        <button
          onClick={() =>
            editId === task.id
              ? setEditId(null)
              : setEditId(task.id)
          }
          className="text-blue-500"
        >
          {editId === task.id ? "Save" : "Edit"}
        </button>

        <button
          onClick={() => handleDelete(task.id)}
          className="text-red-500"
        >
          Delete
        </button>
      </div>
    </li>
  ))}
</ul>
      </div>
    </div>
  );
}

export default Tasks;