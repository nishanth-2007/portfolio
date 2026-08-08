import { NavLink } from "react-router-dom";

function NavbarItem({text,path}) {
    return (
        <>
            <li className="navbar-item">
                <NavLink
                
                    to={path}
                    className={({ isActive}) =>
                        isActive?"navbar-link active":"navbar-link"
                    }
                >{text} </NavLink>
            </li>
        </>
    );
}

export default NavbarItem;