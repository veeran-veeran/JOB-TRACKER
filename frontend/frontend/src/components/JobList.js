import React, { useEffect, useState } from "react";
import { getJobs, deleteJob,updateJob } from "../services/api";

function JobList({ refresh, refreshJobs}) {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const data = await getJobs();
      setJobs(data);
    };

    fetchData();
  }, [refresh]);


  return (
    <div>
      <h2>All Jobs ({jobs.length})</h2>

      {jobs.map((job) => (
        <div key={job.id} className="card actions">
          <h3>{job.company}</h3>
          <p>Role: {job.role}</p>
          <p>Status: {job.status}</p>

          <select
  value={job.status}
  onChange={async (e) => {
    await updateJob(job.id, { status: e.target.value });
    refreshJobs();
  }}
>
  <option>Applied</option>
  <option>Interview</option>
  <option>Rejected</option>
  <option>Selected</option>
</select>

          
  <button onClick={async () => {
  await deleteJob(job.id);
  refreshJobs();
}}>
  Delete
</button>
        </div>
      ))}
    </div>
  );
}

export default JobList;