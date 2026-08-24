export default function BlocPreparation({recette}){

    return(
        <div className="bloc-preparation">
            {recette.etapes.map((etape, index) => (
                <div className="etape-preparation" key={index}>
                    <span className="numero-etape">{index + 1}</span>
                    <span className="texte-etape">{etape}</span>
                </div>
            ))}
        </div>
    )
}