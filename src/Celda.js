export default function Celda(props) {

    return (
        <button style={{ width: 40, height: 40}} onClick={() => props.boardClick(props.nfila, props.ncolumna)}>
            {props.valor}
        </button>
    )

}