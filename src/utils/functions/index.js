export  function handleClick(
  squares,
  setSquares,
  isNext,
  i,
  setIsNext,
  setErrorMsg,
  setVictoryMsg,
  players,
  victoryMsg,
  setPlayers
) {
if(victoryMsg !== ""){return}
  const copie = [...squares];
  if (copie[i] !== null) {
    message("Case déja cochée", 2000, setErrorMsg)
    return;
  }
  const joueur = players[isNext ? 1 : 0];
  copie[i] = joueur.sign;
  setSquares(copie);
  setIsNext(!isNext);
  handleWin(copie, joueur.sign, joueur, squares, setSquares, setErrorMsg, setVictoryMsg, victoryMsg, players, setPlayers)
}

function handleWin(copie, sign, joueur, squares, setSquares, setErrorMsg, setVictoryMsg, victoryMsg, players, setPlayers){
    if(victoryMsg !== ""){return}
    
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

    const ligneGagnee = lignesGagnantes.some((ligne) =>ligne.every((position) => copie[position] === sign));
    const ligneMorte = lignesGagnantes.every((ligne) =>estMorte(ligne, copie, sign));

   if(ligneMorte){handlePat(setErrorMsg, squares, setSquares, setVictoryMsg, players, setPlayers)}
       
    if(ligneGagnee){
        setVictoryMsg(`${joueur.name} a gagné !`)
        setTimeout(() => {
            handleReset(squares, setSquares, setErrorMsg, players, setPlayers)
            setVictoryMsg("")
        }, 2000)
        
    }
}

export function handleReset(squares, setSquares, setErrorMsg, players, setPlayers){
    if ( squares.every((square) => square === null )){
        message("La partie n'a pas encore commencé, tirage aléatoire pour savoir qui commence", 2000, setErrorMsg)
        startGameAfterPrevious(players, setPlayers)
    }
    else{
        message("La partie redémarre ...", 1500, setErrorMsg)
        setSquares(Array(9).fill(null))
        startGameAfterPrevious(players, setPlayers)
    }
}

function startGameAfterPrevious(players, setPlayers){
    console.log(players);
    const noms = [players[0].name, players[1].name];

    if (Math.random() < 0.5) noms.reverse();

    const premierSigne = Math.random() < 0.5 ? "X" : "O";
    const secondSigne = premierSigne === "X" ? "O" : "X";

    setPlayers([
        { name: noms[0], sign: premierSigne },
        { name: noms[1], sign: secondSigne },
    ]);
    
}

export function message(message, timeout, setErrorMsg){
    setTimeout(() =>{
        setErrorMsg("")
        }, timeout)
        setErrorMsg(message)
}


export function startGame(data, setPlayers){
    console.log(data, setPlayers);
    
    const noms = [data.player1, data.player2];
    if (Math.random() < 0.5) noms.reverse();

    const premierSigne = Math.random() < 0.5 ? "X" : "O";
    const secondSigne = premierSigne === "X" ? "O" : "X";

    setPlayers([
        { name: noms[0], sign: premierSigne },
        { name: noms[1], sign: secondSigne },
    ]);
}

function estMorte(ligne, copie) {
  const contientX = ligne.some((position) => copie[position] === "X");
  const contientO = ligne.some((position) => copie[position] === "O");
  
  if(contientX && contientO){return true}
}


function handlePat(setErrorMsg, squares, setSquares, setVictoryMsg, players, setPlayers){
    setVictoryMsg("Match Nul !")
    setTimeout(() => {
            handleReset(squares, setSquares, setErrorMsg, players, setPlayers)
            setVictoryMsg("")
        }, 2000)
}
