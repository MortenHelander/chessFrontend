import '../styles/layout.css'
import '../styles/animated-background.css'
import logo from '/images/logo.svg'
import { Outlet, Link, useNavigate } from 'react-router'
import AnimatedBackground from './Animatedbackground'
import HamburgerMenu from './HamburgerMenu'
import facade from '../apiFacade'

export default function Layout({loggedIn, setLoggedIn}){
    const navigate = useNavigate();

    const handleLogout = ()=>{
    
        facade.logout();
        setLoggedIn(false);
        navigate("/");
    }

    return (
        <div className='layout'>
            <header className='layout-header'>
                <HamburgerMenu loggedIn={loggedIn} handleLogout={handleLogout} className="hamburger-icon"/>
                <Link to="/"><img src={logo} className='logo'/></Link>
            </header>
        <div className='layout-stage'>
            <AnimatedBackground />

            <main className='layout-main'>
                <Outlet />
            </main>
        </div>
        </div>
    )
}