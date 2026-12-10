import mayhemImg from "../../assets/images/mayhem-image.svg";
import classicImg from "../../assets/images/classic-image.svg";
import { Link, useNavigate, useParams } from "react-router";
import { useEffect, useState } from "react";
import facade from "../../apiFacade";
import styles from "./GameHubPage.module.css";

const MODES = {
  classic: {
    title: "CLASSIC",
    image: classicImg,
    description: "Pure unaltered classic chess",
    available: true,
  },
  mayhem: {
    title: "MAYHEM",
    image: mayhemImg,
    description:
      "Power-ups, good and evil AI, the base game is classic chess, but plays nothing like classic chess",
    available: false,
  },
};

export default function GameHubPage() {
  const { mode } = useParams();
  const config = MODES[mode];
  const navigate = useNavigate();

  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");
  const [starting, setStarting] = useState(false);

  useEffect(() => {
    if (!MODES[mode]) {
      return;
    }

    setStats(null); //shows loading when switching gamemode
    setError("");

    facade
      .getMyStats(mode)
      .then((data) => setStats(data))
      .catch((err) => {
        if (err.status) {
          err.fullError.then((e) => setError(e.message));
        } else {
          setError("Could not reach the server");
        }
      });
  }, [mode]);

  if (!config) {
    return (
      <div className={styles.hub}>
        <p>That game doesn't exist</p>
        <Link to="/">Back to the frontpage</Link>
      </div>
    );
  }

  function handlePlay() {
    setStarting(true);
    facade.startGame(mode)
      .then((game) => navigate("/game/" + game.id))
      .catch((err) => {
        if (err.status) {
          err.fullError.then((e) => setError(e.message));
        } else {
          setError("Could not reach the server");
        }
      })
      .finally(() => setStarting(false));
  }

  return (
    <div className={styles.hub} >
        <BackButton />

        <ModeBanner title={config.title} image={config.image} />

        <p className={styles.description}>{config.description}</p>
        <button className={styles.playButton} onClick={handlePlay} disabled={!config.available || starting}>{starting ? "Finding game..." : "Play"}</button>
        {error && <p className={styles.error} role="alert">{error}</p>}
        {!stats && !error && <p className={styles.loading}>Loading stats...</p>}
        {stats && <ProfileStats stats={stats} />}

    </div>
  )
}
