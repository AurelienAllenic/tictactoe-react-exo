export  function handleClick(
  squares,
  setSquares,
  isNext,
  i,
  setIsNext,
  setErrorMsg,
  setVictoryMsg,
  players,
) {
  const copie = [...squares];
  if (copie[i] !== null) {
    message("Case déja cochée", 2000, setErrorMsg)
    return;
  }
  const joueur = players[isNext ? 1 : 0];
  copie[i] = joueur.sign;
  setSquares(copie);
  setIsNext(!isNext);
  handleWin(copie, joueur.sign, joueur, squares, setSquares, setErrorMsg, setVictoryMsg)
}

function handleWin(copie, sign, joueur, squares, setSquares, setErrorMsg, setVictoryMsg){
     const lignesGagnantes = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6],
    ]
    console.log(lignesGagnantes, copie)
    const ligneGagnee = lignesGagnantes.some((ligne) =>
    ligne.every((position) => copie[position] === sign)
);
    if(ligneGagnee){
        setVictoryMsg(`${joueur.name} a gagné !`)
        setTimeout(() => {
            handleReset(squares, setSquares, setErrorMsg)
            setVictoryMsg("")
        }, 2000)
        
    }
}

export function handleReset(squares, setSquares, setErrorMsg){
    if ( squares.every((square) => square === null )){
        message("La partie n'a pas encore commencé", 2000, setErrorMsg)
        return
    }
    else{
        message("La partie redémarre ...", 1500, setErrorMsg)
        setSquares(Array(9).fill(null))
    }
}


export function message(message, timeout, setErrorMsg){
    setTimeout(() =>{
        setErrorMsg("")
        }, timeout)
        setErrorMsg(message)
}


export function startGame(data, setPlayers){
    const noms = [data.player1, data.player2];
    if (Math.random() < 0.5) noms.reverse();

    const premierSigne = Math.random() < 0.5 ? "X" : "O";
    const secondSigne = premierSigne === "X" ? "O" : "X";

    setPlayers([
        { name: noms[0], sign: premierSigne },
        { name: noms[1], sign: secondSigne },
    ]);
}