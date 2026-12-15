import styles from "./PlayerCard.module.css";
import defaultAvatar from "../../../assets/images/default-avatar.png";

export default function PlayerCard({ player, isActive, mirrored }) {
  if (!player) {
    return (
      <div className={styles.card + " " + styles.empty}>
        Waiting for player...
      </div>
    );
  }

  const classes = [
    styles.card,
    isActive && styles.active,
    mirrored && styles.mirrored,
  ]
    .filter(Boolean)
    .join(" ");

  const colorClass = player.color === "WHITE" ? styles.white : styles.black;

  return (
    <div className={classes}>
      <img className={styles.avatar} src={defaultAvatar} alt="" />
      <div className={styles.info}>
        <span className={styles.username}>{player.username}</span>
        <span className={styles.details}>
          {player.color === "WHITE" ? "White" : "Black"}
          {player.isAi ? " · AI" : ""}
        </span>
      </div>
      <span className={styles.colorDot + " " + colorClass} aria-hidden="true" />
    </div>
  );
}
