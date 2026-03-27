import { coordsToIndices } from "./CoordinateClass"

export default function convertFEN(FENString){
    let partitionedStrings = []
    // board, current turn, castling rights, en passant, number of full moves, number of half moves
    let string = ""
    for (const character of FENString){
        if (character === " "){
            partitionedStrings.push(string)
            string = ""
            continue
        }
        string = string.concat(character)
    }
    partitionedStrings.push(string)

    let [
        chessboardString,
        currentTurnString,
        castlingRightsString,
        enPassantTargetString,
        fullMovesString,
        halfMovesString] = partitionedStrings

    const chessboard = []
    let row = []
    // Convert FEN to chessboard
    for (let i = 0; i < chessboardString.length; i++){
        if (row.length === 8){
            chessboard.push(row)
            row = []
            continue
        }

        if (chessboardString[i] === "/"){
            row = []
            continue
        }
        
        if (!isNaN(Number(chessboardString[i]))){
            for (let j = 0; j < Number(chessboardString[i]); j++){
                row.push("")
            }
            
        } else{
            row.push(chessboardString[i])
        }
    }
    chessboard.push(row)

    let currentTurn = currentTurnString === "w" ? "w" : "b"
    let castlingRights = {wKS: false, wQS: false, bKS: false, bQS: false}

    // Castling Rights
    for (const character of castlingRightsString){
        if (character === "K"){
            castlingRights["wKS"] = true
        }

        if (character === "Q"){
            castlingRights["wQS"] = true
        }

        if (character === "k"){
            castlingRights["bKS"] = true
        }

        if (character === "q"){
            castlingRights["bQS"] = true
        }

    }

    let enPassantTarget = enPassantTargetString !== "-" ? coordsToIndices(enPassantTargetString) : []

    let fullMoves = Number(fullMovesString)
    let halfMoves = Number(halfMovesString)

    let whiteKingCoords = [] 
    let blackKingCoords = []
    for (let i = 0; i < chessboard.length; i++){
        for (let j = 0; j < chessboard[i].length; j++){
            
            if (chessboard[i][j] == "K"){
                whiteKingCoords = [i,j]
            }
            if (chessboard[i][j] == "k"){
                blackKingCoords = [i,j]
            }
        }
    }

    return {
        chessboard: chessboard,
        currentTurn: currentTurn,
        castlingRights: castlingRights,
        enPassantTarget: enPassantTarget,
        fullMoves: fullMoves,
        halfMoves: halfMoves,
        whiteKingCoords, blackKingCoords
    }
}