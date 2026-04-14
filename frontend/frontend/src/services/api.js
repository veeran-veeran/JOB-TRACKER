const BASE_URL = "http://127.0.0.1:5000";

export const getJobs = async () => {
  try {
    const res = await fetch(`${BASE_URL}/jobs`);
    return await res.json();
  } catch (err) {
    console.error(err);
    return [];
  }
};

export const addJob = async (job) => {
  const res = await fetch(`${BASE_URL}/jobs`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(job),
  });

  return res.json();
};

export const updateJob = async (id, updatedData) => {
  await fetch(`http://127.0.0.1:5000/jobs/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(updatedData),
  });
};
export const deleteJob = async (id) => {
  await fetch(`http://127.0.0.1:5000/jobs/${id}`, {
    method: "DELETE",
  });
};