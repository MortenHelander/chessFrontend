import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import facade from "../../apiFacade";
import styles from "../GameHubPage/GameHubPage.module.css";
import ModeBanner from "../../components/gamehub/ModeBanner/ModeBanner";
import puzzleImg from "../../assets/images/puzzle-image.svg";
import PuzzleStats from "../../components/puzzle/PuzzleStats/PuzzleStats";
import { useAuth } from "../../contexts/AuthProvider/AuthProvider";
import BackButton from "../../components/gamehub/BackButton/BackButton";

export default function PuzzleHubPage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [puzzle, setPuzzle] = useState(null);
  const [stats, setStats] = useState(null);
  const [puzzleError, setPuzzleError] = useState("");
  const [statsError, setStatsError] = useState("");

  useEffect(() => {

    facade
      .getDailyPuzzle()
      .then((data) => setPuzzle(data))
      .catch((err) => {
        if (err.status) {
          setPuzzleError(err.message);
        } else {
          setPuzzleError("Could not reach the server");
        }
      });

    facade
      .getMyPuzzleStats()
      .then((data) => setStats(data))
      .catch((err) => {
        if (err.status) {
          setStatsError(err.message);
        } else {
          setStatsError("Could not reach the server");
        }
      });
  }, []);

  const status = puzzle?.attempt?.status;
  let buttonText;
  if (!status) {
    buttonText = "Play";
  } else if (status === "IN_PROGRESS") {
    buttonText = "Continue";
  } else {
    buttonText = "View puzzle";
  }

  return (
    <div className={styles.hub}>
      <BackButton />
        <ModeBanner title="DAILY PUZZLE" image={puzzleImg}> 
            {puzzleError ? <p className={styles.error}>{puzzleError}</p> : 
            <button className={styles.playButton} disabled={!puzzle} onClick={ () => navigate("/puzzle/daily")}>{!puzzle ? "Loading" : buttonText}</button>}
        </ModeBanner>

        {puzzle && <p className={styles.description}>Todays puzzle rating is: {puzzle.rating}</p>}
        {status === "SOLVED" && <p>Solved today. Come again tomorrow!</p>}
        {statsError && <p className={styles.error}>{statsError}</p>}
        {stats && <PuzzleStats username={user.username} stats={stats} />}
    </div>
  )
}
