import { Link } from "react-router";
import styles from './FrontPage.module.css'
import mayhem from '../../assets/images/mayhem-image.svg'
import classic from '../../assets/images/classic-image.svg'
import puzzle from '../../assets/images/puzzle-image.svg'

export default function Frontpage(){

    return(
        <div className={styles.frontpageContainer}>
            <div className={styles.gameModeList}>
            <Link to="/hub/mayhem" className={styles.gameModeCard}>
                <img src={mayhem}></img>
                <span className={`${styles.title} ${styles.mayhem}`}>MAYHEM</span>
                </Link>
            <Link to="/hub/classic" className={styles.gameModeCard}>
                <img src={classic}></img>
                <span className={`${styles.title} ${styles.classic}`}>CLASSIC</span>
                </Link>
            <Link to="/puzzles/daily" className={styles.gameModeCard}>
                <img src={puzzle}></img>
                <span className={`${styles.title} ${styles.puzzle}`}>DAILY PUZZLE</span>
                </Link>
            </div>
        </div>
    )
}