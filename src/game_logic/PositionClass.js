import { isWhite,isBlack, pieceColour } from "../chessboard_generation/CheckPieceColour"
import { coordsToIndices, indicesToCoords, isInBounds } from "../chessboard_generation/CoordinateClass"
import { Move } from "./MoveClass"
export class Position{
    constructor (gameObject){
        let {
            chessboard, 
            enPassantTarget, 
            castlingRights,
            currentTurn,
            fullMoves,
            halfMoves,
            whiteKingCoords, blackKingCoords
        } = gameObject

        this.chessboard = (chessboard && chessboard.length === 8) ? chessboard : null
        this.enPassantTarget = (enPassantTarget && enPassantTarget.length === 2) ? enPassantTarget : null
        this.castlingRights = (castlingRights && Object.keys(castlingRights).length === 4) ? castlingRights: null
        this.currentTurn = (currentTurn && currentTurn) ? currentTurn : null
        this.fullMoves = !isNaN(fullMoves) ? fullMoves : null
        this.halfMoves = !isNaN(halfMoves) ? halfMoves :null

        this.whiteKingCoords = whiteKingCoords
        this.blackKingCoords = blackKingCoords

        this.knightDirections = [
                    [-2, -1],       [-2, 1],
            [-1, -2],                       [-1, 2],
            [1, -2],                        [1, 2],
                    [2, -1],        [2, 1]
            ]
    
        this.kingDirections = [
                [-1,-1], [-1,0], [-1,1],
                [0,-1],          [0,1],
                [1,-1],  [1,0],  [1,1]
            ]

        this.rookDirections = [
            [-1,0], // Top
            [1,0], // Bottom
            [0,-1], // Left
            [0,1] // Right
        ]

        this.bishopDirections = [
            [-1,-1], // Top Left
            [-1, 1], // Top Right
            [1, -1], // Bottom Left
            [1, 1], // Bottom Right
        ]

        this.queenDirections = [            
            [-1,0], // Top
            [1,0], // Bottom
            [0,-1], // Left
            [0,1], // Right
            [-1,-1], // Top Left
            [-1, 1], // Top Right
            [1, -1], // Bottom Left
            [1, 1], // Bottom Right
        ]

        this.promotionPieces = "QRBN"
    }

