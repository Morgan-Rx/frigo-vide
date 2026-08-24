import { TrashIcon } from "@phosphor-icons/react"
import { useIngredient } from "../contexts/IngredientContext"
import Bouton from "./Bouton"

export default function ViderListe(){

    const { viderIngredients } = useIngredient()

    return(
        <Bouton type="vider" onClick={viderIngredients}>
            <TrashIcon size={22} />
        </Bouton>
    )
}