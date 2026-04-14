import React, { useState } from "react";
import JobList from "./components/JobList";
import AddJob from "./components/AddJob";
import "./App.css";

function App() {
  const [refresh, setRefresh] = useState(false);

  const refreshJobs = () => {
    setRefresh(prev => !prev);
  };

  return (
    <div className="container">
      <h1>🚀 Job Tracker</h1>
      <AddJob refreshJobs={refreshJobs} />
      <JobList refresh={refresh}  refreshJobs={refreshJobs} />
    </div>
  );
}

export default App;