    /* receives the coordinates of the square and checks the piece before
    selecting a move */
    generatePseudoLegalMoves(iRow, iCol, colour, enemyColour){
        let pseudoLegalPieceMoves = []
        let currentColour = colour
        // Switch case statement to select which piece to move
        switch (this.chessboard[iRow][iCol].toLowerCase()){
            case "q": // Queen
                for (const [dR, dC] of this.queenDirections){
                    pseudoLegalPieceMoves.push(...this.generateMoveRay(iRow, iCol, dR, dC, currentColour))
                }
                break;

            case "r": // Rook
                for (const [dR, dC] of this.rookDirections){
                    pseudoLegalPieceMoves.push(...this.generateMoveRay(iRow, iCol, dR, dC, currentColour))
                }
                break;

            case "b": // Bishop
                for (const [dR, dC] of this.bishopDirections){
                    pseudoLegalPieceMoves.push(...this.generateMoveRay(iRow, iCol, dR, dC, currentColour))
                }
                break;

            case "n": // Knight
                for (const [dR, dC] of this.knightDirections){
                    let row = iRow + dR
                    let col = iCol + dC
                    if (isInBounds(row, col)){
                        if (this.chessboard[row][col]){
                            let targetPiece = this.chessboard[row][col]

                            // If the piece on the target square is friendly, skip
                            if (pieceColour(targetPiece) === currentColour){
                                continue;
                            }
                        }

                        pseudoLegalPieceMoves.push(new Move({
                            iCoords: [iRow, iCol],
                            fCoords: [row, col],
                            currentPiece: this.chessboard[iRow][iCol],
                            capturedPiece: this.chessboard[row][col] ? this.chessboard[row][col] : null
                        }))
                    }
                }
                break;

            case "k": // King
                let castlingRow = colour === "w" ? 7 : 0
                // Normal king moves
                for (const [dR, dC] of this.kingDirections){
                    let row = iRow + dR
                    let col = iCol + dC
                    if (isInBounds(row, col)){
                        if (this.chessboard[row][col]){
                            let targetPiece = this.chessboard[row][col]

                            // If the piece on the target square is friendly, skip
                            if (pieceColour(targetPiece) === currentColour){
                                continue;
                            }
                        }

                        pseudoLegalPieceMoves.push(new Move({
                            iCoords: [iRow, iCol],
                            fCoords: [row, col],
                            currentPiece: this.chessboard[iRow][iCol],
                            capturedPiece: this.chessboard[row][col] ? this.chessboard[row][col] : null
                        }))
                    }
                }

                // Check for castle moves
                if (iRow == castlingRow && iCol == 4){
                    // Queenside Castle
                    if (!this.chessboard[iRow][3]&&
                        !this.chessboard[iRow][2]&&
                        !this.chessboard[iRow][1]&&
                        this.chessboard[iRow][0].toLowerCase() === "r" &&
                        pieceColour(this.chessboard[iRow][0]) === currentColour &&
                        !this.checkIfAttacked(iRow, 4, enemyColour) && 
                        !this.checkIfAttacked(iRow,3,enemyColour) &&
                        !this.checkIfAttacked(iRow,2,enemyColour)
                    ){
                        let {wQS, bQS} = this.castlingRights

                        if ((colour === "w" && wQS) || (colour === "b" && bQS)){
                            pseudoLegalPieceMoves.push(new Move({
                                iCoords: [iRow, iCol],
                                fCoords: [iRow, 2],
                                currentPiece: this.chessboard[iRow][iCol],
                                isCastle: true,
                                rookFrom: [iRow,0],
                                rookTo: [iRow,3]
                            }))
                        }
                    }

                    // Kingside Castle
                    if (!this.chessboard[iRow][5]&&
                        !this.chessboard[iRow][6]&&
                        this.chessboard[iRow][7].toLowerCase() === "r" &&
                        pieceColour(this.chessboard[iRow][7]) === currentColour &&
                        !this.checkIfAttacked(iRow, 4, enemyColour) && 
                        !this.checkIfAttacked(iRow,5,enemyColour) &&
                        !this.checkIfAttacked(iRow,6,enemyColour)
                    ){
                        let {wKS, bKS} = this.castlingRights

                        if ((colour === "w" && wKS) || (colour === "b" && bKS)){
                            pseudoLegalPieceMoves.push(new Move({
                                iCoords: [iRow, iCol],
                                fCoords: [iRow, 6],
                                currentPiece: this.chessboard[iRow][iCol],
                                isCastle: true,
                                rookFrom: [iRow,7],
                                rookTo: [iRow,5]
                            }))
                        }
                    }
                }
                break;

            case "p": // Pawn
                let startingRow = currentColour === "w" ? 6 : 1
                let pawnDir = currentColour === "w" ? -1 : 1
                let promotionRow = currentColour === "w" ? 0 : 7

                if (iRow === startingRow){
                    // If the first two squares in front of the pawn are empty
                    if (!this.chessboard[iRow+pawnDir][iCol] && !this.chessboard[iRow+(2*pawnDir)][iCol]){
                        pseudoLegalPieceMoves.push(new Move({
                            iCoords: [iRow, iCol],
                            fCoords: [iRow+(2*pawnDir), iCol],
                            currentPiece: this.chessboard[iRow][iCol],
                            enPassantTarget: [iRow+pawnDir, iCol]
                        }))
                    }
                }

                if (!this.chessboard[iRow+pawnDir][iCol]){
                    // If the move is a promotion
                    if (iRow + pawnDir === promotionRow){
                        for (const promotionPiece of this.promotionPieces){
                            pseudoLegalPieceMoves.push(new Move({
                                iCoords: [iRow, iCol],
                                fCoords: [iRow+pawnDir, iCol],
                                currentPiece: this.chessboard[iRow][iCol],
                                isPromotion: true,
                                promotionPiece: promotionPiece
                            }))
                        }
                    } 
                    // For forward pawn move
                    else{
                        pseudoLegalPieceMoves.push(new Move({
                            iCoords: [iRow, iCol],
                            fCoords: [iRow+pawnDir, iCol],
                            currentPiece: this.chessboard[iRow][iCol],
                        }))
                    }
                }
                
                // Diagonal moves
                for (const dC of [1,-1]){
                    let row = iRow + pawnDir
                    let col = iCol + dC

                    if (!isInBounds(row,col)) continue

                    if (this.chessboard[row][col] && pieceColour(this.chessboard[row][col]) === enemyColour){
                        if (row === promotionRow){
                            for (const promotionPiece of this.promotionPieces){
                                pseudoLegalPieceMoves.push(new Move({
                                    iCoords: [iRow, iCol],
                                    fCoords: [row, col],
                                    currentPiece: this.chessboard[iRow][iCol],
                                    capturedPiece: this.chessboard[row][col],
                                    isPromotion: true,
                                    promotionPiece: promotionPiece
                                }))
                            }
                        } else{
                            pseudoLegalPieceMoves.push(new Move({
                                iCoords: [iRow, iCol],
                                fCoords: [row, col],
                                currentPiece: this.chessboard[iRow][iCol],
                                capturedPiece: this.chessboard[row][col]
                            }))
                        }
                    }

                    if (this.enPassantTarget){
                        const [epRow, epCol] = this.enPassantTarget

                        if (row === epRow && col === epCol){
                            // Correct row of pawn being captured
                            const capturedPawnRow = colour === "w" ? row + 1 : row - 1
                            const capturedPawn = this.chessboard[capturedPawnRow][col]

                            if (capturedPawn && pieceColour(capturedPawn) === enemyColour && capturedPawn.toLowerCase() === "p"){
                                pseudoLegalPieceMoves.push(new Move({
                                    iCoords: [iRow, iCol],
                                    fCoords: [row, col],
                                    currentPiece: this.chessboard[iRow][iCol],
                                    capturedPiece: capturedPawn,
                                    isEnPassant: true,
                                    enPassantCaptureSquare: [capturedPawnRow, col]
                                }))
                            }
                        }
                    }
            }
        }

        return (pseudoLegalPieceMoves)
    }

