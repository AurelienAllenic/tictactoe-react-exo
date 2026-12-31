/** BEGIN GAME */


// première partie : les noms viennent du formulaire, les scores partent de 0
export function startGame(data, setPlayers, setGameId){
    const joueurs = [
        { name: data.player1, score: 0 },
        { name: data.player2, score: 0 },
    ];
    SortBeginner(joueurs, setPlayers, setGameId)
}


// relance : on reprend les joueurs de la partie d'avant, avec leur score
function startGameAfterPrevious(players, setPlayers, setGameId){
    const joueurs = [players[0], players[1]];
    SortBeginner(joueurs, setPlayers, setGameId)
}


function SortBeginner(joueurs, setPlayers, setGameId){
    if (Math.random() < 0.5) joueurs.reverse();

    const premierSigne = Math.random() < 0.5 ? "X" : "O";
    const secondSigne = premierSigne === "X" ? "O" : "X";

    setPlayers([
        { name: joueurs[0].name, sign: premierSigne, score: joueurs[0].score },
        { name: joueurs[1].name, sign: secondSigne, score: joueurs[1].score },
    ]);

    const deuxjoueurs = {players : [joueurs[0].name, joueurs[1].name]};

    createGame(deuxjoueurs, setGameId)
}


/* WHILE PLAYING*/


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
  setPlayers,
  setGameId,
  gameId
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
  handleWin(copie, joueur.sign, joueur, squares, setSquares, setErrorMsg, setVictoryMsg, players, setPlayers, setGameId, gameId)
}


export function handleReset(squares, setSquares, setErrorMsg, players, setPlayers, setGameId){
    if ( squares.every((square) => square === null )){
        message("La partie n'a pas encore commencé, tirage aléatoire pour savoir qui commence", 2000, setErrorMsg)
        startGameAfterPrevious(players, setPlayers, setGameId)
    }
    else{
        message("La partie redémarre ...", 1500, setErrorMsg)
        setSquares(Array(9).fill(null))
        startGameAfterPrevious(players, setPlayers, setGameId)
    }
}

/* END OF GAME : VICTORY AND PAT*/


function handleWin(copie, sign, joueur, squares, setSquares, setErrorMsg, setVictoryMsg, players, setPlayers, setGameId, gameId){
    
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

   if(ligneMorte){handlePat(setErrorMsg, squares, setSquares, setVictoryMsg, players, setPlayers, setGameId, gameId)}
       
    if(ligneGagnee){
        setVictoryMsg(`${joueur.name} a gagné !`)
        const nouveauxPlayers = players.map((player) =>
        player === joueur
            ? { ...player, score: (player.score + 1) }
            : { ...player, score: (player.score) }
        );
        setPlayers(nouveauxPlayers)
        finishGame(gameId, joueur.name)
        setTimeout(() => {
            handleReset(squares, setSquares, setErrorMsg, nouveauxPlayers, setPlayers, setGameId)
            setVictoryMsg("")
        }, 2000)
        
    }
}


function estMorte(ligne, copie) {
  const contientX = ligne.some((position) => copie[position] === "X");
  const contientO = ligne.some((position) => copie[position] === "O");
  
  if(contientX && contientO){return true}
}


function handlePat(setErrorMsg, squares, setSquares, setVictoryMsg, players, setPlayers, setGameId, gameId){
    setVictoryMsg("Match Nul !")
    finishGame(gameId, null)
    setTimeout(() => {
            handleReset(squares, setSquares, setErrorMsg, players, setPlayers, setGameId)
            setVictoryMsg("")
        }, 2000)
}


/* UTILITARY FUNCTION */


export function message(message, timeout, setErrorMsg){
    setTimeout(() =>{
        setErrorMsg("")
        }, timeout)
        setErrorMsg(message)
}


/** FETCH */

const baseUrl = 'http://localhost:3001'

/*
export async function saveGame(data){
    try{
        const response = await fetch(`${baseUrl}/games`, {
            method: "POST",
            body: data,
        });
        
        if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
        }
    }
    catch(error){
        console.error(error.message);
    }
}
*/

export async function createGame(data, setGameId){
    const stringifyData = JSON.stringify(data)

    try{
        const response = await fetch(`${baseUrl}/games`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: stringifyData,
        });
        
        if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
        }

        const result = await response.json();

        setGameId(result.id)
    }
    catch(error){
        console.error(error.message);
    }
}

export async function loadGames(setGameResults){
    try{
        const response = await fetch(`${baseUrl}/games`);
        
        if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
        }

        const result = await response.json();
        
        setGameResults(result)
    }
    catch(error){
        console.error(error.message);
    }
}

export async function finishGame(gameId, winner){
    const winnerPlayer = {"winner": winner}
    const winnerPlayerStringified =  JSON.stringify(winnerPlayer)
     try{
         const response = await fetch(`${baseUrl}/games/${gameId}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
            },
            body: winnerPlayerStringified,
        });
         if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
        }

        const result = await response.json();

        console.log(result);
        
     }
     catch(error) {
        console.error(error.message);
     }
}