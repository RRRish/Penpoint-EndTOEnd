import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout as reduxLogout } from "../store/authSlice";

export default function Logout() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    const performLogout = async () => {
      try {
        const res = await fetch("http://localhost:3000/pen/authRoutes/logout", {
          method: "POST",
          credentials: "include", // sends the jwt_token cookie
        });
        if (res.ok) {
          dispatch(reduxLogout());
          navigate("/login");
        }
      } catch (error) {
        console.error("Logout failed:", error);
      }
    };

    performLogout();
  }, [dispatch, navigate]);
}
