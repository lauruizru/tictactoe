import './App.css';
import { useState } from "react"
import { useEffect } from "react"
import Header from './Header';
import Board from './Board';
import Reset from './Reset';
import 'bootstrap/dist/css/bootstrap.min.css';

const PLAYER1 = "Player 1 : X";
const PLAYER2 = "Player 2 : O";




function App() {

  const [player, setPlayer] = useState(PLAYER1);
  const [moves, setMoves] = useState(0);
  const [tablero, setTablero] = useState([
    ["-", "-", "-"],
    ["-", "-", "-"],
    ["-", "-", "-"],
  ]);
  const url = 'https://api.npoint.io/c734e05e43c5b87dd971';
  const [loading, setLoading] = useState(true);




  function appClick(nfila, ncolumna) {
    console.log("Has pulsado en la fila " + nfila + " y en la columna " + ncolumna);
    let tableroCopy = JSON.parse(JSON.stringify(tablero));
    let newFicha;
    if (player === PLAYER1) {
      newFicha = "X";
    } else {
      newFicha = "O";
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
    setMoves(0);
  }

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch(url);
        if (response.ok) {
          const data = await response.json();
          setPlayer(data.turn);
          setTablero(data.values);
          setMoves(data.moves);
          setLoading(false);
        } else {
          console.log('Respuesta de red OK pero respuesta de HTTP no OK');
        }
      } catch (e) {
        console.log("ERROR", e);

      }
    }

    fetchData();
  }, []);



  return (
    <div className="App">
      <h1>TicTacToe</h1>
      {loading ? <h1>Loading... </h1> : <div> <Header player={player} />
      <h3>Contador de movimientos: {moves}</h3>
      <Board tablero={tablero} appClick={appClick} />
      <Reset resetClick={resetClick} /> </div>}
    </div>
  );
}

export default App;
