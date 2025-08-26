import { createBrowserRouter } from "react-router-dom";

import App from "../../App";

import CreateEvent from "../Assests/CreateEvent";
import SignUp from "../Logs/SignUp";
import Signin from "../Logs/Signin";

import Users from "../Users/Users";
import Settings from "../Users/Settings";
import AuthLayout from "../Layout/AuthLayout";
import PrivateRoute from "./PrivateRoute";

import Event from "../Users/Event";
import MyEvent from "../Users/MyEvent";


const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    loader: () => fetch("http://localhost:3000/event"),
  },
  {
    path: "/event",
    element: (
      <PrivateRoute>
        <CreateEvent />
      </PrivateRoute>
    ),
  },



  {
    path: "/users",
    element: <Users />,
  },
  {
    path: "/user_update",
    element: <Settings />,
  },
  {
    path: "/myevent",
    element: <MyEvent />,
  },
  {
    path: "/event/:id",
    element: <Event />,
    loader: async ({ params }) => {
      const res = await fetch(`http://localhost:3000/event/${params.id}`);
      if (!res.ok) {
        throw new Response("Event Not Found", { status: 404 });
      }
      return res.json();
    },
  },

  {
    path: "auth",
    element: <AuthLayout />,
    children: [
      {
        path: "/auth/signin",
        element: <Signin />,
      },
      {
        path: "/auth/signup",
        element: <SignUp />,
      },
    ],
  },

  {
    path: "/*",
    element: <h2>Error404</h2>,
  },

  
]);

export default router;
