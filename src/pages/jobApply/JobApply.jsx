
import React from "react";
import { Link, useParams } from "react-router";
import UseAuth from "../../Hocks/UseAuth";
import axios from "axios";
import Swal from 'sweetalert2'

const JobApply = () => {
  const { id: jobId } = useParams();

  const { user } = UseAuth();
  console.log(jobId, user);

  const handleApplyFormSubmit = e => {
    e.preventDefault();
    const form = e.target;
    const linkedIn = form.linkedIn.value;
    const github = form.github.value;
    const resume = form.resume.value;

    console.log(linkedIn, github, resume);

    const application = {
      jobId,
      applicant: user.email,
      linkedIn,
      github,
      resume
    };

    axios.post('http://localhost:5000/applications', application)
      .then(res => {
        console.log(res.data);
        if (res.data.insertedId) {
          Swal.fire({
            position: "top-end",
            icon: "success",
            title: "Your application has been submitted!",
            showConfirmButton: false,
            timer: 1500
          });
        }
      })
      .catch(error => {
        console.log(error);
        Swal.fire({
          position: "top-end",
          icon: "error",
          title: "Submission failed! Try again.",
          showConfirmButton: false,
          timer: 1500
        });
      });
  };

  return (
    <div>
      <h3 className="text-4xl">
        Apply for this job: <Link to={`/job/${jobId}`}>Details</Link>{" "}
      </h3>

      <form onSubmit={handleApplyFormSubmit}>
        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">

          <label className="label">LinkedIn</label>
          <input type="url" name="linkedIn" className="input" placeholder="LinkedIn profile link" />

          <label className="label">Github</label>
          <input type="url" name="github" className="input" placeholder="Github profile link" />

          <label className="label">Resume Link</label>
          <input type="url" name="resume" className="input" placeholder="Resume link" />

          <input type="submit" value="Apply" className="submit text-center" />

        </fieldset>
      </form>
    </div>
  );
};

export default JobApply;
