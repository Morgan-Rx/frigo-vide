import { useParams } from "react-router"
import recettes from "../data/recettes_cuisine.json"

import Container from "../components/Container"
import FlecheRetour from "../components/FlecheRetour"
import InfosRecette from "../components/InfosRecette"
import Titre from "../components/Titre"
import BlocIngredient from "../components/BlocIngredient"
import BlocPreparation from "../components/BlocPreparation"
import FooterNav from "../components/FooterNav"
import Message from "../components/Message"

export default function DetailRecette(){

    // On récupère l'id présent dans l'URL
    const { id } = useParams()

    // On cherche dans le JSON la recette qui possède cet id
    // On utilise == car l'id de l'URL est une chaîne de caractères alors que l'id du JSON est un nombre
    const recette = recettes.find(
        recette => recette.id == id
    )

    // Si aucune recette ne correspond à l'id
    if(!recette){
        return(
            <Container>
                <Message type="erreur">Cette recette n'existe pas.</Message>
            </Container>
        )
    }

    return(
        <Container>
            <FlecheRetour />
            <InfosRecette recette={recette} />
            <Titre niveau="2" type="petit">Ingrédients</Titre>
            <BlocIngredient recette={recette} />
            <Titre niveau="2" type="petit">Préparation</Titre>
            <BlocPreparation recette={recette} />
            <FooterNav />
        </Container>
    )
}