import Celda from "./Celda";


export default function Board(props) {



    return (
        <div>
            {props.tablero.map((fila, i) => (
                <div key={i} style={{ display: "flex" }}>
                    {fila.map((columna, j) => (
                        <div>
                            <Celda key={j} valor={columna} />
                        </div>
                    ))}
                </div>
            ))}
        </div>
    );
}

