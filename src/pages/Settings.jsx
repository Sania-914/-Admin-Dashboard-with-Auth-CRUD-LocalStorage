import { useState, useEffect } from "react";

function Settings() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");

  // Load saved user data
  useEffect(() => {
    const savedUser = localStorage.getItem("user");

    if (savedUser) {
      const parsedUser = JSON.parse(savedUser);
      setUsername(parsedUser.username);
      setEmail(parsedUser.email);
    }
  }, []);

  // Save changes
  const handleSave = () => {
    const userData = {
      username,
      email,
    };

    localStorage.setItem("user", JSON.stringify(userData));
    alert("Changes Saved Successfully ✅");
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Settings</h1>

      <div className="bg-white shadow rounded p-5 space-y-4">
        <div>
          <label className="block text-gray-600">Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="mt-1 w-full border rounded p-2"
          />
        </div>

        <div>
          <label className="block text-gray-600">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1 w-full border rounded p-2"
          />
        </div>

        <button
          onClick={handleSave}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
        >
          Save Changes
        </button>
      </div>
    </div>
  );
}

export default Settings;