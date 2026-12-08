import { NavLink } from "react-router";
import styles from '../styles/frontpage.module.css'
import mayhem from '/images/mayhem-image.svg'
import classic from '/images/classic-image.svg'
import puzzle from '/images/puzzle-image.svg'

export default function Frontpage(){

    return(
        <div className={styles.frontpageContainer}>
            <div className={styles.gameModeList}>
            <NavLink to="/mayhem" className={styles.gameModeCard}>
                <img src={mayhem}></img>
                <span className={`${styles.title} ${styles.mayhem}`}>MAYHEM</span>
                </NavLink>
            <NavLink to="/classic" className={styles.gameModeCard}>
                <img src={classic}></img>
                <span className={`${styles.title} ${styles.classic}`}>CLASSIC</span>
                </NavLink>
            <NavLink to="dailypuzzle" className={styles.gameModeCard}>
                <img src={puzzle}></img>
                <span className={`${styles.title} ${styles.puzzle}`}>DAILY PUZZLE</span>
                </NavLink>
            </div>
        </div>
    )
}