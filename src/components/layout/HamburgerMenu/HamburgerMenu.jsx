import { useState } from "react";
import { NavLink, useNavigate } from "react-router";
import Hamburger from 'hamburger-react';
import { useAuth } from "../../../contexts/AuthProvider/AuthProvider";


export default function HamburgerMenu(){
    const { logout, loggedIn } = useAuth();
    const navigate = useNavigate();
    const [open, setOpen] = useState(false);
    const menuClass = `burger-menu ${open ? "open" : ""}`;

    const closeMenu = () => setOpen(false);
    
    const handleLogout = ()=>{
    
        logout();
        navigate("/");
    }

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
                {loggedIn && menuLink("/hub/mayhem", "Mayhem")}
                {loggedIn && menuLink("/hub/classic", "Classic")}
                {loggedIn && menuLink("/puzzles", "Daily Puzzle")}
                {loggedIn && menuLink("/profile", "My profile")}
                {menuLink("/about", "About")}
                {loggedIn ? <button onClick={closeMenuAndLogout}>Logout</button> : menuLink("/login", "Login")}
            </nav>
        </div>
    )
}