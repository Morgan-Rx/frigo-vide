import { ClockIcon, CookingPotIcon, UsersThreeIcon } from "@phosphor-icons/react"
import Titre from "./Titre"
import BoutonFavoris from "./BoutonFavoris"

export default function InfosRecette({recette}){

    return(
        <section className="infos-recette">
            <div className="infos-recette-entete">
                <Titre niveau="1" type="page">{recette.nom}</Titre>
                <BoutonFavoris recette={recette} />
            </div>
            <img className="infos-recette-image" src={recette.image} alt={recette.nom}/>
            <div className="infos-recette-details">
                <div className="info-recette">
                    <ClockIcon size={24} />
                    <span>{recette.temps_preparation}</span>
                </div>
                <div className="info-recette">
                    <CookingPotIcon size={24} />
                    <span>{recette.temps_cuisson}</span>
                </div>
                <div className="info-recette">
                    <UsersThreeIcon size={24} />
                    <span>{recette.nombre_personnes} personnes</span>
                </div>
            </div>
        </section>
    )
}