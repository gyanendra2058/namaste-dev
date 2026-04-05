import React, { useState } from "react";
import "./styles.css";
const hz = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
];

const vt = [
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
];

const d = [
  [0, 4, 8],
  [6, 4, 2],
];

const WINNING_PATTERNS = [...hz, ...vt, ...d];

function TicTacToe() {
  const [moves, setMoves] = useState({ moves: [], winner: "" });
  const handleMove = (evt) => {
    if (moves.moves.length === 9 || moves.winner) {
      return;
    }

    const cell = evt.target.id;

    setMoves((prev) => {
      const newMove = {
        player: prev.moves.length % 2 === 0 ? "X" : "O",
        id: cell,
        disabled: true,
      };

      const updatedMoves = [...prev.moves, newMove];
      const currentPlayer = newMove.player;

      // Check if current player won
      const hasWon = checkWinner(updatedMoves, currentPlayer);
      const isBoardFull = updatedMoves.length === 9;

      return {
        moves: updatedMoves,
        winner: hasWon ? currentPlayer : isBoardFull ? "TIE" : "",
      };
    });
  };

  const getCellDetails = (cellId) => {
    const cell = moves.moves.find((move) => move.id === cellId);
    return cell;
  };

  const handleRestart = () => {
    setMoves({ moves: [], winner: "" });
  };

  const checkWinner = (moves, player) => {
    const playerCells = moves.filter((move) => move.player === player).map((move) => parseInt(move.id.split("-")[1]));

    return WINNING_PATTERNS.some((pattern) => pattern.every((cell) => playerCells.includes(cell)));
  };

  return (
    <div className="game">
      <h1>Tic Tac Toe</h1>
      <div className="status" id="status">
        {" "}
        {moves.winner === "TIE" && "It's a Draw!"}
        {moves.winner === "X" && "Winner: X"} {moves.winner === "O" && "Winner: O"}{" "}
        {moves.winner === "" && `Next Player: ${moves.moves.length % 2 === 0 ? "X" : "O"}`}
      </div>
      <div className="board" onClick={handleMove}>
        {Array.from({ length: 3 }, (_, rowIdx) => {
          return Array.from({ length: 3 }, (_, colIdx) => {
            const cellId = `cell-${rowIdx * 3 + colIdx}`;
            return (
              <button key={cellId} className="square" id={cellId} disabled={getCellDetails(cellId)?.disabled}>
                {getCellDetails(cellId)?.player}
              </button>
            );
          });
        })}
      </div>
      <button className="restart-button" id="restart" onClick={handleRestart}>
        Restart Game
      </button>
    </div>
  );
}

export default TicTacToe;
