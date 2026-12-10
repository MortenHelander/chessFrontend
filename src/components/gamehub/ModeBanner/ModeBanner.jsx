import styles from "./ModeBanner.module.css";

export default function ModeBanner({title, image, children}){
    return (
        <div className={styles.wrapper}>
            <h1 className={styles.bannerTitle}>{title}</h1>
        <div className={styles.banner}>
            <img src={image} alt=""></img>
            <div className={styles.content}>
                {children}
            </div>
        </div>
        </div>
    )
}