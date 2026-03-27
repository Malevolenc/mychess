export function isWhite(piece){
    return piece && piece === piece.toUpperCase()
}

export function isBlack(piece){
    return piece && piece === piece.toLowerCase()
}

export function isSameColour(p1, p2){
    return (isWhite(p1) === isWhite(p2)) && (isBlack(p1) === isBlack(p2))
}

export function pieceColour(piece){
    return piece.toLowerCase() === piece ? "b" : "w"
}