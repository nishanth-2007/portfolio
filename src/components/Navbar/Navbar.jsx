import "./Navbar.css";
import NavbarItem from "./NavbarItem";

function Navbar() {
  return (
    <>
      <nav className="navbar">
        <ul className="navbar-list">
          <NavbarItem text="About" />
          <NavbarItem text="Resume" />
          <NavbarItem text="Portfolio" />
          <NavbarItem text="Blog" />
          <NavbarItem text="Contact" />
        </ul>
      </nav>
    </>
  );
}

export default Navbar;
