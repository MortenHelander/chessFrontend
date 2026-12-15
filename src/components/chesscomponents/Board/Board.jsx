import styles from "./Board.module.css";
import Square from "../Square/Square";

const FILES = "abcdefgh";

export default function Board({ board, orientation = "white", selected, lastMove, legalTargets, onSquareClick }){

    if(!board){
        return <p>Loading board...</p>
    }
    const ranks = orientation === "white" ? [8,7,6,5,4,3,2,1] : [1,2,3,4,5,6,7,8];
    const files = orientation === "white" ? "abcdefgh".split("") : "hgfedcba".split("");

    const squares = [];
    for(const rank of ranks){
        for(const file of files){
            const name = file + rank;
            const isDark = (FILES.indexOf(file)+rank) % 2 === 1; //modolus to alternate every other square
            squares.push(
                <Square key={name} name={name}
                isDark={isDark}
                piece={board[name]}
                isSelected={selected === name}
                isLastMove={lastMove?.from?.toLowerCase() === name || lastMove?.to?.toLowerCase() === name}
                isLegalTarget={legalTargets?.includes(name)}
                showRank={file === files[0]}
                showFile={rank === ranks[7]}
                onClick={() => onSquareClick(name)} />
            )
        }
    }
    return <div className={styles.board}>{squares}</div>
    
}