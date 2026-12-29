export  function handleClick(
  squares,
  setSquares,
  isNext,
  i,
  setIsNext,
  setErrorMsg
) {
  const copie = [...squares];
  if (copie[i] !== null) {  
    message("Case déja cochée", 2000, setErrorMsg)
    return;
  }
    setSquares(copie);
  if (isNext == false) {
    copie[i] = "X";
    setIsNext(true);
  } else {
    copie[i] = "O";
    setIsNext(false);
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
