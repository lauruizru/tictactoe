export default function Celda(props) {

    return (
        <button style={{ width: 40, height: 40, border: "1px solid black" }}>
            {props.valor}
        </button>
    )

}