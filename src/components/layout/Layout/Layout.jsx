import './Layout.css'
import "../AnimatedBackground/AnimatedBackground.css";
import logo from '/images/logo.svg'
import { Outlet, Link } from 'react-router'
import AnimatedBackground from '../AnimatedBackground/Animatedbackground'
import HamburgerMenu from '../HamburgerMenu/HamburgerMenu'

export default function Layout(){

    return (
        <div className='layout'>
            <header className='layout-header'>
                <HamburgerMenu />
                <Link to="/"><img src={logo} className='logo' alt='Chaoss - front page'/></Link>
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