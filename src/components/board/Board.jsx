import Square from "../square/Square";
import { useState } from "react";
import {handleClick, handleReset } from "../../utils/functions";
import { IoIosRefresh } from "react-icons/io";
import './board.scss'

export default function Board() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [isNext, setIsNext] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  return (
    <>
      <div className="entire-board">
        <div className="container-refresh-btn">
          <p className="refresh-btn"><IoIosRefresh onClick={() => handleReset(squares, setSquares, setErrorMsg)}/></p>
        </div>
        <div className="container-error-msg">
          <p className="error-msg">{errorMsg}</p>
        </div>

        <div className="board-row">
          <Square
            value={squares[0]}
            onSquareClick={() =>
              handleClick(
                squares,
                setSquares,
                isNext,
                0,
                setIsNext,
                setErrorMsg
              )
            }
          />
          <Square
            value={squares[1]}
            onSquareClick={() =>
              handleClick(
                squares,
                setSquares,
                isNext,
                1,
                setIsNext,
                setErrorMsg
              )
            }
          />
          <Square
            value={squares[2]}
            onSquareClick={() =>
              handleClick(
                squares,
                setSquares,
                isNext,
                2,
                setIsNext,
                setErrorMsg
              )
            }
          />
        </div>
        <div className="board-row">
          <Square
            value={squares[3]}
            onSquareClick={() =>
              handleClick(
                squares,
                setSquares,
                isNext,
                3,
                setIsNext,
                setErrorMsg
              )
            }
          />
          <Square
            value={squares[4]}
            onSquareClick={() =>
              handleClick(
                squares,
                setSquares,
                isNext,
                4,
                setIsNext,
                setErrorMsg
              )
            }
          />
          <Square
            value={squares[5]}
            onSquareClick={() =>
              handleClick(
                squares,
                setSquares,
                isNext,
                5,
                setIsNext,
                setErrorMsg
              )
            }
          />
        </div>
        <div className="board-row">
          <Square
            value={squares[6]}
            onSquareClick={() =>
              handleClick(
                squares,
                setSquares,
                isNext,
                6,
                setIsNext,
                setErrorMsg
              )
            }
          />
          <Square
            value={squares[7]}
            onSquareClick={() =>
              handleClick(
                squares,
                setSquares,
                isNext,
                7,
                setIsNext,
                setErrorMsg
              )
            }
          />
          <Square
            value={squares[8]}
            onSquareClick={() =>
              handleClick(
                squares,
                setSquares,
                isNext,
                8,
                setIsNext,
                setErrorMsg
              )
            }
          />
        </div>
      </div>
    </>
  );
}
