import { FENPresets } from "../chessboard_generation/FENPresets"
import convertFEN  from '../chessboard_generation/ConvertFEN'

import { Engine } from "../game_logic/Engine"

import Row from "./Row"
import { useEffect, useRef, useState, createContext, use } from "react"

const {startingBoardFEN, testBoardFEN} = FENPresets

export const chessContext = createContext({})

export default function ChessBoard(){
    const engineRef = useRef(null)

    if (!engineRef.current){
        engineRef.current = new Engine(convertFEN(startingBoardFEN), "w")
    }
    let engine = engineRef.current
    let currentPosition = engine.position
    let board = currentPosition.chessboard

    let [chessBoardState, setChessBoardState] = useState(board)
    let [selectedSquareState, setSelectedSquareState] = useState()
    let [legalMovesState, setLegalMovesState] = useState()

    useEffect(()=>{
        const updateBoard = (board) => {
            setChessBoardState(board.map(row => [...row]))
        }
        engine.on("move", updateBoard)
        
        engine.on("unmove", updateBoard)

        engine.on("selectedSquare", highlightSquares)

        return ()=>{
            engine.off("move", updateBoard)
            engine.off("unmove", updateBoard)
            engine.off("selectedSquare", highlightSquares)

        }
    }, [engine])

    useEffect(()=>{
        if (engine.position.currentTurn == engine.engineColour){
            engine.makeBotMove()
        }
    }, [chessBoardState])

    function printBoard(){
        let rows = []
        let startingColour = "black"

        for (let i = 0; i < chessBoardState.length; i++){
            startingColour = startingColour === "black" ? "white" : "black"
            rows.push(<Row 
                key={`${i}row`}
                startingColour={startingColour}
                currentRow={chessBoardState[i]}
                rowNum={i}
                selectSquare={engine.selectSquare.bind(engine)}/>)
            }
        return rows
    }
    function highlightSquares(selectedSquare, legalMoves){
        setSelectedSquareState(()=>selectedSquare)
        setLegalMovesState(()=>legalMoves)
    }

    return (
        <>
        <chessContext.Provider value={
            {selectedSquareState, legalMovesState}}>

            <div key={"chessboard1"} className="chessBoard">{printBoard()}</div>

            <button onClick={engine.unmovePiece.bind(engine)}>Undo move</button>
        </chessContext.Provider>
        
        </>
    )
}