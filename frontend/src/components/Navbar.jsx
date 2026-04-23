import { Link } from "react-router-dom";
import { useLogout } from "../hooks/useLogout";
import { useAuthContext } from "../hooks/useAuthContext";
import { useState, useEffect } from "react";

const Navbar = () => {
  const { logout } = useLogout();
  const { user } = useAuthContext();
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.body.setAttribute("data-theme", "dark");
    } else {
      document.body.removeAttribute("data-theme");
    }
  }, [darkMode]);

  return (
    <header>
      <div className="container">
        <Link to="/">
          <h1>Rep<span>Stack</span></h1>
        </Link>
        <nav>
          {user && (
            <div>
              <span>{user.email}</span>
              <button onClick={() => logout()}>Log out</button>
            </div>
          )}
          {!user && (
            <div>
              <Link to="/login">Login</Link>
              <Link to="/signup">Signup</Link>
            </div>
          )}
          <button className="theme-toggle" onClick={() => setDarkMode(!darkMode)}>
            <span className="material-symbols-rounded">
              {darkMode ? "light_mode" : "dark_mode"}
            </span>
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;