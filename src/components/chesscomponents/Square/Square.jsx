import { pieceName, PIECES } from '../../../utils/pieces';
import styles from './Square.module.css';

export default function Square({ name, isDark, piece, isSelected, isLastMove, isLegalTarget, showRank, showFile, onClick }){
    
    const classes = [
        styles.square,
        isDark ? styles.dark : styles.light,
        isSelected && styles.selected,
        isLastMove && styles.lastMove,
        isLegalTarget && (piece ? styles.capture : styles.legal)
    ].filter(Boolean).join(" "); //remove false entries and join with space seperation

    return <button className={classes} type="button" onClick={onClick} aria-label={name + (piece ? ", " + pieceName(piece) : "")} >
    {piece && <img className={styles.piece} src={PIECES[piece]} alt='' draggable={false} />}
    {showRank && <span className={styles.rankLabel}>{name[1]}</span>}
    {showFile && <span className={styles.fileLabel}>{name[0]}</span>}
    </button>
}