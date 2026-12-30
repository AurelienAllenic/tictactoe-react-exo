import Square from "../square/Square";
import { useState } from "react";
import {handleClick, handleReset, startGame } from "../../utils/functions";
import { IoIosRefresh } from "react-icons/io";
import './board.scss'
import { useForm } from 'react-hook-form'

export default function Board() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [isNext, setIsNext] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [victoryMsg, setVictoryMsg] = useState("");
  const [players, setPlayers] = useState(null);

  const { register, handleSubmit } = useForm({
    defaultValues: {
      player1: "",
      player2: "",
    },
  })


  return (
    <>
    {
        players !== null ? (
        <div className="entire-board">
            <div className="container-refresh-btn">
            <p className="refresh-btn"><IoIosRefresh onClick={() => handleReset(squares, setSquares, setErrorMsg, players, setPlayers)}/></p>
            </div>
            <p className="current-player">
              Au tour de {players[isNext ? 1 : 0].name} ({players[isNext ? 1 : 0].sign})
            </p>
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
                    setErrorMsg,
                    setVictoryMsg,
                    players,
                    victoryMsg,
                    setPlayers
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
                    setErrorMsg,
                    setVictoryMsg,
                    players,
                    victoryMsg,
                    setPlayers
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
                    setErrorMsg,
                    setVictoryMsg,
                    players,
                    victoryMsg,
                    setPlayers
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
                    setErrorMsg,
                    setVictoryMsg,
                    players,
                    victoryMsg,
                    setPlayers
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
                    setErrorMsg,
                    setVictoryMsg,
                    players,
                    victoryMsg,
                    setPlayers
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
                    setErrorMsg,
                    setVictoryMsg,
                    players,
                    victoryMsg,
                    setPlayers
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
                    setErrorMsg,
                    setVictoryMsg,
                    players,
                    victoryMsg,
                    setPlayers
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
                    setErrorMsg,
                    setVictoryMsg,
                    players,
                    victoryMsg,
                    setPlayers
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
                    setErrorMsg,
                    setVictoryMsg,
                    players,
                    victoryMsg,
                    setPlayers
                )
                }
            />
            </div>
            <div className="container-victory-msg">
            <p className="victory-msg">{victoryMsg}</p>
            </div>
      </div>
        ) : 
        <div className="container-first-intels">
            <form onSubmit={handleSubmit((data) => startGame(data, setPlayers))}>
                  <input
                    {...register("player1", { minLength: 2 })}
                    placeholder="Joueur 1"
                    required
                />
                <input
                    {...register("player2", { minLength: 2 })}
                    placeholder="Joueur 2"
                    required
                />
                <div className="container-btn-start"><button type="submit" className="btn-start">Qui commence ?</button></div>
            </form>
        </div>
        
    }  
    </>
  );
}
