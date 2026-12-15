export const REASONS = {
    CHECKMATE:             "checkmate",
    RESIGNATION:           "resignation",
    STALEMATE:             "stalemate",
    INSUFFICIENT_MATERIAL: "insufficient material",
    FIFTY_MOVE_RULE:       "the fifty-move rule",
    THREEFOLD_REPETITION:  "threefold repetition"
}

export function resultText(game, myColor){
    const reason = REASONS[game.endReason] ?? "game end";

    if(game.gameStatus === "DRAW"){
        return "Draw by " + reason;
    }

    if(!myColor){
        return (game.winnerColor === "WHITE" ? "White" : "Black") + " wins by " + reason;
    }

    return game.winnerColor === myColor
    ? "You won by " + reason : "You lost by " + reason;
}