    generateAllPseudoLegalMoves(colour, enemyColour){
        let pieceCoords = this.locatePieces(colour)
        let allMoves = []

        for (const [iRow, iCol] of pieceCoords){
            allMoves.push(...this.generatePseudoLegalMoves(iRow, iCol, colour, enemyColour))
        }

        return allMoves
    }

    locatePieces(colour){
        let pieceCoords = []
        for (let i = 0; i < this.chessboard.length; i++){
            for (let j = 0; j < this.chessboard[i].length; j++){
                if (pieceColour(this.chessboard[i][j]) === colour){
                    pieceCoords.push([i,j])
                }
            }
        }

        return pieceCoords
    }

    // If the piece is a sliding piece, this function will be called
    generateMoveRay(iRow, iCol, dR, dC, currentColour){
        let row = iRow+dR;
        let col = iCol+dC;

        let moves = []

        while (isInBounds(row, col)){
            /* Checking if there is a piece on the currently checked square
            if so, check if the piece on that square is a friendly/enemy piece 
            otherwise, continue iterating since that means that the sliding piece
            can still slide past the current square */
            if (this.chessboard[row][col]){
                let targetPiece = this.chessboard[row][col]

                // If the piece on the target square is a friendly piece
                if (pieceColour(targetPiece) == currentColour){
                    break;
                }

                else{
                    moves.push(new Move({
                        iCoords: [iRow, iCol],
                        fCoords: [row, col],
                        currentPiece: this.chessboard[iRow][iCol],
                        capturedPiece: this.chessboard[row][col]
                    }))
                    break
                }

            }

            moves.push(new Move({
                iCoords: [iRow, iCol],
                fCoords: [row, col],
                currentPiece: this.chessboard[iRow][iCol],
            }))

            row+=dR
            col+=dC
        }

        return moves;
    }

    // Scans in a given direction for attackers
    scanRay(iRow, iCol, dR, dC, allowedAttackers, enemyColour){
        let row = iRow+dR
        let col = iCol+dC

        while (isInBounds(row, col)){
            // Check if there is a piece on that square
            if (this.chessboard[row][col]){
                let attackingPiece = this.chessboard[row][col]
                
                
                if (pieceColour(attackingPiece) === enemyColour){
                    if (allowedAttackers.includes(attackingPiece.toLowerCase())){
                        return true
                    } else{
                        return false
                    }
                }else{
                    return false
                }
            }

            row += dR
            col += dC
        }

        return false
    }

