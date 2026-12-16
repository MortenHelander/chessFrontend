import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import facade from "../../apiFacade";

export default function DailyPuzzlePage() {
/*
  const navigate = useNavigate();

  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");
  const [finding, setFinding] = useState("idle");

  useEffect(() => {

    setStats(null);
    setError("");

    facade.getMyPuzzleStats()
    .then((data) => setStats(data))
    .catch((err) => {
        if (err.status) {
          setError(err.message)
        } else {
          setError("Could not reach the server");
        }
      });
  }, []);

  useEffect(() => {

    setFinding("finding puzzle...");
    
    facade.getDailyPuzzle()
    .then((res) => {
        if(res.movesToSolve === 0){
            
        }
    })
  })*/
}
