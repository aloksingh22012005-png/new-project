import { useState } from "react";
import { db } from "../firebase";
import { collection, addDoc } from "firebase/firestore";

function AddTrip() {
  const [title, setTitle] = useState("");
  const [destination, setDestination] = useState("");

  const handleAddTrip = async (e) => {
    e.preventDefault();

    try {
      await addDoc(collection(db, "trips"), {
        title,
        destination,
        createdAt: new Date()
      });

      alert("Trip Added Successfully!");
      setTitle("");
      setDestination("");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <h2>Add Trip</h2>
      <form onSubmit={handleAddTrip}>
        <input
          type="text"
          placeholder="Trip Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <br />

        <input
          type="text"
          placeholder="Destination"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
        />
        <br />

        <button type="submit">Add Trip</button>
      </form>
    </div>
  );
}

export default AddTrip;