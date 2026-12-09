import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Posts from "./pages/posts.jsx";
import AddPost from "./pages/AddPost.jsx";
import EditPost from "./pages/editpost.jsx";
import PostDetails from "./pages/PostDetails.jsx";
import Logout from "./compnents/Logout.jsx";
import Signin from "./pages/Signin.jsx";
import { Provider } from "react-redux";
import store from "./store/store.js";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/logout",
        element: <Logout />,
      },
      {
        path: "/signin",
        element: <Signin />,
      },
      {
        path: "/Posts",
        element: <Posts />,
      },
      {
        path: "/AddPost",
        element: <AddPost />,
      },
      {
        path: "/EditPost/:id",
        element: <EditPost />,
      },
      {
        path: "/PostDetails/:id",
        element: <PostDetails />,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>,
);
