import { Position } from "./PositionClass";
import EventEmitter from "eventemitter3";
import { coordsToIndices, indicesToCoords } from "../chessboard_generation/CoordinateClass";
import { pieceColour } from "../chessboard_generation/CheckPieceColour";

export class Engine extends EventEmitter{
    constructor (gameObject, playerColour){
        super();
        this.position = new Position(gameObject)
        this.playerColour = playerColour
        this.engineColour = playerColour === "w" ? "b" : "w"

        this.selectedSquare = null
        this.legalPieceMoves = null

        this.moveLogs = []

    }

    selectSquare(square){
        let [row,col] = coordsToIndices(square.currentTarget.id)

        if (this.position.currentTurn == this.playerColour){
            // Deselects piece
            if (this.selectedSquare && indicesToCoords(...this.selectedSquare) == indicesToCoords(row,col)){
                this.selectedSquare = null
                this.legalPieceMoves = null

            }

            // If the square selected contains a piece and that piece is a friendly piece
            else if (this.position.chessboard[row][col] && pieceColour(this.position.chessboard[row][col]) === this.playerColour){
                let moves = this.position.generatePseudoLegalMoves(row, col, this.playerColour, this.engineColour)
                this.legalPieceMoves = this.position.filterAllLegalMoves(moves, this.playerColour, this.engineColour)

                this.selectedSquare = [row,col]
                
            }

            else if(this.selectedSquare && indicesToCoords(...this.selectedSquare) != indicesToCoords(row,col)){
                if (this.legalPieceMoves.length > 0){
                    for (const move of this.legalPieceMoves){
                        let {fCoords} = move
                        let [fRow, fCol] = fCoords

                        if (fRow == row && fCol == col){
                            this.movePiece(move)
                            this.selectedSquare = null
                            this.legalPieceMoves = null
                        }
                    }
                }
            }
        }

        this.emit("selectedSquare", this.selectedSquare, this.legalPieceMoves)
        return
    }

    movePiece(move){
        this.position.makeMove(move, move.prevTurn)
        this.emit("move", this.position.chessboard)
        this.moveLogs.push(move)
    }

    unmovePiece(){
        let move = this.moveLogs.pop()
        this.position.unmakeMove(move)
        this.emit("unmove", this.position.chessboard)
        
    }

    // Just generates a random move
    level1(){
        let moves = this.position.generateAllPseudoLegalMoves(this.engineColour, this.playerColour)
        let engineMoves = this.position.filterAllLegalMoves(moves, this.engineColour, this.playerColour)
        
        if (engineMoves.length > 0){
            return engineMoves[Math.floor(Math.random()*engineMoves.length)]
        }
    }

    async makeBotMove(){
        await new Promise(r => setTimeout(r, 300))

        let botMove = this.level1()

        if (botMove){this.movePiece(botMove)}
    }
}