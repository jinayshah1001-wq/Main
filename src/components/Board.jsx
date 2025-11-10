import { useState } from 'react';
import React from "react";
import Square from "./Square";
// import Square from "./Square";

function checkWinner(squares){
      
  if( (squares[0] && squares[0] ===squares[1] && squares[0] === squares[2] ) ||
    (squares[4] && squares[4] ===squares[5]  && squares[4] === squares[6] )||
    (squares[7] && squares[7] ===squares[8]  && squares[7] === squares[9] )
)
 { 
  return true;
}
return false;
}

export default function Board() {

  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);

  let rows = [],IsWinnerConfirmed = false;

  IsWinnerConfirmed = checkWinner(squares);

  console.log(IsWinnerConfirmed)

  for (let colInd = 0; colInd < 3; colInd++) {
  for (let rowInd = 0; rowInd < 3; rowInd++) {
    const key = colInd * 3 + rowInd;
    console.log(key)
    rows.push(<Square key={key} value={squares[key]}  onClick={() => handleClick(key)} />)
  }
    }

    function handleClick(index) {
      if (squares[index] || IsWinnerConfirmed) return;
  
      const nextSquares = squares.slice();
      nextSquares[index] = xIsNext ? "X" : "O";
  
      setSquares(nextSquares);
      setXIsNext(!xIsNext);

      console.log(squares)
      
    }

    function handleClickClear() {
      setSquares(Array(9).fill(null));
    }
    

  return ( 
    <>
    <div className="board">{rows}</div>
    {/* (IsWinnerConfirmed && (<div > Winnnnnnnnneeeeerrrrrrrr </div>)) */}

    {IsWinnerConfirmed && (
        <div >
          🎉 Congratulations ""Winnnnnnnnneeeeerrrrrrrr! <br />
          { <button onClick={handleClickClear} >Play Again</button> }
        </div>
      )}
    
    </>
  );
}