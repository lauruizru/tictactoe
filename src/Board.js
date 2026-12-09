import Celda from "./Celda";


export default function Board(props) {



    return (
        <div>
            {props.tablero.map((fila, i) => (
                <div key={i} style={{display : "flex", justifyContent: "center"}} >
                    {fila.map((columna, j) => (
                        <div key={j} style={{ display: "flex", justifyContent: "center" }}>
                            <Celda valor={columna} boardClick={props.appClick} nfila={i} ncolumna={j}/>
                        </div>
                    ))}
                </div>
            ))}
        </div>
    );
}

