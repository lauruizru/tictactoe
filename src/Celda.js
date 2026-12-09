export default function Celda(props) {


    function celdaClick() {
        if (props.valor === "-") {
            props.boardClick(props.nfila, props.ncolumna);
        }
    }
    return (
        <button style={{ width: 40, height: 40 }} onClick={celdaClick}>
            {props.valor}
        </button>
    )

}