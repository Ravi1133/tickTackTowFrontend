import React, { useState, useEffect } from "react";
import "./index.css"; // Import external CSS
import { saveResults } from "../api/api";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const Board = () => {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXTurn, setIsXTurn] = useState(true);
  const [winner, setWinner] = useState(null);
  let navigate = useNavigate()

  const handleClick = (index) => {
    if (board[index] || winner) return;
    const newBoard = [...board];
    newBoard[index] = isXTurn ? "X" : "O";
    setBoard(newBoard);
    setIsXTurn(!isXTurn);
    checkWinner(newBoard);
  };
  async function saving(winner) {
    let saved = await saveResults({ winner: winner.toLowerCase() })
    console.log(saved, "saved")
    toast.success(saved.data.message)
  }
  useEffect(() => {
    if (winner) {
      console.log(`Winner is ${winner}`);
      toast.success(`Winner is ${winner}`)
      saving(winner)

    }
  }, [winner]);

  const checkWinner = (board) => {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];

    for (let [a, b, c] of lines) {
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        setWinner(board[a]);
        return;
      }
    }

    if (!board.includes(null)) {
      setWinner("Draw");
    }
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setWinner(null);
    setIsXTurn(true);
  };

  return (
    <div className="board-container">
      <h1 className="title">Tic Tac Toe</h1>

      {/* Game Board */}
      <div className="board">
        {board.map((cell, index) => (
          <button
            key={index}
            className="cell"
            onClick={() => handleClick(index)}
          >
            {cell}
          </button>
        ))}
      </div>

      {/* Game Status */}
      <div className="status">
        {winner ? (
          <h2>{winner === "Draw" ? "It's a Draw!" : `Winner: ${winner}`}</h2>
        ) : (
          <h2>{isXTurn ? "X's Turn" : "O's Turn"}</h2>
        )}
      </div>

      {/* Reset Button */}
      <div className="flex">
        <button className="reset-btn " onClick={resetGame}>
          Reset Game
        </button>
        <button className="reset-btn  " style={{marginLeft:"20px"}} onClick={() => { navigate("/Board") }}>
          Scores
        </button>
      </div>
    </div>
  );
};

export default Board;
