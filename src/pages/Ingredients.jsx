import { useState } from "react"
import { useNavigate } from "react-router"
import { useIngredient } from "../contexts/IngredientContext"

import Container from "../components/Container"
import Titre from "../components/Titre"
import InputIngredient from "../components/InputIngredient"
import ListeIngredient from "../components/ListeIngredient"
import Bouton from "../components/Bouton"
import FooterNav from "../components/FooterNav"
import Message from "../components/Message"

export default function Ingredients(){

    // Permet de changer de page avec React Router
    const navigate = useNavigate()
    const { ingredients } = useIngredient()
    const [erreur, setErreur] = useState(false)

    function voirRecettes(){
        // Si la liste est vide, on affiche le message et on reste sur la page
        if(ingredients.length === 0){
            setErreur(true)
            return
        }
        // Sinon on peut aller sur la page des recettes
        navigate("/recettes")
    }

    return(
        <Container>
            <Titre niveau="1" type="page">Ajouter mes ingrédients</Titre>
            <InputIngredient />
            {/* Le message s'affiche seulement si on a cliqué sur GO avec une liste vide */}
            {erreur && ingredients.length === 0 && (
                <Message type="erreur">
                    Ajoutez au moins un ingrédient avant de rechercher.
                </Message>
            )}
            <ListeIngredient />
            <Bouton type="primary" onClick={voirRecettes}>GO !</Bouton>
            <FooterNav />
        </Container>
    )
}