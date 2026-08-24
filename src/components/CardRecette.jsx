import { Link } from "react-router"
import BoutonFavoris from "./BoutonFavoris"

export default function CardRecette({recette}){

    return(
        <article className="card-recette">
            {/* Link permet d'aller sur la page détail sans recharger l'application */}
            <Link className="card-recette-lien" to={"/recette/" + recette.id}>
                <img className="card-recette-image" src={recette.image} alt={recette.nom}/>
                <h2>{recette.nom}</h2>
            </Link>
            <BoutonFavoris recette={recette} />
        </article>
    )
}