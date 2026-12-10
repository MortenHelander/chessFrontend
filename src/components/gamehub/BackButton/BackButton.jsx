import { Link } from "react-router";
import styles from "../styles/backbutton.module.css";

export default function BackButton(){
    return <Link to="/" className={styles.BackButton}>
        <span aria-hidden="true">←</span>
        <span >Back</span>
    </Link>
}