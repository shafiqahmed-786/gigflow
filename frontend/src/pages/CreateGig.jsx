import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

const CreateGig = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [budget, setBudget] = useState("");
  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      await api.post("/gigs", {
        title,
        description,
        budget,
      });
      navigate("/");
    } catch (error) {
      alert("Failed to create gig");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-16 bg-white p-6 shadow">
      <h2 className="text-2xl font-bold mb-4">Create Gig</h2>

      <form onSubmit={submitHandler} className="space-y-4">
        <input
          type="text"
          placeholder="Gig Title"
          className="w-full border p-2"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Description"
          className="w-full border p-2"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          type="number"
          placeholder="Budget"
          className="w-full border p-2"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
        />

        <button className="w-full bg-blue-600 text-white py-2">
          Create Gig
        </button>
      </form>
    </div>
  );
};

export default CreateGig;
