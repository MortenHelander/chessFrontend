import '../styles/layout.css'
import '../styles/animated-background.css'
import logo from '/images/logo.svg'
import { Outlet, Link } from 'react-router'
import AnimatedBackground from './Animatedbackground'

export default function Layout(){

    return (
        <div className='layout'>
            <header className='layout-header'>
                <img src={logo} className='logo'/>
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