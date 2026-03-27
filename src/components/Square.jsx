import "./Square.css"

import { indicesToCoords, coordsToIndices } from "../chessboard_generation/CoordinateClass"

import blackBishop from "../assets/blackBishop.png";
import blackKing from "../assets/blackKing.png";
import blackKnight from "../assets/blackKnight.png";
import blackPawn from "../assets/blackPawn.png";
import blackQueen from "../assets/blackQueen.png";
import blackRook from "../assets/blackRook.png";

import whiteBishop from "../assets/whiteBishop.png";
import whiteKing from "../assets/whiteKing.png";
import whiteKnight from "../assets/whiteKnight.png";
import whitePawn from "../assets/whitePawn.png";
import whiteQueen from "../assets/whiteQueen.png";
import whiteRook from "../assets/whiteRook.png";

import { isBlack } from "../chessboard_generation/CheckPieceColour";

import { useContext } from "react";
import { chessContext } from "./ChessBoard";


export default function Square({colour, currentElement, rowNum, colNum, selectSquare}){
    const {
        selectedSquareState, legalMovesState

    } = useContext(chessContext)

    const pieces = {
            "p": "Pawn",
            "n": "Knight",
            "b": "Bishop",
            "r": "Rook",
            "q": "Queen",
            "k": "King"
        };
    
    function checkPiece(pieceType){
        try{
            if (pieces[pieceType.toLowerCase()]){
                return true
            }
        } catch(err){
            console.error("Piece does not exist")
            return false
        }
    };

    function displayPiece(pieceType){
        if (checkPiece(pieceType)){
            switch(pieceType.toLowerCase()){
                case "b":
                    if (isBlack(pieceType)){
                        return blackBishop
                    } else{
                        return whiteBishop
                    }

                case "k":
                    if (isBlack(pieceType)){
                        return blackKing
                    } else{
                        return whiteKing
                    }

                case "n":
                    if (isBlack(pieceType)){
                        return blackKnight
                    } else{
                        return whiteKnight
                    }

                case "p":
                    if (isBlack(pieceType)){
                        return blackPawn
                    } else{
                        return whitePawn
                    }

                case "q":
                    if (isBlack(pieceType)){
                        return blackQueen
                    } else{
                        return whiteQueen
                    }

                case "r":
                    if (isBlack(pieceType)){
                        return blackRook
                    } else{
                        return whiteRook
                    }
            }
        };
    }

    function checkSelectedSquare(row, col){
        if (selectedSquareState){
            if (row === selectedSquareState[0] && col === selectedSquareState[1]){
                return "selected"
            }
        }
    }

    function checkSelectedMove(row, col){
        if (legalMovesState){
            for (const move of legalMovesState){
                let {fCoords} = move
                let [fRow,fCol] = fCoords

                if (fRow == row && fCol == col){
                    return "availableMove"
                }
            }
        }
    }

    return (
        <>
        <div 
            onClick={selectSquare} 
            id={`${indicesToCoords(rowNum, colNum)}`} 
            className={
                `square 
                ${colour} 
                ${checkSelectedSquare(rowNum,colNum)}
                ${checkSelectedMove(rowNum,colNum)}`}>
            {checkPiece(currentElement) && <img className="piece" src={`${displayPiece(currentElement)}`}></img>}
        </div>
        </>
    )
}