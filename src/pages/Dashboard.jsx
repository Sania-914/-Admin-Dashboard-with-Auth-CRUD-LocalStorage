import { useEffect, useState } from "react";

function Dashboard() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const savedTasks = localStorage.getItem("tasks");
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
  }, []);

  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const pending = total - completed;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Dashboard Overview</h1>

      <div className="grid grid-cols-3 gap-6">
        <div className="bg-white shadow rounded p-5">
          <h2 className="text-gray-500">Total Tasks</h2>
          <p className="text-3xl font-bold mt-2">{total}</p>
        </div>

        <div className="bg-white shadow rounded p-5">
          <h2 className="text-gray-500">Completed</h2>
          <p className="text-3xl font-bold mt-2 text-green-600">
            {completed}
          </p>
        </div>

        <div className="bg-white shadow rounded p-5">
          <h2 className="text-gray-500">Pending</h2>
          <p className="text-3xl font-bold mt-2 text-red-600">
            {pending}
          </p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;