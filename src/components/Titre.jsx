export default function Titre({type, niveau, children}){

    if(niveau === "1"){
        return(
            <h1 className={"titre titre-" + type}>{children}</h1>
        )
    }

    if(niveau === "2"){
        return(
            <h2 className={"titre titre-" + type}>{children}</h2>
        )
    }

    return(
        <h3 className={"titre titre-" + type}>{children}</h3>
    )
}