    checkIfAttacked(iRow, iCol, enemyColour){
        // Check for rook and queen
        for (const [dR, dC] of this.rookDirections){
            if (this.scanRay(iRow, iCol, dR, dC, ["r","q"], enemyColour)){
                return true
            }
        }

        // Check for bishop and queen
        for (const [dR, dC] of this.bishopDirections){
            if (this.scanRay(iRow, iCol, dR, dC, ["b","q"], enemyColour)){
                return true
            }
        }

        // Check for knight
        for (const [dR, dC] of this.knightDirections){
            let row = iRow+dR
            let col = iCol+dC

            if (isInBounds(row,col)){
                if (this.chessboard[row][col]){
                    let attackingPiece = this.chessboard[row][col]
                    if (pieceColour(attackingPiece) === enemyColour && attackingPiece.toLowerCase() === "n"){
                        return true
                    }
                }
            }
        }

        // Check for pawns
        for (const dC of [1,-1]){
            let pawnDir = enemyColour === "w" ? -1 : 1

            let row = iRow-pawnDir
            let col = iCol+dC

            if (isInBounds(row, col)){
                if (this.chessboard[row][col]){
                    let attackingPiece = this.chessboard[row][col]
                    if (pieceColour(attackingPiece) === enemyColour && attackingPiece.toLowerCase() === "p"){
                        return true
                    }
                }
            }
        }

        // Check for kings
        for (const [dR, dC] of this.kingDirections){
            let row = iRow+dR
            let col = iCol+dC

            if (isInBounds(row,col)){
                if (this.chessboard[row][col]){
                    let attackingPiece = this.chessboard[row][col]
                    if (pieceColour(attackingPiece) === enemyColour && attackingPiece.toLowerCase() === "k"){
                        return true
                    }
                }
            }
        }

        return false
    }

    filterAllLegalMoves(pseudoLegalMoves, colour, enemyColour){
        let legalMoves = []
        for (const move of pseudoLegalMoves){
            this.makeMove(move, colour)

            // For king moves, use new coordinates; otherwise, use current king coords
            let [kingRow, kingCol] = (move.currentPiece.toLowerCase() === "k") ?
                move.fCoords :
                (colour === "w" ? this.whiteKingCoords : this.blackKingCoords)

            if (!this.checkIfAttacked(kingRow,kingCol, enemyColour)){
                legalMoves.push(move)
            }

            this.unmakeMove(move, colour)
        }
        return legalMoves
    }

    makeMove(move, colour){
        if (!move) return

        let {iCoords, fCoords,
            currentPiece, capturedPiece,
            isCastle, isEnPassant, isPromotion,
            rookFrom, rookTo,
            promotionPiece,
            enPassantCaptureSquare
        } = move

        let [iRow, iCol] = iCoords
        let [fRow, fCol] = fCoords

        if (pieceColour(currentPiece) !== colour) return

        // Save previous state for unmakeMove
        move.prevCastlingRights = {...this.castlingRights}
        move.prevWhiteKingCoords = [...this.whiteKingCoords]
        move.prevBlackKingCoords = [...this.blackKingCoords]
        move.prevEnPassantTarget = this.enPassantTarget ? [...this.enPassantTarget] : null
        move.prevTurn = this.currentTurn
        move.prevHalfMoves = this.halfMoves
        move.prevFullMoves = this.fullMoves

        // Handle castling first
        if (isCastle){
            const [rookFromRow, rookFromCol] = rookFrom
            const [rookToRow, rookToCol] = rookTo

            this.chessboard[rookToRow][rookToCol] = this.chessboard[rookFromRow][rookFromCol]
            this.chessboard[rookFromRow][rookFromCol] = ""

            if (iRow === 7){
                this.castlingRights.wQS = false
                this.castlingRights.wKS = false
            }
            if (iRow === 0){
                this.castlingRights.bQS = false
                this.castlingRights.bKS = false
            }
        }

        // Handle en passant / promotion / normal move
        if (isEnPassant){
            const [capRow, capCol] = enPassantCaptureSquare
            const capturedPawn = this.chessboard[capRow][capCol]
            move.capturedPiece = capturedPawn

            // Move the pawn
            this.chessboard[fRow][fCol] = currentPiece
            this.chessboard[iRow][iCol] = ""
            // Remove captured pawn
            this.chessboard[capRow][capCol] = ""
        } else if (isPromotion){
            this.chessboard[fRow][fCol] = colour === "w" ? promotionPiece : promotionPiece.toLowerCase()
            this.chessboard[iRow][iCol] = ""
        } else {
            this.chessboard[fRow][fCol] = currentPiece
            this.chessboard[iRow][iCol] = ""
        }

        // Update king coordinates
        if (currentPiece.toLowerCase() === "k"){
            if (colour === "w") this.whiteKingCoords = [fRow, fCol]
            else this.blackKingCoords = [fRow, fCol]
        }

        // Update castling rights for rook moves or captures
        if (currentPiece.toLowerCase() === "r"){
            if (iRow === 7 && iCol === 0) this.castlingRights.wQS = false
            if (iRow === 7 && iCol === 7) this.castlingRights.wKS = false
            if (iRow === 0 && iCol === 0) this.castlingRights.bQS = false
            if (iRow === 0 && iCol === 7) this.castlingRights.bKS = false
        }
        if (capturedPiece && capturedPiece.toLowerCase() === "r"){
            if (fRow === 7 && fCol === 0) this.castlingRights.wQS = false
            if (fRow === 7 && fCol === 7) this.castlingRights.wKS = false
            if (fRow === 0 && fCol === 0) this.castlingRights.bQS = false
            if (fRow === 0 && fCol === 7) this.castlingRights.bKS = false
        }

        // Set en passant target
        if (currentPiece.toLowerCase() === "p" && Math.abs(fRow - iRow) === 2){
            let pawnDir = colour === "w" ? -1 : 1
            this.enPassantTarget = [iRow + pawnDir, iCol]
        } else {
            this.enPassantTarget = null
        }

        // Update move counters
        if (colour === "b") this.fullMoves++
        if (capturedPiece || currentPiece.toLowerCase() === "p") this.halfMoves = 0
        else this.halfMoves++

        this.currentTurn = colour === "w" ? "b" : "w"
    }

