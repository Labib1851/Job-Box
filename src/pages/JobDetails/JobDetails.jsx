
import React from 'react';
import { Link, useLoaderData } from 'react-router';

const JobDetails = () => {
    const {title,_id,company} =  useLoaderData();
    return (
        <div>
            <h2 className='text-6xl'>Job Details: {title}</h2>
            <p className='text-teal-400 text-4xl'> Company:{company}</p>
            <Link to={`/jobApply/${_id}`}><button className="btn btn-primary">Apply Now</button></Link>
        </div>
    );
};

export default JobDetails;
