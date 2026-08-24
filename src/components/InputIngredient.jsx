import { useState } from "react"
import { useIngredient } from "../contexts/IngredientContext"
import Bouton from "./Bouton"
import ViderListe from "./ViderListe"

export default function InputIngredient(){

    const [texte, setTexte] = useState("")
    const { ajouterIngredient } = useIngredient()

    function gererAjout(){
        ajouterIngredient(texte)
        setTexte("")
    }

    return(
        <div className="bloc-input-ingredient">
            <input
                className="input-ingredient"
                type="text"
                value={texte}
                onChange={(e) => setTexte(e.target.value)}
                placeholder="Ajouter un ingrédient"
            />
            <Bouton type="primary" onClick={gererAjout}>Ajouter</Bouton>
            <ViderListe />
        </div>
    )
}