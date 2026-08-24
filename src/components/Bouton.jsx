export default function Bouton({type, children, onClick}){
    return(
        <button className={"btn btn-"+type} onClick={onClick}>
            {children}
        </button>
    )
}