import React from "react";
import UseAuth from "../../Hocks/UseAuth";
import axios from "axios";
import Swal from "sweetalert2";

const AddJob = () => {
  const { user } = UseAuth();

  const handleAddAJob = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    // process salary range data
    const { min_salary, max_salary, currency, ...newJob } = data;
    newJob.salaryRange = { min_salary, max_salary, currency };

    // process requirements
    const requirementsString = newJob.requirements;
    const requirementsDirty = requirementsString.split(",");
    newJob.requirements = requirementsDirty;
    console.log(requirementsDirty);

    // process responsibilities
    newJob.responsibilities = newJob.responsibilities
      .split(",")
      .map((res) => res.trim());

    newJob.status = "active";

    console.log(newJob);
    // save job to database
    axios
      .post("http://localhost:5000/jobs", newJob)
      .then((res) => {
        if (res.data.insert) {
           Swal.fire({
            position: "top-end",
            icon: "success",
            title: "This new Job has been saved and published",
            showConfirmButton: false,
            timer: 1500,
          });
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-6 text-center">Add a New Job</h2>
      <form onSubmit={handleAddAJob} className="space-y-6">
        {/* Basic Info */}
        <fieldset className="fieldset bg-base-200 border border-base-300 rounded-box p-4">
          <legend className="fieldset-legend font-semibold">Basic Info</legend>

          <label className="label">Job Title</label>
          <input
            type="text"
            name="title"
            className="input w-full"
            placeholder="Job title"
          />

          <label className="label">Company Name</label>
          <input
            type="text"
            name="company"
            className="input w-full"
            placeholder="Company Name"
          />

          <label className="label">Location</label>
          <input
            type="text"
            name="location"
            className="input w-full"
            placeholder="Location"
          />

          <label className="label">Company Logo URL</label>
          <input
            type="text"
            name="company_logo"
            className="input w-full"
            placeholder="Logo URL"
          />
        </fieldset>

        {/* Job Type */}

        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-full border p-4">
          <legend className="fieldset-legend"> </legend>
          <div className="filter">
            <input
              className="btn filter-reset"
              type="radio"
              name=" jobType"
              aria-label="All"
            />
            <input
              className="btn"
              type="radio"
              name=" jobType"
              value={"On-Site"}
              aria-label="On-Site"
            />
            <input
              className="btn"
              type="radio"
              name=" jobType"
              value={"Remote"}
              aria-label="Remote"
            />
            <input
              className="btn"
              type="radio"
              name=" jobType"
              value={"Hybrid"}
              aria-label="Hybrid"
            />
          </div>
        </fieldset>

        {/* Job Category */}
        <fieldset className="fieldset bg-base-200 border border-base-300 rounded-box p-4">
          <legend className="fieldset-legend font-semibold">
            Job Category
          </legend>
          <select name="category" className="select w-full">
            <option disabled selected>
              Choose Job Category
            </option>
            <option>Engineering</option>
            <option>Marketing</option>
            <option>Finance</option>
          </select>
        </fieldset>

        {/* Application Deadline */}
        <fieldset className="fieldset bg-base-200 border border-base-300 rounded-box p-4">
          <legend className="fieldset-legend font-semibold">
            Application Deadline
          </legend>
          <input type="date" name="deadline" className="input w-full" />
        </fieldset>

        {/* Salary Range */}
        <fieldset className="fieldset bg-base-200 border border-base-300 rounded-box p-4">
          <legend className="fieldset-legend font-semibold">
            Salary Range
          </legend>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="label">Minimum Salary</label>
              <input
                type="number"
                name="min_salary"
                className="input w-full"
                placeholder="Min Salary"
              />
            </div>
            <div>
              <label className="label">Maximum Salary</label>
              <input
                type="number"
                name="max_salary"
                className="input w-full"
                placeholder="Max Salary"
              />
            </div>

            <div>
              <label className="label">Currency</label>
              <select name="currency" className="select w-full" required>
                <option value="" disabled selected>
                  Select Currency
                </option>
                <option value="BDT">BDT</option>
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
              </select>
            </div>
          </div>
        </fieldset>

        {/* Job Description */}
        <fieldset className="fieldset bg-base-200 border border-base-300 rounded-box p-4">
          <legend className="fieldset-legend font-semibold">
            Job Description
          </legend>
          <textarea
            name="description"
            className="textarea w-full"
            placeholder="Write job description..."
          ></textarea>
        </fieldset>

        {/* Requirements */}
        <fieldset className="fieldset bg-base-200 border border-base-300 rounded-box p-4">
          <legend className="fieldset-legend font-semibold">
            Job Requirements
          </legend>
          <textarea
            name="requirements"
            className="textarea w-full"
            placeholder="Separate with commas..."
          ></textarea>
        </fieldset>

        {/* Responsibilities */}
        <fieldset className="fieldset bg-base-200 border border-base-300 rounded-box p-4">
          <legend className="fieldset-legend font-semibold">
            Job Responsibilities
          </legend>
          <textarea
            name="responsibilities"
            className="textarea w-full"
            placeholder="Separate with commas..."
          ></textarea>
        </fieldset>

        {/* HR Info */}
        <fieldset className="fieldset bg-base-200 border border-base-300 rounded-box p-4">
          <legend className="fieldset-legend font-semibold">
            HR Related Info
          </legend>

          <label className="label">HR Name</label>
          <input
            type="text"
            name="hr_name"
            className="input w-full"
            placeholder="HR Name"
          />

          <label className="label">HR Email</label>
          <input
            type="email"
            name="hr_email"
            defaultValue={user.email}
            className="input w-full"
            placeholder="HR Email"
          />
        </fieldset>

        <button type="submit" className="btn btn-primary w-full mt-4">
          Add Job
        </button>
      </form>
    </div>
  );
};

export default AddJob;
