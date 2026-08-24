import { XIcon } from "@phosphor-icons/react"
import { useIngredient } from "../contexts/IngredientContext"
import Bouton from "./Bouton"
import Titre from "./Titre"

export default function ListeIngredient(){

    const { ingredients, supprimerIngredient } = useIngredient()

    return(
        <div className="liste-ingredients">
            <Titre type="petit">Mes ingrédients</Titre>
            {ingredients.map(ingredient => (
                <div className="ingredient-ajoute" key={ingredient.id}>
                    <span>{ingredient.nom}</span>
                    <Bouton type="supprimer" onClick={() => supprimerIngredient(ingredient.id)}>
                        <XIcon size={20} />
                    </Bouton>
                </div>
            ))}
        </div>
    )
}