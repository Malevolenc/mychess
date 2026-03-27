const isCoord = (arr) =>{
    return Array.isArray(arr) && arr.length === 2 && arr.every(num => Number.isInteger(num) && num >= 0 && num <= 7)
}

export class Move{
    constructor (
        {iCoords, fCoords, 
        currentPiece, capturedPiece, 
        isCastle, isEnPassant, isPromotion,
        promotionPiece, enPassantCaptureSquare, enPassantTarget,
        rookFrom, rookTo,
        prevEnPassantTarget,
        prevCastlingRights,
        prevFullMoves,
        prevHalfMoves,
        prevTurn,
        prevWhiteKingCoords,
        prevBlackKingCoords}
){

            this.iCoords = isCoord(iCoords) ? iCoords : null
            this.fCoords = isCoord(fCoords) ? fCoords : null


            this.currentPiece = currentPiece
            this.capturedPiece = capturedPiece ?? null


            this.isCastle = isCastle ?? false;
            this.isEnPassant = isEnPassant ?? false;
            this.isPromotion = isPromotion ?? false;


            this.enPassantTarget = isCoord(this.enPassantTarget) ? enPassantTarget : null
            this.promotionPiece = promotionPiece ?? null
            this.enPassantCaptureSquare = isCoord(enPassantCaptureSquare) ? enPassantCaptureSquare : null
            this.rookFrom = isCoord(rookFrom) ? rookFrom : null
            this.rookTo = isCoord(rookTo) ? rookTo : null

            this.prevEnPassantTarget = prevEnPassantTarget ?? null
            this.prevCastlingRights = prevCastlingRights ?? null
            this.prevFullMoves = prevFullMoves ?? null
            this.prevHalfMoves = prevHalfMoves ?? null
            this.prevTurn = prevTurn ?? null

            this.prevWhiteKingCoords = prevWhiteKingCoords ?? null
            this.prevBlackKingCoords = prevBlackKingCoords ?? null
    }
}