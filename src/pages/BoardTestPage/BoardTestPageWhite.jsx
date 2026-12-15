import Board from "../../components/chesscomponents/Board/Board"
import styles from "../GamePage/GamePage.module.css";

const TEST_BOARD = {
        "h1": "wR",
        "h2": "wP",
        "f1": "wB",
        "f2": "wP",
        "d1": "wQ",
        "d2": "wP",
        "h7": "bP",
        "b1": "wN",
        "b2": "wP",
        "h8": "bR",
        "f7": "bP",
        "f8": "bB",
        "d7": "bP",
        "d8": "bQ",
        "b7": "bP",
        "b8": "bN",
        "g1": "wN",
        "g2": "wP",
        "e1": "wK",
        "c1": "wB",
        "c2": "wP",
        "e4": "wP",
        "g7": "bP",
        "a1": "wR",
        "g8": "bN",
        "a2": "wP",
        "e7": "bP",
        "e8": "bK",
        "c7": "bP",
        "c8": "bB",
        "a7": "bP",
        "a8": "bR"
}

const LAST_MOVE = {
        "id": 5,
        "moveNumber": 1,
        "uci": "e2e4",
        "playedAt": "2026-12-14T19:00:26.175769",
        "from": "E2",
        "to": "E4",
        "givesCheck": false
}

export default function BoardTestPageWhite(){

    return <div className={styles.gamePage}>
        <h2>White</h2>
        <Board board={TEST_BOARD} lastMove={LAST_MOVE} selected="e1" />
    </div>
}