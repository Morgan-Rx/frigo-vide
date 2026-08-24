import { BookmarkSimpleIcon } from "@phosphor-icons/react"
import { useFavoris } from "../contexts/FavorisContext"
import Bouton from "./Bouton"

export default function BoutonFavoris({recette}){

    const { favoris, ajouterFavori, supprimerFavori } = useFavoris()

    // On cherche si la recette est déjà présente dans les favoris
    let estFavori = favoris.find(favori => favori.id === recette.id)

    function gererFavori(){
        // Si elle est déjà en favoris on la supprime, sinon on l'ajoute
        if(estFavori){
            supprimerFavori(recette.id)
        }else{
            ajouterFavori(recette)
        }
    }

    return(
        <Bouton type={estFavori ? "favori-actif" : "favori"} onClick={gererFavori}>
            <BookmarkSimpleIcon size={24} weight={estFavori ? "fill" : "regular"} />
        </Bouton>
    )
}