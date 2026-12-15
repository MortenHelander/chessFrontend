import mayhemImg from "../../assets/images/mayhem-image.svg";
import classicImg from "../../assets/images/classic-image.svg";
import { Link, useNavigate, useParams } from "react-router";
import { useEffect, useState } from "react";
import facade from "../../apiFacade";
import styles from "./GameHubPage.module.css";
import BackButton from "../../components/gamehub/BackButton/BackButton"
import ModeBanner from "../../components/gamehub/ModeBanner/ModeBanner"
import ProfileStats from "../../components/gamehub/ProfileStats/ProfileStats"

const MODES = {
  classic: {
    title: "CLASSIC",
    image: classicImg,
    description: "Pure unaltered classic chess",
    available: true,
    apiMode: "CLASSIC"
  },
  mayhem: {
    title: "MAYHEM",
    image: mayhemImg,
    description:
      "Skill and luck both apply equally in the mayhem. Good luck.",
    available: false,
    apiMode: "FUN"
  },
};

export default function GameHubPage() {
  const { mode } = useParams();
  const config = MODES[mode];
  const navigate = useNavigate();

  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");
  const [phase, setPhase] = useState("idle"); //idle, joining, searching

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
          setError(err.message)
        } else {
          setError("Could not reach the server");
        }
      });
  }, [mode]);

  useEffect(() => {
    if(phase !== "searching"){
      return;
    }

    const timer = setInterval(() => {
      facade.getQueueStatus()
      .then((res) => {
        if(res.status === "MATCHED"){
          navigate("/game/" + res.gameId);
        }
        if(res.status === "NONE"){
          setPhase("idle");
        }
      })
      .catch(() => {}) //one failed poll, try again next time
  
    }, 2000)
    return () => {
      clearInterval(timer);
      facade.leaveQueue().catch(() => {})
    }
  }, [phase, navigate]);

  if (!config) {
    return (
      <div className={styles.hub}>
        <p>That game doesn't exist</p>
        <Link to="/">Back to the frontpage</Link>
      </div>
    );
  }

  function handlePlay() {
    setPhase("joining");
    setError("");
    facade.joinQueue(config.apiMode)
    .then((res) => {
      if(res.status === "MATCHED"){
        navigate("/game/" + res.gameId);
      }else{
        setPhase("searching");
      }
    }).catch((err) => {
      if (err.status) {
          setError(err.message)
        } else {
          setError("Could not reach the server");
        }
      setPhase("idle");
    })
  }

  return (
    <div className={styles.hub} >
        <BackButton />

        <ModeBanner title={config.title} image={config.image} >
          {phase === "searching" ? (
          <>
          <p className={styles.searchingText}>Finding opponent...</p>
             <button className={styles.cancelButton} onClick={() => setPhase("idle")}>Cancel</button>
             </>) 
             : (<button className={styles.playButton} onClick={handlePlay} disabled={!config.available || phase === "joining"}>
              {phase === "joining" ? "Joining..." : "Play"}
             </button>)}
             
        </ModeBanner>

        <p className={styles.description}>{config.description}</p>
        
        {error && <p className={styles.error} role="alert">{error}</p>}
        {!stats && !error && <p className={styles.loading}>Loading stats...</p>}
        {stats && <ProfileStats stats={stats} />}

    </div>
  )
}
