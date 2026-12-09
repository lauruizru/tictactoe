import './App.css';
import { useState } from "react"
import Header from './Header';
import Board from './Board';


const PLAYER1 = "Player 1 : X";
const PLAYER2 = "Player 2 : O";




function App() {

  const [player, setPlayer] = useState(PLAYER1);
  const [tablero, setTablero] = useState([
    ["-", "-", "-"],
    ["-", "-", "-"],
    ["-", "-", "-"],
  ]);



  function appClick(nfila, ncolumna){
    console.log ("Has pulsado en la fila " + nfila + " y en la columna " + ncolumna);
  }


  return (
    <div className="App">
      <h1>TicTacToe</h1>
      <Header player={player} />
      <Board tablero={tablero} appClick={appClick} />
    </div>
  );
}

export default App;
