import { createBrowserRouter } from "react-router";
import HomeLayout from "../layouts/HomeLayout";
import DashBoard from "../layouts/DashBoard";
import Home from "../components/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Aboutus from "../pages/Aboutus";
import Coverage from "../pages/Coverage";
import Services from "../pages/Services";
import ContactUs from "../pages/Pricing";
import BeARider from "../pages/BeARider";
import Pricing from "../pages/Pricing";
import Error from "../pages/Error";
import AuthLayout from "../layouts/AuthLayout";
import ForgotPassword from "../pages/ForgotPassword";
import EnterCode from "../pages/EnterCode";

export const router = createBrowserRouter([
  // Home Layout
  {
    path: "/",
    element: <HomeLayout />,
    errorElement:<Error/>,
    children:[
       {
        index:true,
        element:<Home/>
       },
       {
        path:'/about-us',
        element:<Aboutus/>
       },
       {
        path:'/coverage',
        element:<Coverage/>
       },
       {
        path:'/services',
        element:<Services/>
       },
       {
        path:'/pricing',
        element:<Pricing/>
       },
       {
        path:'/be-a-rider',
        element:<BeARider/>
       },

    ]
  },

  //   dashboard layout
  {
    path: "dashboard",
    element: <DashBoard></DashBoard>,
  },
  // auth layout
  {
    path:'/',
    element:<AuthLayout/>,
    children:[
      {
        path:'/login',
        element:<Login/>
       },
       {
        path:'/register',
        element:<Register/>
       },
       {
        path:'/forgot-password',
        element:<ForgotPassword/>
       },
       {
        path:'/verify-code',
        element:<EnterCode/>
       }
    ]
  }
]);
