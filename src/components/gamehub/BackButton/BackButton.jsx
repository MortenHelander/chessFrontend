import { Link } from "react-router";
import styles from "./BackButton.module.css";

export default function BackButton({path = "/"}){
    return <Link to={path} className={styles.backButton}>
        <span aria-hidden="true">←</span>
        <span >Back</span>
    </Link>
}