import { useEffect, useState } from "react";
import { getAllTourists, addTourist, deleteTourist, updateTourist } from "./api";

function App() {
  const [tourists, setTourists] = useState([]);
  const [newTourist, setNewTourist] = useState({
    id: null,
    name: "",
    city: "",
    packageType: "",
    budget: ""
  });
  const [message, setMessage] = useState("");

  // Load all tourists when component mounts
  useEffect(() => {
    getAllTourists()
      .then(setTourists)
      .catch(err => {
        console.error("Error fetching tourists:", err);
        setMessage(`❌ Failed to load tourists: ${err.message}`);
      });
  }, []);

  // Handle form submission (Add or Update)
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      let result;
      if (newTourist.id) {
        // Update existing tourist
        result = await updateTourist(newTourist);
        setMessage(`✏️ ${result}`);
      } else {
        // Add new tourist
        result = await addTourist(newTourist);
        setMessage(`✅ ${result}`);
      }

      const updatedList = await getAllTourists();
      setTourists(updatedList);
      resetForm();

      setTimeout(() => setMessage(""), 3000);
    } catch (err) {
      console.error("Error saving tourist:", err);
      setMessage(`❌ Error: ${err.message}`);
      setTimeout(() => setMessage(""), 3000);
    }
  };

  // Handle delete
  const handleDelete = async (id) => {
    try {
      const result = await deleteTourist(id);
      setMessage(`🗑️ ${result}`);
      const updatedList = await getAllTourists();
      setTourists(updatedList);

      setTimeout(() => setMessage(""), 3000);
    } catch (err) {
      console.error("Error deleting tourist:", err);
      setMessage(`❌ Error deleting tourist: ${err.message}`);
      setTimeout(() => setMessage(""), 3000);
    }
  };

  // Reset form back to Add mode
  const resetForm = () => {
    setNewTourist({ id: null, name: "", city: "", packageType: "", budget: "" });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Tourist List</h1>

      {/* Feedback message */}
      {message && (
        <div style={{ marginBottom: "15px", color: message.startsWith("❌") ? "red" : "green" }}>
          {message}
        </div>
      )}

      <ul>
        {tourists.map(t => (
          <li key={t.id}>
            {t.name} from {t.city} — Package: {t.packageType}, Budget: {t.budget}
            <button onClick={() => handleDelete(t.id)} style={{ marginLeft: "10px" }}>
              Delete
            </button>
            <button onClick={() => setNewTourist(t)} style={{ marginLeft: "10px" }}>
              Edit
            </button>
          </li>
        ))}
      </ul>

      <h2>{newTourist.id ? "Update Tourist" : "Add Tourist"}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          value={newTourist.name}
          onChange={e => setNewTourist({ ...newTourist, name: e.target.value })}
        />
        <input
          type="text"
          placeholder="City"
          value={newTourist.city}
          onChange={e => setNewTourist({ ...newTourist, city: e.target.value })}
        />
        <input
          type="text"
          placeholder="Package Type"
          value={newTourist.packageType}
          onChange={e => setNewTourist({ ...newTourist, packageType: e.target.value })}
        />
        <input
          type="number"
          placeholder="Budget"
          value={newTourist.budget}
          onChange={e => setNewTourist({ ...newTourist, budget: e.target.value })}
        />
        <button type="submit">{newTourist.id ? "Update Tourist" : "Add Tourist"}</button>
        {newTourist.id && (
          <button type="button" onClick={resetForm} style={{ marginLeft: "10px" }}>
            Cancel Edit
          </button>
        )}
      </form>
    </div>
  );
}

export default App;
