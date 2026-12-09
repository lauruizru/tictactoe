export default function Board(props) {



    return (
        <div>
            {props.tablero.map((fila, i) => (
                <div key={i} style={{ display: "flex" }}>
                    {fila.map((columna, j) => (
                        <div key={j} style={{ width: 40, height: 40, border: "1px solid black" }}>
                            {columna}
                        </div>
                    ))}
                </div>
            ))}
        </div>
    );
}

