import styles from "../styles/backbutton.module.css";

export default function ModeBanner({title, image}){
    return (
        <div className={styles.banner}>
            <img src={image} alt=""></img>
            <h1 className={styles.bannerTitle}>{title}</h1>
        </div>
    )
}