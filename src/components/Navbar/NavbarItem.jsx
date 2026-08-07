function NavbarItem({text}) {
    return (
        <>
            <li className="navbar-item">
                <button className="navbar-link"  >{text}</button>
            </li>
        </>
    );
}

export default NavbarItem;