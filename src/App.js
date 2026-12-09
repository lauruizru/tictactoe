import logo from './logo.svg';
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


  return (
    <div className="App">
      <h1>TicTacToe</h1>
      <Header player={player} />
      <Board tablero={tablero} />
    </div>
  );
}

export default App;
