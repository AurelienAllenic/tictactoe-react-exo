import Square from "../square/Square";
import { useEffect, useState } from "react";
import {handleClick, handleReset, startGame, loadGames } from "../../utils/functions/game";
import { IoIosRefresh } from "react-icons/io";
import './board.scss'
import { useForm } from 'react-hook-form'
import PreviousScores from "../PreviousScores/PreviousScores";

export default function Board() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [isNext, setIsNext] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [victoryMsg, setVictoryMsg] = useState("");
  const [players, setPlayers] = useState(null);
  const [gamesResults, setGameResults] = useState(null)
  const [gameId, setGameId] = useState(null)

  const { register, handleSubmit } = useForm({
    defaultValues: {
      player1: "",
      player2: "",
    },
  })

  useEffect(()=> {
    loadGames(setGameResults)
  }, [])


  return (
    <>
    {
        players !== null ? (
            <>
        <div className="container_scores">
            <div className="scores">
                <p className="scoreAndPlayer">{players[isNext ? 1 : 0].name} : <span>{players[isNext ? 1 : 0].score}</span></p>
                <p className="scoreAndPlayer">{players[isNext ? 0 : 1].name} : <span>{players[isNext ? 0 : 1].score}</span></p>
            </div>            
        </div>
        <div className="entire-board">

            <div className="container-refresh-btn">
                <p className="refresh-btn"><IoIosRefresh onClick={() => handleReset(squares, setSquares, setErrorMsg, players, setPlayers, setGameId)}/></p>
            </div>

            <div className="container_current_player">
                <p className="current-player">
                    Au tour de <span>{players[isNext ? 1 : 0].name} ({players[isNext ? 1 : 0].sign})</span>
                </p>
            </div>
            
            <div className="container-error-msg">
            <p className="error-msg">{errorMsg}</p>
            </div>
            <div className="container_board">
                <div className="board">
                    {
                    squares.map((square, index) => {
                        return(
                                <Square
                                key={index}
                                value={square}
                                onSquareClick={() =>
                                handleClick(
                                    squares,
                                    setSquares,
                                    isNext,
                                    index,
                                    setIsNext,
                                    setErrorMsg,
                                    setVictoryMsg,
                                    players,
                                    victoryMsg,
                                    setPlayers,
                                    setGameId,
                                    gameId
                                )
                                }
                        />
                        )
                        
                    })
                    }
                        
                </div>
            </div>
            
            <div className="container-victory-msg">
                <p className="victory-msg">{victoryMsg}</p>
            </div>
        </div>
        </>
        ) : 
        <div className="container-first-intels">
            <form onSubmit={handleSubmit((data) => startGame(data, setPlayers, setGameId))}>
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
    {
        gamesResults && (
            <PreviousScores datas={gamesResults}/>
        )
    }
    </>
  );
  
}
