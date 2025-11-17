import React, { Suspense } from 'react';
import ApplicationSatats from './ApplicationSatats';
import ApplicationList from './ApplicationList';
import UseAuth from '../../Hocks/UseAuth';
import { myApplicationsPromise } from '../../api/ApplicationsApi';
 


 


const MyApplications = () => {
  
    const {user} = UseAuth();

    return (
        <div>
            <ApplicationSatats></ApplicationSatats>
            <Suspense fallback={'loading your applications'}>
                <ApplicationList myApplicationsPromise={myApplicationsPromise(user.email)}>
                    
                </ApplicationList>
            </Suspense>
        </div>
    );
}

export default MyApplications;




 
