import { Link, NavLink } from "react-router";
import {
  SignedIn,
  SignedOut,
  SignInButton,
  UserButton,
} from "@clerk/clerk-react";
import useLoggedInUser from "../../hooks/useLoggedInUser";

const navitems = [
  { path: "/", pathName: "Home" },
  { path: "/about", pathName: "About" },
  { path: "/notice", pathName: "Notice" },
  { path: "/result", pathName: "Result" },
  { path: "/profile", pathName: "Profile" },
  { path: "/dashboard", pathName: "Dashboard" },
];

const Navbar = () => {
  const { user } = useLoggedInUser();
  const userRole = user?.data?.role;

  const filteredNavItems = navitems.filter(
    (item) => item.path !== "/dashboard" || userRole === "admin",
  );

  return (
    <nav className="navbar bg-base-100/80 backdrop-blur-md shadow-sm px-4 md:px-12 sticky top-0 z-50 border-b border-base-200">
      {/* Mobile Menu & Logo */}
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden p-1">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
            </svg>
          </div>
          <ul tabIndex={0} className="menu menu-sm dropdown-content bg-base-100 rounded-box z-50 mt-3 w-52 p-2 shadow-xl border border-base-200">
            {filteredNavItems?.map((item) => (
              <li key={item.path}>
                <NavLink 
                  to={item.path} 
                  className={({ isActive }) => isActive ? "text-primary font-bold bg-primary/10" : ""}
                >
                  {item.pathName}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
        
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-primary text-primary-content p-1.5 rounded-lg shadow-lg group-hover:rotate-12 transition-transform duration-300">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <span className="text-xl font-bold tracking-tight hidden sm:block">School <span className="text-primary">MS</span></span>
        </Link>
      </div>

      {/* Desktop Navigation */}
      <div className="navbar-center hidden lg:flex">
        <ul className="flex items-center gap-1 bg-base-200/50 p-1.5 rounded-full">
          {filteredNavItems?.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                  isActive 
                    ? "bg-white text-primary shadow-sm" 
                    : "hover:text-primary text-base-content/60"
                }`
              }
            >
              {item.pathName}
            </NavLink>
          ))}
        </ul>
      </div>

      {/* Auth Section */}
      <div className="navbar-end">
        <div className="flex items-center gap-4">
          <SignedOut>
            <button className="btn btn-primary btn-sm rounded-lg px-6">
              <SignInButton mode="modal" />
            </button>
          </SignedOut>
          
          <SignedIn>
            <div className="p-0.5 rounded-box ring-2 ring-primary/20 hover:ring-primary/50 transition-all duration-300 shadow-sm bg-white">
              <UserButton afterSignOutUrl="/" />
            </div>
          </SignedIn>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;