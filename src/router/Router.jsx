//  import { createBrowserRouter, } from "react-router";
// import RootLayout from "../layouts/RootLayout";
// import Home from "../pages/Home/Home";
// import Register from "../pages/register/Register";

//  const Router = createBrowserRouter([
//   { path: "/", 
//      Component: RootLayout,
//      children: [
//         {
//             index: true,
//             Component: Home
//         },
//         {
//             path: '/register',
//             Component: Register
//         }
//      ]
//   },
// ]);

// export default Router;



import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout";
import Home from "../pages/Home/Home";
import Register from "../pages/register/Register";
import SignIn from "../pages/Signin/SignIn";
import JobDetails from "../pages/JobDetails/JobDetails";
import PrivateRoutes from "../routs/PrivateRoutes";
import JobApply from "../pages/jobApply/JobApply";
import MyApplications from "../pages/Myaplications/MyApplications";



const router = createBrowserRouter([
  { 
    path: "/", 
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: Home
      },
      {
        path:'/jobs/:id',
        Component: JobDetails,
        loader: ({params}) => fetch(`http://localhost:5000/jobs/${params.id}`)
      },
      {
        path: 'jobApply/:id',
        element: <PrivateRoutes><JobApply></JobApply></PrivateRoutes>
      },
      {
        path:'myApplications',
        element: <PrivateRoutes><MyApplications></MyApplications></PrivateRoutes>
      },

      {
        path: 'register',
        Component: Register
      },
      {
        path: 'signIn',
        Component: SignIn
      }
    ]
  },
]);

export default router;
