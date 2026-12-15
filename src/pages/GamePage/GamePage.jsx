import { Link, useParams } from "react-router";
import { useAuth } from "../../contexts/AuthProvider/AuthProvider";
import { useCallback, useEffect, useState } from "react";
import facade from "../../apiFacade";
import styles from "./GamePage.module.css";
import { resultText } from "../../utils/resultText";
import Board from "../../components/chesscomponents/Board/Board";
import PlayerCard from "../../components/chesscomponents/PlayerCard/PlayerCard";
import GameOverPanel from "../../components/chesscomponents/GameOverPanel/GameOverPanel";

export default function GamePage() {
  const { id } = useParams();
  const { user } = useAuth();

  //state
  const [game, setGame] = useState(null);
  const [selected, setSelected] = useState(null);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false); //true while move request is being send
  const [confirmResign, setConfirmResign] = useState(false);

  const loadGame = useCallback(() => {
    facade
      .getGame(id)
      .then(setGame)
      .catch((err) =>
        setError(err.status ? err.message : "Could not reach the server"),
      );
  }, [id]);

  useEffect(() => {
    loadGame();
  }, [loadGame]);

  useEffect(() => {
    const socket = new WebSocket(facade.getGameSocketUrl(id));

    socket.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.type === "GAME_UPDATED") {
        setGame(data.payload);
        setSelected(null);
      }
    };
    let closedByUs = false;

    socket.onclose = () => {
      if (!closedByUs) loadGame(); //try to re-sync from server if connection is not closed by the user
    };

    return () => {
      closedByUs = true;
      socket.close();
    };
  }, [id, loadGame]);

  if (!game) {
    return error ? (
      <p className={styles.error}>{error}</p>
    ) : (
      <p className={styles.loading}>Loading game...</p>
    );
  }

  //Derived Values

  const me = game.players.find((p) => p.username === user.username); //undifined here is = spectator
  const opponent = game.players.find((p) => p !== me);
  const myColor = me?.color;
  const myLetter = myColor === "WHITE" ? "w" : "b";
  const isMyTurn = me && game.isWhitesTurn === (myColor === "WHITE");
  const gameOver = game.gameStatus !== "IN_PROGRESS";
  const orientation = myColor === "BLACK" ? "black" : "white";
  const legalTargets = selected ? (game.legalMoves?.[selected] ?? []) : [];

  //Clicking Squares
  const isMine = (square) => game.board[square]?.[0] === myLetter; //if piece is on square get "w" or "b" to check

  const handleSquareClick = (square) => {
    if (gameOver || !isMyTurn || sending) {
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
    sendMove(selected, square);
  };

  const sendMove = (from, to) => {
    const piece = game.board[from];
    const lastRank = myColor === "WHITE" ? "8" : "1";
    const promotionLetter = piece[1] === "P" && to[1] === lastRank ? "q" : null; //auto queen for now

    setSending(true);
    setError("");
    facade
      .makeMove(id, { from, to, promotionLetter })
      .then(setGame)
      .catch((err) => {
        if (err.status === 409) {
          loadGame();
        } else {
          setError(err.status ? err.message : "Could not reach the server");
        }
      })
      .finally(() => {
        setSending(false);
        setSelected(null);
      });
  };

  //Resign
  const handleResign = () => {
    if (sending) {
      return;
    }
    if (!confirmResign) {
      setConfirmResign(true);
      return;
    }
    setSending(true);
    facade
      .resign(id)
      .then(setGame)
      .catch((err) => {
        if (err.status === 409) {
          loadGame();
        } else {
          setError(err.status ? err.message : "Could not reach the server");
        }
      })
      .finally(() => {
        setConfirmResign(false);
        setSending(false);
        setSelected(null);
      });
  };

  const resignButtonClasses = [
    styles.resignButton,
    confirmResign && styles.resignConfirm,
  ]
    .filter(Boolean)
    .join(" ");

  let statusText;
  if (gameOver) {
    statusText = resultText(game, myColor);
  } else if (isMyTurn) {
    statusText = "Your turn";
  } else {
    statusText = "Opponent's turn";
  }

  return (
    <div className={styles.gamePage}>
      <PlayerCard player={opponent} isActive={!gameOver && !isMyTurn} />

      <div className={styles.boardArea}>
        <Board
          board={game.board}
          orientation={orientation}
          selected={selected}
          lastMove={game.lastMove}
          onSquareClick={handleSquareClick}
          legalTargets={legalTargets}
        />
        {gameOver && (
          <GameOverPanel title={statusText}>
            <Link to="/">Back to front page</Link>
            <Link to="/hub/classic">Play again</Link>
          </GameOverPanel>
        )}
      </div>

      <PlayerCard player={me} isActive={!gameOver && isMyTurn} mirrored />

      <p className={styles.status} aria-live="polite">
        {statusText}
      </p>
      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}
      {me && !gameOver && (
        <button className={resignButtonClasses} onClick={handleResign}>
          {confirmResign ? "Click again to resign" : "Resign"}
        </button>
      )}
    </div>
  );
}
