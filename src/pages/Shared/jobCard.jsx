import React from "react";
import { HiLocationMarker } from "react-icons/hi";
import { Link } from "react-router";

const jobCard = ({job}) => {
  const {title,location,_id,company,salaryRange,description,requirements,cartegory,jobType,company_logo} = job
  return (
    <div>
      <div className="card bg-base-100 w-96 shadow-sm">
       <div className="flex">
         <figure>
          <img
            src={company_logo}
            className="w-16"
            alt="Shoes"
          />
        </figure>
         <div className="">
        <h3 className="text-2xl">
          {company}
        </h3>
        <p className="flex gap-2 items-center"> <HiLocationMarker />{location}</p>
       </div>
       </div>
      
        <div className="card-body">
          <h2 className="card-title">
            {title}
            <div className="badge badge-secondary">NEW</div>
          </h2>
          <p>Salary: {salaryRange.mai} - {salaryRange.max} {salaryRange.currency} </p>
          <p>
             {description}
          </p>
          <div className="card-actions  ">
            {
              requirements.map((skill,index) => <div  
              key= {index}
              className="badge badge-outline">{skill}</div>)
            }
            
           
          </div>
          <div className="card-actions justify-end">
              <Link to ={`/jobs/${_id}`}><button className="btn btn-primary">Apply Now</button></Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default jobCard;
