// frontend/src/App.jsx
import { useEffect, useState } from "react";
import axios from "axios";
import UserList from "./components/UserList";

export default function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");

  const API_URL = "http://localhost:5000/api/users";

  // Fetch all users

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get(API_URL);
        setUsers(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchUsers();
  }, []);

  // Add new user
  const handleAddUser = async () => {
    if (!name || !email || !age) return;
    try {
      const res = await axios.post(API_URL, { name, email, age: Number(age) });
      setUsers([...users, res.data]); // Update UI immediately
      setName("");
      setEmail("");
      setAge("");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">User Management</h1>

      {/* Add User Form */}
      <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-md mb-6">
        <h2 className="text-xl font-semibold mb-4">Add New User</h2>
        <input
          type="text"
          placeholder="Name"
          className="w-full mb-2 p-2 border rounded"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="email"
          placeholder="Email"
          className="w-full mb-2 p-2 border rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="number"
          placeholder="Age"
          className="w-full mb-4 p-2 border rounded"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />
        <button
          onClick={handleAddUser}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded w-full transition"
        >
          Add User
        </button>
      </div>

      {/* User List */}
      <UserList users={users} />
    </div>
  );
}
