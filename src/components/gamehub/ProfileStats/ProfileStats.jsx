import styles from './ProfileStats.module.css';

export default function ProfileStats({stats}){
    const winRate = stats.gamesPlayed > 0 ? Math.round(stats.wins / stats.gamesPlayed *100) + "%" : "-";

    const tiles = [
        {label : "Games played", value: stats.gamesPlayed },
        { label: "Wins",         value: stats.wins },
        { label: "Losses",       value: stats.losses },
        { label: "Draws",        value: stats.draws },
        { label: "Win rate",     value: winRate },
        { label: "MMR",          value: stats.mmr }
    ]

    return (
        <section>
            
        </section>
    )
}