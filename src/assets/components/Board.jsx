import React from 'react';
import Square from './Square';
import '../styles/Board.css';

const Board = ({
    board,
    currentPlayer,
    selectedSqure,
    onSquareClick, onMove, gameStatus  }) => {

     return(
        <div className="chess board">
           {board.map((row, rowIndex) => 
             row.map((piece, colIndex) => {
                    const isSelected = selectedSqure && 
                    selectedSqure.row === rowIndex &&
                    selectedSqure.col === colIndex;

                    return <Square 
                    key={`${rowIndex}-${colIndex}`} 
                    piece={piece} 
                    isLight={(rowIndex + colIndex) % 2 === 0} 
                    isSelected={isSelected} 
                    isHighlighted={isHighlighted}
                    //onClick={}
                    
                />
                    
    }))}
        

            
        </div>
     )
}
export default Board;

