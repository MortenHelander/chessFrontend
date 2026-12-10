import styles from './StatTile.module.css';

export default function StatTile({ label, value}){

    return (
        <div className={styles.statTile}>
            <span className={styles.statLabel}>{label}</span>
            <span className={styles.statValue}>{value}</span>
        </div>
    )
}