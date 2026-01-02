import { useEffect, useState } from "react";
import axios from "axios";
<<<<<<< HEAD

function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [editId, setEditId] = useState(null);

  const API_URL = "http://localhost:5000/api/users";

  // Load users
  const loadUsers = async () => {
    const res = await axios.get(API_URL);
    setUsers(res.data);
  };

  // Add or Update user
  const handleSubmit = async () => {
    if (!name || !age) return;

    if (editId) {
      // UPDATE
      await axios.put(`${API_URL}/${editId}`, { name, age });
      setEditId(null);
    } else {
      // ADD
      await axios.post(API_URL, { name, age });
    }

    setName("");
    setAge("");
    loadUsers();
  };

  // Delete user
  const deleteUser = async (id) => {
    await axios.delete(`${API_URL}/${id}`);
    loadUsers();
  };

  // Edit user
  const editUser = (user) => {
    setName(user.name);
    setAge(user.age);
    setEditId(user._id);
  };

  // Cancel edit
  const cancelEdit = () => {
    setName("");
    setAge("");
    setEditId(null);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  return (
    <div style={styles.container}>
      <h2>MERN CRUD APP</h2>

      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={styles.input}
      />

      <input
        placeholder="Age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
        style={styles.input}
      />

      <div>
        <button onClick={handleSubmit} style={styles.primaryBtn}>
          {editId ? "Update" : "Add"}
        </button>

        {editId && (
          <button onClick={cancelEdit} style={styles.cancelBtn}>
            Cancel
          </button>
        )}
      </div>

      <ul style={styles.list}>
        {users.map((u) => (
          <li key={u._id} style={styles.listItem}>
            {u.name} ({u.age})
            <div>
              <button
                onClick={() => editUser(u)}
                style={styles.editBtn}
              >
                Edit
              </button>
              <button
                onClick={() => deleteUser(u._id)}
                style={styles.deleteBtn}
              >
                X
              </button>
            </div>
          </li>
        ))}
      </ul>
=======
import UserForm from "./components/UserForm";
import UserList from "./components/UserList";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);
  const [editUser, setEditUser] = useState(null);

  const fetchUsers = async () => {
    const res = await axios.get("http://localhost:5000/users");
    setUsers(res.data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="container">
      <h2>MERN CRUD App (Vite)</h2>

      <UserForm
        fetchUsers={fetchUsers}
        editUser={editUser}
        setEditUser={setEditUser}
      />

      <UserList
        users={users}
        fetchUsers={fetchUsers}
        setEditUser={setEditUser}
      />
>>>>>>> a23b2dd8653e7531d4b42c542f552cc5e7985b93
    </div>
  );
}

<<<<<<< HEAD
const styles = {
  container: {
    maxWidth: "400px",
    margin: "40px auto",
    background: "#fff",
    padding: "20px",
    borderRadius: "8px",
  },
  input: {
    width: "100%",
    padding: "8px",
    marginBottom: "10px",
  },
  primaryBtn: {
    padding: "6px 12px",
    marginRight: "8px",
    background: "#4CAF50",
    color: "#fff",
    border: "none",
  },
  cancelBtn: {
    padding: "6px 12px",
    background: "#999",
    color: "#fff",
    border: "none",
  },
  list: {
    marginTop: "20px",
    padding: 0,
  },
  listItem: {
    listStyle: "none",
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "8px",
  },
  editBtn: {
    marginRight: "6px",
    background: "#2196F3",
    color: "#fff",
    border: "none",
  },
  deleteBtn: {
    background: "#f44336",
    color: "#fff",
    border: "none",
  },
};

=======
>>>>>>> a23b2dd8653e7531d4b42c542f552cc5e7985b93
export default App;
