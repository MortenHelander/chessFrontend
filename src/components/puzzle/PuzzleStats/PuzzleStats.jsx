import sharedStyles from "../../gamehub/ProfileStats/ProfileStats.module.css";
import styles from "./PuzzleStats.module.css";
import defaultAvatar from "../../../assets/images/default-avatar.png";
import StatTile from "../../gamehub/StatTile/StatTile";

export default function PuzzleStats({ username, stats }) {
  const solveRate = stats.solveRate ? stats.solveRate : " - ";
  const averageTries = stats.averageTries ? stats.averageTries : " - ";

  const tiles = [
    { label: "Solve-rate", value: solveRate },
    { label: "Total Played", value: stats.totalPlayed },
    { label: "Solved", value: stats.solved },
    { label: "Failed", value: stats.failed },
    { label: "Average tries", value: averageTries },
  ];

  return (
    <section className={sharedStyles.profileStats}>
      <div className={sharedStyles.profileHeader}>
        <img
          className={sharedStyles.avatar}
          src={stats.avatarUrl ?? defaultAvatar}
          alt=""
        />
        <h2>{username}</h2>
      </div>
      <div className={styles.grid}>
        {tiles.map((tile) => (
          <StatTile key={tile.label} label={tile.label} value={tile.value} />
        ))}
      </div>
    </section>
  );
}
