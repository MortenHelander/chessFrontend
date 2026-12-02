import { useState } from "react";
import { NavLink } from "react-router";
import Hamburger from 'hamburger-react';

export default function HamburgerMenu({loggedIn, handleLogout}){
    const [open, setOpen] = useState(false);
    const menuClass = `burger-menu ${open ? "open" : ""}`;


    const closeMenu = () => setOpen(false);

    const closeMenuAndLogout = () => {
        closeMenu();
        handleLogout();
    } 

    const menuLink = (path, linkName) => {

        return <NavLink to={path} onClick={closeMenu}>{linkName}</NavLink>
    }


    return (
        <div className="burger-menu-wrapper">
            <div className="burger-button">
            <Hamburger 
            size={30}
            toggled={open}
            toggle={setOpen}
            />
            </div>
            <nav className={menuClass} >
                {menuLink("/", "Frontpage")}
                {loggedIn ? <button onClick={closeMenuAndLogout}>Logout</button> : menuLink("/login", "Login")}
            </nav>
        </div>
    )
}