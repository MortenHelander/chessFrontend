import { useCallback, useEffect, useState } from "react";
import facade from "../../apiFacade";
import sharedStyles from "../GamePage/GamePage.module.css";
import styles from "./DailyPuzzlePage.module.css";
import Board from "../../components/chesscomponents/Board/Board";
import GameOverPanel from "../../components/chesscomponents/GameOverPanel/GameOverPanel";
import { Link } from "react-router";
import BackButton from "../../components/gamehub/BackButton/BackButton";

export default function DailyPuzzlePage() {
  const [puzzle, setPuzzle] = useState(null);
  const [selected, setSelected] = useState(null);
  const [error, setError] = useState("");
  const [feedback, setFeedback] = useState(null); 
  const [sending, setSending] = useState(false);

  const loadPuzzle = useCallback(() => {
    facade
      .getDailyPuzzle()
      .then(setPuzzle)
      .catch((err) =>
        setError(err.status ? err.message : "Could not reach the server"),
      );
  }, []);

  useEffect(() => {
    loadPuzzle();
  }, [loadPuzzle]);

  if (!puzzle) {
    return error ? (
      <p className={sharedStyles.error}>{error}</p>
    ) : (
      <p className={sharedStyles.loading}>Loading puzzle...</p>
    );
  }

  //Derived values
  const myColor = puzzle.isWhitesTurn ? "w" : "b";
  const orientation = puzzle.isWhitesTurn ? "white" : "black";
  const status = puzzle.attempt?.status ?? "NOT_STARTED";
  const finished = status === "SOLVED" || status === "FAILED";
  const attemptsLeft = puzzle.attempt?.attemptsLeft ?? 10;
  const movesLeft = puzzle.attempt?.movesLeft ?? puzzle.movesToSolve;
  const lastMove = uciToMove(puzzle.lastPlayedMove);
  const legalTargets = selected ? (puzzle.legalMoves?.[selected] ?? []) : [];

  const isMine = (square) => puzzle.board[square]?.[0] === myColor;

  const handleSquareClick = (square) => {
    setFeedback(null);
    if (finished || sending) {
      return;
    }
    if (selected === null) {
      if (isMine(square)) {
        setSelected(square);
      }
      return;
    }
    if (square === selected) {
      setSelected(null);
      return;
    }
    if (isMine(square)) {
      setSelected(square);
      return;
    }
    if(!legalTargets.includes(square)){ //prevents user from constantly seeing "illegal move"
        setSelected(null);
        return;
    }
    sendMove(selected, square);
  };

  const sendMove = (from, to) => {
    const piece = puzzle.board[from];
    const lastRank = myColor === "w" ? "8" : "1";
    const promotionLetter = piece[1] === "P" && to[1] === lastRank ? "q" : null; //auto queen for now

    setSending(true);
    setError("");

    facade
      .playPuzzleMove({ from, to, promotionLetter })
      .then((res) => {
        setFeedback({ text: res.isCorrect ? "Correct!" : "Not quite, try again", correct: res.isCorrect});
        loadPuzzle();
      })
      .catch((err) => {
        if (err.status) {
          setError(err.message);
        } else {
          setError("Could not reach the server");
        }
      })
      .finally(() => {
        setSending(false);
        setSelected(null);
      });
  };

  return (
    <div className={sharedStyles.gamePage}>
      <div className={styles.header}>
        <BackButton path="/puzzles" />
        <p className={styles.info}>
          Find the best move for {orientation}
        </p>
      </div>

      <div className={sharedStyles.boardArea}>
        <Board
          board={puzzle.board}
          orientation={orientation}
          selected={selected}
          lastMove={lastMove}
          onSquareClick={handleSquareClick}
          legalTargets={legalTargets}
        />
        {finished && (
          <GameOverPanel
            title={
              status === "SOLVED" ? "Puzzle solved!" : "No more tries left"
            }
          >
            <Link to="/puzzles">Back to puzzle hub</Link>
          </GameOverPanel>
        )}
      </div>
      <div className={styles.puzzleBar}>
        <span className={styles.chip}>Moves left: {movesLeft}</span>
        <span className={styles.chip}>Attempts left: {attemptsLeft}</span>
      </div>
      <p className={styles.feedback + " " + (puzzle.isCorrect ? styles.correct : styles.wrong)} aria-live="polite">
        {feedback?.text}
      </p>
      {error && (
        <p className={sharedStyles.error} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

function uciToMove(uci) {
  if (!uci || uci.length < 4) {
    return null;
  }
  return { from: uci.slice(0, 2), to: uci.slice(2, 4) };
}
