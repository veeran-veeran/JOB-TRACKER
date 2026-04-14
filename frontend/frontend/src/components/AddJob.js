import React, { useState } from "react";
import { addJob } from "../services/api";

function AddJob({ refreshJobs }) {
  const [form, setForm] = useState({
    company: "",
    role: "",
    status: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await addJob(form);

    setForm({
      company: "",
      role: "",
      status: "",
    });

    refreshJobs(); // 🔥 important
  };

  return (
    <div>
      <h2>Add Job</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="company"
          placeholder="Company"
          value={form.company}
          onChange={handleChange}
        />
        <input
          name="role"
          placeholder="Role"
          value={form.role}
          onChange={handleChange}
        />
        <input
          name="status"
          placeholder="Status"
          value={form.status}
          onChange={handleChange}
        />

        <button type="submit">Add Job</button>
      </form>
    </div>
  );
}

export default AddJob;