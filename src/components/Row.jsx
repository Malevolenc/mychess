import Square from "./Square"

import "./Row.css"

import { indicesToCoords } from "../chessboard_generation/CoordinateClass"

export default function Row({startingColour, currentRow, rowNum, selectSquare}){
    function createRow(){
        let squareArr = []
        for (let i = 0; i < 8; i++){
            squareArr.push(<Square 
                key={`${indicesToCoords(rowNum, i)}`} 
                colour={startingColour}
                currentElement={currentRow[i]}
                rowNum={rowNum}
                colNum={i}
                selectSquare={selectSquare}></Square>)
            
            startingColour = startingColour === "white" ? "black" : "white"
        }
        return squareArr
    }
    return (
        <>
        <div id={`${rowNum}row`} className="row">{createRow(startingColour)}</div>
        </>
    )
}