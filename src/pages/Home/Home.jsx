import React from 'react';
import Banar from './Banar';
import HotJobs from './HotJobs';
import { Suspense } from 'react';
 


const Home = () => {

    const jobPromise = fetch('http://localhost:5000/jobs')
    .then(res => res.json())
    

    return (
        <div>
            <Banar></Banar>
            <Suspense fallback={'Loading hot jobs '}>
                <HotJobs jobPromise={jobPromise}></HotJobs>
            </Suspense>
             
        </div>
    );
};

export default Home;