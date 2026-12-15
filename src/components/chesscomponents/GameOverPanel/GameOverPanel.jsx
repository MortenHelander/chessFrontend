import styles from "./GameOverPanel.module.css";

export default function GameOverPanel({ title, children }){
    return (
        <div className={styles.overlay} role="dialog" aria-label="Game over">
            <div className={styles.panel}>
                <h2 className={styles.title}>{title}</h2>
                <div className={styles.actions}>
                    {children}
                </div>
            </div>
        </div>
    )
}