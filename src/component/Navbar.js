import React from "react";
import { Link } from "react-router-dom";
import "../styles/Navbar.css";

const Navbar = () => {
  return (
    <div id="navbar">
      <h2 id="logo">Mark UP</h2>
      <h3>
        <Link to="/">Home</Link>
      </h3>
      <h3>
        <Link to="/products">Products</Link>
      </h3>
      <h3>
        <Link to="/about">About</Link>
      </h3>
    </div>
  );
};

export default Navbar;
