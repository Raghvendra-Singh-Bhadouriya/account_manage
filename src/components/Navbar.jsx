import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/authContext";

const Navbar = () => {

  const { login } = useContext(AuthContext);

  return (
    <nav className="navbar fixed-top navbar-expand-lg navbar-light bg-light border">
      <div className="container d-flex justify-content-center align-items-center flex-column">
        <h5 className="text-center mb-3">This is Navbar.</h5>
        <div className="d-flex gap-4">
          <Link to="/" className="nav-link">
            Home
          </Link>

          {login ?
            <Link to="/profile" className="nav-link">
              Profile
            </Link>
            :
            <Link to="/login" className="nav-link">
              Login
            </Link>
          }
          
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
