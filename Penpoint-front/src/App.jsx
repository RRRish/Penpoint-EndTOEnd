import { useState, useEffect } from "react";
import "./App.css";
import { Outlet } from "react-router-dom";
import Cookies from "js-cookie";
import { useDispatch } from "react-redux";
import { login, logout } from "./store/authSlice";
import Headers from "./compnents/Headers";


function App() {
  const [user, setUser] = useState(true);
  const dispatch = useDispatch();

  useEffect(() => {
    let data;
    const fetchData = async () => {
      try {
        const res = await fetch("http://localhost:3000/pen/authRoutes/user", {
          credentials: "include", // sends the jwt_token cookie
        });
        data = await res.json();
        // console.log("Fetched user data:", data);
        if (res.ok) {
          dispatch(login( data ));
          // console.log("Fetched user data:", data);
        } else {
          dispatch(logout());
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
      finally {
        setUser(data);
      }
    };
    fetchData();
    // console.log("User state after fetch:", user);
  }, []);
  return  (
    <>
      <div>
        <Headers/>
        <main>
          <Outlet />
        </main>
      </div>
    </>
  ) 
}

export default App;
