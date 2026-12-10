import StatTile from '../StatTile/StatTile';
import styles from './ProfileStats.module.css';
import defaultAvatar from '../../../assets/images/default-avatar.png';

export default function ProfileStats({stats}){
    const winRate = stats.gamesPlayed > 0 ? Math.round(stats.wins / stats.gamesPlayed *100) + "%" : "-";

    const tiles = [
        {label : "Games played", value: stats.gamesPlayed },
        { label: "Wins",         value: stats.wins },
        { label: "Losses",       value: stats.losses },
        { label: "Draws",        value: stats.draws },
        { label: "Win rate",     value: winRate },
        { label: "MMR",          value: Math.round(stats.mmr) }
    ]

    return (
        <section className={styles.profileStats}>
            <div className={styles.profileHeader}>
                <img className={styles.avatar} src={stats.avatarUrl ?? defaultAvatar} alt="" />
                <h2>{stats.username}</h2>
            </div>
            <div className={styles.statGrid}>
                {tiles.map(tile => <StatTile key={tile.label} label={tile.label} value={tile.value} />)}
            </div>
            
        </section>
    )
}