import './App.css';
import { useState } from "react"
import Header from './Header';
import Board from './Board';
import Reset from './Reset';

const PLAYER1 = "Player 1 : X";
const PLAYER2 = "Player 2 : O";




function App() {

  const [player, setPlayer] = useState(PLAYER1);
  const [tablero, setTablero] = useState([
    ["-", "-", "-"],
    ["-", "-", "-"],
    ["-", "-", "-"],
  ]);
  const [moves, setMoves] = useState(0);




  function appClick(nfila, ncolumna) {
    console.log("Has pulsado en la fila " + nfila + " y en la columna " + ncolumna);
    let tableroCopy = JSON.parse(JSON.stringify(tablero));
    let newFicha;
    if (player === PLAYER1) {
      newFicha = "X";
    } else {
      newFicha = "0";
    }
    tableroCopy[nfila][ncolumna] = newFicha; //escribe la ficha en esa posición
    setPlayer(player === PLAYER1 ? PLAYER2 : PLAYER1);
    setMoves(moves + 1);
    setTablero(tableroCopy);
  }

  function resetClick() {
    setTablero([
      ["-", "-", "-"],
      ["-", "-", "-"],
      ["-", "-", "-"],
    ])
    setPlayer(PLAYER1);
  }



  return (
    <div className="App">
      <h1>TicTacToe</h1>
      <h3>Contador de movimientos:{moves}</h3>
      <Header player={player} />
      <Board tablero={tablero} appClick={appClick} />
      <Reset resetClick={resetClick} />
    </div>
  );
}

export default App;
