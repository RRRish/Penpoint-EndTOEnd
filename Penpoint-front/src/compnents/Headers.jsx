// import { use } from "react";
// import { useNavigate } from "react-router-dom";
// import { Link } from "react-router-dom";
// import { useSelector } from "react-redux";

// function Headers() {
//     const navigate = useNavigate();
//     const auth=useSelector((state)=>state.auth.status);
//     const authd=useSelector((state)=>state.auth.userData);
//     console.log("Auth status in Headers:", auth);
//     console.log(":", authd);
//     const NavItems=[
//         {
//          name:"Home",
//          path:"/"
//         },
//         {
//          name:"Posts",
//          path:"/posts"
//         },
//     ]
//     return (
//       <>
//         <div>
//           <ul>
//             {NavItems.map((item) => (
//               <li key={item.name}>
//                 <Link to={item.path}>{item.name}</Link>
//               </li>
//             ))}
//           </ul>
//           {auth === true ? (
//             <button onClick={() => navigate("/logout")}>Logout</button>
//           ) : (
//             <>
//             <div className="flex gap-2 bg-amber-200 py-2 px-4 rounded-md my-2 mx-0">
//             <button onClick={() => navigate("/login")}>Login</button>
//             </div>
//             <button onClick={() => navigate("/signin")}>signin</button>
//             </>
//           )}
//         </div>
//       </>
//     );}
//     export default Headers;

import { useState } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

const NavItems = [
  { name: "Home", path: "/" },
  { name: "Posts", path: "/posts" },
  { name: "Services", path: "/services" },
  { name: "Contact", path: "/contact" },
];

export default function Headers() {
    const Logo="https://ik.imagekit.io/2gwwwfaba/PenPoitn_LOGO.png"; 
    const auth = useSelector((state) => state.auth.status);
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const go = (path) => {
    setOpen(false);
    navigate(path);
  };
  
  
  const linkClass = ({ isActive }) =>
    `rounded-full px-4 py-2 text-sm font-medium transition-colors ${
      isActive
        ? "bg-white text-slate-900 shadow-sm"
        : "text-slate-600 hover:text-slate-900"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        {/* Brand */}
        <Link
          to="/"
          className="flex items-center gap-2 text-lg font-bold text-slate-900"
        >
          <img
            src={Logo}
            alt="PenPoint logo"
            className="h-10 w-20 rounded-lg object-contain"
          />
        
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 rounded-full bg-slate-100 p-1 md:flex">
          {NavItems.map((item) => (
            <li key={item.name}>
              <NavLink
                to={item.path}
                className={linkClass}
                end={item.path === "/"}
              >
                {item.name}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 md:flex">
          {auth === true ? (
            <button
              onClick={() => go("/logout")}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              Logout
            </button>
          ) : (
            <>
              <button
                onClick={() => go("/login")}
                className="rounded-lg px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
              >
                Login
              </button>
              <button
                onClick={() => go("/signin")}
                className="rounded-lg bg-amber-400 px-4 py-2 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-amber-500 active:translate-y-px"
              >
                Sign up
              </button>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
          className="rounded-lg border border-slate-200 p-2 text-slate-700 md:hidden"
        >
          <svg
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            {open ? (
              <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="space-y-1 border-t border-slate-200 bg-white px-4 py-3 md:hidden">
          {NavItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === "/"}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `block rounded-lg px-3 py-2 font-medium ${
                  isActive
                    ? "bg-amber-100 text-amber-900"
                    : "text-slate-600 hover:bg-slate-50"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}

          <div className="flex gap-2 pt-2">
            {auth === true ? (
              <button
                onClick={() => go("/logout")}
                className="w-full rounded-lg border border-slate-300 py-2 font-semibold text-slate-700"
              >
                Logout
              </button>
            ) : (
              <>
                <button
                  onClick={() => go("/login")}
                  className="w-full rounded-lg border border-slate-300 py-2 font-semibold text-slate-700"
                >
                  Login
                </button>
                <button
                  onClick={() => go("/signin")}
                  className="w-full rounded-lg bg-amber-400 py-2 font-semibold text-slate-900"
                >
                  Sign up
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
