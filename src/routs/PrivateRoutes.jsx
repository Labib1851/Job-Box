import React, { use } from 'react';
import { AuthContext } from '../Contexts/Authcontext/AuthContext';
import { Navigate, useLocation } from 'react-router';

const PrivateRoutes = ({children}) => {

   const {user, loading} = use(AuthContext);
   const location = useLocation();
   console.log(location.pathname)

   if(loading){
    return<span className="loading loading-infinity loading-lg"></span>
   }

   if(!user){
    return <Navigate to="/signIn" state={location.pathname}></Navigate>
   }


    return children;
};

export default PrivateRoutes;