    unmakeMove(move){
        if (!move) return

        let {iCoords, fCoords,
            currentPiece, capturedPiece,
            isCastle, isEnPassant, isPromotion,
            rookFrom, rookTo,
            promotionPiece,
            enPassantCaptureSquare
        } = move

        let [iRow, iCol] = iCoords
        let [fRow, fCol] = fCoords

        // Restore previous state
        this.castlingRights = {...move.prevCastlingRights}
        this.whiteKingCoords = [...move.prevWhiteKingCoords]
        this.blackKingCoords = [...move.prevBlackKingCoords]
        this.enPassantTarget = move.prevEnPassantTarget ? [...move.prevEnPassantTarget] : null
        this.halfMoves = move.prevHalfMoves
        this.fullMoves = move.prevFullMoves
        this.currentTurn = move.prevTurn

        // Undo castling
        if (isCastle){
            const [rookFromRow, rookFromCol] = rookFrom
            const [rookToRow, rookToCol] = rookTo

            this.chessboard[rookFromRow][rookFromCol] = this.chessboard[rookToRow][rookToCol]
            this.chessboard[rookToRow][rookToCol] = ""
        }

        // Undo en passant
        if (isEnPassant){
            const [capRow, capCol] = enPassantCaptureSquare
            this.chessboard[capRow][capCol] = capturedPiece
            this.chessboard[fRow][fCol] = ""
            this.chessboard[iRow][iCol] = currentPiece
            return
        }

        // Undo promotion
        if (isPromotion){
            this.chessboard[iRow][iCol] = currentPiece
            this.chessboard[fRow][fCol] = capturedPiece ? capturedPiece : ""
            return
        }

        // Undo normal move
        this.chessboard[iRow][iCol] = currentPiece
        this.chessboard[fRow][fCol] = capturedPiece ? capturedPiece : ""
    }

    perftTest(depth,colour, enemyColour){
        let nodes = 0
        
        if (depth === 0){
            return 1
        }

        let moves = this.filterAllLegalMoves(this.generateAllPseudoLegalMoves(colour, enemyColour), colour, enemyColour)
        for (let move of moves){
            this.makeMove(move, colour)
            nodes += this.perftTest(depth-1,enemyColour, colour)
            this.unmakeMove(move, colour)
        }

        return nodes


    }

    perftDivide(depth, colour, enemyColour){
        let total = 0

        let moves = this.filterAllLegalMoves(this.generateAllPseudoLegalMoves(colour, enemyColour), colour, enemyColour)
        for (let move of moves){
            this.makeMove(move, colour)
            let nodes =  this.perftTest(depth-1,enemyColour, colour)
            this.unmakeMove(move, colour)

            let {iCoords,fCoords, currentPiece} = move
            let [iRow,iCol] = iCoords
            let [fRow,fCol] = fCoords

            console.log(`${currentPiece} from ${indicesToCoords(iRow,iCol)} to ${indicesToCoords(fRow,fCol)}: ${nodes}`)

            total+=nodes
        }

        console.log(`Total (Depth ${depth}): ${total}`)
    }
}