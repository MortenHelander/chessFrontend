import { NavLink } from "react-router";
import styles from '../styles/frontpage.module.css'
import mayhem from '/images/mayhem.svg'

export default function Frontpage(){

    return(
        <div className="frontpage-container">
            <div className={styles.mayhemContainer}><img src={mayhem}></img></div>
            <div className={styles.classicContainer}></div>
            <div className={styles.puzzleContainer}></div>
        </div>
    )
}