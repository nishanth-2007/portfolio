
import NavbarItem from "./NavbarItem";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <>
      <nav className="navbar">
        <ul className="navbar-list">
          <NavbarItem text="About" path="/" />
          <NavbarItem text="Resume" path="/resume" />
          <NavbarItem text="Portfolio" path="/portfolio" />
          <NavbarItem text="Blog" path="/blog" />
          <NavbarItem text="Contact" path="/contact" />
        </ul>
      </nav>
    </>
  );
}

export default Navbar;
