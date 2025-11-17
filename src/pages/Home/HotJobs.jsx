import React, { useEffect, useState } from "react";
import JobCard from "../Shared/jobCard";

const HotJobs = () => {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    let mounted = true;
    fetch("http://localhost:5000/jobs")
      .then((res) => res.json())
      .then((data) => {
        if (mounted) setJobs(data);
      })
      .catch((err) => {
        console.error("Failed to load jobs:", err);
      });
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div>
        <h2 className="text-4xl text-center">Hot Jobs Of the day</h2>
      <div className="grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2 gap-3">
        
      {
        jobs.map(job => <JobCard key={job._id} job={job} />)
      }
      </div>

    </div>
  );
};

export default HotJobs;
